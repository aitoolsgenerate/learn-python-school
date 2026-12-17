export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'error';

export interface PythonExecutionResult {
  stdout: string;
  stderr: string;
  error: string | null;
  durationMs: number;
}

export interface ExerciseTestResult {
  passed: boolean;
  stdout: string;
  error: string | null;
  message: string;
}

interface PyodideInterface {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    get: (key: string) => unknown;
    set: (key: string, value: unknown) => void;
  };
}

declare global {
  interface Window {
    loadPyodide?: (options?: { indexURL?: string }) => Promise<PyodideInterface>;
  }
}

const PYODIDE_VERSION = '0.27.5';
const PYODIDE_INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const PYODIDE_SCRIPT_URL = `${PYODIDE_INDEX_URL}pyodide.js`;

let pyodideInstance: PyodideInterface | null = null;
let loadPromise: Promise<PyodideInterface> | null = null;
let currentStatus: PyodideStatus = 'idle';
let lastErrorMessage: string | null = null;

const statusListeners = new Set<(status: PyodideStatus, error: string | null) => void>();

function notifyListeners(status: PyodideStatus, error: string | null = null) {
  currentStatus = status;
  lastErrorMessage = error;
  statusListeners.forEach((listener) => listener(status, error));
}

export function subscribePyodideStatus(
  listener: (status: PyodideStatus, error: string | null) => void
): () => void {
  statusListeners.add(listener);
  listener(currentStatus, lastErrorMessage);
  return () => {
    statusListeners.delete(listener);
  };
}

export function getPyodideStatus(): { status: PyodideStatus; error: string | null } {
  return { status: currentStatus, error: lastErrorMessage };
}

function injectPyodideScript(): Promise<void> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Pyodide can only run in a browser environment.'));
  }
  if (window.loadPyodide) {
    return Promise.resolve();
  }

  return new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-pyodide-script="true"]`
    );
    if (existing) {
      if (existing.dataset.loaded === 'true' && window.loadPyodide) {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => reject(new Error('Failed to load Pyodide WebAssembly script from CDN.')),
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src = PYODIDE_SCRIPT_URL;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.dataset.pyodideScript = 'true';
    script.onload = () => {
      script.dataset.loaded = 'true';
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(
        new Error(
          'Unable to download the Python WebAssembly runtime. Check your network connection and click Retry.'
        )
      );
    };
    document.head.appendChild(script);
  });
}

export async function ensurePyodide(): Promise<PyodideInterface> {
  if (pyodideInstance) {
    if (currentStatus !== 'ready') {
      notifyListeners('ready', null);
    }
    return pyodideInstance;
  }

  if (loadPromise) {
    return loadPromise;
  }

  notifyListeners('loading', null);

  loadPromise = (async () => {
    try {
      await injectPyodideScript();
      if (!window.loadPyodide) {
        throw new Error('Pyodide loader did not initialize properly.');
      }
      const py = await window.loadPyodide({ indexURL: PYODIDE_INDEX_URL });
      pyodideInstance = py;
      notifyListeners('ready', null);
      return py;
    } catch (err) {
      loadPromise = null;
      const message =
        err instanceof Error
          ? err.message
          : 'Failed to initialize browser Python runtime.';
      notifyListeners('error', message);
      throw err;
    }
  })();

  return loadPromise;
}

export async function retryLoadPyodide(): Promise<PyodideInterface> {
  pyodideInstance = null;
  loadPromise = null;
  return ensurePyodide();
}

export async function runPythonCode(code: string): Promise<PythonExecutionResult> {
  const start = performance.now();
  try {
    const py = await ensurePyodide();
    const runner = `
import sys, io, traceback, json

_lps_stdout = io.StringIO()
_lps_stderr = io.StringIO()
_lps_old_out, _lps_old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _lps_stdout, _lps_stderr
_lps_error = None

_lps_ns = {"__name__": "__main__"}
try:
    exec(compile(${JSON.stringify(code)}, "<lesson_editor.py>", "exec"), _lps_ns)
except Exception:
    _lps_error = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _lps_old_out, _lps_old_err

json.dumps({
    "stdout": _lps_stdout.getvalue(),
    "stderr": _lps_stderr.getvalue(),
    "error": _lps_error
})
`;
    const rawResult = await py.runPythonAsync(runner);
    const parsed = JSON.parse(String(rawResult)) as {
      stdout: string;
      stderr: string;
      error: string | null;
    };

    return {
      stdout: parsed.stdout,
      stderr: parsed.stderr,
      error: parsed.error,
      durationMs: Math.round(performance.now() - start),
    };
  } catch (err) {
    return {
      stdout: '',
      stderr: '',
      error: err instanceof Error ? err.message : 'Python runtime failed to execute code.',
      durationMs: Math.round(performance.now() - start),
    };
  }
}

export async function runExerciseTests(
  studentCode: string,
  testCode: string
): Promise<ExerciseTestResult> {
  try {
    const py = await ensurePyodide();
    const runner = `
import sys, io, traceback, json

_lps_stdout = io.StringIO()
_lps_stderr = io.StringIO()
_lps_old_out, _lps_old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _lps_stdout, _lps_stderr
_lps_error = None
_lps_passed = False

_lps_ns = {"__name__": "__main__"}
try:
    exec(compile(${JSON.stringify(studentCode)}, "<exercise.py>", "exec"), _lps_ns)
    _lps_ns["_lps_output"] = _lps_stdout.getvalue()
    exec(compile(${JSON.stringify(testCode)}, "<tests.py>", "exec"), _lps_ns)
    _lps_passed = True
except AssertionError as ae:
    _lps_error = str(ae) if str(ae) else "Test assertion failed."
except Exception:
    _lps_error = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _lps_old_out, _lps_old_err

json.dumps({
    "passed": _lps_passed,
    "stdout": _lps_stdout.getvalue(),
    "error": _lps_error
})
`;
    const rawResult = await py.runPythonAsync(runner);
    const parsed = JSON.parse(String(rawResult)) as {
      passed: boolean;
      stdout: string;
      error: string | null;
    };

    return {
      passed: parsed.passed,
      stdout: parsed.stdout,
      error: parsed.error,
      message: parsed.passed
        ? 'All test cases passed.'
        : parsed.error || 'One or more test cases did not pass.',
    };
  } catch (err) {
    return {
      passed: false,
      stdout: '',
      error: err instanceof Error ? err.message : 'Unable to execute test suite.',
      message: 'Could not run test cases because the Python runtime is unavailable.',
    };
  }
}
