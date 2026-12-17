# Learn Python School

**Learn Python Step by Step – Practice, Code, and Become a Programmer.**

Learn Python School is an interactive, browser-based Python learning platform featuring 27 complete chapters (Beginner, Intermediate, and Advanced), real Python 3 execution via Pyodide WebAssembly, automated unit-test coding exercises, quizzes, a student progress dashboard, and downloadable course completion certificates.

## Features

- **27 Complete Python Lessons**: Structured across Beginner (1–10), Intermediate (11–19), and Advanced (20–27), plus Chapter 28 for DataCamp external learning resources.
- **In-Browser Python 3 Execution (Pyodide)**: Runs real Python code in WebAssembly with syntax highlighting, line numbers, error tracebacks, reset, copy, expand mode, and code walkthroughs—no server execution or API keys required.
- **Test-Verified Exercises & Quizzes**: 54 hands-on coding exercises graded by Python unit tests plus 81 multiple-choice questions with instant feedback and hints.
- **Student Dashboard & Certificates**: Tracks completed lessons, recently visited chapters, and quiz scores in `localStorage` for guests and syncs via Firebase Authentication + Firestore for registered students. Unlocks printable/downloadable PNG certificates upon completing all 27 lessons.

## Local Installation

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. On every push to `main`, `.github/workflows/deploy.yml` automatically sets `VITE_BASE_PATH` to `/<repo-name>/`, builds `dist/`, and publishes to GitHub Pages.
4. For manual builds targeting a subpath, run:
   ```bash
   VITE_BASE_PATH=/your-repo-name/ npm run build
   ```
