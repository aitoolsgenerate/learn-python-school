import type { CssLesson } from '../types';

export const ADVANCED_CSS_LESSONS: CssLesson[] = [
  {
    number: 41,
    slug: 'css-flexbox',
    title: 'CSS Flexbox',
    level: 'Advanced',
    topicCategory: 'Flexbox & Grid',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'How display: flex turns a container into a one-dimensional flexible layout',
      'Aligning items along the main axis with justify-content and cross axis with align-items',
      'Controlling wrapping, spacing with gap, and responsive growth with flex-wrap and flex',
    ],
    introduction:
      'CSS Flexbox (Flexible Box Layout) makes aligning, spacing, and distributing elements along a row or column effortless—eliminating fragile floats and manual width math.',
    detailedExplanation: [
      'Setting display: flex on a parent element makes its direct children flex items. By default, flex items sit side by side along the horizontal main axis (flex-direction: row).',
      'Use justify-content to distribute free space along the main axis (space-between, center, flex-start), align-items to align items perpendicular to the main axis (center, stretch), and gap to create clean gutters between items.',
    ],
    syntaxTitle: 'Flex Container & Item Rules',
    syntaxCode: `.flex-row {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
}

.flex-item {
  flex: 1 1 180px;
}`,
    syntaxNotes: [
      'justify-content controls alignment on the main axis; align-items controls the cross axis.',
      'gap adds space only between items—never on the outer container edges.',
      'flex-wrap: wrap allows cards to wrap neatly onto new lines on narrow viewports.',
    ],
    htmlExample: `<div class="toolbar">
  <span class="brand">Learn CSS School</span>
  <div class="actions">
    <a href="#docs">Docs</a>
    <a href="#start" class="btn">Start</a>
  </div>
</div>`,
    cssExample: `.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background-color: #10243a;
  color: #ffffff;
  border-radius: 10px;
  font-family: Arial, sans-serif;
}

.brand {
  font-weight: 700;
}

.actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.actions a {
  color: #ffffff;
  text-decoration: none;
}

.actions .btn {
  background-color: #1572b6;
  padding: 8px 14px;
  border-radius: 6px;
}`,
    editorExplanation:
      'Both .toolbar and .actions use display: flex so the brand stays on the left and links align cleanly on the right with a 16px gap.',
    exercises: [
      {
        id: 'css-41-ex-1',
        title: 'Create a Centered Flex Row',
        prompt:
          'Style .row as a flex container with display: flex, justify-content: center, align-items: center, and gap: 16px.',
        starterHtml: `<div class="row">
  <div class="box">A</div>
  <div class="box">B</div>
  <div class="box">C</div>
</div>`,
        starterCss: `.row {
  min-height: 140px;
  background-color: #f4f6fa;
}

.box {
  padding: 16px 22px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 8px;
}`,
        solutionCss: `.row {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  min-height: 140px;
  background-color: #f4f6fa;
}

.box {
  padding: 16px 22px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 8px;
}`,
        hint: 'Add display: flex; justify-content: center; align-items: center; gap: 16px; inside .row.',
        checks: [
          { selector: '.row', property: 'display', acceptedValues: ['flex'], message: 'Set display: flex on .row.' },
          { selector: '.row', property: 'justify-content', acceptedValues: ['center'], message: 'Set justify-content: center on .row.' },
          { selector: '.row', property: 'align-items', acceptedValues: ['center'], message: 'Set align-items: center on .row.' },
          { selector: '.row', property: 'gap', acceptedValues: ['16px'], message: 'Set gap: 16px on .row.' },
        ],
        explanation: 'Combining display: flex with justify-content: center and align-items: center centers children both horizontally and vertically.',
      },
      {
        id: 'css-41-ex-2',
        title: 'Wrap Flex Cards with Space Between',
        prompt:
          'Style .cards with display: flex, flex-wrap: wrap, and justify-content: space-between.',
        starterHtml: `<div class="cards">
  <div class="card">Track 1</div>
  <div class="card">Track 2</div>
</div>`,
        starterCss: `.cards {
  gap: 12px;
}

.card {
  padding: 16px;
  background-color: #10243a;
  color: #ffffff;
}`,
        solutionCss: `.cards {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
}

.card {
  padding: 16px;
  background-color: #10243a;
  color: #ffffff;
}`,
        hint: 'Inside .cards { ... }, add display: flex; flex-wrap: wrap; justify-content: space-between;.',
        checks: [
          { selector: '.cards', property: 'display', acceptedValues: ['flex'], message: 'Set display: flex on .cards.' },
          { selector: '.cards', property: 'flex-wrap', acceptedValues: ['wrap'], message: 'Set flex-wrap: wrap on .cards.' },
          { selector: '.cards', property: 'justify-content', acceptedValues: ['space-between'], message: 'Set justify-content: space-between on .cards.' },
        ],
        explanation: 'flex-wrap: wrap prevents horizontal overflow while justify-content: space-between distributes items evenly across the container.',
      },
    ],
    quiz: [
      {
        id: 'css-41-q1',
        question: 'Which CSS property activates Flexbox on a parent container?',
        options: ['display: flex', 'flex: container', 'position: flex', 'layout: flex'],
        correctIndex: 0,
        explanation: 'display: flex turns an element into a flex container.',
      },
      {
        id: 'css-41-q2',
        question: 'Which property aligns flex items along the main axis?',
        options: ['align-items', 'justify-content', 'place-self', 'flex-wrap'],
        correctIndex: 1,
        explanation: 'justify-content aligns flex items along the main axis.',
      },
      {
        id: 'css-41-q3',
        question: 'What does flex-wrap: wrap do?',
        options: [
          'Hides overflowing items',
          'Reverses item order',
          'Allows items to wrap onto additional rows or columns',
          'Centers every item vertically',
        ],
        correctIndex: 2,
        explanation: 'flex-wrap: wrap lets flex items wrap onto multiple lines instead of shrinking indefinitely.',
      },
    ],
  },
  {
    number: 42,
    slug: 'css-grid',
    title: 'CSS Grid',
    level: 'Advanced',
    topicCategory: 'Flexbox & Grid',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'How display: grid creates two-dimensional row-and-column layouts',
      'Defining flexible column tracks with grid-template-columns and the fr unit',
      'Spanning items across multiple columns or rows with grid-column and gap',
    ],
    introduction:
      'CSS Grid Layout is a two-dimensional layout system built for structuring both rows and columns at the same time—ideal for dashboards, card galleries, and complete page shells.',
    detailedExplanation: [
      'Activating display: grid on a container lets you define explicit column tracks with grid-template-columns, using units like px, %, fr (fractional free space), or functions like repeat(3, 1fr).',
      'Unlike Flexbox, Grid lets items span multiple tracks (grid-column: span 2) and line up strictly across both horizontal and vertical axes without extra wrapper divs.',
    ],
    syntaxTitle: 'Grid Container & Track Syntax',
    syntaxCode: `.grid-layout {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.featured {
  grid-column: span 2;
}`,
    syntaxNotes: [
      '1fr represents one equal share of the remaining space in the grid container.',
      'repeat(3, 1fr) is shorthand for writing 1fr 1fr 1fr.',
      'Use repeat(auto-fit, minmax(220px, 1fr)) for responsive grids without media queries.',
    ],
    htmlExample: `<div class="dashboard-grid">
  <div class="tile wide">Overview Banner</div>
  <div class="tile">Lessons</div>
  <div class="tile">Projects</div>
  <div class="tile">Quizzes</div>
  <div class="tile">Certificate</div>
</div>`,
    cssExample: `.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 14px;
  font-family: Arial, sans-serif;
}

.tile {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 20px;
  font-weight: 600;
  color: #10243a;
}

.wide {
  grid-column: span 2;
  background-color: #1572b6;
  color: #ffffff;
  border-color: #1572b6;
}`,
    editorExplanation:
      'The 3-column grid uses repeat(3, 1fr) and gap: 14px, while .wide spans 2 columns using grid-column: span 2.',
    exercises: [
      {
        id: 'css-42-ex-1',
        title: 'Build a Three-Column Grid',
        prompt:
          'Style .grid with display: grid, grid-template-columns: repeat(3, 1fr), and gap: 20px.',
        starterHtml: `<div class="grid">
  <div class="cell">1</div>
  <div class="cell">2</div>
  <div class="cell">3</div>
</div>`,
        starterCss: `.grid {

}

.cell {
  background-color: #1572b6;
  color: #ffffff;
  padding: 18px;
  text-align: center;
}`,
        solutionCss: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.cell {
  background-color: #1572b6;
  color: #ffffff;
  padding: 18px;
  text-align: center;
}`,
        hint: 'Add display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; inside .grid.',
        checks: [
          { selector: '.grid', property: 'display', acceptedValues: ['grid'], message: 'Set display: grid on .grid.' },
          { selector: '.grid', property: 'grid-template-columns', valuePattern: 'repeat\\(\\s*3\\s*,\\s*1fr\\s*\\)|1fr\\s+1fr\\s+1fr', message: 'Set grid-template-columns to repeat(3, 1fr).' },
          { selector: '.grid', property: 'gap', acceptedValues: ['20px'], message: 'Set gap: 20px on .grid.' },
        ],
        explanation: 'repeat(3, 1fr) divides available container width into three equal fractional columns separated by a 20px gap.',
      },
      {
        id: 'css-42-ex-2',
        title: 'Span Two Grid Columns',
        prompt: 'Style .hero-tile so it spans 2 columns using grid-column: span 2.',
        starterHtml: `<div class="board">
  <div class="hero-tile">Featured</div>
  <div class="item">Side</div>
</div>`,
        starterCss: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.hero-tile {
  background-color: #10243a;
  color: #ffffff;
  padding: 16px;
}

.item {
  background-color: #e2e8f0;
  padding: 16px;
}`,
        solutionCss: `.board {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.hero-tile {
  grid-column: span 2;
  background-color: #10243a;
  color: #ffffff;
  padding: 16px;
}

.item {
  background-color: #e2e8f0;
  padding: 16px;
}`,
        hint: 'Add grid-column: span 2; inside .hero-tile.',
        checks: [
          { selector: '.hero-tile', property: 'grid-column', acceptedValues: ['span 2'], message: 'Set grid-column: span 2 on .hero-tile.' },
        ],
        explanation: 'grid-column: span 2 lets an item occupy two adjacent column tracks.',
      },
    ],
    quiz: [
      {
        id: 'css-42-q1',
        question: 'What does the CSS Grid fr unit represent?',
        options: [
          'A fixed pixel ratio',
          'A fraction of available space inside the grid container',
          'Font-relative line height',
          'Viewport frame rate',
        ],
        correctIndex: 1,
        explanation: 'fr stands for a fractional share of remaining available space.',
      },
      {
        id: 'css-42-q2',
        question: 'Which property defines the columns of a grid container?',
        options: ['grid-columns', 'grid-template-columns', 'grid-auto-flow', 'column-count'],
        correctIndex: 1,
        explanation: 'grid-template-columns specifies the number and sizing of grid column tracks.',
      },
      {
        id: 'css-42-q3',
        question: 'How do you make a grid item span across two columns?',
        options: ['col-span: 2', 'grid-column: span 2', 'flex: 2', 'columns: 2'],
        correctIndex: 1,
        explanation: 'grid-column: span 2 stretches the item across two column tracks.',
      },
    ],
  },
  {
    number: 43,
    slug: 'css-media-queries',
    title: 'CSS Media Queries',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'How @media rules apply CSS conditionally based on viewport width or device features',
      'Mobile-first min-width breakpoints vs desktop-first max-width breakpoints',
      'Adapting typography, padding, and multi-column grids across screen sizes',
    ],
    introduction:
      'CSS Media Queries allow your stylesheet to adapt to different screen widths, orientations, and user preferences such as reduced motion or dark mode.',
    detailedExplanation: [
      'A media query wraps standard CSS rules inside @media (...) { ... }. When the condition—such as (min-width: 768px) or (max-width: 600px)—matches the browser viewport, those rules take effect.',
      'In modern mobile-first CSS, you write base styles for small screens first and progressively enhance layout columns at larger min-width breakpoints.',
    ],
    syntaxTitle: 'Media Query Syntax',
    syntaxCode: `/* Mobile base styles */
.panel {
  padding: 16px;
  font-size: 16px;
}

/* Tablet and larger screens */
@media (min-width: 768px) {
  .panel {
    padding: 32px;
    font-size: 18px;
  }
}`,
    syntaxNotes: [
      'min-width: 768px activates when the viewport is 768px wide or wider.',
      'max-width: 767px activates when the viewport is 767px wide or narrower.',
      'Combine conditions using the and keyword: @media screen and (min-width: 640px).',
    ],
    htmlExample: `<div class="responsive-banner">
  <h2>Resize Preview to Test Breakpoint</h2>
  <p>Use the Tablet (768px) or Mobile (375px) viewport toggles above.</p>
</div>`,
    cssExample: `.responsive-banner {
  padding: 24px;
  border-radius: 12px;
  background-color: #1572b6;
  color: #ffffff;
  font-family: Arial, sans-serif;
}

@media (max-width: 600px) {
  .responsive-banner {
    background-color: #10243a;
    padding: 16px;
    text-align: center;
  }
}`,
    editorExplanation:
      'Try switching the preview viewport toggle above from Desktop to Mobile (375px) to see the @media (max-width: 600px) styles activate live.',
    exercises: [
      {
        id: 'css-43-ex-1',
        title: 'Write a Mobile Max-Width Breakpoint',
        prompt:
          'Inside an @media (max-width: 600px) rule, style .banner with background-color: #10243a and padding: 12px.',
        starterHtml: `<div class="banner">Responsive CSS Banner</div>`,
        starterCss: `.banner {
  background-color: #1572b6;
  color: #ffffff;
  padding: 28px;
}

/* Add @media (max-width: 600px) below */`,
        solutionCss: `.banner {
  background-color: #1572b6;
  color: #ffffff;
  padding: 28px;
}

@media (max-width: 600px) {
  .banner {
    background-color: #10243a;
    padding: 12px;
  }
}`,
        hint: 'Wrap a .banner { background-color: #10243a; padding: 12px; } rule inside @media (max-width: 600px) { ... }.',
        checks: [
          { selector: '@media', property: 'background-color', acceptedValues: ['#10243a'], message: 'Inside @media, set background-color: #10243a.' },
          { selector: '@media', property: 'padding', acceptedValues: ['12px'], message: 'Inside @media, set padding: 12px.' },
        ],
        rawMustInclude: [
          { pattern: '@media\\s*\\(\\s*max-width\\s*:\\s*600px\\s*\\)', message: 'Include @media (max-width: 600px).' },
        ],
        explanation: 'Media queries override earlier styles whenever the viewport matches the specified width condition.',
      },
      {
        id: 'css-43-ex-2',
        title: 'Expand Grid Columns at 768px',
        prompt:
          'Inside @media (min-width: 768px), set .layout grid-template-columns to repeat(2, 1fr).',
        starterHtml: `<div class="layout">
  <div class="col">Column 1</div>
  <div class="col">Column 2</div>
</div>`,
        starterCss: `.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.col {
  background-color: #e2e8f0;
  padding: 14px;
}`,
        solutionCss: `.layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.col {
  background-color: #e2e8f0;
  padding: 14px;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: repeat(2, 1fr);
  }
}`,
        hint: 'Add @media (min-width: 768px) { .layout { grid-template-columns: repeat(2, 1fr); } }.',
        checks: [
          { selector: '@media', property: 'grid-template-columns', valuePattern: 'repeat\\(\\s*2\\s*,\\s*1fr\\s*\\)|1fr\\s+1fr', message: 'Set grid-template-columns: repeat(2, 1fr) inside @media.' },
        ],
        rawMustInclude: [
          { pattern: '@media\\s*\\(\\s*min-width\\s*:\\s*768px\\s*\\)', message: 'Use @media (min-width: 768px).' },
        ],
        explanation: 'Mobile-first breakpoints keep mobile single-column and add columns once the viewport reaches 768px.',
      },
    ],
    quiz: [
      {
        id: 'css-43-q1',
        question: 'Which @media condition targets screens 768px wide or larger?',
        options: [
          '@media (max-width: 768px)',
          '@media (min-width: 768px)',
          '@media (width < 768px)',
          '@media (screen: 768px)',
        ],
        correctIndex: 1,
        explanation: 'min-width: 768px applies when viewport width is at least 768px.',
      },
      {
        id: 'css-43-q2',
        question: 'What does a mobile-first stylesheet prioritize first?',
        options: [
          'Desktop styles followed by larger breakpoints',
          'Base styles for small screens, then min-width enhancements',
          'Fixed pixel widths only',
          'Print stylesheets only',
        ],
        correctIndex: 1,
        explanation: 'Mobile-first writes compact base styles first and scales up via min-width media queries.',
      },
      {
        id: 'css-43-q3',
        question: 'Which at-rule begins a CSS media query?',
        options: ['@query', '@media', '@viewport', '@responsive'],
        correctIndex: 1,
        explanation: '@media introduces conditional CSS media query blocks.',
      },
    ],
  },
  {
    number: 44,
    slug: 'responsive-web-design',
    title: 'Responsive Web Design',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Using fluid widths, max-width containers, and flexible images (max-width: 100%)',
      'Creating intrinsic responsive grids with repeat(auto-fit, minmax(..., 1fr))',
      'Using clamp() for fluid typography that scales smoothly across screen sizes',
    ],
    introduction:
      'Responsive Web Design (RWD) ensures websites look sharp and remain usable across phones, tablets, laptops, and wide monitors without horizontal scrolling.',
    detailedExplanation: [
      'Three core pillars power responsive layouts: fluid containers (width: 100%; max-width: 1100px), flexible media (img { max-width: 100%; height: auto; }), and adaptive layouts via Grid, Flexbox, and Media Queries.',
      'Modern CSS functions like minmax() and clamp() reduce the number of breakpoints needed by making grids and typography scale smoothly between minimum and maximum limits.',
    ],
    syntaxTitle: 'Fluid Container, Media & Grid Patterns',
    syntaxCode: `.container {
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
  padding: 0 16px;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
}

.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}`,
    syntaxNotes: [
      'Never set fixed pixel widths on main wrappers without max-width; prefer width: 100%; max-width: 960px.',
      'box-sizing: border-box prevents padding from causing horizontal overflow on width: 100% blocks.',
      'clamp(min, preferred, max) keeps headings legible on phones and balanced on large monitors.',
    ],
    htmlExample: `<div class="page-wrap">
  <h1 class="fluid-title">Responsive Card Grid</h1>
  <div class="auto-grid">
    <div class="card">Fluid Card 1</div>
    <div class="card">Fluid Card 2</div>
    <div class="card">Fluid Card 3</div>
  </div>
</div>`,
    cssExample: `* {
  box-sizing: border-box;
}

.page-wrap {
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  font-family: Arial, sans-serif;
}

.fluid-title {
  font-size: clamp(1.5rem, 3vw, 2.25rem);
  color: #10243a;
}

.auto-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 16px;
}

.card {
  padding: 20px;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
}`,
    editorExplanation:
      'auto-fit paired with minmax(180px, 1fr) automatically reflows the 3 cards into 3 columns on desktop, 2 on tablet, and 1 on mobile.',
    exercises: [
      {
        id: 'css-44-ex-1',
        title: 'Create a Fluid Centered Container',
        prompt:
          'Style .wrapper with width: 100%, max-width: 900px, and margin: 0 auto.',
        starterHtml: `<div class="wrapper">
  <p>Responsive wrapper container.</p>
</div>`,
        starterCss: `.wrapper {
  background-color: #f4f6fa;
  padding: 20px;
}`,
        solutionCss: `.wrapper {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  background-color: #f4f6fa;
  padding: 20px;
}`,
        hint: 'Add width: 100%; max-width: 900px; margin: 0 auto; inside .wrapper.',
        checks: [
          { selector: '.wrapper', property: 'width', acceptedValues: ['100%'], message: 'Set width: 100% on .wrapper.' },
          { selector: '.wrapper', property: 'max-width', acceptedValues: ['900px'], message: 'Set max-width: 900px on .wrapper.' },
          { selector: '.wrapper', property: 'margin', acceptedValues: ['0 auto'], message: 'Set margin: 0 auto on .wrapper.' },
        ],
        explanation: 'width: 100% combined with max-width keeps content full-width on phones and capped on wide monitors.',
      },
      {
        id: 'css-44-ex-2',
        title: 'Make Images Responsive',
        prompt: 'Style img with max-width: 100% and height: auto so images never overflow their container.',
        starterHtml: `<div class="frame">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='220'%3E%3Crect width='800' height='220' fill='%231572B6'/%3E%3Ctext x='40' y='125' fill='white' font-size='32' font-family='Arial'%3EResponsive Image%3C/text%3E%3C/svg%3E" alt="Responsive blue banner" />
</div>`,
        starterCss: `.frame {
  width: 300px;
  border: 2px solid #cbd5e1;
  padding: 8px;
}

img {

}`,
        solutionCss: `.frame {
  width: 300px;
  border: 2px solid #cbd5e1;
  padding: 8px;
}

img {
  max-width: 100%;
  height: auto;
}`,
        hint: 'Inside img { ... }, add max-width: 100%; height: auto;.',
        checks: [
          { selector: 'img', property: 'max-width', acceptedValues: ['100%'], message: 'Set max-width: 100% on img.' },
          { selector: 'img', property: 'height', acceptedValues: ['auto'], message: 'Set height: auto on img.' },
        ],
        explanation: 'max-width: 100% with height: auto shrinks oversized images proportionally without distortion.',
      },
    ],
    quiz: [
      {
        id: 'css-44-q1',
        question: 'Which CSS declaration pair keeps images proportional without overflowing their parent?',
        options: [
          'width: 1000px; height: 200px;',
          'max-width: 100%; height: auto;',
          'min-width: 100%; overflow: scroll;',
          'float: left; display: inline;',
        ],
        correctIndex: 1,
        explanation: 'max-width: 100% caps image width to its container while height: auto preserves aspect ratio.',
      },
      {
        id: 'css-44-q2',
        question: 'What does clamp(16px, 2.5vw, 28px) achieve?',
        options: [
          'Locks font size permanently to 16px',
          'Creates fluid sizing bounded between 16px and 28px',
          'Hides text below 768px',
          'Applies styles only when printing',
        ],
        correctIndex: 1,
        explanation: 'clamp() scales between a defined minimum and maximum size smoothly.',
      },
      {
        id: 'css-44-q3',
        question: 'Why combine width: 100% with max-width: 1200px?',
        options: [
          'To force horizontal scrollbars on phones',
          'To stay fluid on narrow screens and readable on large monitors',
          'To disable CSS Grid',
          'To prevent box-sizing from working',
        ],
        correctIndex: 1,
        explanation: 'Containers shrink fluidly on mobile while capping line length on desktops.',
      },
    ],
  },
  {
    number: 45,
    slug: 'css-transitions',
    title: 'CSS Transitions',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Smoothly animating CSS property changes on hover, focus, or active states',
      'Configuring transition-property, transition-duration, and transition-timing-function',
      'Writing clean shorthand transition declarations for crisp UI interactions',
    ],
    introduction:
      'CSS Transitions let property values change smoothly over a chosen duration instead of snapping abruptly when a user hovers, focuses, or toggles a state.',
    detailedExplanation: [
      'Attach transition on the element’s base rule (not just inside :hover) so the animation runs smoothly both when hovering in and when moving the pointer away.',
      'For smooth 60fps performance, prefer transitioning transform, opacity, background-color, and color rather than layout-heavy properties like width or top.',
    ],
    syntaxTitle: 'Transition Shorthand & Sub-Properties',
    syntaxCode: `.btn {
  background-color: #1572b6;
  color: #ffffff;
  transition: background-color 0.25s ease, transform 0.25s ease;
}

.btn:hover {
  background-color: #10243a;
  transform: translateY(-2px);
}`,
    syntaxNotes: [
      'Shorthand order: property duration timing-function delay.',
      'Common timing functions include ease, ease-in-out, linear, and cubic-bezier(...).',
      'Use durations around 0.15s–0.3s for snappy interactive buttons and links.',
    ],
    htmlExample: `<button class="smooth-btn">Hover Over Me</button>`,
    cssExample: `.smooth-btn {
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background-color: #1572b6;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease, transform 0.2s ease;
}

.smooth-btn:hover {
  background-color: #10243a;
  transform: translateY(-3px);
}`,
    editorExplanation:
      'Hover over the button in the Live Preview to watch background-color and transform animate smoothly over 0.3s and 0.2s.',
    exercises: [
      {
        id: 'css-45-ex-1',
        title: 'Animate Button Hover Color',
        prompt:
          'Add transition: background-color 0.3s ease on .action-btn and change .action-btn:hover background-color to #10243a.',
        starterHtml: `<button class="action-btn">Learn More</button>`,
        starterCss: `.action-btn {
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  background-color: #1572b6;
  color: #ffffff;
  cursor: pointer;
}

.action-btn:hover {

}`,
        solutionCss: `.action-btn {
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  background-color: #1572b6;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.action-btn:hover {
  background-color: #10243a;
}`,
        hint: 'Add transition: background-color 0.3s ease; to .action-btn and background-color: #10243a; inside .action-btn:hover.',
        checks: [
          { selector: '.action-btn', property: 'transition', valuePattern: 'background-color\\s+0?\\.3s|0?\\.3s', message: 'Add transition: background-color 0.3s ease on .action-btn.' },
          { selector: '.action-btn:hover', property: 'background-color', acceptedValues: ['#10243a'], message: 'Set background-color: #10243a on .action-btn:hover.' },
        ],
        explanation: 'Placing transition on the base .action-btn selector animates both hover enter and hover leave cleanly.',
      },
      {
        id: 'css-45-ex-2',
        title: 'Fade Opacity with Transition Duration',
        prompt:
          'Style .fade-card with opacity: 0.8 and transition-duration: 0.4s, then set .fade-card:hover opacity to 1.',
        starterHtml: `<div class="fade-card">Hover to brighten</div>`,
        starterCss: `.fade-card {
  padding: 20px;
  background-color: #1572b6;
  color: #ffffff;
}

.fade-card:hover {

}`,
        solutionCss: `.fade-card {
  padding: 20px;
  background-color: #1572b6;
  color: #ffffff;
  opacity: 0.8;
  transition-duration: 0.4s;
}

.fade-card:hover {
  opacity: 1;
}`,
        hint: 'Set opacity: 0.8; and transition-duration: 0.4s; on .fade-card, and opacity: 1; on .fade-card:hover.',
        checks: [
          { selector: '.fade-card', property: 'opacity', acceptedValues: ['0.8'], message: 'Set opacity: 0.8 on .fade-card.' },
          { selector: '.fade-card', property: 'transition-duration', acceptedValues: ['0.4s', '.4s'], message: 'Set transition-duration: 0.4s on .fade-card.' },
          { selector: '.fade-card:hover', property: 'opacity', acceptedValues: ['1'], message: 'Set opacity: 1 on .fade-card:hover.' },
        ],
        explanation: 'transition-duration controls how long the opacity transition takes to complete.',
      },
    ],
    quiz: [
      {
        id: 'css-45-q1',
        question: 'Where should the transition property usually be declared so both enter and exit animate smoothly?',
        options: [
          'Only inside :hover',
          'On the element’s base rule',
          'Only inside @keyframes',
          'Inside the HTML tag attribute',
        ],
        correctIndex: 1,
        explanation: 'Declaring transition on the base rule ensures smooth transitions in both directions.',
      },
      {
        id: 'css-45-q2',
        question: 'Which timing function keeps transition speed completely constant from start to finish?',
        options: ['ease', 'linear', 'ease-in', 'ease-out'],
        correctIndex: 1,
        explanation: 'linear moves at a constant speed with no acceleration or deceleration.',
      },
      {
        id: 'css-45-q3',
        question: 'Which CSS properties are fastest for the browser to transition?',
        options: [
          'transform and opacity',
          'width and border-width',
          'margin-left and height',
          'font-size and top',
        ],
        correctIndex: 0,
        explanation: 'transform and opacity are GPU-composited without triggering expensive layout reflows.',
      },
    ],
  },
  {
    number: 46,
    slug: 'css-transforms',
    title: 'CSS Transforms',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Moving, scaling, rotating, and skewing elements with the transform property',
      'Combining multiple transform functions in a single declaration',
      'Adjusting pivot points using transform-origin',
    ],
    introduction:
      'CSS Transforms let you visually shift, scale, rotate, or skew elements without disrupting the layout position of surrounding siblings.',
    detailedExplanation: [
      'Common transform functions include translate(x, y), scale(factor), rotate(deg), and skew(deg). Because transforms work in a visual coordinate layer, surrounding elements stay put—making transforms ideal for hover lifts and interactive icons.',
      'You can chain multiple functions separated by spaces, such as transform: translateY(-4px) scale(1.03);, and adjust the pivot point using transform-origin.',
    ],
    syntaxTitle: 'Transform Functions Syntax',
    syntaxCode: `.card:hover {
  transform: translateY(-6px) scale(1.03);
}

.badge {
  transform: rotate(-4deg);
  transform-origin: center;
}`,
    syntaxNotes: [
      'Multiple functions in one transform property are applied in order from left to right.',
      'Positive rotate angles turn clockwise; negative angles turn counter-clockwise.',
      'transform-origin defaults to center (50% 50%).',
    ],
    htmlExample: `<div class="transform-row">
  <div class="tile lift">Lift on Hover</div>
  <div class="tile spin">Rotated Badge</div>
</div>`,
    cssExample: `.transform-row {
  display: flex;
  gap: 20px;
  padding: 20px;
  font-family: Arial, sans-serif;
}

.tile {
  padding: 20px;
  border-radius: 10px;
  background-color: #1572b6;
  color: #ffffff;
  font-weight: 600;
  transition: transform 0.25s ease;
}

.lift:hover {
  transform: translateY(-6px) scale(1.05);
}

.spin {
  background-color: #e34f26;
  transform: rotate(-3deg);
}`,
    editorExplanation:
      'Hover over the first tile to trigger translateY(-6px) scale(1.05), while the second tile starts tilted with rotate(-3deg).',
    exercises: [
      {
        id: 'css-46-ex-1',
        title: 'Scale a Card on Hover',
        prompt: 'Set .zoom-card:hover transform to scale(1.05) and add transition: transform 0.25s ease on .zoom-card.',
        starterHtml: `<div class="zoom-card">Hover to scale</div>`,
        starterCss: `.zoom-card {
  width: 180px;
  padding: 20px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 10px;
}

.zoom-card:hover {

}`,
        solutionCss: `.zoom-card {
  width: 180px;
  padding: 20px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 10px;
  transition: transform 0.25s ease;
}

.zoom-card:hover {
  transform: scale(1.05);
}`,
        hint: 'Add transition: transform 0.25s ease; to .zoom-card and transform: scale(1.05); to .zoom-card:hover.',
        checks: [
          { selector: '.zoom-card', property: 'transition', valuePattern: 'transform', message: 'Add a transform transition on .zoom-card.' },
          { selector: '.zoom-card:hover', property: 'transform', acceptedValues: ['scale(1.05)'], message: 'Set transform: scale(1.05) on .zoom-card:hover.' },
        ],
        explanation: 'scale(1.05) enlarges the card by 5% visually without pushing adjacent elements.',
      },
      {
        id: 'css-46-ex-2',
        title: 'Rotate and Set Origin',
        prompt: 'Style .tag with transform: rotate(5deg) and transform-origin: top left.',
        starterHtml: `<div class="tag">Featured</div>`,
        starterCss: `.tag {
  display: inline-block;
  padding: 8px 16px;
  background-color: #e34f26;
  color: #ffffff;
}`,
        solutionCss: `.tag {
  display: inline-block;
  padding: 8px 16px;
  background-color: #e34f26;
  color: #ffffff;
  transform: rotate(5deg);
  transform-origin: top left;
}`,
        hint: 'Add transform: rotate(5deg); and transform-origin: top left; inside .tag.',
        checks: [
          { selector: '.tag', property: 'transform', acceptedValues: ['rotate(5deg)'], message: 'Set transform: rotate(5deg) on .tag.' },
          { selector: '.tag', property: 'transform-origin', acceptedValues: ['top left'], message: 'Set transform-origin: top left on .tag.' },
        ],
        explanation: 'transform-origin: top left rotates the element around its upper-left corner instead of its center.',
      },
    ],
    quiz: [
      {
        id: 'css-46-q1',
        question: 'Does applying transform: translateX(40px) shift neighboring elements in document flow?',
        options: [
          'Yes, it pushes siblings to the right',
          'No, transforms do not alter surrounding layout flow',
          'Only inside Flexbox',
          'Only when display is inline',
        ],
        correctIndex: 1,
        explanation: 'Transforms operate visually after layout, keeping surrounding elements stationary.',
      },
      {
        id: 'css-46-q2',
        question: 'Which transform function resizes an element visually?',
        options: ['resize()', 'zoom()', 'scale()', 'size()'],
        correctIndex: 2,
        explanation: 'scale() increases or decreases the visual scale of an element.',
      },
      {
        id: 'css-46-q3',
        question: 'Which property changes the pivot point for rotate() and scale()?',
        options: ['pivot-point', 'transform-anchor', 'transform-origin', 'rotate-center'],
        correctIndex: 2,
        explanation: 'transform-origin sets the reference point around which transforms occur.',
      },
    ],
  },
  {
    number: 47,
    slug: 'css-animations',
    title: 'CSS Animations',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Defining multi-step keyframes with @keyframes',
      'Applying animations using animation-name, duration, iteration-count, and shorthand',
      'Creating looping pulses, spinners, and entrance fades cleanly',
    ],
    introduction:
      'CSS Animations let elements play multi-step motion sequences automatically—looping, alternating, or running on page load using @keyframes.',
    detailedExplanation: [
      'First define the animation timeline with @keyframes name { from { ... } to { ... } } or percentage stops (0%, 50%, 100%).',
      'Next bind the timeline to a selector with the animation property, specifying duration, timing function, and optional iteration count such as infinite.',
    ],
    syntaxTitle: '@keyframes and animation Syntax',
    syntaxCode: `@keyframes floatUp {
  0% {
    opacity: 0;
    transform: translateY(14px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.notice {
  animation: floatUp 0.8s ease forwards;
}`,
    syntaxNotes: [
      'forwards (animation-fill-mode) keeps the final keyframe styles after the animation ends.',
      'infinite repeats the animation continuously.',
      'Respect users who prefer reduced motion using @media (prefers-reduced-motion: reduce).',
    ],
    htmlExample: `<div class="pulse-box">Live CSS Pulse</div>`,
    cssExample: `@keyframes pulseGlow {
  0%, 100% {
    transform: scale(1);
    background-color: #1572b6;
  }
  50% {
    transform: scale(1.05);
    background-color: #0878e8;
  }
}

.pulse-box {
  display: inline-block;
  padding: 16px 28px;
  border-radius: 10px;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-weight: 700;
  animation: pulseGlow 2s ease-in-out infinite;
}`,
    editorExplanation:
      'The @keyframes pulseGlow timeline smoothly scales and brightens .pulse-box every 2 seconds infinitely.',
    exercises: [
      {
        id: 'css-47-ex-1',
        title: 'Define a Fade-In Keyframe Animation',
        prompt:
          'Create @keyframes fadeIn from opacity: 0 to opacity: 1, and apply animation: fadeIn 1s ease to .card.',
        starterHtml: `<div class="card">Animated Card</div>`,
        starterCss: `/* Define @keyframes fadeIn */

.card {
  padding: 20px;
  background-color: #10243a;
  color: #ffffff;
}`,
        solutionCss: `@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.card {
  padding: 20px;
  background-color: #10243a;
  color: #ffffff;
  animation: fadeIn 1s ease;
}`,
        hint: 'Add @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } } and animation: fadeIn 1s ease; inside .card.',
        checks: [
          { selector: '@keyframes', property: 'name', acceptedValues: ['fadein'], message: 'Define @keyframes fadeIn.' },
          { selector: '.card', property: 'animation', valuePattern: 'fadein\\s+1s', message: 'Apply animation: fadeIn 1s ease to .card.' },
        ],
        rawMustInclude: [
          { pattern: '@keyframes\\s+fadeIn', message: 'Include @keyframes fadeIn.' },
        ],
        explanation: '@keyframes declares the named animation steps and animation attaches them to .card.',
      },
      {
        id: 'css-47-ex-2',
        title: 'Create an Infinite Spinner',
        prompt:
          'Create @keyframes spin rotating from 0deg to 360deg and apply animation: spin 1.5s linear infinite to .spinner.',
        starterHtml: `<div class="spinner"></div>`,
        starterCss: `/* Define @keyframes spin */

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #cbd5e1;
  border-top-color: #1572b6;
  border-radius: 50%;
}`,
        solutionCss: `@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #cbd5e1;
  border-top-color: #1572b6;
  border-radius: 50%;
  animation: spin 1.5s linear infinite;
}`,
        hint: 'Add @keyframes spin with transform: rotate(0deg) to rotate(360deg), and animation: spin 1.5s linear infinite; on .spinner.',
        checks: [
          { selector: '@keyframes', property: 'name', acceptedValues: ['spin'], message: 'Define @keyframes spin.' },
          { selector: '.spinner', property: 'animation', valuePattern: 'spin\\s+1\\.5s\\s+linear\\s+infinite', message: 'Set animation: spin 1.5s linear infinite on .spinner.' },
        ],
        rawMustInclude: [
          { pattern: '@keyframes\\s+spin', message: 'Include @keyframes spin.' },
        ],
        explanation: 'linear timing combined with infinite produces seamless continuous rotation.',
      },
    ],
    quiz: [
      {
        id: 'css-47-q1',
        question: 'Which rule defines the steps of a CSS animation?',
        options: ['@animate', '@frames', '@keyframes', '@transition'],
        correctIndex: 2,
        explanation: '@keyframes defines named animation timelines.',
      },
      {
        id: 'css-47-q2',
        question: 'Which animation-iteration-count value repeats an animation forever?',
        options: ['always', 'loop', 'infinite', 'repeat'],
        correctIndex: 2,
        explanation: 'infinite repeats the animation indefinitely.',
      },
      {
        id: 'css-47-q3',
        question: 'What does animation-fill-mode: forwards do?',
        options: [
          'Plays the animation backwards',
          'Retains the ending keyframe styles after the animation completes',
          'Skips the animation delay',
          'Halves the animation duration',
        ],
        correctIndex: 1,
        explanation: 'forwards preserves the final keyframe property values once the animation finishes.',
      },
    ],
  },
  {
    number: 48,
    slug: 'css-2d-transforms',
    title: 'CSS 2D Transforms',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Using 2D coordinate functions: translate(x, y), scale(x, y), rotate(angle), skew(x, y)',
      'Difference between translateX/translateY and absolute positioning',
      'Combining 2D transforms cleanly for slanted badges and interactive tiles',
    ],
    introduction:
      'CSS 2D Transforms manipulate elements across the flat X (horizontal) and Y (vertical) axes using translate, rotate, scale, skew, and matrix.',
    detailedExplanation: [
      'translate(x, y) shifts an element horizontally and vertically from its normal position. scale(x, y) stretches or shrinks each axis independently, and skewX()/skewY() tilts edges along an axis.',
      'Unlike top/left offsets, 2D transforms run directly on the GPU compositor, delivering smoother UI interactions.',
    ],
    syntaxTitle: '2D Transform Functions',
    syntaxCode: `.moved {
  transform: translate(24px, 12px);
}

.tilted {
  transform: skewX(-12deg);
}

.scaled {
  transform: scale(1.2, 0.9);
}`,
    syntaxNotes: [
      'skewX(deg) slants vertical edges horizontally; skewY(deg) slants horizontal edges vertically.',
      'translateX(20px) moves along the horizontal axis only.',
      'Percentage values inside translate(50%, 50%) are relative to the element’s own width and height.',
    ],
    htmlExample: `<div class="ribbon">2D Skewed Ribbon</div>
<div class="shifted">Translated Box</div>`,
    cssExample: `.ribbon {
  display: inline-block;
  padding: 10px 24px;
  background-color: #1572b6;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-weight: 700;
  transform: skewX(-12deg);
}

.shifted {
  margin-top: 20px;
  width: 180px;
  padding: 14px;
  background-color: #10243a;
  color: #ffffff;
  font-family: Arial, sans-serif;
  transform: translate(24px, 8px);
}`,
    editorExplanation:
      'skewX(-12deg) creates a dynamic angled badge while translate(24px, 8px) offsets the second box on X and Y axes.',
    exercises: [
      {
        id: 'css-48-ex-1',
        title: 'Translate an Element on Both Axes',
        prompt: 'Apply transform: translate(30px, 15px) to .move-box.',
        starterHtml: `<div class="move-box">2D Move</div>`,
        starterCss: `.move-box {
  width: 140px;
  padding: 16px;
  background-color: #1572b6;
  color: #ffffff;
}`,
        solutionCss: `.move-box {
  width: 140px;
  padding: 16px;
  background-color: #1572b6;
  color: #ffffff;
  transform: translate(30px, 15px);
}`,
        hint: 'Add transform: translate(30px, 15px); inside .move-box.',
        checks: [
          { selector: '.move-box', property: 'transform', acceptedValues: ['translate(30px, 15px)'], message: 'Set transform: translate(30px, 15px) on .move-box.' },
        ],
        explanation: 'translate(30px, 15px) shifts the element 30px right and 15px down.',
      },
      {
        id: 'css-48-ex-2',
        title: 'Skew a Badge Along X',
        prompt: 'Apply transform: skewX(-10deg) to .skew-badge.',
        starterHtml: `<span class="skew-badge">PRO TRACK</span>`,
        starterCss: `.skew-badge {
  display: inline-block;
  padding: 8px 18px;
  background-color: #e34f26;
  color: #ffffff;
  font-weight: 700;
}`,
        solutionCss: `.skew-badge {
  display: inline-block;
  padding: 8px 18px;
  background-color: #e34f26;
  color: #ffffff;
  font-weight: 700;
  transform: skewX(-10deg);
}`,
        hint: 'Add transform: skewX(-10deg); inside .skew-badge.',
        checks: [
          { selector: '.skew-badge', property: 'transform', acceptedValues: ['skewx(-10deg)'], message: 'Set transform: skewX(-10deg) on .skew-badge.' },
        ],
        explanation: 'skewX(-10deg) slants the element along the horizontal X axis by -10 degrees.',
      },
    ],
    quiz: [
      {
        id: 'css-48-q1',
        question: 'In translate(50%, -20px), what is 50% calculated relative to?',
        options: [
          'The browser viewport width',
          'The element’s own width',
          'The root font size',
          'The parent margin',
        ],
        correctIndex: 1,
        explanation: 'Percentage values inside translate() are relative to the transformed element itself.',
      },
      {
        id: 'css-48-q2',
        question: 'Which 2D transform function slants an element along the horizontal axis?',
        options: ['rotateX()', 'slantX()', 'skewX()', 'tilt()'],
        correctIndex: 2,
        explanation: 'skewX() tilts an element along the X axis.',
      },
      {
        id: 'css-48-q3',
        question: 'What does scale(2, 0.5) do?',
        options: [
          'Doubles height and halves width',
          'Doubles width and halves height',
          'Rotates 2 degrees and moves 0.5px',
          'Changes opacity to 0.5',
        ],
        correctIndex: 1,
        explanation: 'The first value scales X (width) by 2 and the second scales Y (height) by 0.5.',
      },
    ],
  },
  {
    number: 49,
    slug: 'css-3d-transforms',
    title: 'CSS 3D Transforms',
    level: 'Advanced',
    topicCategory: 'Responsive & Transforms',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Creating 3D depth with perspective and rotateX / rotateY / rotateZ',
      'Using transform-style: preserve-3d for nested 3D faces',
      'Controlling backface-visibility when building flip cards',
    ],
    introduction:
      'CSS 3D Transforms add a Z axis pointing toward and away from the viewer, enabling realistic perspective tilts, depth layers, and 3D flip cards in pure CSS.',
    detailedExplanation: [
      'To perceive 3D depth, apply perspective (for example perspective: 800px on the parent container or perspective(800px) inside transform). Smaller perspective values create stronger 3D distortion.',
      'When building two-sided flip cards, set transform-style: preserve-3d on the rotating card wrapper and backface-visibility: hidden on both faces so the back face stays invisible until rotated.',
    ],
    syntaxTitle: '3D Perspective & Rotation Syntax',
    syntaxCode: `.scene {
  perspective: 800px;
}

.card-3d {
  transform-style: preserve-3d;
  transition: transform 0.6s ease;
}

.scene:hover .card-3d {
  transform: rotateY(180deg);
}

.face {
  backface-visibility: hidden;
}`,
    syntaxNotes: [
      'rotateX() tilts forward/backward around the horizontal axis; rotateY() spins left/right around the vertical axis.',
      'perspective on the parent sets a shared vanishing point for child 3D transforms.',
      'backface-visibility: hidden hides the mirror reverse of an element rotated past 90deg.',
    ],
    htmlExample: `<div class="scene">
  <div class="card-3d">Hover 3D Tilt</div>
</div>`,
    cssExample: `.scene {
  perspective: 700px;
  padding: 20px;
}

.card-3d {
  width: 220px;
  padding: 28px;
  border-radius: 12px;
  background-color: #1572b6;
  color: #ffffff;
  font-family: Arial, sans-serif;
  font-weight: 700;
  text-align: center;
  transition: transform 0.4s ease;
  transform: rotateY(12deg);
}

.scene:hover .card-3d {
  transform: rotateY(-12deg) rotateX(6deg);
}`,
    editorExplanation:
      'perspective: 700px gives .card-3d visible 3D foreshortening as rotateY and rotateX pivot smoothly on hover.',
    exercises: [
      {
        id: 'css-49-ex-1',
        title: 'Add 3D Perspective and rotateY',
        prompt: 'Set perspective: 800px on .stage and transform: rotateY(25deg) on .panel.',
        starterHtml: `<div class="stage">
  <div class="panel">3D CSS Panel</div>
</div>`,
        starterCss: `.stage {
  padding: 20px;
}

.panel {
  width: 180px;
  padding: 24px;
  background-color: #1572b6;
  color: #ffffff;
}`,
        solutionCss: `.stage {
  padding: 20px;
  perspective: 800px;
}

.panel {
  width: 180px;
  padding: 24px;
  background-color: #1572b6;
  color: #ffffff;
  transform: rotateY(25deg);
}`,
        hint: 'Add perspective: 800px; inside .stage and transform: rotateY(25deg); inside .panel.',
        checks: [
          { selector: '.stage', property: 'perspective', acceptedValues: ['800px'], message: 'Set perspective: 800px on .stage.' },
          { selector: '.panel', property: 'transform', acceptedValues: ['rotatey(25deg)'], message: 'Set transform: rotateY(25deg) on .panel.' },
        ],
        explanation: 'Without perspective, rotateY looks like simple horizontal squishing; perspective reveals true 3D foreshortening.',
      },
      {
        id: 'css-49-ex-2',
        title: 'Preserve 3D and Hide Backface',
        prompt:
          'Style .flipper with transform-style: preserve-3d and .face with backface-visibility: hidden.',
        starterHtml: `<div class="flipper">
  <div class="face">Front</div>
</div>`,
        starterCss: `.flipper {
  width: 160px;
}

.face {
  padding: 20px;
  background-color: #10243a;
  color: #ffffff;
}`,
        solutionCss: `.flipper {
  width: 160px;
  transform-style: preserve-3d;
}

.face {
  padding: 20px;
  background-color: #10243a;
  color: #ffffff;
  backface-visibility: hidden;
}`,
        hint: 'Add transform-style: preserve-3d; to .flipper and backface-visibility: hidden; to .face.',
        checks: [
          { selector: '.flipper', property: 'transform-style', acceptedValues: ['preserve-3d'], message: 'Set transform-style: preserve-3d on .flipper.' },
          { selector: '.face', property: 'backface-visibility', acceptedValues: ['hidden'], message: 'Set backface-visibility: hidden on .face.' },
        ],
        explanation: 'preserve-3d keeps child faces positioned in 3D space while backface-visibility: hidden prevents reversed rear text from showing through.',
      },
    ],
    quiz: [
      {
        id: 'css-49-q1',
        question: 'Which CSS property creates 3D depth foreshortening on child elements?',
        options: ['z-index', 'perspective', 'depth', 'box-shadow'],
        correctIndex: 1,
        explanation: 'perspective defines the distance between the viewer and the z=0 plane.',
      },
      {
        id: 'css-49-q2',
        question: 'What does backface-visibility: hidden do?',
        options: [
          'Deletes an element after animation',
          'Hides the back side of an element when rotated away from the viewer',
          'Disables 3D transforms',
          'Prevents hover events',
        ],
        correctIndex: 1,
        explanation: 'It hides the element’s reverse face when rotated past 90 degrees.',
      },
      {
        id: 'css-49-q3',
        question: 'Which value allows nested children to share a parent’s 3D space?',
        options: [
          'transform-style: flat',
          'transform-style: preserve-3d',
          'position: sticky',
          'display: 3d-grid',
        ],
        correctIndex: 1,
        explanation: 'transform-style: preserve-3d keeps children in 3D space rather than flattening them.',
      },
    ],
  },
  {
    number: 50,
    slug: 'css-tooltips',
    title: 'CSS Tooltips',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Building pure-CSS hover and focus tooltips using position: relative and position: absolute',
      'Fading and centering tooltip text cleanly with opacity, visibility, and transform',
      'Making tooltips keyboard accessible via :focus-within or :focus',
    ],
    introduction:
      'CSS Tooltips display helpful extra context when a user hovers or focuses on an element—built entirely with CSS positioning and transitions without any JavaScript.',
    detailedExplanation: [
      'Set position: relative on the trigger wrapper and position: absolute on the tooltip bubble inside it. Use bottom: 120%; left: 50%; transform: translateX(-50%); to center the bubble neatly above the trigger.',
      'Control visibility using opacity: 0 and visibility: hidden in the default state, then transition both to opacity: 1 and visibility: visible on :hover and :focus-within.',
    ],
    syntaxTitle: 'Pure CSS Tooltip Pattern',
    syntaxCode: `.tooltip-wrap {
  position: relative;
  display: inline-block;
}

.tooltip-text {
  visibility: hidden;
  opacity: 0;
  position: absolute;
  bottom: 125%;
  left: 50%;
  transform: translateX(-50%);
  transition: opacity 0.2s ease;
}

.tooltip-wrap:hover .tooltip-text,
.tooltip-wrap:focus-within .tooltip-text {
  visibility: visible;
  opacity: 1;
}`,
    syntaxNotes: [
      'Use visibility: hidden alongside opacity: 0 so invisible tooltips do not accidentally block pointer events.',
      'Including :focus-within ensures keyboard users tabbing to the button also see the tooltip.',
      'white-space: nowrap keeps short tooltip labels on a single crisp line.',
    ],
    htmlExample: `<div style="padding-top: 48px; padding-left: 40px;">
  <div class="tip-box">
    <button class="tip-trigger">Hover or Focus Me</button>
    <span class="tip-bubble">Saves your CSS lesson progress</span>
  </div>
</div>`,
    cssExample: `.tip-box {
  position: relative;
  display: inline-block;
  font-family: Arial, sans-serif;
}

.tip-trigger {
  padding: 10px 16px;
  border: none;
  border-radius: 6px;
  background-color: #1572b6;
  color: #ffffff;
  font-weight: 600;
  cursor: pointer;
}

.tip-bubble {
  visibility: hidden;
  opacity: 0;
  position: absolute;
  bottom: 125%;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  background-color: #10243a;
  color: #ffffff;
  font-size: 12px;
  padding: 6px 10px;
  border-radius: 6px;
  transition: opacity 0.2s ease;
}

.tip-box:hover .tip-bubble,
.tip-box:focus-within .tip-bubble {
  visibility: visible;
  opacity: 1;
}`,
    editorExplanation:
      'Hover or focus the button to reveal .tip-bubble positioned directly above it via position: absolute.',
    exercises: [
      {
        id: 'css-50-ex-1',
        title: 'Position a Hidden Tooltip Bubble',
        prompt:
          'Style .tooltip-wrap with position: relative and .tooltip-msg with position: absolute, opacity: 0, and visibility: hidden.',
        starterHtml: `<div class="tooltip-wrap">
  <span>Info</span>
  <span class="tooltip-msg">Helpful hint</span>
</div>`,
        starterCss: `.tooltip-wrap {
  display: inline-block;
}

.tooltip-msg {
  background-color: #10243a;
  color: #ffffff;
  padding: 6px 10px;
}`,
        solutionCss: `.tooltip-wrap {
  position: relative;
  display: inline-block;
}

.tooltip-msg {
  position: absolute;
  opacity: 0;
  visibility: hidden;
  background-color: #10243a;
  color: #ffffff;
  padding: 6px 10px;
}`,
        hint: 'Add position: relative; to .tooltip-wrap, and position: absolute; opacity: 0; visibility: hidden; to .tooltip-msg.',
        checks: [
          { selector: '.tooltip-wrap', property: 'position', acceptedValues: ['relative'], message: 'Set position: relative on .tooltip-wrap.' },
          { selector: '.tooltip-msg', property: 'position', acceptedValues: ['absolute'], message: 'Set position: absolute on .tooltip-msg.' },
          { selector: '.tooltip-msg', property: 'opacity', acceptedValues: ['0'], message: 'Set opacity: 0 on .tooltip-msg.' },
          { selector: '.tooltip-msg', property: 'visibility', acceptedValues: ['hidden'], message: 'Set visibility: hidden on .tooltip-msg.' },
        ],
        explanation: 'position: relative anchors the absolute tooltip bubble cleanly relative to its trigger wrapper.',
      },
      {
        id: 'css-50-ex-2',
        title: 'Reveal Tooltip on Hover',
        prompt:
          'Add a .tooltip-wrap:hover .tooltip-msg rule setting visibility: visible and opacity: 1.',
        starterHtml: `<div class="tooltip-wrap">
  <span>Hover me</span>
  <span class="tooltip-msg">Visible now!</span>
</div>`,
        starterCss: `.tooltip-wrap {
  position: relative;
  display: inline-block;
}

.tooltip-msg {
  position: absolute;
  top: 120%;
  left: 0;
  opacity: 0;
  visibility: hidden;
  background-color: #10243a;
  color: #ffffff;
  padding: 6px 10px;
}

/* Add hover reveal rule below */`,
        solutionCss: `.tooltip-wrap {
  position: relative;
  display: inline-block;
}

.tooltip-msg {
  position: absolute;
  top: 120%;
  left: 0;
  opacity: 0;
  visibility: hidden;
  background-color: #10243a;
  color: #ffffff;
  padding: 6px 10px;
}

.tooltip-wrap:hover .tooltip-msg {
  visibility: visible;
  opacity: 1;
}`,
        hint: 'Write .tooltip-wrap:hover .tooltip-msg { visibility: visible; opacity: 1; }.',
        checks: [
          { selector: '.tooltip-wrap:hover .tooltip-msg', property: 'visibility', acceptedValues: ['visible'], message: 'Set visibility: visible on hover.' },
          { selector: '.tooltip-wrap:hover .tooltip-msg', property: 'opacity', acceptedValues: ['1'], message: 'Set opacity: 1 on hover.' },
        ],
        explanation: 'Changing both visibility and opacity on hover smoothly fades the tooltip into view.',
      },
    ],
    quiz: [
      {
        id: 'css-50-q1',
        question: 'Which position value anchors the tooltip container to its trigger element?',
        options: [
          'position: static on the trigger',
          'position: relative on the trigger wrapper and position: absolute on the tooltip',
          'position: fixed on both elements',
          'float: left on the tooltip',
        ],
        correctIndex: 1,
        explanation: 'A relative parent creates the positioning context for an absolute child tooltip.',
      },
      {
        id: 'css-50-q2',
        question: 'Why combine visibility: hidden with opacity: 0 on a closed tooltip?',
        options: [
          'To center text horizontally',
          'So hidden tooltips cannot capture mouse clicks or hovers accidentally',
          'To change the font family',
          'To enable CSS Grid',
        ],
        correctIndex: 1,
        explanation: 'visibility: hidden ensures an invisible tooltip is non-interactive until opened.',
      },
      {
        id: 'css-50-q3',
        question: 'Which pseudo-class helps keyboard users trigger a wrapper’s tooltip via Tab?',
        options: [':visited', ':focus-within', ':empty', ':first-child'],
        correctIndex: 1,
        explanation: ':focus-within activates whenever a focusable element inside the wrapper receives focus.',
      },
    ],
  },
  {
    number: 51,
    slug: 'css-pagination',
    title: 'CSS Pagination',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Styling multi-page pagination controls using Flexbox and clean link states',
      'Highlighting the current active page clearly with background color and font weight',
      'Adding hover states, consistent spacing, and accessible button hit targets',
    ],
    introduction:
      'CSS Pagination styles sequential page links (Previous, 1, 2, 3, Next) for search results, documentation tables, and multi-page tutorials.',
    detailedExplanation: [
      'Use display: flex with a small gap on the pagination wrapper, then remove link underlines (text-decoration: none) and apply generous padding and borders to each anchor.',
      'Differentiate the active page link (.active) with a solid brand color such as #1572b6 and high-contrast white text so users immediately know where they are.',
    ],
    syntaxTitle: 'Pagination Component Styles',
    syntaxCode: `.pagination {
  display: flex;
  gap: 6px;
}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  text-decoration: none;
  color: #10243a;
}

.pagination a.active {
  background-color: #1572b6;
  color: #ffffff;
  border-color: #1572b6;
}`,
    syntaxNotes: [
      'Give pagination items at least 36–44px tap size for comfortable mobile usability.',
      'Always pair visual .active styling with aria-current="page" in HTML for screen readers.',
      'Use border-radius: 6px and transitions for modern, responsive button polish.',
    ],
    htmlExample: `<nav class="pagination" aria-label="Lesson pagination">
  <a href="#prev">&laquo;</a>
  <a href="#1">1</a>
  <a href="#2" class="active" aria-current="page">2</a>
  <a href="#3">3</a>
  <a href="#next">&raquo;</a>
</nav>`,
    cssExample: `.pagination {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: Arial, sans-serif;
}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  text-decoration: none;
  color: #10243a;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.pagination a:hover:not(.active) {
  background-color: #f4f6fa;
}

.pagination a.active {
  background-color: #1572b6;
  color: #ffffff;
  border-color: #1572b6;
  font-weight: 700;
}`,
    editorExplanation:
      'display: flex aligns the links cleanly with a 6px gap, while .active highlights page 2 in CSS Blue.',
    exercises: [
      {
        id: 'css-51-ex-1',
        title: 'Build a Flex Pagination Strip',
        prompt:
          'Style .pagination with display: flex and gap: 8px, and remove underlines on .pagination a with text-decoration: none.',
        starterHtml: `<div class="pagination">
  <a href="#1">1</a>
  <a href="#2" class="active">2</a>
  <a href="#3">3</a>
</div>`,
        starterCss: `.pagination {

}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  color: #10243a;
}`,
        solutionCss: `.pagination {
  display: flex;
  gap: 8px;
}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  color: #10243a;
  text-decoration: none;
}`,
        hint: 'Add display: flex; gap: 8px; to .pagination and text-decoration: none; to .pagination a.',
        checks: [
          { selector: '.pagination', property: 'display', acceptedValues: ['flex'], message: 'Set display: flex on .pagination.' },
          { selector: '.pagination', property: 'gap', acceptedValues: ['8px'], message: 'Set gap: 8px on .pagination.' },
          { selector: '.pagination a', property: 'text-decoration', acceptedValues: ['none'], message: 'Set text-decoration: none on .pagination a.' },
        ],
        explanation: 'Flexbox with gap evenly spaces page buttons without manual margin calculations.',
      },
      {
        id: 'css-51-ex-2',
        title: 'Highlight the Active Page Button',
        prompt:
          'Style .pagination a.active with background-color: #1572b6 and color: #ffffff.',
        starterHtml: `<div class="pagination">
  <a href="#1">1</a>
  <a href="#2" class="active">2</a>
</div>`,
        starterCss: `.pagination {
  display: flex;
  gap: 8px;
}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  text-decoration: none;
  color: #10243a;
}

.pagination a.active {

}`,
        solutionCss: `.pagination {
  display: flex;
  gap: 8px;
}

.pagination a {
  padding: 8px 14px;
  border: 1px solid #cbd5e1;
  text-decoration: none;
  color: #10243a;
}

.pagination a.active {
  background-color: #1572b6;
  color: #ffffff;
}`,
        hint: 'Inside .pagination a.active { ... }, add background-color: #1572b6; and color: #ffffff;.',
        checks: [
          { selector: '.pagination a.active', property: 'background-color', acceptedValues: ['#1572b6'], message: 'Set background-color: #1572b6 on .pagination a.active.' },
          { selector: '.pagination a.active', property: 'color', acceptedValues: ['#ffffff'], message: 'Set color: #ffffff on .pagination a.active.' },
        ],
        explanation: 'Distinct active styling communicates the current page instantly.',
      },
    ],
    quiz: [
      {
        id: 'css-51-q1',
        question: 'Which layout property arranges pagination links cleanly in a spaced row?',
        options: ['display: flex with gap', 'vertical-align: middle', 'columns: 5', 'clear: both'],
        correctIndex: 0,
        explanation: 'display: flex paired with gap spaces pagination items cleanly.',
      },
      {
        id: 'css-51-q2',
        question: 'Which CSS property removes the default underline from pagination anchor tags?',
        options: ['font-style: normal', 'text-decoration: none', 'border: none', 'outline: none'],
        correctIndex: 1,
        explanation: 'text-decoration: none removes default link underlines.',
      },
      {
        id: 'css-51-q3',
        question: 'Which HTML attribute pairs well with .active for accessible pagination?',
        options: ['aria-current="page"', 'tabindex="-1"', 'alt="page"', 'role="alert"'],
        correctIndex: 0,
        explanation: 'aria-current="page" announces the current page to assistive technologies.',
      },
    ],
  },
  {
    number: 52,
    slug: 'css-multiple-columns',
    title: 'CSS Multiple Columns',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Flowing article text automatically across newspaper-style columns with column-count',
      'Controlling spacing and dividing lines with column-gap and column-rule',
      'Spanning headings across all columns with column-span: all',
    ],
    introduction:
      'CSS Multi-Column Layout flows continuous text and paragraphs naturally across multiple balanced vertical columns, just like a magazine or newspaper.',
    detailedExplanation: [
      'Applying column-count: 3 or column-width: 240px automatically splits long text across columns while keeping reading flow top-to-bottom per column.',
      'Use column-gap to adjust the gutter width, column-rule to draw a crisp divider line between columns, and column-span: all on headings that should stretch full-width across the top.',
    ],
    syntaxTitle: 'Multi-Column Properties',
    syntaxCode: `.article-cols {
  column-count: 3;
  column-gap: 32px;
  column-rule: 1px solid #cbd5e1;
}

.article-cols h2 {
  column-span: all;
}`,
    syntaxNotes: [
      'column-rule uses the same shorthand syntax as border (width style color).',
      'Prefer CSS Grid or Flexbox for UI card layouts; use CSS Multiple Columns for flowing editorial text.',
      'column-span: all lets a title span across every column inside the block.',
    ],
    htmlExample: `<article class="magazine">
  <h2>The Evolution of CSS Layout</h2>
  <p>Early web layouts relied on HTML tables and CSS floats to position sidebars and columns side by side.</p>
  <p>Modern CSS introduced Multi-Column Layout for magazine typography, Flexbox for one-dimensional bars, and CSS Grid for full two-dimensional architectures.</p>
  <p>Together, these native tools let developers build clean, accessible, responsive pages without heavy frameworks.</p>
</article>`,
    cssExample: `.magazine {
  column-count: 2;
  column-gap: 28px;
  column-rule: 1px solid #cbd5e1;
  font-family: Georgia, serif;
  line-height: 1.7;
  color: #10243a;
}

.magazine h2 {
  column-span: all;
  font-family: Arial, sans-serif;
  margin-top: 0;
  color: #1572b6;
}`,
    editorExplanation:
      'The h2 spans both columns with column-span: all, while the paragraphs flow across 2 balanced columns separated by a 1px rule.',
    exercises: [
      {
        id: 'css-52-ex-1',
        title: 'Create a Two-Column Article Layout',
        prompt:
          'Style .columns with column-count: 2, column-gap: 24px, and column-rule: 1px solid #cbd5e1.',
        starterHtml: `<div class="columns">
  <p>CSS Multi-Column Layout makes long editorial copy effortless to scan across narrow readable columns.</p>
  <p>Adjust column gaps and dividing rules cleanly with native CSS properties.</p>
</div>`,
        starterCss: `.columns {
  line-height: 1.6;
}`,
        solutionCss: `.columns {
  line-height: 1.6;
  column-count: 2;
  column-gap: 24px;
  column-rule: 1px solid #cbd5e1;
}`,
        hint: 'Add column-count: 2; column-gap: 24px; column-rule: 1px solid #cbd5e1; inside .columns.',
        checks: [
          { selector: '.columns', property: 'column-count', acceptedValues: ['2'], message: 'Set column-count: 2 on .columns.' },
          { selector: '.columns', property: 'column-gap', acceptedValues: ['24px'], message: 'Set column-gap: 24px on .columns.' },
          { selector: '.columns', property: 'column-rule', acceptedValues: ['1px solid #cbd5e1'], message: 'Set column-rule: 1px solid #cbd5e1 on .columns.' },
        ],
        explanation: 'column-count, column-gap, and column-rule format multi-column editorial copy cleanly.',
      },
      {
        id: 'css-52-ex-2',
        title: 'Span a Heading Across All Columns',
        prompt: 'Style .lead-title with column-span: all inside a 3-column container.',
        starterHtml: `<div class="editorial">
  <h2 class="lead-title">Editorial Headline</h2>
  <p>First column text flows smoothly into adjacent columns without manual breaks.</p>
  <p>Second and third columns stay balanced automatically.</p>
</div>`,
        starterCss: `.editorial {
  column-count: 3;
  column-gap: 20px;
}

.lead-title {
  margin-top: 0;
}`,
        solutionCss: `.editorial {
  column-count: 3;
  column-gap: 20px;
}

.lead-title {
  margin-top: 0;
  column-span: all;
}`,
        hint: 'Add column-span: all; inside .lead-title.',
        checks: [
          { selector: '.lead-title', property: 'column-span', acceptedValues: ['all'], message: 'Set column-span: all on .lead-title.' },
        ],
        explanation: 'column-span: all lets the headline stretch across the full multi-column container width.',
      },
    ],
    quiz: [
      {
        id: 'css-52-q1',
        question: 'Which property draws a vertical line between CSS columns?',
        options: ['column-border', 'column-divider', 'column-rule', 'column-line'],
        correctIndex: 2,
        explanation: 'column-rule draws a divider line between columns.',
      },
      {
        id: 'css-52-q2',
        question: 'Which declaration makes a heading stretch across every column in a multi-column container?',
        options: ['column-width: 100%', 'column-span: all', 'grid-column: 1 / -1', 'width: all'],
        correctIndex: 1,
        explanation: 'column-span: all spans an element across all columns.',
      },
      {
        id: 'css-52-q3',
        question: 'What is CSS Multiple Columns best suited for?',
        options: [
          'Sticky navigation headers',
          'Flowing newspaper/editorial prose across columns',
          '3D game engines',
          'Form validation',
        ],
        correctIndex: 1,
        explanation: 'Multi-column layout excels at flowing continuous prose across readable text columns.',
      },
    ],
  },
  {
    number: 53,
    slug: 'css-custom-properties',
    title: 'CSS Custom Properties',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Declaring reusable CSS design tokens inside :root using --variable-name syntax',
      'Reading custom properties anywhere in your stylesheet with var(--name, fallback)',
      'Overriding tokens per component or theme scope cleanly at runtime',
    ],
    introduction:
      'CSS Custom Properties (commonly called CSS Variables) store colors, spacing, and typography tokens in one place so you can maintain and theme entire websites effortlessly.',
    detailedExplanation: [
      'Define global custom properties on the :root selector using a double-hyphen prefix such as --brand-blue: #1572b6;. Access them anywhere using the var(--brand-blue) function.',
      'Unlike preprocessor variables, CSS custom properties live inside the browser DOM—meaning you can override them inside a class, dark mode media query, or hover state dynamically.',
    ],
    syntaxTitle: ':root Token & var() Syntax',
    syntaxCode: `:root {
  --brand-primary: #1572b6;
  --surface-dark: #10243a;
  --radius-md: 10px;
}

.card {
  background-color: var(--surface-dark);
  border-radius: var(--radius-md);
  border-top: 4px solid var(--brand-primary, #0878e8);
}`,
    syntaxNotes: [
      'Custom property names are case-sensitive: --MainColor and --maincolor are different.',
      'Provide a fallback as a second argument: var(--missing-token, #1572b6).',
      'Scope local variables inside a component class when only that component needs them.',
    ],
    htmlExample: `<div class="themed-card">
  <h3>CSS Custom Properties</h3>
  <p>Colors and radii are driven by :root design tokens.</p>
  <button class="token-btn">Primary Action</button>
</div>`,
    cssExample: `:root {
  --brand-blue: #1572b6;
  --navy: #10243a;
  --radius: 12px;
}

.themed-card {
  padding: 22px;
  border: 1px solid #cbd5e1;
  border-radius: var(--radius);
  color: var(--navy);
  font-family: Arial, sans-serif;
}

.token-btn {
  padding: 10px 18px;
  border: none;
  border-radius: var(--radius);
  background-color: var(--brand-blue);
  color: #ffffff;
  font-weight: 600;
}`,
    editorExplanation:
      'Changing --brand-blue or --radius once in :root automatically updates every rule that references var(--brand-blue) or var(--radius).',
    exercises: [
      {
        id: 'css-53-ex-1',
        title: 'Declare a Brand Color Variable in :root',
        prompt:
          'Define --primary-color: #1572b6 inside :root and apply background-color: var(--primary-color) to .btn.',
        starterHtml: `<button class="btn">Use CSS Variable</button>`,
        starterCss: `:root {

}

.btn {
  padding: 10px 20px;
  border: none;
  color: #ffffff;
}`,
        solutionCss: `:root {
  --primary-color: #1572b6;
}

.btn {
  padding: 10px 20px;
  border: none;
  color: #ffffff;
  background-color: var(--primary-color);
}`,
        hint: 'Add --primary-color: #1572b6; inside :root and background-color: var(--primary-color); inside .btn.',
        checks: [
          { selector: ':root', property: '--primary-color', acceptedValues: ['#1572b6'], message: 'Define --primary-color: #1572b6 in :root.' },
          { selector: '.btn', property: 'background-color', acceptedValues: ['var(--primary-color)'], message: 'Use var(--primary-color) for .btn background-color.' },
        ],
        explanation: ':root exposes global CSS variables across the entire document, and var() reads them cleanly.',
      },
      {
        id: 'css-53-ex-2',
        title: 'Use a Custom Property with Fallback',
        prompt:
          'Set --text-dark: #10243a in :root and style .title with color: var(--text-dark, #000000).',
        starterHtml: `<h2 class="title">Design Tokens</h2>`,
        starterCss: `:root {

}

.title {

}`,
        solutionCss: `:root {
  --text-dark: #10243a;
}

.title {
  color: var(--text-dark, #000000);
}`,
        hint: 'Set --text-dark: #10243a; in :root and color: var(--text-dark, #000000); in .title.',
        checks: [
          { selector: ':root', property: '--text-dark', acceptedValues: ['#10243a'], message: 'Define --text-dark: #10243a in :root.' },
          { selector: '.title', property: 'color', valuePattern: 'var\\(--text-dark\\s*,\\s*#000000\\)', message: 'Use var(--text-dark, #000000) on .title.' },
        ],
        explanation: 'Passing a second argument to var() protects your UI if a variable is undefined.',
      },
    ],
    quiz: [
      {
        id: 'css-53-q1',
        question: 'How must every CSS custom property name begin?',
        options: ['With $', 'With @', 'With -- (two hyphens)', 'With #'],
        correctIndex: 2,
        explanation: 'CSS custom properties always start with a double hyphen (--).',
      },
      {
        id: 'css-53-q2',
        question: 'Which selector is conventionally used for global CSS variables?',
        options: [':global', ':root', ':main', ':document'],
        correctIndex: 1,
        explanation: ':root matches the root html element so variables inherit everywhere.',
      },
      {
        id: 'css-53-q3',
        question: 'What does the second value in var(--accent, #1572b6) do?',
        options: [
          'Overrides --accent permanently',
          'Acts as a fallback if --accent is not defined',
          'Creates a gradient between both colors',
          'Sets dark mode color automatically',
        ],
        correctIndex: 1,
        explanation: 'The second argument is used as a fallback value when the custom property is missing.',
      },
    ],
  },
  {
    number: 54,
    slug: 'css-accessibility',
    title: 'CSS Accessibility',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Preserving visible keyboard focus rings with :focus-visible instead of removing outlines',
      'Meeting WCAG AA color contrast ratios and readable font sizing',
      'Respecting user preferences with @media (prefers-reduced-motion: reduce) and .sr-only',
    ],
    introduction:
      'Accessible CSS ensures that people using keyboards, screen readers, zoom tools, or motion sensitivity settings can navigate and read your website comfortably.',
    detailedExplanation: [
      'Never write outline: none without providing a high-contrast alternative. Modern :focus-visible lets you display sharp 3px focus rings specifically for keyboard navigation while keeping mouse clicks clean.',
      'Additionally, honor system preferences with @media (prefers-reduced-motion: reduce), keep body text high-contrast (at least 4.5:1), and use a dedicated visually-hidden (.sr-only) pattern rather than display: none when hiding labels that screen readers still need.',
    ],
    syntaxTitle: 'Accessible Focus & Reduced Motion CSS',
    syntaxCode: `button:focus-visible {
  outline: 3px solid #1572b6;
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}`,
    syntaxNotes: [
      'outline-offset adds crisp breathing room between a button and its focus ring.',
      'display: none hides elements from both sighted users and screen readers; .sr-only keeps screen-reader access intact.',
      'Ensure at least 16px body text and line-height: 1.5+ for comfortable reading.',
    ],
    htmlExample: `<div class="a11y-demo">
  <button class="a11y-btn">Tab to Focus Me</button>
  <p>Press Tab to inspect the high-contrast :focus-visible ring.</p>
</div>`,
    cssExample: `.a11y-demo {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  color: #10243a;
}

.a11y-btn {
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  background-color: #10243a;
  color: #ffffff;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.a11y-btn:focus-visible {
  outline: 3px solid #1572b6;
  outline-offset: 3px;
}`,
    editorExplanation:
      'Clicking into the preview and pressing Tab highlights .a11y-btn with a 3px #1572b6 outline offset cleanly by 3px.',
    exercises: [
      {
        id: 'css-54-ex-1',
        title: 'Add a Clear Keyboard Focus Ring',
        prompt:
          'Style .nav-btn:focus-visible with outline: 3px solid #1572b6 and outline-offset: 2px.',
        starterHtml: `<button class="nav-btn">Accessible Button</button>`,
        starterCss: `.nav-btn {
  padding: 10px 18px;
  background-color: #10243a;
  color: #ffffff;
  border: none;
  border-radius: 6px;
}

.nav-btn:focus-visible {

}`,
        solutionCss: `.nav-btn {
  padding: 10px 18px;
  background-color: #10243a;
  color: #ffffff;
  border: none;
  border-radius: 6px;
}

.nav-btn:focus-visible {
  outline: 3px solid #1572b6;
  outline-offset: 2px;
}`,
        hint: 'Inside .nav-btn:focus-visible { ... }, add outline: 3px solid #1572b6; and outline-offset: 2px;.',
        checks: [
          { selector: '.nav-btn:focus-visible', property: 'outline', acceptedValues: ['3px solid #1572b6'], message: 'Set outline: 3px solid #1572b6 on .nav-btn:focus-visible.' },
          { selector: '.nav-btn:focus-visible', property: 'outline-offset', acceptedValues: ['2px'], message: 'Set outline-offset: 2px on .nav-btn:focus-visible.' },
        ],
        explanation: ':focus-visible displays a strong keyboard focus indicator without showing outlines on ordinary mouse clicks.',
      },
      {
        id: 'css-54-ex-2',
        title: 'Honor Reduced Motion Preferences',
        prompt:
          'Create an @media (prefers-reduced-motion: reduce) query setting .animated transition: none.',
        starterHtml: `<div class="animated">Gentle Motion Box</div>`,
        starterCss: `.animated {
  padding: 18px;
  background-color: #1572b6;
  color: #ffffff;
  transition: transform 0.4s ease;
}

/* Add reduced motion media query */`,
        solutionCss: `.animated {
  padding: 18px;
  background-color: #1572b6;
  color: #ffffff;
  transition: transform 0.4s ease;
}

@media (prefers-reduced-motion: reduce) {
  .animated {
    transition: none;
  }
}`,
        hint: 'Wrap .animated { transition: none; } inside @media (prefers-reduced-motion: reduce) { ... }.',
        checks: [
          { selector: '@media', property: 'transition', acceptedValues: ['none'], message: 'Inside @media, set transition: none on .animated.' },
        ],
        rawMustInclude: [
          { pattern: '@media\\s*\\(\\s*prefers-reduced-motion\\s*:\\s*reduce\\s*\\)', message: 'Include @media (prefers-reduced-motion: reduce).' },
        ],
        explanation: 'Respecting prefers-reduced-motion prevents vestibular discomfort for users who disable OS animations.',
      },
    ],
    quiz: [
      {
        id: 'css-54-q1',
        question: 'Why should you avoid writing *:focus { outline: none; } without a replacement?',
        options: [
          'It slows down CSS Grid',
          'Keyboard users lose visual indication of which element is focused',
          'It removes border-radius',
          'It breaks custom properties',
        ],
        correctIndex: 1,
        explanation: 'Removing focus outlines without an accessible replacement leaves keyboard users stranded.',
      },
      {
        id: 'css-54-q2',
        question: 'What is the minimum WCAG AA contrast ratio for normal body text?',
        options: ['1.5:1', '2.5:1', '4.5:1', '10:1'],
        correctIndex: 2,
        explanation: 'WCAG AA requires at least 4.5:1 contrast for standard body text.',
      },
      {
        id: 'css-54-q3',
        question: 'Which media feature detects users who prefer minimal animations?',
        options: [
          'prefers-contrast',
          'prefers-reduced-motion: reduce',
          'pointer: coarse',
          'display-mode: minimal',
        ],
        correctIndex: 1,
        explanation: 'prefers-reduced-motion: reduce identifies users who opted into reduced motion.',
      },
    ],
  },
  {
    number: 55,
    slug: 'css-best-practices',
    title: 'CSS Best Practices',
    level: 'Advanced',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Structuring maintainable stylesheets with low specificity and clear naming conventions',
      'Applying global border-box reset, logical CSS variables, and mobile-first media queries',
      'Avoiding !important wars, over-nested selectors, and magic numbers',
    ],
    introduction:
      'Writing CSS that scales cleanly across dozens of pages relies on predictable box-sizing, reusable design tokens, low-specificity class selectors, and readable organization.',
    detailedExplanation: [
      'Start stylesheets with a reliable base reset (*, *::before, *::after { box-sizing: border-box; }), centralize brand colors and radii in :root variables, and style components using single descriptive classes rather than brittle nested tag chains.',
      'Reserve !important strictly for rare accessibility overrides or utility classes, document tricky rules with concise comments, and keep typography and spacing consistent across components.',
    ],
    syntaxTitle: 'Clean Production Stylesheet Structure',
    syntaxCode: `/* 1. Tokens */
:root {
  --color-primary: #1572b6;
  --color-ink: #10243a;
  --space-md: 16px;
}

/* 2. Box-Sizing Reset */
*,
*::before,
*::after {
  box-sizing: border-box;
}

/* 3. Low-Specificity Components */
.card {
  padding: var(--space-md);
  color: var(--color-ink);
  border: 1px solid #cbd5e1;
  border-radius: 10px;
}`,
    syntaxNotes: [
      'Prefer class selectors (.btn-primary) over deep descendant chains (body div main ul li a).',
      'Use CSS custom properties for repeated palette colors and spacing values.',
      'Test every layout across desktop, tablet, and mobile viewports.',
    ],
    htmlExample: `<article class="feature-card">
  <h2 class="feature-title">Maintainable CSS Architecture</h2>
  <p class="feature-body">Global border-box sizing, :root design tokens, and single-class selectors keep large stylesheets fast and predictable.</p>
</article>`,
    cssExample: `:root {
  --brand: #1572b6;
  --ink: #10243a;
  --surface: #ffffff;
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

.feature-card {
  max-width: 520px;
  padding: 24px;
  background-color: var(--surface);
  border: 1px solid #cbd5e1;
  border-top: 4px solid var(--brand);
  border-radius: 12px;
  font-family: Arial, sans-serif;
}

.feature-title {
  margin: 0 0 10px 0;
  color: var(--ink);
}

.feature-body {
  margin: 0;
  line-height: 1.6;
  color: #334155;
}`,
    editorExplanation:
      'This production pattern pairs a clean border-box reset, :root design tokens, and flat single-class selectors with zero !important overrides.',
    exercises: [
      {
        id: 'css-55-ex-1',
        title: 'Apply Global Border-Box Reset & Design Tokens',
        prompt:
          'Add box-sizing: border-box to * and declare --brand: #1572b6 inside :root.',
        starterHtml: `<div class="panel">Clean CSS Architecture</div>`,
        starterCss: `:root {

}

* {

}

.panel {
  width: 100%;
  padding: 20px;
  border: 2px solid var(--brand);
}`,
        solutionCss: `:root {
  --brand: #1572b6;
}

* {
  box-sizing: border-box;
}

.panel {
  width: 100%;
  padding: 20px;
  border: 2px solid var(--brand);
}`,
        hint: 'Add --brand: #1572b6; inside :root and box-sizing: border-box; inside *.',
        checks: [
          { selector: ':root', property: '--brand', acceptedValues: ['#1572b6'], message: 'Define --brand: #1572b6 inside :root.' },
          { selector: '*', property: 'box-sizing', acceptedValues: ['border-box'], message: 'Set box-sizing: border-box on *.' },
        ],
        explanation: 'Combining a border-box reset with :root tokens prevents sizing surprises and centralizes theme colors.',
      },
      {
        id: 'css-55-ex-2',
        title: 'Refactor to Low-Specificity Component Classes',
        prompt:
          'Style .cta-button cleanly with padding: 12px 24px, background-color: #1572b6, color: #ffffff, and border-radius: 8px.',
        starterHtml: `<button class="cta-button">Complete CSS Track</button>`,
        starterCss: `.cta-button {
  border: none;
  font-weight: 600;
  cursor: pointer;
}`,
        solutionCss: `.cta-button {
  border: none;
  font-weight: 600;
  cursor: pointer;
  padding: 12px 24px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 8px;
}`,
        hint: 'Add padding: 12px 24px; background-color: #1572b6; color: #ffffff; border-radius: 8px; inside .cta-button.',
        checks: [
          { selector: '.cta-button', property: 'padding', acceptedValues: ['12px 24px'], message: 'Set padding: 12px 24px on .cta-button.' },
          { selector: '.cta-button', property: 'background-color', acceptedValues: ['#1572b6'], message: 'Set background-color: #1572b6 on .cta-button.' },
          { selector: '.cta-button', property: 'color', acceptedValues: ['#ffffff'], message: 'Set color: #ffffff on .cta-button.' },
          { selector: '.cta-button', property: 'border-radius', acceptedValues: ['8px'], message: 'Set border-radius: 8px on .cta-button.' },
        ],
        explanation: 'Single-class component styling stays reusable, easy to override, and fast for the browser to match.',
      },
    ],
    quiz: [
      {
        id: 'css-55-q1',
        question: 'Why do experienced CSS developers avoid deep selector chains like body #main div ul li a?',
        options: [
          'Browsers refuse to parse more than 4 selectors',
          'High specificity makes styles brittle and difficult to override cleanly',
          'Nested selectors disable media queries',
          'They prevent CSS variables from inheriting',
        ],
        correctIndex: 1,
        explanation: 'High specificity couples CSS tightly to HTML structure and triggers !important conflicts.',
      },
      {
        id: 'css-55-q2',
        question: 'Why should * { box-sizing: border-box; } appear near the top of a stylesheet?',
        options: [
          'It disables margins globally',
          'Padding and borders stay inside declared element widths predictably',
          'It automatically creates CSS Grid columns',
          'It enables smooth scrolling',
        ],
        correctIndex: 1,
        explanation: 'border-box includes padding and borders within width and height calculations.',
      },
      {
        id: 'css-55-q3',
        question: 'When is !important considered acceptable in modern CSS?',
        options: [
          'On every color property',
          'Sparingly for accessibility overrides or single-purpose utility classes',
          'Instead of using class selectors',
          'Inside every media query',
        ],
        correctIndex: 1,
        explanation: 'Keep !important rare—mostly for accessibility overrides like reduced motion or strict utility helpers.',
      },
    ],
  },
];
