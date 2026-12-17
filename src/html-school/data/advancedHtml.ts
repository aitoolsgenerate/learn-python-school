import type { HtmlLesson } from '../types';

export const ADVANCED_HTML_LESSONS: HtmlLesson[] = [
  {
    number: 32,
    slug: 'html5-introduction',
    title: 'HTML5 Introduction',
    level: 'Advanced',
    topicCategory: 'HTML5',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'How HTML5 modernized web markup, media, and browser APIs',
      'Simplified <!DOCTYPE html> and semantic elements introduced in HTML5',
      'Native graphics, storage, validation, and multimedia capabilities',
    ],
    introduction:
      'HTML5 transformed the web from static hypertext pages into a rich application platform—standardizing semantic tags, native audio/video, Canvas/SVG graphics, and powerful JavaScript APIs.',
    detailedExplanation: [
      'Before HTML5, developers relied on proprietary plugins for video and verbose doctype strings copied from memory. HTML5 introduced the concise <!DOCTYPE html> declaration and unified error-handling rules across browsers.',
      'In addition to semantic landmarks (<header>, <main>, <article>, <footer>) and new form controls (date, range, email), HTML5 defined interactive browser APIs including Canvas, Web Storage, Geolocation, and Drag and Drop.',
    ],
    syntaxTitle: 'Modern HTML5 Document Features',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML5 Platform</title>
  </head>
  <body>
    <main>
      <details open>
        <summary>HTML5 Highlights</summary>
        <p>Semantic tags, Canvas, SVG, Web Storage, and native validation.</p>
      </details>
    </main>
  </body>
</html>`,
    syntaxNotes: [
      '<!DOCTYPE html> triggers standards mode in every modern browser.',
      '<details> and <summary> provide native expandable accordions without JavaScript.',
      '<progress> and <meter> represent task completion and scalar gauges natively.',
    ],
    examples: [
      {
        title: 'Native <details> Accordion',
        description: 'Build an interactive collapsible panel using pure HTML5.',
        code: `<details style="font-family:sans-serif; border:1px solid #cbd5e1; border-radius:8px; padding:12px;">
  <summary style="font-weight:700; cursor:pointer; color:#10243A;">Click to reveal HTML5 pillars</summary>
  <ul style="margin-bottom:0;">
    <li>Semantic Structure</li>
    <li>Native Multimedia</li>
    <li>Client-side APIs</li>
  </ul>
</details>`,
        explanation: '<details> toggles open/closed automatically on click and Enter.',
      },
      {
        title: 'Progress Bar & Meter Gauge',
        description: 'Show lesson completion and quiz score semantically.',
        code: `<div style="font-family:sans-serif; display:grid; gap:10px; max-width:300px;">
  <label>Course Progress: <progress value="32" max="48"></progress> 32/48</label>
  <label>Quiz Score: <meter min="0" max="100" low="40" high="80" optimum="95" value="90"></meter> 90%</label>
</div>`,
        explanation: '<progress> shows ongoing task completion; <meter> measures a value within a known range.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <main>
      <h2 style="margin-top:0; color:#E34F26;">HTML5 Native Widgets</h2>
      <p>Course Milestone: <progress value="32" max="48"></progress> (Chapter 32 of 48)</p>
      <details open style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; background: #F4F6FA;">
        <summary style="font-weight: 700; cursor: pointer;">What HTML5 Added</summary>
        <p style="margin-bottom: 0;">Native <code>&lt;details&gt;</code>, <code>&lt;progress&gt;</code>, <code>&lt;canvas&gt;</code>, <code>&lt;audio&gt;</code>, <code>&lt;video&gt;</code>, and semantic landmarks.</p>
      </details>
    </main>
  </body>
</html>`,
    editorExplanation:
      'Both <progress> and the interactive <details>/<summary> widget work natively in HTML5 without any JavaScript.',
    exercises: [
      {
        id: 'html-32-ex-1',
        title: 'Build a Native Details Accordion',
        prompt: 'Create a <details> element containing a <summary> and a <p> inside <main>.',
        starterCode: `<main>
  <!-- Add details, summary, and p -->
</main>`,
        solutionCode: `<main>
  <details>
    <summary>What is HTML5?</summary>
    <p>The modern standard for structuring and running web content.</p>
  </details>
</main>`,
        hint: 'Put <summary> as the first child of <details>, followed by <p>.',
        checks: [
          { selector: 'main details summary', minCount: 1, message: 'Add a <details> with a <summary> inside <main>.' },
          { selector: 'main details p', minCount: 1, message: 'Include a <p> explanation inside <details>.' },
        ],
        explanation: '<details> provides accessible native disclosure widgets.',
      },
      {
        id: 'html-32-ex-2',
        title: 'Add HTML5 Progress Indicator',
        prompt: 'Create a <progress value="75" max="100"> inside your document with <!DOCTYPE html>.',
        starterCode: `<!DOCTYPE html>
<html>
  <body>
    <!-- Add progress bar -->
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <body>
    <progress value="75" max="100">75%</progress>
  </body>
</html>`,
        hint: 'Write <progress value="75" max="100">75%</progress>.',
        rawMustInclude: [{ pattern: '<!doctype\\s+html>', message: 'Include <!DOCTYPE html>.' }],
        checks: [
          { selector: 'progress[value="75"][max="100"]', minCount: 1, message: 'Add <progress value="75" max="100">.' },
        ],
        explanation: '<progress> visualizes completion progress semantically.',
      },
    ],
    quiz: [
      {
        id: 'html-32-q1',
        question: 'Which native HTML5 tag pair creates a zero-JavaScript expandable accordion?',
        options: ['<details> and <summary>', '<accordion> and <title>', '<toggle> and <label>', '<section> and <header>'],
        correctIndex: 0,
        explanation: '<details> paired with <summary> creates an interactive disclosure panel natively.',
      },
      {
        id: 'html-32-q2',
        question: 'What is the simplified HTML5 doctype declaration?',
        options: ['<!DOCTYPE html>', '<!DOCTYPE HTML 5.0>', '<html version="5">', '<?xml version="5.0"?>'],
        correctIndex: 0,
        explanation: 'HTML5 uses the concise, case-insensitive <!DOCTYPE html>.',
      },
      {
        id: 'html-32-q3',
        question: 'Which HTML5 element represents a scalar measurement within a known range (like disk usage)?',
        options: ['<meter>', '<progress>', '<range>', '<gauge>'],
        correctIndex: 0,
        explanation: '<meter> is designed for scalar gauges, whereas <progress> tracks task completion.',
      },
    ],
  },
  {
    number: 33,
    slug: 'html-canvas',
    title: 'HTML Canvas',
    level: 'Advanced',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Creating a bitmap drawing surface with the <canvas> tag',
      'Acquiring a 2D rendering context via getContext("2d")',
      'Drawing rectangles, lines, circles, and text programmatically',
    ],
    introduction:
      'The <canvas> element provides a fast, pixel-based bitmap surface where JavaScript can draw charts, diagrams, 2D games, image filters, and animations at 60 frames per second.',
    detailedExplanation: [
      'On its own, <canvas width="400" height="200"></canvas> is a blank rectangular region. To draw on it, retrieve its 2D context in JavaScript with canvas.getContext("2d").',
      'Because Canvas renders pixels immediately rather than keeping DOM nodes for shapes, it excels at dynamic particle effects, games, and data visualizations with thousands of moving objects.',
    ],
    syntaxTitle: '2D Canvas Setup and Drawing',
    syntaxCode: `<canvas id="art" width="320" height="160"></canvas>
<script>
  const ctx = document.getElementById('art').getContext('2d');
  ctx.fillStyle = '#E34F26';
  ctx.fillRect(20, 20, 120, 80);
</script>`,
    syntaxNotes: [
      'Always set width and height as HTML attributes rather than CSS alone to avoid blurry scaling.',
      'Include fallback text inside <canvas>...</canvas> for assistive readers or legacy browsers.',
      'Use ctx.beginPath() before drawing independent arcs or lines.',
    ],
    examples: [
      {
        title: 'Geometric Shapes on Canvas',
        description: 'Draw a navy rectangle, orange circle, and crisp label.',
        code: `<canvas id="shapes" width="360" height="150" style="border:1px solid #cbd5e1; border-radius:8px;">Canvas unsupported</canvas>
<script>
  const ctx = document.getElementById('shapes').getContext('2d');
  ctx.fillStyle = '#10243A';
  ctx.fillRect(20, 25, 110, 90);
  ctx.beginPath();
  ctx.arc(210, 70, 45, 0, Math.PI * 2);
  ctx.fillStyle = '#E34F26';
  ctx.fill();
  ctx.fillStyle = '#10243A';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('HTML5 Canvas', 20, 138);
</script>`,
        explanation: 'fillRect draws rectangles directly; arc() followed by fill() draws circles.',
      },
      {
        title: 'Linear Gradient Banner',
        description: 'Create smooth color blends across a canvas rectangle.',
        code: `<canvas id="grad" width="320" height="90"></canvas>
<script>
  const c = document.getElementById('grad').getContext('2d');
  const g = c.createLinearGradient(0, 0, 320, 0);
  g.addColorStop(0, '#10243A');
  g.addColorStop(1, '#E34F26');
  c.fillStyle = g;
  c.fillRect(0, 0, 320, 90);
</script>`,
        explanation: 'createLinearGradient interpolates colors smoothly across coordinates.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 2D Canvas Drawing</h2>
    <canvas id="board" width="400" height="180" style="border: 1px solid #cbd5e1; border-radius: 10px; background: #F8FAFC;">
      Your browser does not support HTML5 Canvas.
    </canvas>
    <script>
      const canvas = document.getElementById('board');
      const ctx = canvas.getContext('2d');

      // Navy bar
      ctx.fillStyle = '#10243A';
      ctx.fillRect(24, 30, 140, 100);

      // HTML5 Orange circle
      ctx.beginPath();
      ctx.arc(250, 80, 48, 0, Math.PI * 2);
      ctx.fillStyle = '#E34F26';
      ctx.fill();

      // Label
      ctx.fillStyle = '#10243A';
      ctx.font = 'bold 16px sans-serif';
      ctx.fillText('2D Rendering Context Ready', 24, 158);
    </script>
  </body>
</html>`,
    editorExplanation:
      'JavaScript grabs the 2D drawing context from #board and renders a rectangle, circle, and text directly onto the bitmap.',
    exercises: [
      {
        id: 'html-33-ex-1',
        title: 'Create a Sized Canvas Element',
        prompt: 'Add a <canvas id="myCanvas" width="300" height="150"> with fallback text inside it.',
        starterCode: `<!-- Add canvas element with id, width, height, and fallback text -->`,
        solutionCode: `<canvas id="myCanvas" width="300" height="150">
  Canvas is not supported in this browser.
</canvas>`,
        hint: 'Set id="myCanvas", width="300", height="150", and write text between <canvas>...</canvas>.',
        checks: [
          { selector: 'canvas#myCanvas[width="300"][height="150"]', minCount: 1, message: 'Add <canvas id="myCanvas" width="300" height="150">.' },
        ],
        explanation: 'Setting width and height attributes defines the exact coordinate grid in pixels.',
      },
      {
        id: 'html-33-ex-2',
        title: 'Draw a Rectangle with 2D Context',
        prompt: 'Include a <canvas id="boxCanvas" width="200" height="120"> and a <script> calling getContext("2d") and fillRect.',
        starterCode: `<canvas id="boxCanvas" width="200" height="120"></canvas>
<script>
  // Draw rectangle with fillRect
</script>`,
        solutionCode: `<canvas id="boxCanvas" width="200" height="120"></canvas>
<script>
  const ctx = document.getElementById('boxCanvas').getContext('2d');
  ctx.fillStyle = '#E34F26';
  ctx.fillRect(10, 10, 100, 60);
</script>`,
        hint: 'Call .getContext("2d") and ctx.fillRect(...) inside <script>.',
        rawMustInclude: [
          { pattern: 'getContext\\([\'"]2d[\'"]\\)', message: 'Call getContext("2d") inside your script.' },
          { pattern: 'fillRect\\s*\\(', message: 'Draw a rectangle using fillRect(...).' },
        ],
        checks: [
          { selector: 'canvas#boxCanvas', minCount: 1, message: 'Keep <canvas id="boxCanvas">.' },
        ],
        explanation: 'getContext("2d") unlocks the 2D drawing API on the canvas element.',
      },
    ],
    quiz: [
      {
        id: 'html-33-q1',
        question: 'Which method retrieves the 2D drawing API for an HTML <canvas>?',
        options: ['getContext("2d")', 'getCanvas("2d")', 'draw("2d")', 'createContext()'],
        correctIndex: 0,
        explanation: 'canvas.getContext("2d") returns the CanvasRenderingContext2D object.',
      },
      {
        id: 'html-33-q2',
        question: 'Why should <canvas> dimensions be set via width/height attributes instead of CSS alone?',
        options: [
          'CSS stretches the bitmap coordinates and makes drawings look blurry',
          'Canvas refuses to render without CSS',
          'HTML attributes add drop shadows',
          'CSS hides the fallback text',
        ],
        correctIndex: 0,
        explanation: 'HTML width and height control the internal pixel resolution of the canvas.',
      },
      {
        id: 'html-33-q3',
        question: 'Which canvas method draws a solid filled rectangle?',
        options: ['fillRect()', 'drawBox()', 'strokeCircle()', 'rectFill()'],
        correctIndex: 0,
        explanation: 'ctx.fillRect(x, y, width, height) paints a filled rectangle.',
      },
    ],
  },
  {
    number: 34,
    slug: 'html-svg',
    title: 'HTML SVG',
    level: 'Advanced',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Scalable Vector Graphics (<svg>) and why vectors never pixelate on zoom',
      'Core SVG shape primitives: <rect>, <circle>, <line>, <polygon>, and <text>',
      'Using viewBox for responsive scaling across screens',
    ],
    introduction:
      'SVG (Scalable Vector Graphics) defines crisp two-dimensional shapes, icons, and illustrations directly inside HTML using XML elements. Unlike raster images, SVGs stay razor-sharp at any screen density or zoom level.',
    detailedExplanation: [
      'Every shape inside an <svg> is a real DOM node—meaning you can style it with CSS, attach hover effects, animate strokes, and add accessibility labels like role="img" and <title>.',
      'Setting a viewBox="0 0 width height" lets the vector coordinate system scale effortlessly inside responsive containers.',
    ],
    syntaxTitle: 'Inline SVG Primitives',
    syntaxCode: `<svg width="200" height="120" viewBox="0 0 200 120" role="img" aria-label="Geometric badge">
  <rect x="10" y="10" width="180" height="100" rx="14" fill="#10243A" />
  <circle cx="65" cy="60" r="28" fill="#E34F26" />
  <text x="108" y="66" fill="#FFFFFF" font-family="sans-serif" font-size="18" font-weight="bold">SVG</text>
</svg>`,
    syntaxNotes: [
      'cx and cy center a <circle>; x and y position the top-left corner of a <rect>.',
      'rx and ry round rectangle corners.',
      'SVGs are DOM elements, so CSS hover and click listeners work directly on shapes.',
    ],
    examples: [
      {
        title: 'Custom SVG Brand Shield',
        description: 'Build a vector badge using <polygon> and <text>.',
        code: `<svg width="100" height="110" viewBox="0 0 32 35" aria-label="HTML5 Badge">
  <path d="M5 3L7 25.6L16 29L25 25.6L27 3H5Z" fill="#E34F26"/>
  <text x="16" y="19" text-anchor="middle" fill="#FFF" font-family="sans-serif" font-size="9" font-weight="bold">HTML</text>
</svg>`,
        explanation: 'A tiny 32×35 vector shield scales cleanly to billboard size with zero blur.',
      },
      {
        title: 'Simple SVG Bar Chart',
        description: 'Combine <rect> bars with <line> axes.',
        code: `<svg width="240" height="120" viewBox="0 0 240 120" style="font-family:sans-serif;">
  <line x1="20" y1="100" x2="220" y2="100" stroke="#94A3B8" stroke-width="2" />
  <rect x="40" y="50" width="35" height="50" fill="#0878E8" rx="4" />
  <rect x="95" y="25" width="35" height="75" fill="#E34F26" rx="4" />
  <rect x="150" y="40" width="35" height="60" fill="#19C37D" rx="4" />
</svg>`,
        explanation: 'SVG coordinates start at (0, 0) in the top-left corner.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Scalable Vector Graphics (&lt;svg&gt;)</h2>
    <svg width="340" height="150" viewBox="0 0 340 150" role="img" aria-label="SVG geometry showcase" style="border: 1px solid #cbd5e1; border-radius: 10px; background: #F8FAFC;">
      <rect x="20" y="25" width="90" height="90" rx="12" fill="#10243A" />
      <circle cx="170" cy="70" r="45" fill="#E34F26" />
      <polygon points="275,25 320,115 230,115" fill="#19C37D" />
      <text x="170" y="140" text-anchor="middle" fill="#475569" font-size="13" font-weight="600">Crisp at every zoom level</text>
    </svg>
  </body>
</html>`,
    editorExplanation:
      'Rectangles, circles, polygons, and text inside <svg> render as resolution-independent vectors directly in the DOM.',
    exercises: [
      {
        id: 'html-34-ex-1',
        title: 'Draw an SVG Circle and Rectangle',
        prompt: 'Create an <svg width="220" height="120"> containing at least one <rect> and one <circle>.',
        starterCode: `<!-- Create SVG with rect and circle -->`,
        solutionCode: `<svg width="220" height="120" viewBox="0 0 220 120">
  <rect x="10" y="10" width="80" height="80" fill="#10243A" />
  <circle cx="155" cy="55" r="40" fill="#E34F26" />
</svg>`,
        hint: 'Place both <rect> and <circle> inside <svg width="220" height="120">.',
        checks: [
          { selector: 'svg rect', minCount: 1, message: 'Add a <rect> inside <svg>.' },
          { selector: 'svg circle', minCount: 1, message: 'Add a <circle> inside <svg>.' },
        ],
        explanation: '<rect> and <circle> are fundamental vector shape primitives.',
      },
      {
        id: 'html-34-ex-2',
        title: 'Create a Responsive ViewBox SVG with Text',
        prompt: 'Build an <svg viewBox="0 0 200 100"> containing a <polygon> and a <text> element.',
        starterCode: `<!-- Add SVG with viewBox, polygon, and text -->`,
        solutionCode: `<svg viewBox="0 0 200 100" width="200" height="100">
  <polygon points="100,10 140,80 60,80" fill="#E34F26" />
  <text x="100" y="96" text-anchor="middle">HTML5</text>
</svg>`,
        hint: 'Include viewBox="0 0 200 100" on <svg> and add <polygon> + <text>.',
        checks: [
          { selector: 'svg[viewBox]', minCount: 1, message: 'Set a viewBox attribute on <svg>.' },
          { selector: 'svg polygon', minCount: 1, message: 'Add a <polygon> inside <svg>.' },
          { selector: 'svg text', minCount: 1, message: 'Add a <text> element inside <svg>.' },
        ],
        explanation: 'viewBox lets SVG artwork scale cleanly inside any container width.',
      },
    ],
    quiz: [
      {
        id: 'html-34-q1',
        question: 'Why do <svg> graphics remain sharp at any zoom level?',
        options: [
          'They describe mathematical vector paths rather than fixed pixel grids',
          'They automatically convert into 4K PNGs',
          'They disable browser zooming',
          'They require a GPU shader file',
        ],
        correctIndex: 0,
        explanation: 'Vectors re-rasterize cleanly at the exact resolution of any screen or zoom factor.',
      },
      {
        id: 'html-34-q2',
        question: 'Which attributes set the center coordinates of an SVG <circle>?',
        options: ['cx and cy', 'x and y', 'left and top', 'rx and ry'],
        correctIndex: 0,
        explanation: 'cx and cy set the center of a <circle>, while r sets its radius.',
      },
      {
        id: 'html-34-q3',
        question: 'Which attribute defines the internal coordinate space for scaling an SVG?',
        options: ['viewBox', 'aspect', 'coords', 'scaleBox'],
        correctIndex: 0,
        explanation: 'viewBox="min-x min-y width height" controls how the SVG scales to fit its viewport.',
      },
    ],
  },
  {
    number: 35,
    slug: 'html-graphics',
    title: 'HTML Graphics',
    level: 'Advanced',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Choosing strategically between SVG (vector) and Canvas (pixel bitmap)',
      'Performance, accessibility, and DOM trade-offs between graphics technologies',
      'Combining CSS styling with SVG icons and Canvas animations',
    ],
    introduction:
      'HTML5 gives web developers two complementary graphics engines: SVG for crisp, interactive vector illustrations and Canvas for high-speed pixel rendering. Knowing when to pick each keeps apps fast and accessible.',
    detailedExplanation: [
      'Pick SVG for logos, UI icons, interactive maps, and responsive charts where crisp edges, CSS styling, and screen-reader labels matter. Each SVG shape lives in the DOM tree.',
      'Pick Canvas for real-time 2D games, physics simulations, image pixel manipulation, and massive particle animations where updating thousands of DOM nodes would slow down the browser.',
    ],
    syntaxTitle: 'SVG vs Canvas Side-by-Side',
    syntaxCode: `<!-- Vector icon (scales infinitely, DOM-accessible) -->
<svg width="64" height="64" viewBox="0 0 64 64" role="img" aria-label="Sun vector">
  <circle cx="32" cy="32" r="20" fill="#F59E0B" />
</svg>

<!-- Bitmap surface (pixel manipulation & fast animation) -->
<canvas id="pixelChart" width="160" height="64"></canvas>`,
    syntaxNotes: [
      'SVG = retained mode (shapes stay in the DOM); Canvas = immediate mode (draw pixels frame by frame).',
      'Canvas loses sharpness when zoomed unless scaled for window.devicePixelRatio.',
      'You can layer HTML text or SVG overlays cleanly on top of a Canvas background.',
    ],
    examples: [
      {
        title: 'Animated Canvas Wave',
        description: 'Use requestAnimationFrame on Canvas for smooth 60fps motion.',
        code: `<canvas id="wave" width="320" height="90" style="border:1px solid #cbd5e1; border-radius:8px;"></canvas>
<script>
  const c = document.getElementById('wave').getContext('2d');
  let t = 0;
  function draw() {
    c.clearRect(0, 0, 320, 90);
    c.fillStyle = '#0878E8';
    for (let i = 0; i < 16; i++) {
      const h = 24 + Math.sin(t + i * 0.45) * 18;
      c.fillRect(10 + i * 19, 80 - h, 12, h);
    }
    t += 0.08;
    requestAnimationFrame(draw);
  }
  draw();
</script>`,
        explanation: 'Canvas clears and repaints each animation frame without creating DOM nodes.',
      },
      {
        title: 'Interactive SVG Button Icon',
        description: 'Style an SVG directly with CSS hover transitions.',
        code: `<style>
  .star-btn svg { transition: transform 0.2s; }
  .star-btn:hover svg { transform: scale(1.2); }
</style>
<button class="star-btn" type="button" style="display:inline-flex; align-items:center; gap:8px; padding:8px 14px;">
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#E34F26"><polygon points="12,2 15,9 22,9 16.5,14 18.5,21 12,17 5.5,21 7.5,14 2,9 9,9"/></svg>
  Favorite Lesson
</button>`,
        explanation: 'Inline SVGs inherit CSS rules and transitions effortlessly.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">SVG vs Canvas Comparison</h2>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px;">
        <strong>SVG (Vector DOM)</strong>
        <div style="margin-top: 10px;">
          <svg width="100%" height="90" viewBox="0 0 180 90">
            <rect width="180" height="90" rx="8" fill="#10243A" />
            <circle cx="50" cy="45" r="24" fill="#E34F26" />
            <text x="90" y="50" fill="white" font-size="14" font-weight="bold">Vector UI</text>
          </svg>
        </div>
      </div>
      <div style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 10px;">
        <strong>Canvas (60fps Pixels)</strong>
        <div style="margin-top: 10px;">
          <canvas id="pulse" width="180" height="90" style="width: 100%; border-radius: 8px; background: #F4F6FA;"></canvas>
        </div>
      </div>
    </div>
    <script>
      const ctx = document.getElementById('pulse').getContext('2d');
      let step = 0;
      function tick() {
        ctx.clearRect(0, 0, 180, 90);
        const r = 16 + Math.sin(step) * 8;
        ctx.beginPath();
        ctx.arc(90, 45, r, 0, Math.PI * 2);
        ctx.fillStyle = '#0878E8';
        ctx.fill();
        step += 0.08;
        requestAnimationFrame(tick);
      }
      tick();
    </script>
  </body>
</html>`,
    editorExplanation:
      'Left: a scalable SVG badge in the DOM. Right: an animated blue pulse rendered frame by frame on Canvas.',
    exercises: [
      {
        id: 'html-35-ex-1',
        title: 'Create Both Graphics Containers',
        prompt: 'Add an <svg role="img" aria-label="..."> containing a <circle> AND a <canvas id="scene" width="200" height="100">.',
        starterCode: `<!-- Add both an accessible SVG and a Canvas -->`,
        solutionCode: `<svg width="100" height="100" viewBox="0 0 100 100" role="img" aria-label="Orange sun icon">
  <circle cx="50" cy="50" r="35" fill="#E34F26" />
</svg>
<canvas id="scene" width="200" height="100">2D Graphics Canvas</canvas>`,
        hint: 'Include both <svg role="img" aria-label="..."><circle .../></svg> and <canvas id="scene" width="200" height="100">.',
        checks: [
          { selector: 'svg[role="img"][aria-label] circle', minCount: 1, message: 'Add an accessible <svg role="img" aria-label="..."> with a <circle>.' },
          { selector: 'canvas#scene[width="200"][height="100"]', minCount: 1, message: 'Add <canvas id="scene" width="200" height="100">.' },
        ],
        explanation: 'Combining SVG for crisp icons and Canvas for animations gives the best of both worlds.',
      },
      {
        id: 'html-35-ex-2',
        title: 'Build an Accessible SVG Graphic',
        prompt: 'Write an <svg> containing a <title> element and at least two shape elements (<rect> or <circle> or <line>).',
        starterCode: `<svg width="160" height="80" viewBox="0 0 160 80">
  <!-- Add title and two shapes -->
</svg>`,
        solutionCode: `<svg width="160" height="80" viewBox="0 0 160 80">
  <title>Progress Bar Graphic</title>
  <rect x="10" y="25" width="140" height="30" rx="6" fill="#E2E8F0" />
  <rect x="10" y="25" width="100" height="30" rx="6" fill="#19C37D" />
</svg>`,
        hint: 'Add <title>...</title> and two <rect> shapes inside <svg>.',
        checks: [
          { selector: 'svg title', minCount: 1, message: 'Include a <title> element inside <svg>.' },
          { selector: 'svg rect, svg circle, svg line', minCount: 2, message: 'Include at least 2 SVG shapes.' },
        ],
        explanation: 'Adding <title> inside <svg> provides built-in accessible naming and hover tooltips.',
      },
    ],
    quiz: [
      {
        id: 'html-35-q1',
        question: 'Which graphics technology is better suited for high-speed 2D games with thousands of moving particles?',
        options: ['HTML5 Canvas', 'SVG', 'Tables', 'CSS Borders'],
        correctIndex: 0,
        explanation: 'Canvas draws pixels directly without managing thousands of DOM elements.',
      },
      {
        id: 'html-35-q2',
        question: 'Which graphics format keeps each drawn shape as an inspectable, CSS-styleable DOM element?',
        options: ['SVG', 'Canvas', 'JPEG', 'WebP'],
        correctIndex: 0,
        explanation: 'SVG uses retained-mode DOM nodes that CSS and screen readers can target directly.',
      },
      {
        id: 'html-35-q3',
        question: 'Which browser loop schedules smooth 60fps Canvas animations?',
        options: ['requestAnimationFrame()', 'setInterval(0)', 'while(true)', 'window.animate()'],
        correctIndex: 0,
        explanation: 'requestAnimationFrame synchronizes Canvas redraws with display refresh cycles.',
      },
    ],
  },
  {
    number: 36,
    slug: 'html-geolocation',
    title: 'HTML Geolocation',
    level: 'Advanced',
    topicCategory: 'HTML5 APIs',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'How navigator.geolocation requests user coordinates with explicit permission',
      'Using getCurrentPosition() with success and error callbacks',
      'HTTPS and privacy considerations around location APIs',
    ],
    introduction:
      'The HTML5 Geolocation API allows websites to request a visitor’s approximate latitude and longitude—powering store locators, weather apps, and turn-by-turn navigation—strictly after the user grants permission.',
    detailedExplanation: [
      'Because location data is sensitive, browsers prompt the user for consent and only allow geolocation on secure HTTPS origins (or localhost). Always verify "geolocation" in navigator before calling it.',
      'Pass both a success callback (receiving position.coords.latitude and position.coords.longitude) and an error callback so your UI handles denied permissions or timeouts gracefully.',
    ],
    syntaxTitle: 'Geolocation Feature Detection & Call',
    syntaxCode: `<button type="button" onclick="findLocation()">Check Location</button>
<p id="geo-out"></p>
<script>
  function findLocation() {
    const out = document.getElementById('geo-out');
    if (!('geolocation' in navigator)) {
      out.textContent = 'Geolocation is unavailable.';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        out.textContent = pos.coords.latitude.toFixed(4) + ', ' + pos.coords.longitude.toFixed(4);
      },
      (err) => {
        out.textContent = 'Location permission declined or blocked: ' + err.message;
      }
    );
  }
</script>`,
    syntaxNotes: [
      'Never request geolocation automatically on page load—trigger it from a clear user button click.',
      'Always provide an error callback to handle PermissionDenied or sandbox restrictions.',
      'watchPosition() streams continuous updates for live movement tracking.',
    ],
    examples: [
      {
        title: 'Safe Geolocation Trigger Button',
        description: 'Feature-check navigator.geolocation and handle errors cleanly.',
        code: `<button type="button" onclick="locate()" style="padding:8px 14px; background:#0878E8; color:white; border:none; border-radius:6px; cursor:pointer;">Get Coordinates</button>
<p id="loc" style="font-family:sans-serif; font-size:14px;">Click to request location.</p>
<script>
  function locate() {
    const el = document.getElementById('loc');
    if (!navigator.geolocation) {
      el.textContent = 'API unsupported';
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => el.textContent = 'Lat: ' + p.coords.latitude.toFixed(3) + ', Lng: ' + p.coords.longitude.toFixed(3),
      (e) => el.textContent = 'Blocked or denied (' + e.message + ')'
    );
  }
</script>`,
        explanation: 'Both success and denied/sandboxed paths update the UI clearly.',
      },
      {
        title: 'High-Accuracy Options Object',
        description: 'Configure timeout and maximumAge options.',
        code: `<script>
  const geoOptions = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximumAge: 0
  };
  // Pass as 3rd argument: navigator.geolocation.getCurrentPosition(ok, err, geoOptions);
</script>
<p>Configured GeolocationOptions with 5-second timeout.</p>`,
        explanation: 'timeout prevents callbacks from hanging indefinitely when GPS signal is weak.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Geolocation API</h2>
    <p>Click the button below to test feature detection and location permission handling:</p>
    <button type="button" onclick="checkGeo()" style="padding: 10px 16px; background: #E34F26; color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer;">
      Request My Location
    </button>
    <p id="geoStatus" style="margin-top: 14px; padding: 12px; background: #F4F6FA; border-radius: 8px; font-size: 14px;">
      Waiting for user action...
    </p>
    <script>
      function checkGeo() {
        const out = document.getElementById('geoStatus');
        if (!('geolocation' in navigator)) {
          out.textContent = 'Geolocation is not supported in this browser.';
          return;
        }
        out.textContent = 'Requesting permission...';
        try {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              out.textContent = 'Latitude: ' + pos.coords.latitude.toFixed(4) + ' | Longitude: ' + pos.coords.longitude.toFixed(4);
            },
            (err) => {
              out.textContent = 'Location unavailable in sandbox or permission denied: ' + err.message;
            },
            { timeout: 4000 }
          );
        } catch (err) {
          out.textContent = 'Sandboxed preview restricts geolocation access: ' + err.message;
        }
      }
    </script>
  </body>
</html>`,
    editorExplanation:
      'Notice the defensive check ("geolocation" in navigator), error callback, and try/catch so sandboxed iframes report a clean status message without throwing errors.',
    exercises: [
      {
        id: 'html-36-ex-1',
        title: 'Build a Geolocation Trigger UI',
        prompt: 'Create a <button type="button"> and an output <p id="coords"> paired with a <script> referencing navigator.geolocation.',
        starterCode: `<!-- Add button, output paragraph, and geolocation script -->`,
        solutionCode: `<button type="button" onclick="getLoc()">Find Me</button>
<p id="coords"></p>
<script>
  function getLoc() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => { document.getElementById('coords').textContent = pos.coords.latitude; },
        (err) => { document.getElementById('coords').textContent = err.message; }
      );
    }
  }
</script>`,
        hint: 'Include <button type="button">, <p id="coords">, and navigator.geolocation.getCurrentPosition inside <script>.',
        rawMustInclude: [
          { pattern: 'navigator\\.geolocation', message: 'Reference navigator.geolocation in your script.' },
          { pattern: 'getCurrentPosition', message: 'Call getCurrentPosition in your script.' },
        ],
        checks: [
          { selector: 'button[type="button"]', minCount: 1, message: 'Add a <button type="button">.' },
          { selector: 'p#coords', minCount: 1, message: 'Add a <p id="coords"> output element.' },
        ],
        explanation: 'Triggering geolocation from a button click follows browser privacy best practices.',
      },
      {
        id: 'html-36-ex-2',
        title: 'Handle Success and Error Callbacks',
        prompt: 'Write a <script> with a function that checks ("geolocation" in navigator) and passes both success and error callbacks to getCurrentPosition.',
        starterCode: `<div id="geo-msg"></div>
<script>
  // Feature check and handle both callbacks
</script>`,
        solutionCode: `<div id="geo-msg"></div>
<script>
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (pos) => console.log(pos.coords.latitude),
      (err) => console.log(err.message)
    );
  }
</script>`,
        hint: 'Pass two functions to getCurrentPosition(onSuccess, onError).',
        rawMustInclude: [
          { pattern: 'getCurrentPosition\\s*\\(', message: 'Call getCurrentPosition.' },
          { pattern: 'geolocation', message: 'Check for geolocation support.' },
        ],
        checks: [
          { selector: 'div#geo-msg', minCount: 1, message: 'Keep <div id="geo-msg">.' },
        ],
        explanation: 'Providing an error callback ensures users get helpful feedback if location is denied.',
      },
    ],
    quiz: [
      {
        id: 'html-36-q1',
        question: 'Which property exposes the HTML5 Geolocation API?',
        options: ['navigator.geolocation', 'window.gps', 'document.location', 'screen.coords'],
        correctIndex: 0,
        explanation: 'navigator.geolocation provides getCurrentPosition() and watchPosition().',
      },
      {
        id: 'html-36-q2',
        question: 'Why does Geolocation require HTTPS and user permission?',
        options: [
          'To protect user physical privacy and prevent unauthorized tracking',
          'Because HTTP cannot send floating-point numbers',
          'To charge a licensing fee',
          'Because CSS blocks GPS on HTTP',
        ],
        correctIndex: 0,
        explanation: 'Browsers treat precise location as sensitive personal data requiring secure origins and explicit consent.',
      },
      {
        id: 'html-36-q3',
        question: 'Which method retrieves the user’s position once rather than streaming updates?',
        options: ['getCurrentPosition()', 'watchPosition()', 'fetchLocation()', 'locateOnce()'],
        correctIndex: 0,
        explanation: 'getCurrentPosition() returns a single position snapshot; watchPosition() monitors continuous movement.',
      },
    ],
  },
  {
    number: 37,
    slug: 'html-drag-and-drop',
    title: 'HTML Drag and Drop',
    level: 'Advanced',
    topicCategory: 'HTML5 APIs',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Making any element draggable with draggable="true"',
      'Handling dragstart, dragover, and drop events with dataTransfer',
      'Why event.preventDefault() inside dragover is mandatory for drops to work',
    ],
    introduction:
      'The native HTML5 Drag and Drop API lets users grab elements—like task cards, file items, or puzzle pieces—and drop them into designated target zones without heavy external libraries.',
    detailedExplanation: [
      'Start by adding draggable="true" to the item you want to move and listening to ondragstart to store its ID using event.dataTransfer.setData("text/plain", id).',
      'By default, elements do not allow dropping onto them. You MUST call event.preventDefault() inside the target zone’s ondragover handler before ondrop will fire and move the dragged element.',
    ],
    syntaxTitle: 'Draggable Element + Drop Zone Pattern',
    syntaxCode: `<div id="card" draggable="true" ondragstart="event.dataTransfer.setData('text/plain', this.id)">
  Drag Me
</div>

<div id="dropzone"
     ondragover="event.preventDefault()"
     ondrop="event.preventDefault(); const id = event.dataTransfer.getData('text/plain'); this.appendChild(document.getElementById(id));">
  Drop Here
</div>`,
    syntaxNotes: [
      'draggable="true" enables dragging on non-link, non-image elements.',
      'Forgetting event.preventDefault() in ondragover silently prevents drop events from firing.',
      'Always provide keyboard or button alternatives alongside drag-and-drop for accessibility.',
    ],
    examples: [
      {
        title: 'Task Board Column Transfer',
        description: 'Move a task pill between To Do and Done drop zones.',
        code: `<div style="display:flex; gap:16px; font-family:sans-serif;">
  <div ondragover="event.preventDefault()" ondrop="dropCard(event, this)" style="flex:1; min-height:90px; padding:12px; border:2px dashed #94A3B8; border-radius:8px;">
    <strong>To Do</strong>
    <div id="task1" draggable="true" ondragstart="event.dataTransfer.setData('text/plain', this.id)" style="margin-top:8px; padding:8px; background:#E34F26; color:white; border-radius:6px; cursor:grab;">Learn Drag API</div>
  </div>
  <div ondragover="event.preventDefault()" ondrop="dropCard(event, this)" style="flex:1; min-height:90px; padding:12px; border:2px dashed #19C37D; border-radius:8px;">
    <strong>Done</strong>
  </div>
</div>
<script>
  function dropCard(ev, zone) {
    ev.preventDefault();
    const el = document.getElementById(ev.dataTransfer.getData('text/plain'));
    if (el) zone.appendChild(el);
  }
</script>`,
        explanation: 'Dragging the orange card into the Done box moves the DOM node cleanly.',
      },
      {
        title: 'Native Draggable Image',
        description: 'Images and links are draggable by default, while divs need draggable="true".',
        code: `<p draggable="true" ondragstart="event.dataTransfer.setData('text/plain', 'Hello')" style="padding:8px; background:#F4F6FA; display:inline-block; cursor:grab;">
  Draggable Paragraph
</p>`,
        explanation: 'Adding cursor: grab visually hints that the item can be dragged.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Drag &amp; Drop Kanban Demo</h2>
    <p>Drag the HTML5 badge into the Completed column:</p>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
      <div ondragover="event.preventDefault()" ondrop="moveItem(event, this)" style="min-height: 110px; padding: 14px; border: 2px dashed #cbd5e1; border-radius: 10px; background: #F8FAFC;">
        <div style="font-weight: 700; margin-bottom: 10px;">Backlog</div>
        <div id="badge" draggable="true" ondragstart="event.dataTransfer.setData('text/plain', this.id)" style="padding: 10px 14px; background: #E34F26; color: white; border-radius: 8px; font-weight: 600; cursor: grab;">
          Build Semantic Nav
        </div>
      </div>
      <div ondragover="event.preventDefault()" ondrop="moveItem(event, this)" style="min-height: 110px; padding: 14px; border: 2px dashed #19C37D; border-radius: 10px; background: #F0FDF4;">
        <div style="font-weight: 700; margin-bottom: 10px; color: #0F5132;">Completed</div>
      </div>
    </div>
    <script>
      function moveItem(ev, target) {
        ev.preventDefault();
        const id = ev.dataTransfer.getData('text/plain');
        const node = document.getElementById(id);
        if (node) target.appendChild(node);
      }
    </script>
  </body>
</html>`,
    editorExplanation:
      'Both columns call event.preventDefault() inside ondragover so the dragged #badge can be transferred cleanly via dataTransfer.',
    exercises: [
      {
        id: 'html-37-ex-1',
        title: 'Make an Element Draggable',
        prompt: 'Create a <div id="dragItem" draggable="true"> with an ondragstart handler.',
        starterCode: `<!-- Add draggable div with ondragstart -->`,
        solutionCode: `<div id="dragItem" draggable="true" ondragstart="event.dataTransfer.setData('text/plain', this.id)">
  Drag this card
</div>`,
        hint: 'Add draggable="true" and ondragstart="..." onto <div id="dragItem">.',
        checks: [
          { selector: 'div#dragItem[draggable="true"][ondragstart]', minCount: 1, message: 'Add <div id="dragItem" draggable="true" ondragstart="...">.' },
        ],
        explanation: 'draggable="true" opts the element into HTML5 drag interactions.',
      },
      {
        id: 'html-37-ex-2',
        title: 'Create a Valid Drop Zone',
        prompt: 'Create a <div id="target"> with both ondragover="event.preventDefault()" and an ondrop handler.',
        starterCode: `<!-- Add drop target div -->`,
        solutionCode: `<div id="target" ondragover="event.preventDefault()" ondrop="event.preventDefault()">
  Drop Zone
</div>`,
        hint: 'Set both ondragover and ondrop attributes on <div id="target">.',
        rawMustInclude: [{ pattern: 'preventDefault\\(\\)', message: 'Call event.preventDefault() in ondragover.' }],
        checks: [
          { selector: 'div#target[ondragover][ondrop]', minCount: 1, message: 'Add ondragover and ondrop attributes to <div id="target">.' },
        ],
        explanation: 'Preventing the default dragover behavior signals the browser that dropping is allowed here.',
      },
    ],
    quiz: [
      {
        id: 'html-37-q1',
        question: 'Which HTML attribute makes a <div> draggable?',
        options: ['draggable="true"', 'drag="on"', 'movable="yes"', 'can-drag'],
        correctIndex: 0,
        explanation: 'draggable="true" explicitly enables dragging for arbitrary HTML elements.',
      },
      {
        id: 'html-37-q2',
        question: 'Why must event.preventDefault() be called inside the ondragover event?',
        options: [
          'Browsers block dropping by default unless dragover cancels the default action',
          'To hide the mouse cursor',
          'To copy text to the clipboard',
          'To delete the dragged element',
        ],
        correctIndex: 0,
        explanation: 'Without preventing default in dragover, the drop event will never fire.',
      },
      {
        id: 'html-37-q3',
        question: 'Which object passes payload data between dragstart and drop?',
        options: ['event.dataTransfer', 'window.dragPayload', 'document.clipboard', 'navigator.drag'],
        correctIndex: 0,
        explanation: 'event.dataTransfer.setData() and getData() transfer dragged identifiers or data.',
      },
    ],
  },
  {
    number: 38,
    slug: 'html-web-storage',
    title: 'HTML Web Storage',
    level: 'Advanced',
    topicCategory: 'HTML5 APIs',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Storing client-side key-value strings with localStorage and sessionStorage',
      'Core methods: setItem(), getItem(), removeItem(), and clear()',
      'Handling sandboxed iframes and JSON serialization safely',
    ],
    introduction:
      'HTML5 Web Storage lets webpages save user preferences, theme settings, or lesson progress right inside the browser—faster and with much higher capacity than traditional cookies.',
    detailedExplanation: [
      'localStorage persists across browser restarts for the same origin, while sessionStorage clears automatically as soon as the browser tab closes. Both store strings only, so objects must be converted with JSON.stringify() and JSON.parse().',
      'Note that restricted environments—such as sandboxed iframes without allow-same-origin or private browsing modes—can throw a SecurityError when accessing window.localStorage. Always wrap storage calls in try/catch with an in-memory fallback.',
    ],
    syntaxTitle: 'Safe Web Storage Read/Write',
    syntaxCode: `try {
  localStorage.setItem('studentName', 'Maya');
  const name = localStorage.getItem('studentName');
  console.log(name);
} catch (err) {
  console.warn('Web Storage restricted in sandbox:', err.message);
}`,
    syntaxNotes: [
      'Never store passwords, tokens, or sensitive secrets in localStorage.',
      'Use JSON.stringify() before saving arrays or objects.',
      'Wrap storage calls in try/catch so sandboxed previews fail gracefully.',
    ],
    examples: [
      {
        title: 'Sandboxed-Safe Theme Preference Saver',
        description: 'Demonstrates localStorage with automatic in-memory fallback.',
        code: `<div style="font-family:sans-serif;">
  <button type="button" onclick="saveNote()">Save Note</button>
  <p id="storageOut">Ready</p>
</div>
<script>
  const memoryFallback = {};
  function saveNote() {
    const out = document.getElementById('storageOut');
    try {
      localStorage.setItem('htmlNote', 'Saved at ' + new Date().toLocaleTimeString());
      out.textContent = 'localStorage: ' + localStorage.getItem('htmlNote');
    } catch (e) {
      memoryFallback.htmlNote = 'Saved in fallback memory';
      out.textContent = 'Sandbox blocked localStorage — used fallback: ' + memoryFallback.htmlNote;
    }
  }
</script>`,
        explanation: 'try/catch guarantees zero uncaught errors even in strict sandboxed iframes.',
      },
      {
        title: 'Storing JSON Objects',
        description: 'Serialize and parse structured student progress.',
        code: `<script>
  const progress = { lesson: 38, completed: true };
  const serialized = JSON.stringify(progress);
  const parsed = JSON.parse(serialized);
  document.write('<p>Serialized JSON: <code>' + serialized + '</code> (Lesson ' + parsed.lesson + ')</p>');
</script>`,
        explanation: 'Web Storage stores strings only, making JSON.stringify essential for structured state.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Web Storage Demo</h2>
    <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
      <input id="pref" type="text" value="Dark Mode" style="padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
      <button type="button" onclick="savePref()" style="padding:8px 14px; background:#E34F26; color:white; border:none; border-radius:6px; cursor:pointer;">Save Preference</button>
    </div>
    <p id="result" style="padding:12px; background:#F4F6FA; border-radius:8px; font-size:14px;">Click Save Preference to test storage.</p>
    <script>
      const mem = {};
      function savePref() {
        const val = document.getElementById('pref').value;
        const out = document.getElementById('result');
        try {
          localStorage.setItem('demoPref', val);
          out.textContent = 'Saved to localStorage: ' + localStorage.getItem('demoPref');
        } catch (err) {
          mem.demoPref = val;
          out.textContent = 'Sandboxed iframe blocked localStorage (' + err.name + '). Stored safely in memory: ' + mem.demoPref;
        }
      }
    </script>
  </body>
</html>`,
    editorExplanation:
      'Click Save Preference: in a normal tab it persists to localStorage, while inside this sandboxed preview iframe the try/catch catches SecurityError cleanly and falls back to memory.',
    exercises: [
      {
        id: 'html-38-ex-1',
        title: 'Save and Read with localStorage',
        prompt: 'Write a <script> inside your HTML that wraps localStorage.setItem and localStorage.getItem inside a try/catch block.',
        starterCode: `<p id="out"></p>
<script>
  // Safely save and read using localStorage inside try/catch
</script>`,
        solutionCode: `<p id="out"></p>
<script>
  try {
    localStorage.setItem('course', 'HTML5');
    document.getElementById('out').textContent = localStorage.getItem('course');
  } catch (err) {
    document.getElementById('out').textContent = 'Storage fallback active';
  }
</script>`,
        hint: 'Use try { localStorage.setItem(...); localStorage.getItem(...); } catch (err) { ... }.',
        rawMustInclude: [
          { pattern: 'localStorage\\.setItem', message: 'Call localStorage.setItem(...) in your script.' },
          { pattern: 'localStorage\\.getItem', message: 'Call localStorage.getItem(...) in your script.' },
        ],
        checks: [{ selector: 'p#out', minCount: 1, message: 'Keep <p id="out">.' }],
        explanation: 'Wrapping Web Storage in try/catch prevents SecurityError crashes in restricted environments.',
      },
      {
        id: 'html-38-ex-2',
        title: 'Use sessionStorage for Tab State',
        prompt: 'Create a <script> that uses sessionStorage.setItem inside try/catch alongside a <button type="button">.',
        starterCode: `<!-- Add button and safe sessionStorage script -->`,
        solutionCode: `<button type="button" onclick="saveTab()">Save Tab State</button>
<script>
  function saveTab() {
    try {
      sessionStorage.setItem('step', '2');
    } catch (e) {}
  }
</script>`,
        hint: 'Use sessionStorage.setItem(...) inside a try/catch block.',
        rawMustInclude: [
          { pattern: 'sessionStorage\\.setItem', message: 'Use sessionStorage.setItem(...) in your script.' },
        ],
        checks: [{ selector: 'button[type="button"]', minCount: 1, message: 'Include a <button type="button">.' }],
        explanation: 'sessionStorage keeps data scoped to a single browser tab session.',
      },
    ],
    quiz: [
      {
        id: 'html-38-q1',
        question: 'What happens to data stored in sessionStorage when the user closes that browser tab?',
        options: [
          'It is automatically cleared',
          'It stays saved forever',
          'It is uploaded to the web server',
          'It turns into a cookie',
        ],
        correctIndex: 0,
        explanation: 'sessionStorage persists only for the lifetime of the browser tab.',
      },
      {
        id: 'html-38-q2',
        question: 'How should JavaScript objects or arrays be stored in localStorage?',
        options: [
          'Convert them with JSON.stringify() before saving',
          'Pass the raw object directly without conversion',
          'Store them inside CSS variables',
          'Rename the file extension to .json',
        ],
        correctIndex: 0,
        explanation: 'Web Storage keys and values are always strings, so JSON.stringify/parse is required for objects.',
      },
      {
        id: 'html-38-q3',
        question: 'Why should passwords never be stored in localStorage?',
        options: [
          'Any script running on the page can read localStorage (XSS risk)',
          'localStorage only holds numbers',
          'localStorage deletes strings after 5 seconds',
          'Browsers block strings longer than 4 letters',
        ],
        correctIndex: 0,
        explanation: 'localStorage is readable by any JavaScript on the origin, making it unsafe for sensitive secrets.',
      },
    ],
  },
  {
    number: 39,
    slug: 'html-web-workers',
    title: 'HTML Web Workers',
    level: 'Advanced',
    topicCategory: 'HTML5 APIs',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Why heavy JavaScript computations freeze the UI on the main thread',
      'Offloading background work with new Worker() and postMessage()',
      'Limitations: Web Workers cannot touch the DOM directly',
    ],
    introduction:
      'Browsers normally run UI rendering and JavaScript on a single main thread. HTML5 Web Workers create background threads so heavy calculations never freeze scrolling, typing, or animations.',
    detailedExplanation: [
      'You launch a worker with new Worker("worker.js") (or a Blob URL in inline demos) and exchange messages asynchronously via worker.postMessage() and worker.onmessage.',
      'Because Web Workers run in an isolated thread, they cannot access window or document directly—instead, they compute results and post them back for the main thread to render into the DOM.',
    ],
    syntaxTitle: 'Main Thread <-> Web Worker Messaging',
    syntaxCode: `// Main script
const worker = new Worker('worker.js');
worker.onmessage = (event) => {
  console.log('Worker computed:', event.data);
};
worker.postMessage(1000000);`,
    syntaxNotes: [
      'Always call worker.terminate() when a background worker is no longer needed.',
      'Workers have no access to document, window, or parent DOM nodes.',
      'Wrap Blob/Worker creation in try/catch for environments with strict CSP or sandbox rules.',
    ],
    examples: [
      {
        title: 'Inline Blob Web Worker Calculation',
        description: 'Sum 1 million numbers in a background thread without blocking clicks.',
        code: `<button type="button" onclick="runWorker()">Compute in Background</button>
<p id="wout">Idle</p>
<script>
  function runWorker() {
    const out = document.getElementById('wout');
    try {
      const code = "onmessage = (e) => { let s = 0; for(let i=1;i<=e.data;i++) s+=i; postMessage(s); };";
      const blob = new Blob([code], { type: 'application/javascript' });
      const w = new Worker(URL.createObjectURL(blob));
      w.onmessage = (e) => { out.textContent = 'Sum result: ' + e.data; w.terminate(); };
      w.onerror = () => { out.textContent = 'Worker blocked by sandbox policy.'; };
      w.postMessage(500000);
    } catch (err) {
      out.textContent = 'Worker unavailable in sandbox: ' + err.message;
    }
  }
</script>`,
        explanation: 'The main thread stays 100% responsive while the worker loops in the background.',
      },
      {
        title: 'Terminating a Worker',
        description: 'Free memory once a background job completes.',
        code: `<script>
  // Inside main script after receiving final message:
  // worker.terminate();
  // Inside worker.js itself:
  // self.close();
</script>
<p>Call <code>worker.terminate()</code> to stop a running worker thread.</p>`,
        explanation: 'Cleaning up unused workers prevents background memory leaks.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Web Worker Thread</h2>
    <button type="button" onclick="startBgTask()" style="padding:10px 16px; background:#10243A; color:white; border:none; border-radius:8px; cursor:pointer; font-weight:600;">
      Run Background Worker
    </button>
    <p id="workerStatus" style="margin-top:12px; padding:12px; background:#F4F6FA; border-radius:8px; font-size:14px;">
      Click the button to offload a 1,000,000-iteration loop.
    </p>
    <script>
      function startBgTask() {
        const out = document.getElementById('workerStatus');
        if (typeof Worker === 'undefined') {
          out.textContent = 'Web Workers are not supported.';
          return;
        }
        try {
          const workerCode = 'self.onmessage = function(e) { let sum = 0; for (let i = 1; i <= e.data; i++) sum += i; self.postMessage(sum); };';
          const url = URL.createObjectURL(new Blob([workerCode], { type: 'application/javascript' }));
          const worker = new Worker(url);
          worker.onmessage = function(ev) {
            out.textContent = 'Worker finished cleanly! Sum(1..1,000,000) = ' + ev.data.toLocaleString();
            worker.terminate();
          };
          worker.onerror = function() {
            out.textContent = 'Sandbox prevented Worker execution; falling back safely.';
          };
          worker.postMessage(1000000);
        } catch (err) {
          out.textContent = 'Worker skipped safely in sandbox: ' + err.message;
        }
      }
    </script>
  </body>
</html>`,
    editorExplanation:
      'Clicking Run Background Worker spawns a background thread via a Blob URL, posts 1,000,000, receives the computed sum, and terminates cleanly.',
    exercises: [
      {
        id: 'html-39-ex-1',
        title: 'Write a Web Worker Setup Script',
        prompt: 'Add a <button type="button"> and a <script> that checks Worker support and uses new Worker(...) + postMessage inside try/catch.',
        starterCode: `<p id="status"></p>
<!-- Add button and Worker script -->`,
        solutionCode: `<p id="status"></p>
<button type="button" onclick="launch()">Start</button>
<script>
  function launch() {
    try {
      const w = new Worker('task.js');
      w.postMessage('start');
    } catch (e) {}
  }
</script>`,
        hint: 'Use new Worker(...) and w.postMessage(...) inside try/catch.',
        rawMustInclude: [
          { pattern: 'new\\s+Worker\\s*\\(', message: 'Instantiate a Worker using new Worker(...).' },
          { pattern: 'postMessage\\s*\\(', message: 'Send data with postMessage(...).' },
        ],
        checks: [
          { selector: 'p#status', minCount: 1, message: 'Keep <p id="status">.' },
          { selector: 'button[type="button"]', minCount: 1, message: 'Add a <button type="button">.' },
        ],
        explanation: 'postMessage sends structured clones of data between threads safely.',
      },
      {
        id: 'html-39-ex-2',
        title: 'Handle Worker Messages and Termination',
        prompt: 'Write a <script> defining an onmessage handler and calling terminate() on a worker.',
        starterCode: `<script>
  // Define onmessage and terminate()
</script>`,
        solutionCode: `<script>
  try {
    const w = new Worker('calc.js');
    w.onmessage = (e) => {
      console.log(e.data);
      w.terminate();
    };
  } catch (e) {}
</script>`,
        hint: 'Assign w.onmessage = ... and call w.terminate().',
        rawMustInclude: [
          { pattern: 'onmessage', message: 'Set an onmessage handler.' },
          { pattern: 'terminate\\s*\\(\\)', message: 'Call terminate() to stop the worker.' },
        ],
        checks: [{ selector: 'script', minCount: 1, message: 'Include a <script> block.' }],
        explanation: 'Calling terminate() immediately stops the background thread and releases resources.',
      },
    ],
    quiz: [
      {
        id: 'html-39-q1',
        question: 'Can a Web Worker manipulate HTML elements directly with document.getElementById()?',
        options: [
          'No, workers cannot access the DOM directly and must send messages back',
          'Yes, workers share full access to document',
          'Only for <canvas> elements',
          'Only inside <footer>',
        ],
        correctIndex: 0,
        explanation: 'Because DOM trees are not thread-safe, Web Workers communicate via postMessage instead.',
      },
      {
        id: 'html-39-q2',
        question: 'Which method sends data from the main page to a Web Worker?',
        options: ['worker.postMessage()', 'worker.send()', 'worker.emit()', 'worker.write()'],
        correctIndex: 0,
        explanation: 'postMessage() handles thread-safe message passing in both directions.',
      },
      {
        id: 'html-39-q3',
        question: 'Which method stops a Web Worker from the main thread?',
        options: ['worker.terminate()', 'worker.stop()', 'worker.kill()', 'worker.exit()'],
        correctIndex: 0,
        explanation: 'worker.terminate() immediately shuts down the worker thread.',
      },
    ],
  },
  {
    number: 40,
    slug: 'html-apis',
    title: 'HTML APIs',
    level: 'Advanced',
    topicCategory: 'HTML5 APIs',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Overview of built-in browser APIs: Clipboard, Fullscreen, History, IntersectionObserver, and Fetch',
      'Feature detection before calling modern browser APIs',
      'Enhancing HTML documents progressively with minimal JavaScript',
    ],
    introduction:
      'Modern HTML5 browsers ship with an entire ecosystem of built-in Web APIs—allowing pages to copy text to the clipboard, animate elements on scroll, manage browser history, and fetch live data without external libraries.',
    detailedExplanation: [
      'Progressive enhancement means your HTML works semantically on its own first, then layers browser APIs on top after checking feature availability (e.g., if (navigator.clipboard) { ... }).',
      'Popular HTML5-era APIs include navigator.clipboard for copying snippets, document.fullscreenElement for theater/editor views, and IntersectionObserver for lazy-loading images or revealing content on scroll.',
    ],
    syntaxTitle: 'Feature-Detected Browser APIs',
    syntaxCode: `<button type="button" id="copyBtn">Copy Snippet</button>
<script>
  document.getElementById('copyBtn').addEventListener('click', async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText('<h1>HTML5 APIs</h1>');
    }
  });
</script>`,
    syntaxNotes: [
      'Always test if an API exists before calling it so older browsers degrade cleanly.',
      'Clipboard write operations require a user gesture like a button click.',
      'IntersectionObserver replaces slow scroll event listeners.',
    ],
    examples: [
      {
        title: 'Online / Offline Network Status API',
        description: 'Read navigator.onLine to check connectivity.',
        code: `<p id="net" style="font-family:sans-serif;"></p>
<script>
  document.getElementById('net').textContent = 'Browser network status: ' + (navigator.onLine ? 'Online' : 'Offline');
</script>`,
        explanation: 'navigator.onLine reports immediate connectivity state.',
      },
      {
        title: 'Clipboard Copy with Graceful Fallback',
        description: 'Attempt navigator.clipboard.writeText safely.',
        code: `<button type="button" onclick="copyText()">Copy HTML Tag</button>
<span id="cmsg" style="font-family:sans-serif; margin-left:8px;"></span>
<script>
  async function copyText() {
    const msg = document.getElementById('cmsg');
    try {
      await navigator.clipboard.writeText('<section></section>');
      msg.textContent = 'Copied!';
    } catch (e) {
      msg.textContent = 'Clipboard blocked in sandboxed preview.';
    }
  }
</script>`,
        explanation: 'try/catch ensures sandbox permission policies never trigger uncaught promises.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Browser Web APIs Explorer</h2>
    <ul style="line-height: 1.8;">
      <li><strong>Network State:</strong> <span id="onlineState"></span></li>
      <li><strong>Clipboard API:</strong> <span id="clipState"></span></li>
      <li><strong>IntersectionObserver:</strong> <span id="ioState"></span></li>
    </ul>
    <script>
      document.getElementById('onlineState').textContent = navigator.onLine ? 'Online' : 'Offline';
      document.getElementById('clipState').textContent = navigator.clipboard ? 'Available' : 'Unavailable';
      document.getElementById('ioState').textContent = 'IntersectionObserver' in window ? 'Supported' : 'Unsupported';
    </script>
  </body>
</html>`,
    editorExplanation:
      'The script performs clean feature detection across navigator.onLine, navigator.clipboard, and IntersectionObserver.',
    exercises: [
      {
        id: 'html-40-ex-1',
        title: 'Feature-Check Clipboard API',
        prompt: 'Write a <button type="button"> and a <script> that checks if (navigator.clipboard) before calling writeText.',
        starterCode: `<button type="button" id="copyBtn">Copy</button>
<script>
  // Feature check navigator.clipboard
</script>`,
        solutionCode: `<button type="button" id="copyBtn">Copy</button>
<script>
  document.getElementById('copyBtn').onclick = async () => {
    if (navigator.clipboard) {
      try { await navigator.clipboard.writeText('HTML5'); } catch (e) {}
    }
  };
</script>`,
        hint: 'Check navigator.clipboard inside an if statement before calling writeText.',
        rawMustInclude: [
          { pattern: 'navigator\\.clipboard', message: 'Check navigator.clipboard in your script.' },
        ],
        checks: [{ selector: 'button#copyBtn[type="button"]', minCount: 1, message: 'Keep <button type="button" id="copyBtn">.' }],
        explanation: 'Feature detection avoids runtime errors on unsupported browsers.',
      },
      {
        id: 'html-40-ex-2',
        title: 'Display Online Status via Navigator',
        prompt: 'Create a <p id="netStatus"> and populate it using navigator.onLine in <script>.',
        starterCode: `<p id="netStatus"></p>
<script>
  // Display navigator.onLine
</script>`,
        solutionCode: `<p id="netStatus"></p>
<script>
  document.getElementById('netStatus').textContent = navigator.onLine ? 'Online' : 'Offline';
</script>`,
        hint: 'Read navigator.onLine and assign textContent on #netStatus.',
        rawMustInclude: [{ pattern: 'navigator\\.onLine', message: 'Use navigator.onLine in your script.' }],
        checks: [{ selector: 'p#netStatus', minCount: 1, message: 'Keep <p id="netStatus">.' }],
        explanation: 'navigator.onLine helps apps warn users when connectivity drops.',
      },
    ],
    quiz: [
      {
        id: 'html-40-q1',
        question: 'What is "feature detection" when working with HTML5 browser APIs?',
        options: [
          'Checking whether a browser supports an API before calling it',
          'Parsing the browser User-Agent string with regex',
          'Forcing users to upgrade their browser',
          'Disabling CSS transitions',
        ],
        correctIndex: 0,
        explanation: 'Feature detection tests the capability directly (e.g., "clipboard" in navigator) rather than guessing by browser name.',
      },
      {
        id: 'html-40-q2',
        question: 'Which API observes when HTML elements enter or leave the visible viewport efficiently?',
        options: ['IntersectionObserver', 'ViewportWatcher', 'ScrollLoop', 'DomSpy'],
        correctIndex: 0,
        explanation: 'IntersectionObserver asynchronously notifies you when elements intersect the viewport.',
      },
      {
        id: 'html-40-q3',
        question: 'Why do clipboard write operations typically require a user click or keypress?',
        options: [
          'To stop background scripts from silently overwriting a user’s clipboard',
          'Because keyboards lack memory',
          'To make fonts bold',
          'To enable HTML validation',
        ],
        correctIndex: 0,
        explanation: 'User activation protects clipboard privacy and prevents spam.',
      },
    ],
  },
  {
    number: 41,
    slug: 'html-accessibility',
    title: 'HTML Accessibility',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'The POUR principles of WCAG web accessibility',
      'Skip links, heading hierarchy, descriptive alt text, and keyboard focusability',
      'When to use native HTML semantics vs ARIA attributes',
    ],
    introduction:
      'Web accessibility (a11y) ensures everyone—including people using screen readers, keyboard-only navigation, or voice controls—can read, understand, and operate your website.',
    detailedExplanation: [
      'The first rule of ARIA is simple: if a native HTML element already has the semantics and keyboard behavior you need (such as <button>, <a href>, or <label>), use it instead of bolting ARIA roles onto a <div>.',
      'Key practices include setting <html lang="en">, maintaining a clean h1 -> h2 -> h3 outline, writing meaningful img alt descriptions, pairing every form control with a <label>, and adding a "Skip to main content" link for keyboard users.',
    ],
    syntaxTitle: 'Accessible Skip Link & Landmark Pattern',
    syntaxCode: `<html lang="en">
  <body>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <header><nav aria-label="Main">...</nav></header>
    <main id="main-content">
      <h1>Accessible Page Title</h1>
      <button type="button" aria-expanded="false">Toggle Menu</button>
    </main>
  </body>
</html>`,
    syntaxNotes: [
      'Never skip heading levels (avoid jumping straight from <h1> to <h4>).',
      'Decorative icons get aria-hidden="true"; meaningful images get concise alt text.',
      'Use aria-label only when an interactive control lacks visible text (e.g., an icon-only button).',
    ],
    examples: [
      {
        title: 'Accessible Icon Button vs Decorative Icon',
        description: 'Label icon-only buttons clearly for screen readers.',
        code: `<button type="button" aria-label="Close notification" style="padding:8px 12px; cursor:pointer;">
  <span aria-hidden="true">✕</span>
</button>`,
        explanation: 'aria-hidden="true" hides the raw symbol while aria-label announces "Close notification".',
      },
      {
        title: 'Live Region Status Announcement',
        description: 'Announce dynamic updates politely via role="status".',
        code: `<div role="status" aria-live="polite" style="padding:10px; background:#F0FDF4; border:1px solid #19C37D; border-radius:6px;">
  3 exercises saved to your progress.
</div>`,
        explanation: 'aria-live="polite" lets screen readers announce updates without interrupting the user.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <a href="#main-area" style="display:inline-block; margin-bottom:12px; color:#0878E8; font-weight:600;">Skip to main content</a>
    <main id="main-area">
      <h1 style="margin-top:0;">HTML Accessibility Checklist</h1>
      <form style="display:grid; gap:10px; max-width:340px;">
        <label for="searchBox" style="font-weight:600;">Search Curriculum</label>
        <input id="searchBox" type="search" placeholder="Try: forms" style="padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
        <button type="button" aria-label="Run accessibility check" onclick="document.getElementById('a11yMsg').textContent='All labels and landmarks verified!'" style="padding:9px 14px; background:#10243A; color:white; border:none; border-radius:6px; cursor:pointer;">
          Verify Status
        </button>
      </form>
      <p id="a11yMsg" role="status" aria-live="polite" style="margin-top:12px; color:#118A56; font-weight:600;"></p>
    </main>
  </body>
</html>`,
    editorExplanation:
      'Every element works together: lang="en", skip link to #main-area, explicit label/input association, native button, and polite live region.',
    exercises: [
      {
        id: 'html-41-ex-1',
        title: 'Create a Skip Link and Main Landmark',
        prompt: 'Add an <a href="#main">Skip to main content</a> link pointing to <main id="main"> containing an <h1>.',
        starterCode: `<!-- Add skip link and main landmark with id="main" -->`,
        solutionCode: `<a href="#main">Skip to main content</a>
<main id="main">
  <h1>Welcome</h1>
</main>`,
        hint: 'Match href="#main" on the <a> to id="main" on <main>.',
        checks: [
          { selector: 'a[href="#main"]', minCount: 1, message: 'Add a skip link <a href="#main">.' },
          { selector: 'main#main h1', minCount: 1, message: 'Add <main id="main"> containing an <h1>.' },
        ],
        explanation: 'Skip links allow keyboard users to bypass repetitive header navigation in one keystroke.',
      },
      {
        id: 'html-41-ex-2',
        title: 'Label an Icon Button and Live Status',
        prompt: 'Create a <button type="button" aria-label="..."> and a <div role="status" aria-live="polite">.',
        starterCode: `<!-- Add accessible icon button and live status region -->`,
        solutionCode: `<button type="button" aria-label="Close dialog">×</button>
<div role="status" aria-live="polite">Ready</div>`,
        hint: 'Add aria-label on <button type="button"> and role="status" aria-live="polite" on <div>.',
        checks: [
          { selector: 'button[type="button"][aria-label]', attr: { name: 'aria-label', nonEmpty: true }, message: 'Add <button type="button" aria-label="...">.' },
          { selector: '[role="status"][aria-live="polite"]', minCount: 1, message: 'Add an element with role="status" and aria-live="polite".' },
        ],
        explanation: 'aria-label names icon-only controls and aria-live announces dynamic UI feedback.',
      },
    ],
    quiz: [
      {
        id: 'html-41-q1',
        question: 'What is the First Rule of ARIA?',
        options: [
          'Use native semantic HTML elements instead of ARIA whenever a native element exists',
          'Put role="button" on every <div>',
          'Always hide headings from screen readers',
          'Avoid using <label> tags',
        ],
        correctIndex: 0,
        explanation: 'Native HTML (<button>, <a>, <main>) includes built-in keyboard and accessibility support.',
      },
      {
        id: 'html-41-q2',
        question: 'Why should <html lang="en"> always be set?',
        options: [
          'Screen readers use it to choose the right pronunciation voice and rules',
          'It translates the webpage automatically',
          'It enables HTTPS encryption',
          'It adds CSS margins',
        ],
        correctIndex: 0,
        explanation: 'lang tells assistive technologies and spellcheckers the primary language of the document.',
      },
      {
        id: 'html-41-q3',
        question: 'What attribute hides a purely decorative icon from screen readers?',
        options: ['aria-hidden="true"', 'alt="icon"', 'role="hide"', 'hidden="screen"'],
        correctIndex: 0,
        explanation: 'aria-hidden="true" removes decorative graphics from the accessibility tree.',
      },
    ],
  },
  {
    number: 42,
    slug: 'html-seo-basics',
    title: 'HTML SEO Basics',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'How search engines crawl and index HTML structure',
      'Writing unique <title> tags, meta descriptions, and canonical links',
      'Using clean heading hierarchy, semantic landmarks, and descriptive anchor text',
    ],
    introduction:
      'Search Engine Optimization (SEO) starts with well-structured HTML. Clean titles, accurate meta descriptions, semantic headings, and descriptive link text help search crawlers understand and rank your pages accurately.',
    detailedExplanation: [
      'Search crawlers inspect <title> and <meta name="description"> inside <head> to generate search result snippets, while scanning a single clear <h1> and logical <h2>/<h3> subheadings to map page topics.',
      'Additionally, <link rel="canonical" href="..."> prevents duplicate-content confusion when the same page can be reached via multiple URLs, and descriptive link phrases ("Learn HTML Forms") outperform vague text ("Click here").',
    ],
    syntaxTitle: 'SEO-Friendly Document Head & Body',
    syntaxCode: `<head>
  <title>HTML Forms Tutorial – Learn HTML School</title>
  <meta name="description" content="Master HTML5 forms, inputs, validation attributes, and accessible labels step by step.">
  <link rel="canonical" href="https://example.org/html-forms">
</head>
<body>
  <main>
    <h1>HTML Forms Complete Guide</h1>
    <h2>Form Attributes</h2>
  </main>
</body>`,
    syntaxNotes: [
      'Keep <title> concise (roughly 50–60 characters) and unique per page.',
      'Keep meta description around 140–160 characters summarizing user value.',
      'Include one primary <h1> per page describing the core subject.',
    ],
    examples: [
      {
        title: 'Descriptive vs Vague Anchor Text',
        description: 'Write meaningful link labels for crawlers and readers.',
        code: `<nav style="font-family:sans-serif;">
  <p>Good SEO link: <a href="#html-tables">Read the HTML Tables Guide</a></p>
  <p style="color:#64748B;">Avoid: <a href="#html-tables">Click here</a></p>
</nav>`,
        explanation: 'Search engines use anchor text as a strong signal for what the destination page covers.',
      },
      {
        title: 'Canonical URL & Robots Directive',
        description: 'Guide search engine indexing cleanly.',
        code: `<head>
  <title>HTML5 Semantic Elements</title>
  <meta name="description" content="Learn semantic HTML5 tags including header, main, article, and footer.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://aitoolsgenerate.github.io/learn-python-school/learn-html-school.html">
</head>`,
        explanation: 'Canonical tags consolidate search ranking signals onto one preferred URL.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>HTML SEO Basics – Learn HTML School</title>
    <meta name="description" content="Learn how HTML titles, meta descriptions, canonical links, and heading structure improve search visibility.">
    <link rel="canonical" href="https://aitoolsgenerate.github.io/learn-python-school/learn-html-school.html">
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <main>
      <h1 style="margin-top:0; color:#E34F26;">HTML SEO Foundations</h1>
      <h2>1. Unique Title &amp; Meta Description</h2>
      <p>Search engines display your <code>&lt;title&gt;</code> and <code>description</code> directly in search results.</p>
      <h2>2. Descriptive Links &amp; Alt Text</h2>
      <p>Always give images meaningful <code>alt</code> descriptions and use clear anchor text.</p>
    </main>
  </body>
</html>`,
    editorExplanation:
      'The <head> supplies <title>, meta description, and canonical link while <main> organizes content under one <h1> and structured <h2> subheadings.',
    exercises: [
      {
        id: 'html-42-ex-1',
        title: 'Configure SEO Head Tags',
        prompt: 'Inside <head>, include a <title>, a <meta name="description" content="...">, and a <link rel="canonical" href="...">.',
        starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Add title, meta description, and canonical link -->
  </head>
  <body><h1>SEO Ready</h1></body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Learn HTML5 SEO</title>
    <meta name="description" content="Step-by-step HTML5 SEO guide.">
    <link rel="canonical" href="https://example.com/seo">
  </head>
  <body><h1>SEO Ready</h1></body>
</html>`,
        hint: 'Add <title>, <meta name="description" content="...">, and <link rel="canonical" href="..."> inside <head>.',
        checks: [
          { selector: 'head title', minCount: 1, message: 'Add a <title> inside <head>.' },
          { selector: 'head meta[name="description"]', attr: { name: 'content', nonEmpty: true }, message: 'Add <meta name="description" content="...">.' },
          { selector: 'head link[rel="canonical"]', attr: { name: 'href', nonEmpty: true }, message: 'Add <link rel="canonical" href="...">.' },
        ],
        explanation: 'These three head tags establish page identity and prevent duplicate URL issues.',
      },
      {
        id: 'html-42-ex-2',
        title: 'Build Clean Heading Hierarchy',
        prompt: 'Inside <main>, include one <h1>, two <h2> subheadings, and an <img> with non-empty alt text.',
        starterCode: `<main>
  <!-- Add h1, two h2s, and img with alt -->
</main>`,
        solutionCode: `<main>
  <h1>Complete HTML Guide</h1>
  <h2>Document Structure</h2>
  <img src="dom-tree.png" alt="HTML DOM tree diagram">
  <h2>Semantic Elements</h2>
</main>`,
        hint: 'Use 1 <h1>, 2 <h2> elements, and an <img alt="..."> inside <main>.',
        checks: [
          { selector: 'main h1', minCount: 1, message: 'Add an <h1> inside <main>.' },
          { selector: 'main h2', minCount: 2, message: 'Add at least 2 <h2> subheadings inside <main>.' },
          { selector: 'main img[alt]', attr: { name: 'alt', nonEmpty: true }, message: 'Include an <img> with non-empty alt text.' },
        ],
        explanation: 'Structured headings and alt attributes help search crawlers index both prose and images.',
      },
    ],
    quiz: [
      {
        id: 'html-42-q1',
        question: 'Which HTML element defines the clickable headline shown on search engine results pages?',
        options: ['<title>', '<header>', '<meta name="headline">', '<caption>'],
        correctIndex: 0,
        explanation: 'Search engines use the <title> element inside <head> as the primary search result link.',
      },
      {
        id: 'html-42-q2',
        question: 'What does <link rel="canonical" href="..."> tell search engines?',
        options: [
          'Which URL is the primary preferred version of duplicate or similar pages',
          'Which CSS theme file to load',
          'Which country the website is hosted in',
          'To block all search crawlers',
        ],
        correctIndex: 0,
        explanation: 'Canonical links consolidate SEO authority onto one authoritative URL.',
      },
      {
        id: 'html-42-q3',
        question: 'Which anchor text is strongest for SEO and usability?',
        options: [
          'Explore HTML Accessibility Tutorials',
          'Click here',
          'Link',
          'Read more...',
        ],
        correctIndex: 0,
        explanation: 'Descriptive link text explains the target topic clearly to both users and crawlers.',
      },
    ],
  },
  {
    number: 43,
    slug: 'html-meta-tags',
    title: 'HTML Meta Tags',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Essential metadata inside <head>: charset, viewport, description, and author',
      'Open Graph (og:title, og:description, og:type) and Twitter social cards',
      'Controlling search crawler behavior with robots meta tags',
    ],
    introduction:
      'Meta tags live inside <head> and supply structured metadata that is invisible on the main canvas but critical to browsers, search engines, and social messaging apps.',
    detailedExplanation: [
      'Standard <meta> tags use name and content attributes (such as description, viewport, author, and robots), whereas character encoding uses <meta charset="UTF-8">.',
      'When links are shared on Slack, LinkedIn, Discord, or X, social scrapers read Open Graph tags (<meta property="og:title" content="...">) to build rich preview cards.',
    ],
    syntaxTitle: 'Complete Head Metadata Block',
    syntaxCode: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Interactive HTML5 lessons with live editor.">
  <meta name="author" content="Learn HTML School">
  <meta property="og:title" content="Learn HTML School">
  <meta property="og:description" content="Practice HTML5 step by step.">
  <meta property="og:type" content="website">
</head>`,
    syntaxNotes: [
      'Open Graph tags use property="og:..." instead of name="...".',
      'Place <meta charset="UTF-8"> as the very first tag inside <head>.',
      'Legacy <meta name="keywords"> is ignored by modern search engines.',
    ],
    examples: [
      {
        title: 'Social Share Card Metadata',
        description: 'Configure Open Graph and Twitter card metadata.',
        code: `<head>
  <meta property="og:title" content="HTML5 Canvas Masterclass">
  <meta property="og:description" content="Draw shapes and animations directly in HTML5.">
  <meta property="og:type" content="article">
  <meta name="twitter:card" content="summary_large_image">
</head>
<p>Open Graph tags configure social link preview cards.</p>`,
        explanation: 'Platforms read og:* and twitter:* tags when generating rich link previews.',
      },
      {
        title: 'Robots Noindex Directive',
        description: 'Exclude private or admin pages from search indexing.',
        code: `<head>
  <meta name="robots" content="noindex, nofollow">
</head>
<p>Used on private dashboards or thank-you pages you do not want indexed.</p>`,
        explanation: 'noindex asks search engines not to include that specific page in results.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML Meta Tags Demo</title>
    <meta name="description" content="Learn standard and Open Graph meta tags in HTML5.">
    <meta name="author" content="Learn HTML School">
    <meta property="og:title" content="HTML Meta Tags Guide">
    <meta property="og:type" content="website">
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Inspecting &lt;meta&gt; Tags via JavaScript</h2>
    <ul id="metaList" style="line-height:1.8;"></ul>
    <script>
      const list = document.getElementById('metaList');
      document.querySelectorAll('head meta').forEach((m) => {
        const key = m.getAttribute('name') || m.getAttribute('property') || (m.getAttribute('charset') ? 'charset' : 'meta');
        const val = m.getAttribute('content') || m.getAttribute('charset') || '';
        const li = document.createElement('li');
        li.innerHTML = '<strong>' + key + ':</strong> ' + val;
        list.appendChild(li);
      });
    </script>
  </body>
</html>`,
    editorExplanation:
      'A tiny script queries all <meta> elements in <head> and displays their metadata keys and values live.',
    exercises: [
      {
        id: 'html-43-ex-1',
        title: 'Add Charset, Viewport, and Author Meta Tags',
        prompt: 'Inside <head>, include <meta charset="UTF-8">, viewport meta, and <meta name="author" content="...">.',
        starterCode: `<!DOCTYPE html>
<html>
  <head>
    <!-- Add charset, viewport, and author meta tags -->
  </head>
  <body><p>Meta Ready</p></body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="author" content="Learn HTML School">
  </head>
  <body><p>Meta Ready</p></body>
</html>`,
        hint: 'Add all three <meta> tags inside <head>.',
        checks: [
          { selector: 'head meta[charset="UTF-8"]', minCount: 1, message: 'Add <meta charset="UTF-8">.' },
          { selector: 'head meta[name="viewport"]', attr: { name: 'content', nonEmpty: true }, message: 'Add viewport meta tag.' },
          { selector: 'head meta[name="author"]', attr: { name: 'content', nonEmpty: true }, message: 'Add <meta name="author" content="...">.' },
        ],
        explanation: 'These standard metadata tags configure encoding, mobile scaling, and authorship.',
      },
      {
        id: 'html-43-ex-2',
        title: 'Add Open Graph Social Tags',
        prompt: 'Inside <head>, add <meta property="og:title" content="..."> and <meta property="og:description" content="...">.',
        starterCode: `<!DOCTYPE html>
<html>
  <head>
    <!-- Add og:title and og:description -->
  </head>
  <body><p>Social Preview Ready</p></body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta property="og:title" content="Learn HTML School">
    <meta property="og:description" content="48 interactive HTML5 lessons.">
  </head>
  <body><p>Social Preview Ready</p></body>
</html>`,
        hint: 'Use property="og:title" and property="og:description" on <meta> tags.',
        checks: [
          { selector: 'head meta[property="og:title"]', attr: { name: 'content', nonEmpty: true }, message: 'Add <meta property="og:title" content="...">.' },
          { selector: 'head meta[property="og:description"]', attr: { name: 'content', nonEmpty: true }, message: 'Add <meta property="og:description" content="...">.' },
        ],
        explanation: 'Open Graph tags control rich link cards when pages are shared on social networks.',
      },
    ],
    quiz: [
      {
        id: 'html-43-q1',
        question: 'Which attribute do Open Graph social meta tags use instead of name?',
        options: ['property', 'og', 'social', 'rel'],
        correctIndex: 0,
        explanation: 'Open Graph uses property="og:title", property="og:description", etc.',
      },
      {
        id: 'html-43-q2',
        question: 'Where must all <meta> elements be placed in a valid HTML5 document?',
        options: ['Inside <head>', 'Inside <footer>', 'Before <!DOCTYPE html>', 'Inside <main>'],
        correctIndex: 0,
        explanation: 'Document metadata belongs inside <head>.',
      },
      {
        id: 'html-43-q3',
        question: 'Which meta directive tells search crawlers not to index a page?',
        options: [
          '<meta name="robots" content="noindex">',
          '<meta name="seo" content="off">',
          '<meta name="crawl" content="false">',
          '<meta name="private" content="yes">',
        ],
        correctIndex: 0,
        explanation: 'name="robots" with content="noindex" instructs search engines to skip indexing.',
      },
    ],
  },
  {
    number: 44,
    slug: 'html-entities',
    title: 'HTML Entities',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Why characters like <, >, &, and quotes are reserved in HTML',
      'Named and numeric HTML entity syntax (&lt;, &gt;, &amp;, &nbsp;)',
      'Displaying code examples safely inside HTML pages',
    ],
    introduction:
      'Certain characters—like < and >—have special syntactic meaning in HTML because they open and close tags. HTML entities let you display these reserved characters literally without confusing the parser.',
    detailedExplanation: [
      'An HTML entity starts with an ampersand (&) and ends with a semicolon (;). For example, &lt; renders <, &gt; renders >, and &amp; renders &.',
      'Another practical entity is &nbsp; (non-breaking space), which prevents two words—such as a number and its unit ("100 kg")—from splitting across separate lines.',
    ],
    syntaxTitle: 'Essential Reserved Character Entities',
    syntaxCode: `<p>Write &lt;h1&gt;Title&lt;/h1&gt; to display a literal heading tag.</p>
<p>HTML &amp; CSS work together.</p>
<p>Keep 100&nbsp;px on a single line.</p>`,
    syntaxNotes: [
      'Entities are case-sensitive (&lt; works; &LT; is non-standard).',
      'Inside attribute values wrapped in double quotes, escape literal quotes with &quot;.',
      'Numeric entities use decimal (&#60;) or hex (&#x3C;) Unicode code points.',
    ],
    examples: [
      {
        title: 'Displaying Literal HTML Tags in Documentation',
        description: 'Escape < and > so code snippets print cleanly.',
        code: `<pre style="background:#0D1B2A; color:#F8FAFC; padding:12px; border-radius:8px;">
&lt;article&gt;
  &lt;h2&gt;Escaped Example&lt;/h2&gt;
&lt;/article&gt;
</pre>`,
        explanation: 'Using &lt; and &gt; prevents the browser from interpreting the tags as live DOM elements.',
      },
      {
        title: 'Non-Breaking Spaces and Quotes',
        description: 'Keep units together and escape quotes cleanly.',
        code: `<p>Speed limit: 65&nbsp;mph — &quot;Safety First&quot; &amp; &apos;Clean Code&apos;</p>`,
        explanation: '&nbsp; prevents line breaks between 65 and mph.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML Entities Reference</h2>
    <ul style="line-height: 1.9;">
      <li><code>&amp;lt;</code> renders: <strong>&lt;</strong></li>
      <li><code>&amp;gt;</code> renders: <strong>&gt;</strong></li>
      <li><code>&amp;amp;</code> renders: <strong>&amp;</strong></li>
      <li><code>&amp;quot;</code> renders: <strong>&quot;</strong></li>
      <li><code>&amp;copy;</code> renders: <strong>&copy;</strong></li>
    </ul>
    <p>Code snippet shown safely: <code>&lt;a href=&quot;index.html&quot;&gt;Home&lt;/a&gt;</code></p>
  </body>
</html>`,
    editorExplanation:
      'Every reserved character is encoded with its entity reference so literal HTML syntax appears cleanly on screen.',
    exercises: [
      {
        id: 'html-44-ex-1',
        title: 'Escape HTML Tags Inside a Paragraph',
        prompt: 'Write a <p> element that displays literal "<p>Hello</p>" text using &lt; and &gt; entities.',
        starterCode: `<!-- Display literal <p>Hello</p> using entities -->`,
        solutionCode: `<p>Use &lt;p&gt;Hello&lt;/p&gt; for paragraphs.</p>`,
        hint: 'Replace < with &lt; and > with &gt;.',
        rawMustInclude: [
          { pattern: '&lt;', message: 'Use the &lt; entity for <.' },
          { pattern: '&gt;', message: 'Use the &gt; entity for >.' },
        ],
        checks: [{ selector: 'p', textIncludes: '<p>', message: 'Render literal <p> text inside your paragraph.' }],
        explanation: '&lt; and &gt; decode into visible < and > characters after HTML parsing.',
      },
      {
        id: 'html-44-ex-2',
        title: 'Use Ampersand and Non-Breaking Space',
        prompt: 'Write a <p> containing both &amp; and &nbsp; entities.',
        starterCode: `<!-- Add paragraph using &amp; and &nbsp; -->`,
        solutionCode: `<p>HTML &amp; CSS &mdash; 100&nbsp;px grid</p>`,
        hint: 'Include both &amp; and &nbsp; in your <p>.',
        rawMustInclude: [
          { pattern: '&amp;', message: 'Include the &amp; entity.' },
          { pattern: '&nbsp;', message: 'Include the &nbsp; entity.' },
        ],
        checks: [{ selector: 'p', minCount: 1, message: 'Include a <p> element.' }],
        explanation: '&amp; represents a literal ampersand and &nbsp; prevents awkward line breaks.',
      },
    ],
    quiz: [
      {
        id: 'html-44-q1',
        question: 'Which HTML entity renders a literal less-than symbol (<)?',
        options: ['&lt;', '&gt;', '&less;', '&amp;'],
        correctIndex: 0,
        explanation: '&lt; stands for "less than" (<).',
      },
      {
        id: 'html-44-q2',
        question: 'What does &nbsp; stand for?',
        options: ['Non-breaking space', 'New block spacing', 'Numeric byte space', 'Narrow break symbol'],
        correctIndex: 0,
        explanation: '&nbsp; inserts a space that prevents automatic line wrapping between two words.',
      },
      {
        id: 'html-44-q3',
        question: 'Which entity represents a literal ampersand (&)?',
        options: ['&amp;', '&and;', '&apos;', '&quot;'],
        correctIndex: 0,
        explanation: '&amp; encodes the ampersand character itself.',
      },
    ],
  },
  {
    number: 45,
    slug: 'html-symbols',
    title: 'HTML Symbols',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Displaying copyright, trademark, currency, arrow, and math symbols with HTML entities',
      'Named symbol references vs hexadecimal/decimal Unicode entities',
      'Keeping symbol usage readable and accessible',
    ],
    introduction:
      'Keyboards lack dedicated keys for mathematical operators, currency signs, typography dashes, and arrows. HTML symbol entities give you instant access to hundreds of crisp Unicode symbols.',
    detailedExplanation: [
      'Common named entities like &copy; (©), &reg; (®), &trade; (™), &euro; (€), &rarr; (→), and &mdash; (—) make source code self-documenting and readable.',
      'For any symbol without a short named entity, use its decimal (&#8594;) or hexadecimal (&#x2192;) Unicode number—providing UTF-8 is enabled in <head>.',
    ],
    syntaxTitle: 'Popular Named & Numeric Symbols',
    syntaxCode: `<p>Legal: &copy; &reg; &trade;</p>
<p>Currency: &euro; &pound; &yen;</p>
<p>Math &amp; Arrows: &plusmn; &times; &divide; &rarr; &harr;</p>
<p>Unicode Hex: &#x2713; Checkmark</p>`,
    syntaxNotes: [
      '&mdash; (—) connects clauses cleanly; &ndash; (–) indicates ranges like 1–16.',
      'Pair decorative symbols with aria-hidden="true" if adjacent text already states the meaning.',
      'All modern UTF-8 editors can also store Unicode characters directly, though entities remain crystal clear in code.',
    ],
    examples: [
      {
        title: 'Copyright & Price Table',
        description: 'Format currency and legal symbols neatly.',
        code: `<div style="font-family:sans-serif; line-height:1.8;">
  <div>Europe Tier: &euro;29 &ndash; &euro;49</div>
  <div>UK Tier: &pound;25 &mdash; Includes certificate</div>
  <div>&copy; 2026 Learn HTML School&trade;</div>
</div>`,
        explanation: 'Entities render crisp typographic marks across every operating system.',
      },
      {
        title: 'Directional & Math Symbols',
        description: 'Use arrows and arithmetic symbols in UI breadcrumbs and formulas.',
        code: `<p style="font-family:sans-serif;">Step 1 &rarr; Step 2 &rarr; Finish &bull; Area = &pi; &times; r&sup2;</p>`,
        explanation: '&rarr;, &bull;, &pi;, &times;, and &sup2; render mathematical notation without images.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"></head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Symbol Gallery</h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; font-size: 15px;">
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&copy; <code>&amp;copy;</code></div>
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&reg; <code>&amp;reg;</code></div>
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&trade; <code>&amp;trade;</code></div>
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&euro; <code>&amp;euro;</code></div>
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&rarr; <code>&amp;rarr;</code></div>
      <div style="padding:10px; background:#F4F6FA; border-radius:6px;">&#x2713; <code>&amp;#x2713;</code></div>
    </div>
  </body>
</html>`,
    editorExplanation:
      'Named entities and hex Unicode codes render legal, currency, arrow, and checkmark symbols cleanly.',
    exercises: [
      {
        id: 'html-45-ex-1',
        title: 'Add Legal and Currency Symbols',
        prompt: 'Write a <p> element containing both &copy; and &euro; HTML symbol entities.',
        starterCode: `<!-- Add paragraph with &copy; and &euro; -->`,
        solutionCode: `<p>&copy; 2026 HTML School — Tuition: &euro;0 (Free)</p>`,
        hint: 'Include &copy; and &euro; inside a <p>.',
        rawMustInclude: [
          { pattern: '&copy;', message: 'Include the &copy; entity.' },
          { pattern: '&euro;', message: 'Include the &euro; entity.' },
        ],
        checks: [{ selector: 'p', minCount: 1, message: 'Add a <p> element.' }],
        explanation: '&copy; renders © and &euro; renders €.',
      },
      {
        id: 'html-45-ex-2',
        title: 'Use Arrows and Math Symbols',
        prompt: 'Write a <p> element containing &rarr; and &times; (or a numeric &# entity).',
        starterCode: `<!-- Add paragraph with arrow and math entity -->`,
        solutionCode: `<p>HTML &rarr; CSS: 10 &times; 20 = 200</p>`,
        hint: 'Use &rarr; and &times; inside a <p>.',
        rawMustInclude: [
          { pattern: '&rarr;', message: 'Include &rarr; in your markup.' },
          { pattern: '&times;', message: 'Include &times; in your markup.' },
        ],
        checks: [{ selector: 'p', minCount: 1, message: 'Add a <p> element.' }],
        explanation: 'Entities make math equations and directional arrows effortless in HTML.',
      },
    ],
    quiz: [
      {
        id: 'html-45-q1',
        question: 'Which entity renders the copyright symbol (©)?',
        options: ['&copy;', '&cr;', '&c;', '&copyright;'],
        correctIndex: 0,
        explanation: '&copy; displays the © symbol.',
      },
      {
        id: 'html-45-q2',
        question: 'Which syntax represents a hexadecimal Unicode character entity?',
        options: ['&#x2713;', '&hex2713;', '#x2713;', '&u2713;'],
        correctIndex: 0,
        explanation: 'Hex entities start with &#x followed by the hex code and a semicolon.',
      },
      {
        id: 'html-45-q3',
        question: 'Which entity renders a right arrow (→)?',
        options: ['&rarr;', '&right;', '&arrow;', '&gt;'],
        correctIndex: 0,
        explanation: '&rarr; stands for right arrow (→).',
      },
    ],
  },
  {
    number: 46,
    slug: 'html-character-encoding',
    title: 'HTML Character Encoding',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'How character sets map numbers to human letters and emoji',
      'Why UTF-8 is the universal standard of HTML5',
      'Placing <meta charset="UTF-8"> at the top of <head>',
    ],
    introduction:
      'Computers store every character as binary bytes. Character encoding tells the browser how to turn those bytes back into readable English, Arabic, Japanese, accented European letters, and emojis without garbled "mojibake" symbols.',
    detailedExplanation: [
      'Older standards like ASCII (128 characters) and ISO-8859-1 could only represent limited scripts. UTF-8 covers virtually every writing system and symbol in the entire Unicode standard while remaining compact and backward-compatible with ASCII.',
      'HTML5 recommends placing <meta charset="UTF-8"> within the first 1024 bytes of the document inside <head> so the browser knows the encoding immediately before parsing any text.',
    ],
    syntaxTitle: 'Declaring UTF-8 Encoding',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Multilingual UTF-8 Page</title>
  </head>
  <body>
    <p>English · Español (¡Hola!) · 日本語 · العربية · 🚀</p>
  </body>
</html>`,
    syntaxNotes: [
      'Always save your .html files in UTF-8 encoding in your code editor.',
      'Put <meta charset="UTF-8"> as the very first element inside <head>.',
      'UTF-8 uses 1 byte for standard ASCII characters and 2–4 bytes for extended scripts and emoji.',
    ],
    examples: [
      {
        title: 'Multilingual UTF-8 Content',
        description: 'Render Latin accents, Japanese, Greek, and symbols together.',
        code: `<p style="font-family:sans-serif; font-size:16px;">
  Café · Naïve · Москва · 東京 · Αθήνα · HTML5 ✓
</p>`,
        explanation: 'UTF-8 displays all global scripts seamlessly inside a single HTML document.',
      },
      {
        title: 'Inspecting Document Character Set',
        description: 'Read document.characterSet via JavaScript.',
        code: `<p id="cs"></p>
<script>
  document.getElementById('cs').textContent = 'Active encoding: ' + document.characterSet;
</script>`,
        explanation: 'document.characterSet reports UTF-8 when declared properly.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>UTF-8 Character Encoding</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Universal UTF-8 Support</h2>
    <p>Active browser charset: <strong id="enc"></strong></p>
    <p style="padding: 12px; background: #F4F6FA; border-radius: 8px; font-size: 16px;">
      English · Français (Café) · Español (Niño) · 日本語 (こんにちは) · Math (∑ π ∞)
    </p>
    <script>
      document.getElementById('enc').textContent = document.characterSet;
    </script>
  </body>
</html>`,
    editorExplanation:
      'With <meta charset="UTF-8"> declared first in <head>, accented letters, Japanese kana, and mathematical symbols all render cleanly.',
    exercises: [
      {
        id: 'html-46-ex-1',
        title: 'Declare UTF-8 in Document Head',
        prompt: 'Write a valid HTML5 document with <meta charset="UTF-8"> as the first element inside <head>.',
        starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <!-- Declare UTF-8 first -->
    <title>Encoding</title>
  </head>
  <body><p>UTF-8 Active</p></body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Encoding</title>
  </head>
  <body><p>UTF-8 Active</p></body>
</html>`,
        hint: 'Add <meta charset="UTF-8"> above <title> inside <head>.',
        rawMustInclude: [{ pattern: '<!doctype\\s+html>', message: 'Include <!DOCTYPE html>.' }],
        checks: [{ selector: 'head meta[charset="UTF-8"]', minCount: 1, message: 'Add <meta charset="UTF-8"> inside <head>.' }],
        explanation: 'Placing charset first ensures the parser decodes <title> and body bytes accurately.',
      },
      {
        id: 'html-46-ex-2',
        title: 'Display Multilingual UTF-8 Text',
        prompt: 'Include <meta charset="UTF-8"> and a <p> containing accented or non-ASCII text (like Café or Résumé).',
        starterCode: `<!DOCTYPE html>
<html>
  <head><meta charset="UTF-8"></head>
  <body>
    <!-- Add multilingual paragraph -->
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <head><meta charset="UTF-8"></head>
  <body>
    <p>HTML5 Café &amp; Résumé</p>
  </body>
</html>`,
        hint: 'Add a <p> with text like Café inside <body>.',
        checks: [
          { selector: 'head meta[charset="UTF-8"]', minCount: 1, message: 'Keep <meta charset="UTF-8">.' },
          { selector: 'body p', minCount: 1, message: 'Add a <p> inside <body>.' },
        ],
        explanation: 'UTF-8 allows non-ASCII characters directly in HTML text.',
      },
    ],
    quiz: [
      {
        id: 'html-46-q1',
        question: 'Which character encoding is recommended by the HTML5 specification?',
        options: ['UTF-8', 'ASCII', 'ISO-8859-1', 'ANSI'],
        correctIndex: 0,
        explanation: 'UTF-8 supports every Unicode character while staying compact for ASCII text.',
      },
      {
        id: 'html-46-q2',
        question: 'Where should <meta charset="UTF-8"> be placed?',
        options: [
          'At the very top inside <head>',
          'At the end of <footer>',
          'Inside <main>',
          'After </html>',
        ],
        correctIndex: 0,
        explanation: 'Placing it inside the first 1024 bytes lets browsers configure decoding before reading <title>.',
      },
      {
        id: 'html-46-q3',
        question: 'What happens when a file saved as UTF-8 is decoded with the wrong legacy charset?',
        options: [
          'Accented letters and symbols appear garbled (mojibake)',
          'The page loads twice as fast',
          'JavaScript turns off CSS',
          'Links open in new windows',
        ],
        correctIndex: 0,
        explanation: 'Mismatched encoding maps multi-byte UTF-8 sequences to unintended characters.',
      },
    ],
  },
  {
    number: 47,
    slug: 'html-validation',
    title: 'HTML Validation',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Why browsers silently guess around broken HTML—and why that causes subtle bugs',
      'Common validation errors: unclosed tags, duplicate IDs, missing alt, and improper nesting',
      'Using the W3C Nu Html Checker to verify standards compliance',
    ],
    introduction:
      'Browsers try hard to render even messy HTML, silently patching mistakes in memory. However, invalid markup causes unpredictable CSS layouts, broken JavaScript selectors, and failing screen readers—making HTML validation essential.',
    detailedExplanation: [
      'Common validation mistakes include nesting block elements (like <div> or <p>) inside inline elements or inside another <p>, reusing the same id multiple times, forgetting alt on <img>, or omitting <!DOCTYPE html>.',
      'Running pages through the official W3C Markup Validation Service catches structural mistakes before deployment so your pages behave consistently across Safari, Firefox, Chrome, and assistive tools.',
    ],
    syntaxTitle: 'Invalid vs Valid HTML Comparison',
    syntaxCode: `<!-- INVALID: duplicate IDs, missing alt, unclosed strong, div inside p -->
<!-- <p id="x"><strong>Hello <div>World</div></p>
     <img id="x" src="pic.png"> -->

<!-- VALID HTML5 -->
<p id="greeting"><strong>Hello</strong> World</p>
<div id="box">Clean block container</div>
<img src="pic.png" alt="Descriptive caption">`,
    syntaxNotes: [
      'Every id on a page must be strictly unique.',
      'Close tags in reverse order of opening (Last In, First Out).',
      'Void elements (<img>, <br>, <hr>, <input>, <meta>) have no closing tag.',
    ],
    examples: [
      {
        title: 'Fixing Improper Tag Nesting',
        description: 'Avoid placing block elements inside <p> and always close in reverse order.',
        code: `<section style="font-family:sans-serif; padding:14px; border:1px solid #19C37D; border-radius:8px;">
  <h3 style="margin-top:0;">Valid Nesting</h3>
  <p>Inline <strong><em>emphasis</em></strong> properly closed.</p>
</section>`,
        explanation: '<em> opened inside <strong> closes before </strong>.',
      },
      {
        title: 'Unique IDs & Required Attributes',
        description: 'Ensure form labels and images validate cleanly.',
        code: `<form>
  <label for="valid-name">Name</label>
  <input id="valid-name" type="text">
</form>
<p>Every <code>id</code> is unique and every <code>&lt;img&gt;</code> carries <code>alt</code>.</p>`,
        explanation: 'Unique IDs guarantee document.getElementById and label bindings behave reliably.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Valid HTML5 Checklist</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <main>
      <h1 style="margin-top:0; color:#118A56;">100% Valid HTML5 Document</h1>
      <ul>
        <li>Starts with <code>&lt;!DOCTYPE html&gt;</code></li>
        <li>Declares <code>lang="en"</code> and <code>&lt;meta charset="UTF-8"&gt;</code></li>
        <li>Contains unique <code>id</code> values only</li>
        <li>Closes nested inline tags in proper LIFO order</li>
      </ul>
    </main>
  </body>
</html>`,
    editorExplanation:
      'Every requirement of the W3C HTML5 validator—doctype, lang, charset, title, proper nesting, and unique IDs—is satisfied above.',
    exercises: [
      {
        id: 'html-47-ex-1',
        title: 'Fix Broken Nesting and Duplicate IDs',
        prompt: 'Write valid HTML with <!DOCTYPE html>, unique IDs (#first and #second) on two <p> elements, and properly nested <strong><em>text</em></strong>.',
        starterCode: `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"><title>Valid</title></head>
  <body>
    <!-- Add two paragraphs with unique ids and nested strong/em -->
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head><meta charset="UTF-8"><title>Valid</title></head>
  <body>
    <p id="first"><strong><em>Cleanly nested</em></strong> text.</p>
    <p id="second">Second unique paragraph.</p>
  </body>
</html>`,
        hint: 'Use id="first" and id="second", and close </em> before </strong>.',
        rawMustInclude: [{ pattern: '<!doctype\\s+html>', message: 'Keep <!DOCTYPE html>.' }],
        checks: [
          { selector: 'p#first strong em', minCount: 1, message: 'Nest <em> inside <strong> inside <p id="first">.' },
          { selector: 'p#second', minCount: 1, message: 'Add a second paragraph with id="second".' },
        ],
        explanation: 'Proper nesting and unique IDs ensure consistent DOM trees across browsers.',
      },
      {
        id: 'html-47-ex-2',
        title: 'Validate Form and Image Markup',
        prompt: 'Create a valid <figure> with an <img src="ok.png" alt="Valid badge"> and a <figcaption>, plus a valid <ul> containing two <li> items.',
        starterCode: `<!-- Create valid figure and unordered list -->`,
        solutionCode: `<figure>
  <img src="ok.png" alt="Valid badge">
  <figcaption>Standards Compliant</figcaption>
</figure>
<ul>
  <li>Item One</li>
  <li>Item Two</li>
</ul>`,
        hint: 'Ensure <li> elements sit directly inside <ul> and <img> has alt.',
        checks: [
          { selector: 'figure img[alt]', attr: { name: 'alt', nonEmpty: true }, message: 'Add <img alt="..."> inside <figure>.' },
          { selector: 'figure figcaption', minCount: 1, message: 'Add <figcaption> inside <figure>.' },
          { selector: 'ul > li', minCount: 2, message: 'Place at least 2 <li> children directly inside <ul>.' },
        ],
        explanation: 'Only <li>, <script>, or <template> elements are valid direct children of <ul>.',
      },
    ],
    quiz: [
      {
        id: 'html-47-q1',
        question: 'Which validation rule is violated if two elements on a page share id="header"?',
        options: [
          'Every id attribute value must be unique within the document',
          'Header IDs are reserved for CSS',
          'Only <header> can have an id',
          'IDs must start with numbers',
        ],
        correctIndex: 0,
        explanation: 'Duplicate IDs are invalid HTML and break label bindings and DOM queries.',
      },
      {
        id: 'html-47-q2',
        question: 'Which nesting order is valid HTML5?',
        options: [
          '<strong><em>Text</em></strong>',
          '<strong><em>Text</strong></em>',
          '<p><div>Text</div></p>',
          '<ul><div>Item</div></ul>',
        ],
        correctIndex: 0,
        explanation: 'Tags must close in reverse order (LIFO), and block divs cannot live inside <p> or directly inside <ul>.',
      },
      {
        id: 'html-47-q3',
        question: 'What tool checks your HTML against official W3C HTML5 grammar rules?',
        options: [
          'W3C Nu Html Checker (Markup Validation Service)',
          'CSS Color Picker',
          'URL Shortener',
          'Font Converter',
        ],
        correctIndex: 0,
        explanation: 'The W3C validator verifies standards compliance across doctypes, attributes, and nesting.',
      },
    ],
  },
  {
    number: 48,
    slug: 'html-best-practices',
    title: 'HTML Best Practices',
    level: 'Advanced',
    topicCategory: 'SEO & Accessibility',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Clean, consistent formatting: lowercase tags, quoted attributes, and 2-space indentation',
      'Separation of concerns: HTML for structure, CSS for presentation, JS for behavior',
      'Production checklist combining semantics, accessibility, performance, and security',
    ],
    introduction:
      'Congratulations on reaching Chapter 48! Writing production-grade HTML goes beyond knowing tags—it means producing readable, accessible, fast, and maintainable documents that teammates and browsers love.',
    detailedExplanation: [
      'Stick to consistent conventions: always declare <!DOCTYPE html> and <html lang="en">, write tag and attribute names in lowercase, wrap attribute values in double quotes, and indent nested children consistently.',
      'Finally, respect separation of concerns: avoid inline style attributes and inline onclick handlers in production apps—keep styling in external stylesheets, scripts deferred with defer, images lazy-loaded below the fold, and links secured with rel="noopener noreferrer".',
    ],
    syntaxTitle: 'Production-Ready HTML5 Template',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Production Page – Learn HTML School</title>
    <meta name="description" content="Clean, semantic, accessible HTML5 architecture.">
    <link rel="stylesheet" href="./styles.css">
    <script src="./app.js" defer></script>
  </head>
  <body>
    <header><nav aria-label="Main"><a href="./">Home</a></nav></header>
    <main>
      <h1>HTML Best Practices</h1>
      <p>Semantic, accessible, and fast by default.</p>
    </main>
    <footer><p>&copy; 2026 Learn HTML School</p></footer>
  </body>
</html>`,
    syntaxNotes: [
      'Lowercase tags and double-quoted attributes keep teams consistent.',
      'Use defer on external <script> tags so parsing never stalls rendering.',
      'Always add alt text on images, labels on form controls, and rel="noopener noreferrer" on target="_blank" links.',
    ],
    examples: [
      {
        title: 'Clean External Script & Stylesheet Loading',
        description: 'Link external CSS and deferred JS properly in <head>.',
        code: `<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Best Practice Head</title>
  <link rel="stylesheet" href="./css/main.css">
  <script src="./js/app.js" defer></script>
</head>
<p>Deferring scripts avoids render blocking.</p>`,
        explanation: 'defer downloads scripts in parallel and executes them only after the HTML is parsed.',
      },
      {
        title: 'Secure External Links & Lazy Images',
        description: 'Combine security and performance attributes.',
        code: `<a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN Web Docs</a>`,
        explanation: 'rel="noopener noreferrer" protects against reverse tabnabbing on external links.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>HTML Best Practices Capstone</title>
    <meta name="description" content="Complete HTML5 production checklist.">
  </head>
  <body style="font-family: system-ui, sans-serif; margin: 0; padding: 24px; color: #10243A; background: #F4F6FA;">
    <header style="margin-bottom: 16px;">
      <nav aria-label="Course complete">
        <strong style="color: #E34F26;">Learn HTML School · Chapter 48 Capstone</strong>
      </nav>
    </header>
    <main style="background: white; padding: 20px; border-radius: 10px; border: 1px solid #cbd5e1;">
      <h1 style="margin-top: 0;">Production HTML5 Checklist</h1>
      <ol style="line-height: 1.8;">
        <li>Valid <code>&lt;!DOCTYPE html&gt;</code>, <code>lang</code>, and <code>UTF-8</code></li>
        <li>Semantic landmarks (<code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code>)</li>
        <li>Accessible forms with <code>&lt;label&gt;</code> and descriptive <code>alt</code> attributes</li>
        <li>SEO-ready <code>&lt;title&gt;</code> and <code>description</code></li>
        <li>Safe external links with <code>rel="noopener noreferrer"</code></li>
      </ol>
    </main>
    <footer style="margin-top: 16px; font-size: 13px; color: #64748B;">
      &copy; 2026 Learn HTML School
    </footer>
  </body>
</html>`,
    editorExplanation:
      'This capstone document integrates everything across all 48 chapters: doctype, UTF-8, viewport, SEO metadata, semantic landmarks, and clean typography.',
    exercises: [
      {
        id: 'html-48-ex-1',
        title: 'Build a Complete Best-Practice Page',
        prompt: 'Write an HTML5 page with <!DOCTYPE html>, <html lang="en">, <meta charset="UTF-8">, <meta name="viewport">, <header>, <main> with <h1>, and <footer>.',
        starterCode: `<!-- Build full best-practice HTML5 page -->`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Capstone Page</title>
  </head>
  <body>
    <header><nav aria-label="Primary"><a href="#top">Home</a></nav></header>
    <main>
      <h1>HTML5 Mastery</h1>
      <p>Clean semantic structure ready for production.</p>
    </main>
    <footer><p>&copy; 2026 Learn HTML School</p></footer>
  </body>
</html>`,
        hint: 'Include doctype, lang="en", charset, viewport, title, header, main > h1, and footer.',
        rawMustInclude: [{ pattern: '<!doctype\\s+html>', message: 'Include <!DOCTYPE html>.' }],
        checks: [
          { selector: 'html[lang="en"]', minCount: 1, message: 'Set lang="en" on <html>.' },
          { selector: 'head meta[charset="UTF-8"]', minCount: 1, message: 'Include <meta charset="UTF-8">.' },
          { selector: 'head meta[name="viewport"]', minCount: 1, message: 'Include viewport meta tag.' },
          { selector: 'header', minCount: 1, message: 'Include <header>.' },
          { selector: 'main h1', minCount: 1, message: 'Include <h1> inside <main>.' },
          { selector: 'footer', minCount: 1, message: 'Include <footer>.' },
        ],
        explanation: 'Every core HTML5 structural, responsive, and accessibility standard is present.',
      },
      {
        id: 'html-48-ex-2',
        title: 'Secure External Link and Deferred Script',
        prompt: 'Add a <script src="app.js" defer></script> and an external link <a href="https://w3.org" target="_blank" rel="noopener noreferrer">.',
        starterCode: `<!-- Add deferred script and secure external link -->`,
        solutionCode: `<script src="app.js" defer></script>
<a href="https://w3.org" target="_blank" rel="noopener noreferrer">W3C Standards</a>`,
        hint: 'Put defer on <script src="app.js"> and rel="noopener noreferrer" on the external <a>.',
        checks: [
          { selector: 'script[src="app.js"][defer]', minCount: 1, message: 'Add <script src="app.js" defer></script>.' },
          { selector: 'a[target="_blank"][rel="noopener noreferrer"]', minCount: 1, message: 'Add target="_blank" with rel="noopener noreferrer".' },
        ],
        explanation: 'defer speeds up initial page rendering, while noopener noreferrer secures external tabs.',
      },
    ],
    quiz: [
      {
        id: 'html-48-q1',
        question: 'Why should external scripts in <head> typically include the defer attribute?',
        options: [
          'It downloads scripts in parallel without blocking HTML parsing and runs them in order',
          'It disables JavaScript on mobile',
          'It turns HTML into CSS',
          'It deletes localStorage',
        ],
        correctIndex: 0,
        explanation: 'defer eliminates render-blocking script pauses while preserving execution order.',
      },
      {
        id: 'html-48-q2',
        question: 'What does separation of concerns recommend in HTML5 development?',
        options: [
          'HTML for document structure, CSS for visual styling, and JavaScript for behavior',
          'Writing all CSS inside style="" attributes',
          'Using <table> tags for spacing',
          'Putting JavaScript inside <title>',
        ],
        correctIndex: 0,
        explanation: 'Separating structure, style, and behavior keeps websites maintainable and accessible.',
      },
      {
        id: 'html-48-q3',
        question: 'Which rel value protects external target="_blank" links from reverse tabnabbing?',
        options: ['rel="noopener noreferrer"', 'rel="canonical"', 'rel="stylesheet"', 'rel="prefetch"'],
        correctIndex: 0,
        explanation: 'noopener prevents the opened page from accessing window.opener.',
      },
    ],
  },
];
