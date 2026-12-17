import type { CssLesson } from '../types';

export const INTERMEDIATE_CSS_LESSONS: CssLesson[] = [
  {
    number: 20,
    slug: 'css-display',
    title: 'CSS Display',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Block vs inline vs none display behaviors',
      'Difference between display: none and visibility: hidden',
      'Modern layout values like flex and grid',
    ],
    introduction:
      'The display property controls how an element generates boxes and interacts with neighbors—whether it stacks vertically like a block, flows inline with text, disappears completely, or becomes a flex/grid container.',
    detailedExplanation: [
      'Block elements (like <div> and <p>) take the full available width and start on a new line. Inline elements (like <span> and <a>) sit side by side and ignore top/bottom margins and explicit width/height.',
      'Setting display: none removes an element from layout completely (as if it were absent visually), whereas visibility: hidden hides pixels while preserving its empty space.',
    ],
    syntaxTitle: 'Display Modes',
    syntaxCode: `.block-link { display: block; }
.inline-tag { display: inline; }
.hidden-panel { display: none; }
.flex-row { display: flex; }`,
    syntaxNotes: [
      'display: none removes the box from visual layout and screen readers.',
      'Use display: block on <a> links inside vertical menus for full-width clickable rows.',
      'display: flex and display: grid control how child elements arrange themselves.',
    ],
    htmlExample: `<span class="badge-block">Span turned Block</span>
<span class="badge-block">Second Block Span</span>`,
    cssExample: `.badge-block {
  display: block;
  background-color: #1572b6;
  color: #ffffff;
  padding: 10px 14px;
  margin-bottom: 8px;
  border-radius: 6px;
  font-family: sans-serif;
}`,
    editorExplanation:
      'Even though <span> is inline by default, display: block makes both spans stack vertically across full container width.',
    exercises: [
      {
        id: 'css-20-ex-1',
        title: 'Turn Inline Links into Block Rows',
        prompt: 'Style .menu-link with display: block and padding: 10px.',
        starterHtml: `<nav>
  <a class="menu-link" href="#a">Overview</a>
  <a class="menu-link" href="#b">Lessons</a>
</nav>`,
        starterCss: `.menu-link {
  color: #10243a;
}`,
        solutionCss: `.menu-link {
  color: #10243a;
  display: block;
  padding: 10px;
}`,
        hint: 'Add display: block; and padding: 10px; to .menu-link.',
        checks: [
          { selector: '.menu-link', property: 'display', acceptedValues: ['block'], message: 'Set display: block on .menu-link.' },
          { selector: '.menu-link', property: 'padding', acceptedValues: ['10px'], message: 'Set padding: 10px on .menu-link.' },
        ],
        explanation: 'display: block lets <a> tags accept vertical padding and stack cleanly.',
      },
      {
        id: 'css-20-ex-2',
        title: 'Hide an Element from Layout',
        prompt: 'Style .is-hidden with display: none.',
        starterHtml: `<div class="is-hidden">Hidden Notice</div>
<p>Visible content stays flush at the top.</p>`,
        starterCss: `.is-hidden {

}`,
        solutionCss: `.is-hidden {
  display: none;
}`,
        hint: 'Write .is-hidden { display: none; }.',
        checks: [
          { selector: '.is-hidden', property: 'display', acceptedValues: ['none'], message: 'Set display: none on .is-hidden.' },
        ],
        explanation: 'display: none collapses the element’s box completely.',
      },
    ],
    quiz: [
      {
        id: 'css-20-q1',
        question: 'How does display: none differ from visibility: hidden?',
        options: [
          'display: none removes the element from layout space; visibility: hidden reserves its blank space',
          'Both behave identically',
          'visibility: hidden shrinks width to zero',
          'display: none only affects color',
        ],
        correctIndex: 0,
        explanation: 'visibility: hidden hides pixels while leaving an empty gap in the page flow.',
      },
      {
        id: 'css-20-q2',
        question: 'Do inline elements like <span> honor explicit width and height properties?',
        options: ['No', 'Yes, always', 'Only height', 'Only width'],
        correctIndex: 0,
        explanation: 'Pure inline elements ignore width and height; use inline-block or block instead.',
      },
      {
        id: 'css-20-q3',
        question: 'What is the default display value of a <div>?',
        options: ['block', 'inline', 'flex', 'inline-block'],
        correctIndex: 0,
        explanation: '<div> is a block-level element by default.',
      },
    ],
  },
  {
    number: 21,
    slug: 'css-position',
    title: 'CSS Position',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'The five position modes: static, relative, absolute, fixed, and sticky',
      'Pinning badges inside cards using relative parent + absolute child',
      'Using z-index to control overlapping stack order',
    ],
    introduction:
      'CSS position lets you lift elements out of normal document flow to build sticky headers, floating corner badges, modals, and pinned sidebars.',
    detailedExplanation: [
      'Every element starts as position: static. Setting position: relative keeps an element in normal flow while creating a positioning anchor for any position: absolute children inside it.',
      'position: fixed pins an element to the browser viewport even during scroll, while position: sticky scrolls normally until hitting a threshold like top: 0 and then sticks inside its container.',
    ],
    syntaxTitle: 'Relative Parent + Absolute Badge',
    syntaxCode: `.card {
  position: relative;
}

.badge {
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 10;
}`,
    syntaxNotes: [
      'top, right, bottom, left, and z-index have zero effect on position: static.',
      'position: absolute anchors to the nearest ancestor with non-static positioning.',
      'position: sticky requires a threshold like top: 0 and no ancestor with overflow: hidden.',
    ],
    htmlExample: `<div class="product-card">
  <span class="corner-tag">NEW</span>
  <h3>Positioned Card</h3>
  <p>The corner tag uses position: absolute inside a relative parent.</p>
</div>`,
    cssExample: `.product-card {
  position: relative;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  padding: 20px;
  font-family: sans-serif;
}

.corner-tag {
  position: absolute;
  top: 12px;
  right: 12px;
  background-color: #e34f26;
  color: #ffffff;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 700;
}`,
    editorExplanation:
      '.product-card establishes the coordinate frame with position: relative so .corner-tag locks cleanly to top: 12px; right: 12px;.',
    exercises: [
      {
        id: 'css-21-ex-1',
        title: 'Pin an Absolute Corner Tag',
        prompt: 'Give .card position: relative and give .tag position: absolute, top: 10px, and right: 10px.',
        starterHtml: `<div class="card">
  <span class="tag">PRO</span>
  <p>Card Body</p>
</div>`,
        starterCss: `.card {
  padding: 20px;
  border: 1px solid #cbd5e1;
}

.tag {
  background-color: #1572b6;
  color: white;
}`,
        solutionCss: `.card {
  padding: 20px;
  border: 1px solid #cbd5e1;
  position: relative;
}

.tag {
  background-color: #1572b6;
  color: white;
  position: absolute;
  top: 10px;
  right: 10px;
}`,
        hint: 'Set position: relative on .card and position: absolute; top: 10px; right: 10px; on .tag.',
        checks: [
          { selector: '.card', property: 'position', acceptedValues: ['relative'], message: 'Set position: relative on .card.' },
          { selector: '.tag', property: 'position', acceptedValues: ['absolute'], message: 'Set position: absolute on .tag.' },
          { selector: '.tag', property: 'top', acceptedValues: ['10px'], message: 'Set top: 10px on .tag.' },
          { selector: '.tag', property: 'right', acceptedValues: ['10px'], message: 'Set right: 10px on .tag.' },
        ],
        explanation: 'Combining relative on the parent and absolute on the child keeps badges locked to the card.',
      },
      {
        id: 'css-21-ex-2',
        title: 'Create a Sticky Header',
        prompt: 'Style .sticky-nav with position: sticky, top: 0, and z-index: 20.',
        starterHtml: `<header class="sticky-nav">Sticky Top Bar</header>`,
        starterCss: `.sticky-nav {
  background-color: #10243a;
  color: white;
  padding: 12px;
}`,
        solutionCss: `.sticky-nav {
  background-color: #10243a;
  color: white;
  padding: 12px;
  position: sticky;
  top: 0;
  z-index: 20;
}`,
        hint: 'Add position: sticky; top: 0; z-index: 20; to .sticky-nav.',
        checks: [
          { selector: '.sticky-nav', property: 'position', acceptedValues: ['sticky'], message: 'Set position: sticky on .sticky-nav.' },
          { selector: '.sticky-nav', property: 'top', acceptedValues: ['0', '0px'], message: 'Set top: 0 on .sticky-nav.' },
          { selector: '.sticky-nav', property: 'z-index', acceptedValues: ['20'], message: 'Set z-index: 20 on .sticky-nav.' },
        ],
        explanation: 'position: sticky keeps the bar in flow until top: 0 meets the viewport edge.',
      },
    ],
    quiz: [
      {
        id: 'css-21-q1',
        question: 'Which position value anchors an element relative to the viewport so it stays put while scrolling?',
        options: ['fixed', 'relative', 'static', 'absolute'],
        correctIndex: 0,
        explanation: 'position: fixed positions elements relative to the browser window.',
      },
      {
        id: 'css-21-q2',
        question: 'If you place an absolute element inside a card, what position must the card have to serve as its anchor?',
        options: ['relative (or any non-static value)', 'static', 'inline', 'float'],
        correctIndex: 0,
        explanation: 'Absolute elements anchor to the nearest positioned (non-static) ancestor.',
      },
      {
        id: 'css-21-q3',
        question: 'Which property controls which overlapping positioned box renders on top?',
        options: ['z-index', 'layer', 'stack-order', 'top-index'],
        correctIndex: 0,
        explanation: 'Higher z-index values stack above lower values in the same stacking context.',
      },
    ],
  },
  {
    number: 22,
    slug: 'css-overflow',
    title: 'CSS Overflow',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Managing overflowing content with visible, hidden, scroll, and auto',
      'Why overflow: auto beats overflow: scroll on desktop',
      'Building horizontally scrollable code blocks and data tables',
    ],
    introduction:
      'When content grows taller or wider than its fixed container—such as a long code block or wide table—the overflow property decides whether content spills out, clips, or scrolls.',
    detailedExplanation: [
      'overflow: hidden clips any content extending beyond the container’s padding box (useful for cropping rounded card thumbnails).',
      'overflow: auto only shows scrollbars when content actually overflows, avoiding ugly empty scrollbar tracks produced by overflow: scroll.',
    ],
    syntaxTitle: 'Overflow Control Modes',
    syntaxCode: `.code-box {
  overflow-x: auto;
}

.crop-card {
  overflow: hidden;
  border-radius: 12px;
}`,
    syntaxNotes: [
      'Default overflow value is visible.',
      'overflow-x and overflow-y control horizontal and vertical axes independently.',
      'Note: overflow: hidden on an ancestor disables position: sticky descendants—prefer overflow: clip when you only want visual clipping.',
    ],
    htmlExample: `<div class="scroll-box">
  <p>Line 1: Overflowing content inside a 100px box.</p>
  <p>Line 2: Scroll down to see more text.</p>
  <p>Line 3: overflow: auto adds scrollbars only when needed.</p>
  <p>Line 4: Bottom line reached!</p>
</div>`,
    cssExample: `.scroll-box {
  height: 100px;
  overflow-y: auto;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  background-color: #ffffff;
  font-family: sans-serif;
}`,
    editorExplanation:
      'The fixed 100px box renders a clean vertical scrollbar automatically via overflow-y: auto.',
    exercises: [
      {
        id: 'css-22-ex-1',
        title: 'Enable Auto Scroll on a Fixed Box',
        prompt: 'Style .log-box with height: 120px and overflow: auto.',
        starterHtml: `<div class="log-box">Long scrollable content...</div>`,
        starterCss: `.log-box {
  border: 1px solid #cbd5e1;
  padding: 12px;
}`,
        solutionCss: `.log-box {
  border: 1px solid #cbd5e1;
  padding: 12px;
  height: 120px;
  overflow: auto;
}`,
        hint: 'Add height: 120px; and overflow: auto; to .log-box.',
        checks: [
          { selector: '.log-box', property: 'height', acceptedValues: ['120px'], message: 'Set height: 120px on .log-box.' },
          { selector: '.log-box', property: 'overflow', acceptedValues: ['auto'], message: 'Set overflow: auto on .log-box.' },
        ],
        explanation: 'overflow: auto adds scrollbars strictly when content exceeds 120px.',
      },
      {
        id: 'css-22-ex-2',
        title: 'Clip Rounded Card Content',
        prompt: 'Style .media-card with overflow: hidden and border-radius: 12px.',
        starterHtml: `<div class="media-card">Clipped Child Content</div>`,
        starterCss: `.media-card {
  border: 1px solid #cbd5e1;
}`,
        solutionCss: `.media-card {
  border: 1px solid #cbd5e1;
  overflow: hidden;
  border-radius: 12px;
}`,
        hint: 'Add overflow: hidden; and border-radius: 12px;.',
        checks: [
          { selector: '.media-card', property: 'overflow', acceptedValues: ['hidden'], message: 'Set overflow: hidden on .media-card.' },
          { selector: '.media-card', property: 'border-radius', acceptedValues: ['12px'], message: 'Set border-radius: 12px on .media-card.' },
        ],
        explanation: 'overflow: hidden ensures child images do not poke out past rounded corners.',
      },
    ],
    quiz: [
      {
        id: 'css-22-q1',
        question: 'Which overflow value shows scrollbars ONLY when content exceeds the box dimensions?',
        options: ['auto', 'scroll', 'hidden', 'visible'],
        correctIndex: 0,
        explanation: 'overflow: auto renders scrollbars dynamically when needed.',
      },
      {
        id: 'css-22-q2',
        question: 'What is the default overflow setting for HTML boxes?',
        options: ['visible', 'auto', 'hidden', 'scroll'],
        correctIndex: 0,
        explanation: 'By default, overflowing content remains visible outside the box.',
      },
      {
        id: 'css-22-q3',
        question: 'Which property enables horizontal scrolling on wide code snippets or tables?',
        options: ['overflow-x: auto;', 'scroll-x: enable;', 'wrap-x: scroll;', 'overflow-row: auto;'],
        correctIndex: 0,
        explanation: 'overflow-x: auto constrains horizontal overflow cleanly inside the container.',
      },
    ],
  },
  {
    number: 23,
    slug: 'css-float',
    title: 'CSS Float',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Wrapping editorial prose around floated images with float: left and float: right',
      'Why Flexbox and Grid replaced floats for full-page column layouts',
      'Adding margins around floated images so text never collides',
    ],
    introduction:
      'Originally built so magazine-style text could wrap naturally around an illustration, CSS float shifts an element to the left or right edge of its container while letting inline text flow beside it.',
    detailedExplanation: [
      'While modern pages rely on Flexbox and Grid for structural columns, float remains genuinely useful for wrapping article paragraphs around drop caps or small inset figures.',
      'Always add margin (such as margin-right: 16px for float: left) so wrapped lines of text maintain clean separation from the floated edge.',
    ],
    syntaxTitle: 'Editorial Text Wrapping Around a Floated Box',
    syntaxCode: `.inset-photo {
  float: left;
  margin-right: 16px;
  margin-bottom: 8px;
}`,
    syntaxNotes: [
      'Valid values include left, right, and none.',
      'Floated boxes are removed from normal vertical height calculation unless cleared.',
      'Prefer Flexbox or CSS Grid for multi-column grids and navigation bars.',
    ],
    htmlExample: `<div class="article">
  <div class="float-badge">CSS</div>
  <p>Text flows seamlessly alongside the floated blue badge on the left, wrapping cleanly below it once enough prose fills the paragraph container.</p>
</div>`,
    cssExample: `.article {
  font-family: sans-serif;
  line-height: 1.6;
}

.float-badge {
  float: left;
  width: 64px;
  height: 64px;
  margin-right: 14px;
  background-color: #1572b6;
  color: #ffffff;
  font-weight: 700;
  display: grid;
  place-items: center;
  border-radius: 8px;
}`,
    editorExplanation:
      'float: left anchors the square badge to the left while paragraph text wraps neatly around its right edge.',
    exercises: [
      {
        id: 'css-23-ex-1',
        title: 'Float an Inset Box Left with Margin',
        prompt: 'Style .thumb with float: left and margin-right: 16px.',
        starterHtml: `<div class="thumb">IMG</div>
<p>Wrapped article text flows neatly alongside the thumbnail.</p>`,
        starterCss: `.thumb {
  width: 60px;
  height: 60px;
  background-color: #1572b6;
  color: white;
}`,
        solutionCss: `.thumb {
  width: 60px;
  height: 60px;
  background-color: #1572b6;
  color: white;
  float: left;
  margin-right: 16px;
}`,
        hint: 'Add float: left; and margin-right: 16px; to .thumb.',
        checks: [
          { selector: '.thumb', property: 'float', acceptedValues: ['left'], message: 'Set float: left on .thumb.' },
          { selector: '.thumb', property: 'margin-right', acceptedValues: ['16px'], message: 'Set margin-right: 16px on .thumb.' },
        ],
        explanation: 'Adding right margin stops wrapped prose from touching the floated box.',
      },
      {
        id: 'css-23-ex-2',
        title: 'Float a Callout Right',
        prompt: 'Style .callout with float: right and margin-left: 16px.',
        starterHtml: `<aside class="callout">Note</aside>
<p>Main article body wraps cleanly on the left side of the right-floated callout.</p>`,
        starterCss: `.callout {
  padding: 12px;
  background-color: #f4f6fa;
}`,
        solutionCss: `.callout {
  padding: 12px;
  background-color: #f4f6fa;
  float: right;
  margin-left: 16px;
}`,
        hint: 'Set float: right; and margin-left: 16px; on .callout.',
        checks: [
          { selector: '.callout', property: 'float', acceptedValues: ['right'], message: 'Set float: right on .callout.' },
          { selector: '.callout', property: 'margin-left', acceptedValues: ['16px'], message: 'Set margin-left: 16px on .callout.' },
        ],
        explanation: 'Right-floated callouts need left margin to cushion wrapped prose.',
      },
    ],
    quiz: [
      {
        id: 'css-23-q1',
        question: 'What is the best modern use case for CSS float?',
        options: [
          'Wrapping article text around an inset image or drop cap',
          'Building full responsive web app grids',
          'Centering modals vertically',
          'Creating CSS animations',
        ],
        correctIndex: 0,
        explanation: 'Editorial text wrapping is what float was designed for; Flexbox and Grid handle full layouts.',
      },
      {
        id: 'css-23-q2',
        question: 'Which property creates breathing room between a left-floated image and adjacent wrapped text?',
        options: ['margin-right', 'padding-right', 'float-gap', 'clear'],
        correctIndex: 0,
        explanation: 'margin-right spaces surrounding text away from the floated element.',
      },
      {
        id: 'css-23-q3',
        question: 'Which value disables floating on an element?',
        options: ['float: none;', 'float: clear;', 'float: static;', 'float: off;'],
        correctIndex: 0,
        explanation: 'float: none restores normal non-floating behavior.',
      },
    ],
  },
  {
    number: 24,
    slug: 'css-clear',
    title: 'CSS Clear',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Stopping elements from wrapping next to floats using clear: left, right, or both',
      'Fixing collapsed parent containers with flow-root (modern clearfix)',
      'When display: flow-root replaces legacy ::after clearfix hacks',
    ],
    introduction:
      'When an element floats, subsequent sections may unintentionally wrap up beside it—or a parent container may collapse to zero height. CSS clear and display: flow-root keep layout boundaries clean.',
    detailedExplanation: [
      'Adding clear: both to a footer or heading forces it to drop cleanly below any earlier left or right floats rather than wrapping beside them.',
      'To make a parent card expand around floated children without extra markup, set display: flow-root on the parent—establishing a clean block formatting context.',
    ],
    syntaxTitle: 'Clearing Floats & Modern Clearfix',
    syntaxCode: `.after-float {
  clear: both;
}

.card-with-floats {
  display: flow-root;
}`,
    syntaxNotes: [
      'clear accepts left, right, both, and none.',
      'display: flow-root cleanly contains floated children without clipping shadows like overflow: hidden.',
      'Classic .clearfix::after { content: ""; display: table; clear: both; } still works in legacy codebases.',
    ],
    htmlExample: `<div class="container">
  <div class="left-box">Floated Box</div>
  <p>Text next to float.</p>
  <footer class="clean-footer">Footer pushed cleanly below with clear: both</footer>
</div>`,
    cssExample: `.container {
  display: flow-root;
  border: 1px solid #cbd5e1;
  padding: 16px;
  font-family: sans-serif;
}

.left-box {
  float: left;
  padding: 18px;
  margin-right: 14px;
  background-color: #1572b6;
  color: #ffffff;
}

.clean-footer {
  clear: both;
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid #e2e8f0;
}`,
    editorExplanation:
      'clear: both keeps the footer below the floated box, and display: flow-root ensures .container wraps around the float.',
    exercises: [
      {
        id: 'css-24-ex-1',
        title: 'Push a Footer Below Floats',
        prompt: 'Style .footer with clear: both.',
        starterHtml: `<div class="sidebar">Floated Sidebar</div>
<footer class="footer">Copyright 2026</footer>`,
        starterCss: `.sidebar { float: left; height: 90px; }
.footer {

}`,
        solutionCss: `.sidebar { float: left; height: 90px; }
.footer {
  clear: both;
}`,
        hint: 'Add clear: both; inside .footer.',
        checks: [
          { selector: '.footer', property: 'clear', acceptedValues: ['both'], message: 'Set clear: both on .footer.' },
        ],
        explanation: 'clear: both drops the footer below both left and right floats.',
      },
      {
        id: 'css-24-ex-2',
        title: 'Contain Floats with Flow-Root',
        prompt: 'Style .float-wrapper with display: flow-root.',
        starterHtml: `<section class="float-wrapper">
  <div style="float:left">Item</div>
</section>`,
        starterCss: `.float-wrapper {
  border: 1px solid #cbd5e1;
}`,
        solutionCss: `.float-wrapper {
  border: 1px solid #cbd5e1;
  display: flow-root;
}`,
        hint: 'Add display: flow-root; to .float-wrapper.',
        checks: [
          { selector: '.float-wrapper', property: 'display', acceptedValues: ['flow-root'], message: 'Set display: flow-root on .float-wrapper.' },
        ],
        explanation: 'display: flow-root automatically expands the parent to contain floated children.',
      },
    ],
    quiz: [
      {
        id: 'css-24-q1',
        question: 'Which clear value prevents an element from sitting next to either left or right floats?',
        options: ['clear: both;', 'clear: all;', 'clear: full;', 'clear: none;'],
        correctIndex: 0,
        explanation: 'clear: both clears both left-floated and right-floated siblings.',
      },
      {
        id: 'css-24-q2',
        question: 'Which modern display value contains floated children without clipping shadows?',
        options: ['display: flow-root;', 'display: inline;', 'display: static;', 'display: clear;'],
        correctIndex: 0,
        explanation: 'display: flow-root creates a new block formatting context cleanly.',
      },
      {
        id: 'css-24-q3',
        question: 'What happens to a parent <div> containing only floated children if no clearing/BFC is applied?',
        options: [
          'Its computed height collapses to 0 (plus padding/border)',
          'It doubles in height',
          'It turns into a grid',
          'It centers horizontally',
        ],
        correctIndex: 0,
        explanation: 'Floated children leave normal height flow, causing parent collapse unless contained.',
      },
    ],
  },
  {
    number: 25,
    slug: 'css-inline-block',
    title: 'CSS Inline-Block',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Combining inline side-by-side flow with block width, height, and padding',
      'Why display: inline-block shines for action links and badges',
      'Handling vertical-align between inline-block siblings',
    ],
    introduction:
      'display: inline-block bridges block and inline worlds: elements flow horizontally side by side on the same line, yet fully respect width, height, top/bottom margins, and vertical padding.',
    detailedExplanation: [
      'Unlike pure inline <a> tags whose top/bottom margins fail and whose padding can overlap adjacent lines, an inline-block button expands cleanly in all four directions.',
      'Pair inline-block elements with vertical-align: middle or top to control how boxes of varying heights line up horizontally.',
    ],
    syntaxTitle: 'Inline-Block Button Cards',
    syntaxCode: `.chip-btn {
  display: inline-block;
  padding: 10px 18px;
  margin-right: 8px;
  vertical-align: middle;
}`,
    syntaxNotes: [
      'inline-block respects width, height, margin, and padding on all 4 sides.',
      'Note that whitespace between HTML tags creates a ~4px gap between inline-block siblings (Flexbox avoids this).',
      'Use vertical-align: top or middle to align multi-line inline-block boxes.',
    ],
    htmlExample: `<a class="btn-tile" href="#one">HTML5</a>
<a class="btn-tile" href="#two">CSS3</a>
<a class="btn-tile" href="#three">Python</a>`,
    cssExample: `.btn-tile {
  display: inline-block;
  width: 100px;
  padding: 12px 0;
  margin-right: 8px;
  text-align: center;
  background-color: #1572b6;
  color: #ffffff;
  text-decoration: none;
  border-radius: 8px;
  font-family: sans-serif;
  font-weight: 600;
}`,
    editorExplanation:
      'All three <a> links sit side by side while honoring width: 100px and vertical padding thanks to display: inline-block.',
    exercises: [
      {
        id: 'css-25-ex-1',
        title: 'Create Side-by-Side Sized Boxes',
        prompt: 'Style .pill with display: inline-block, width: 120px, and padding: 10px.',
        starterHtml: `<span class="pill">Box A</span>
<span class="pill">Box B</span>`,
        starterCss: `.pill {
  background-color: #10243a;
  color: white;
}`,
        solutionCss: `.pill {
  background-color: #10243a;
  color: white;
  display: inline-block;
  width: 120px;
  padding: 10px;
}`,
        hint: 'Add display: inline-block; width: 120px; padding: 10px; to .pill.',
        checks: [
          { selector: '.pill', property: 'display', acceptedValues: ['inline-block'], message: 'Set display: inline-block on .pill.' },
          { selector: '.pill', property: 'width', acceptedValues: ['120px'], message: 'Set width: 120px on .pill.' },
          { selector: '.pill', property: 'padding', acceptedValues: ['10px'], message: 'Set padding: 10px on .pill.' },
        ],
        explanation: 'inline-block lets spans keep inline horizontal flow while honoring width.',
      },
      {
        id: 'css-25-ex-2',
        title: 'Align Inline-Block Items Vertically',
        prompt: 'Style .item with display: inline-block and vertical-align: middle.',
        starterHtml: `<span class="item">Left</span>
<span class="item">Right</span>`,
        starterCss: `.item {
  padding: 8px 12px;
}`,
        solutionCss: `.item {
  padding: 8px 12px;
  display: inline-block;
  vertical-align: middle;
}`,
        hint: 'Add display: inline-block; and vertical-align: middle; to .item.',
        checks: [
          { selector: '.item', property: 'display', acceptedValues: ['inline-block'], message: 'Set display: inline-block on .item.' },
          { selector: '.item', property: 'vertical-align', acceptedValues: ['middle'], message: 'Set vertical-align: middle on .item.' },
        ],
        explanation: 'vertical-align: middle aligns boxes evenly on their vertical midpoint.',
      },
    ],
    quiz: [
      {
        id: 'css-25-q1',
        question: 'How does display: inline-block differ from display: inline?',
        options: [
          'inline-block honors width, height, and top/bottom margins while staying on the same line',
          'inline-block forces a line break before and after',
          'inline-block hides overflow',
          'There is no difference',
        ],
        correctIndex: 0,
        explanation: 'inline-block preserves inline flow while unlocking block sizing and vertical margins.',
      },
      {
        id: 'css-25-q2',
        question: 'Which property aligns two inline-block elements of unequal height along their centers?',
        options: ['vertical-align: middle;', 'align-items: center;', 'text-align: middle;', 'margin: middle;'],
        correctIndex: 0,
        explanation: 'vertical-align aligns inline and inline-block elements along a line.',
      },
      {
        id: 'css-25-q3',
        question: 'Which modern layout mode avoids the HTML whitespace gap between side-by-side items?',
        options: ['Flexbox (display: flex)', 'Pure inline', 'Floats', 'Static blocks'],
        correctIndex: 0,
        explanation: 'Flexbox manages item spacing cleanly via gap without HTML whitespace quirks.',
      },
    ],
  },
  {
    number: 26,
    slug: 'css-combinators',
    title: 'CSS Combinators',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'The four CSS combinators: descendant (space), child (>), adjacent sibling (+), and general sibling (~)',
      'Limiting styles strictly to direct children with >',
      'Styling elements immediately following headings with +',
    ],
    introduction:
      'Combinators express relationships between selectors—targeting nested descendants, direct children, or sibling elements without littering your HTML with extra classes.',
    detailedExplanation: [
      'A space (.card p) selects every <p> anywhere inside .card. The child combinator (.card > p) is stricter: it matches ONLY direct children of .card, ignoring deeper nested paragraphs.',
      'Sibling combinators look sideways: h2 + p targets a <p> immediately following an <h2>, while h2 ~ p matches every <p> following that <h2> inside the same parent.',
    ],
    syntaxTitle: 'Four CSS Combinators',
    syntaxCode: `.article p { color: #334155; }      /* Descendant */
.menu > li { display: inline; }    /* Direct child */
h2 + p { font-weight: 600; }       /* Adjacent sibling */
h2 ~ p { margin-left: 8px; }       /* General sibling */`,
    syntaxNotes: [
      'Direct child (>) prevents nested sub-lists from inheriting top-level menu styles.',
      'Adjacent sibling (+) styles lead paragraphs right after headings or error messages right after invalid inputs.',
      'Keep combinator chains short (2–3 levels max) so CSS stays fast and easy to override.',
    ],
    htmlExample: `<div class="box">
  <h2>Combinator Demo</h2>
  <p>First paragraph right after h2 (matched by h2 + p).</p>
  <p>Second paragraph inside .box.</p>
</div>`,
    cssExample: `.box {
  font-family: sans-serif;
}

.box > p {
  color: #334155;
}

h2 + p {
  color: #1572b6;
  font-weight: 600;
}`,
    editorExplanation:
      'Notice how h2 + p highlights ONLY the first paragraph immediately following the <h2>.',
    exercises: [
      {
        id: 'css-26-ex-1',
        title: 'Target Direct Children Only',
        prompt: 'Write a direct-child rule .list > li setting color to #1572b6.',
        starterHtml: `<ul class="list">
  <li>Direct child</li>
  <li>Another direct child</li>
</ul>`,
        starterCss: `/* Target direct li children of .list */`,
        solutionCss: `.list > li {
  color: #1572b6;
}`,
        hint: 'Use the > combinator: .list > li { color: #1572b6; }.',
        checks: [
          { selector: '.list > li', property: 'color', acceptedValues: ['#1572b6'], message: 'Style .list > li with color: #1572b6.' },
        ],
        explanation: 'The > combinator excludes deeper nested list items.',
      },
      {
        id: 'css-26-ex-2',
        title: 'Style Immediate Sibling Paragraph',
        prompt: 'Use the adjacent sibling combinator h2 + p to set margin-top to 4px.',
        starterHtml: `<h2>Section Title</h2>
<p>Lead paragraph immediately after heading.</p>`,
        starterCss: `/* Style p directly after h2 */`,
        solutionCss: `h2 + p {
  margin-top: 4px;
}`,
        hint: 'Write h2 + p { margin-top: 4px; }.',
        checks: [
          { selector: 'h2 + p', property: 'margin-top', acceptedValues: ['4px'], message: 'Set margin-top: 4px on h2 + p.' },
        ],
        explanation: 'The + combinator matches an element sharing a parent right after the preceding sibling.',
      },
    ],
    quiz: [
      {
        id: 'css-26-q1',
        question: 'Which combinator selects ONLY direct children of a parent element?',
        options: ['>', 'Space', '+', '~'],
        correctIndex: 0,
        explanation: 'The child combinator (>) matches immediate children one level deep.',
      },
      {
        id: 'css-26-q2',
        question: 'What does div + p select?',
        options: [
          'The first <p> immediately following a <div>',
          'All <p> elements inside a <div>',
          'Every <p> anywhere after a <div>',
          'All <div> elements inside a <p>',
        ],
        correctIndex: 0,
        explanation: 'The adjacent sibling combinator (+) matches only the very next sibling.',
      },
      {
        id: 'css-26-q3',
        question: 'Which combinator matches all following siblings sharing the same parent?',
        options: ['~', '>', '+', '::'],
        correctIndex: 0,
        explanation: 'The general sibling combinator (~) matches any subsequent matching sibling.',
      },
    ],
  },
  {
    number: 27,
    slug: 'css-pseudo-classes',
    title: 'CSS Pseudo-Classes',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Interactive state pseudo-classes: :hover, :focus, :focus-visible, :checked, and :disabled',
      'Structural pseudo-classes: :first-child, :last-child, and :nth-child()',
      'Single-colon syntax for pseudo-classes vs double-colon for pseudo-elements',
    ],
    introduction:
      'Pseudo-classes select elements based on dynamic user state (hovered, focused, checked) or structural position inside a parent—letting CSS respond to interaction without JavaScript.',
    detailedExplanation: [
      'Interactive pseudo-classes bring buttons and inputs to life: :hover responds to pointer hover, :focus-visible highlights keyboard focus, and :disabled dims inactive controls.',
      'Structural pseudo-classes such as :first-child, :last-child, and :nth-child(odd) target list items or table rows cleanly without adding extra HTML classes.',
    ],
    syntaxTitle: 'State and Structural Pseudo-Classes',
    syntaxCode: `.btn:hover { background-color: #10243a; }
.input:focus { border-color: #1572b6; }
li:first-child { font-weight: 700; }
li:last-child { border-bottom: none; }`,
    syntaxNotes: [
      'Pseudo-classes always begin with a single colon (:).',
      ':not(.active) excludes elements matching an inner selector.',
      'input:checked + label lets you style custom checkboxes cleanly.',
    ],
    htmlExample: `<ul class="steps">
  <li>Step 1: Learn Selectors</li>
  <li>Step 2: Apply Pseudo-Classes</li>
  <li>Step 3: Master Hover &amp; Focus</li>
</ul>
<button class="hover-btn">Hover Over Me</button>`,
    cssExample: `.steps li:first-child {
  color: #1572b6;
  font-weight: 700;
}

.hover-btn {
  padding: 10px 18px;
  background-color: #1572b6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.hover-btn:hover {
  background-color: #e34f26;
}`,
    editorExplanation:
      'li:first-child emphasizes the first step, and .hover-btn:hover swaps the button fill color dynamically.',
    exercises: [
      {
        id: 'css-27-ex-1',
        title: 'Style Hover and Focus on Controls',
        prompt: 'Style .cta:hover with background-color: #10243a and .field:focus with border-color: #1572b6.',
        starterHtml: `<input class="field" type="text" placeholder="Focus me">
<button class="cta">Submit</button>`,
        starterCss: `.cta { background-color: #1572b6; color: white; padding: 8px 14px; }
.field { border: 2px solid #cbd5e1; padding: 8px; }`,
        solutionCss: `.cta { background-color: #1572b6; color: white; padding: 8px 14px; }
.field { border: 2px solid #cbd5e1; padding: 8px; }

.cta:hover {
  background-color: #10243a;
}

.field:focus {
  border-color: #1572b6;
}`,
        hint: 'Add .cta:hover and .field:focus rule blocks.',
        checks: [
          { selector: '.cta:hover', property: 'background-color', acceptedValues: ['#10243a'], message: 'Set .cta:hover background-color to #10243a.' },
          { selector: '.field:focus', property: 'border-color', acceptedValues: ['#1572b6'], message: 'Set .field:focus border-color to #1572b6.' },
        ],
        explanation: 'Interactive hover and focus states make controls feel responsive and accessible.',
      },
      {
        id: 'css-27-ex-2',
        title: 'Target First Child Element',
        prompt: 'Style li:first-child with color: #e34f26.',
        starterHtml: `<ul>
  <li>First item</li>
  <li>Second item</li>
</ul>`,
        starterCss: `/* Highlight first list item */`,
        solutionCss: `li:first-child {
  color: #e34f26;
}`,
        hint: 'Write li:first-child { color: #e34f26; }.',
        checks: [
          { selector: 'li:first-child', property: 'color', acceptedValues: ['#e34f26'], message: 'Set li:first-child color to #e34f26.' },
        ],
        explanation: ':first-child matches the first element inside its parent.',
      },
    ],
    quiz: [
      {
        id: 'css-27-q1',
        question: 'Which prefix syntax is standard for CSS pseudo-classes?',
        options: ['Single colon (:hover)', 'Double colon (::hover)', 'Hash (#hover)', 'Dot (.hover)'],
        correctIndex: 0,
        explanation: 'Pseudo-classes use one colon (:); pseudo-elements use two (::).',
      },
      {
        id: 'css-27-q2',
        question: 'Which pseudo-class styles a checkbox or radio button when selected?',
        options: [':checked', ':selected', ':active', ':enabled'],
        correctIndex: 0,
        explanation: ':checked matches toggled checkboxes, radios, and selected options.',
      },
      {
        id: 'css-27-q3',
        question: 'Which selector targets every element EXCEPT those with class .skip?',
        options: [':not(.skip)', ':except(.skip)', ':exclude(.skip)', ':without(.skip)'],
        correctIndex: 0,
        explanation: ':not(...) is the CSS negation pseudo-class.',
      },
    ],
  },
  {
    number: 28,
    slug: 'css-pseudo-elements',
    title: 'CSS Pseudo-Elements',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Creating virtual decorative elements with ::before and ::after',
      'Why content: "" is required for ::before and ::after to render',
      'Styling ::first-letter, ::first-line, and ::selection',
    ],
    introduction:
      'Pseudo-elements let CSS style specific sub-parts of an element—such as its first letter or highlighted selection—or insert decorative ::before and ::after badges without cluttering HTML.',
    detailedExplanation: [
      '::before and ::after create virtual inline children inside the selected element. They will NOT render unless you declare the content property (even an empty string content: "").',
      'Other helpful pseudo-elements include ::selection (styling highlighted text), ::placeholder (input hint text), and ::first-letter (magazine drop caps).',
    ],
    syntaxTitle: 'Double-Colon Pseudo-Elements',
    syntaxCode: `.quote::before {
  content: "“";
  color: #1572b6;
  font-size: 24px;
}

p::selection {
  background-color: #1572b6;
  color: #ffffff;
}`,
    syntaxNotes: [
      'Modern CSS3 uses double colons (::) for pseudo-elements.',
      'Reserve ::before and ::after for decorative styling, never vital readable content (screen readers vary on reading generated CSS text).',
      '::placeholder styles the hint text inside <input> and <textarea>.',
    ],
    htmlExample: `<p class="editorial">Drop-cap styling with ::first-letter and quote decoration using ::after.</p>
<span class="req-label">Full Name</span>`,
    cssExample: `.editorial {
  font-family: Georgia, serif;
  line-height: 1.6;
}

.editorial::first-letter {
  font-size: 32px;
  font-weight: 700;
  color: #1572b6;
}

.req-label::after {
  content: " *";
  color: #e34f26;
  font-weight: 700;
}`,
    editorExplanation:
      '::first-letter enlarges the opening D while ::after appends a red-orange asterisk after the label.',
    exercises: [
      {
        id: 'css-28-ex-1',
        title: 'Add Decorative Prefix with ::before',
        prompt: 'Style .note::before with content: "Note: " and color: #1572b6.',
        starterHtml: `<p class="note">Keep CSS modular and clean.</p>`,
        starterCss: `.note {
  font-family: sans-serif;
}`,
        solutionCss: `.note {
  font-family: sans-serif;
}

.note::before {
  content: "Note: ";
  color: #1572b6;
}`,
        hint: 'Define .note::before with content: "Note: "; and color: #1572b6;.',
        checks: [
          { selector: '.note::before', property: 'content', acceptedValues: ['"note: "', "'note: '"], message: 'Set content on .note::before.' },
          { selector: '.note::before', property: 'color', acceptedValues: ['#1572b6'], message: 'Set color: #1572b6 on .note::before.' },
        ],
        explanation: '::before inserts generated content right at the start of the element.',
      },
      {
        id: 'css-28-ex-2',
        title: 'Style Highlighted Text Selection',
        prompt: 'Style ::selection with background-color: #1572b6 and color: #ffffff.',
        starterHtml: `<p>Drag your mouse across this sentence to highlight it!</p>`,
        starterCss: `/* Style text selection highlight */`,
        solutionCss: `::selection {
  background-color: #1572b6;
  color: #ffffff;
}`,
        hint: 'Write ::selection { background-color: #1572b6; color: #ffffff; }.',
        checks: [
          { selector: '::selection', property: 'background-color', acceptedValues: ['#1572b6'], message: 'Set ::selection background-color to #1572b6.' },
          { selector: '::selection', property: 'color', acceptedValues: ['#ffffff', 'white'], message: 'Set ::selection color to #ffffff.' },
        ],
        explanation: '::selection matches the portion of text highlighted by the user.',
      },
    ],
    quiz: [
      {
        id: 'css-28-q1',
        question: 'Which CSS property is mandatory for ::before and ::after to render?',
        options: ['content', 'display', 'text', 'value'],
        correctIndex: 0,
        explanation: 'Without the content property, ::before and ::after are never generated.',
      },
      {
        id: 'css-28-q2',
        question: 'Which pseudo-element styles the hint text inside an <input placeholder="...">?',
        options: ['::placeholder', ':hint', '::input-text', ':empty'],
        correctIndex: 0,
        explanation: '::placeholder targets placeholder text styling directly.',
      },
      {
        id: 'css-28-q3',
        question: 'Why does CSS3 recommend :: (double colon) for pseudo-elements?',
        options: [
          'To visually distinguish pseudo-elements from single-colon pseudo-classes',
          'Because single colons cause syntax errors in CSS3',
          'To enable GPU acceleration',
          'To apply !important automatically',
        ],
        correctIndex: 0,
        explanation: 'Double colons separate sub-element parts (::before) from element states (:hover).',
      },
    ],
  },
  {
    number: 29,
    slug: 'css-opacity',
    title: 'CSS Opacity',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Adjusting element transparency from 0 (invisible) to 1 (opaque) with opacity',
      'Critical difference between opacity and rgba() background transparency',
      'Smooth hover fade states for disabled buttons or overlays',
    ],
    introduction:
      'The opacity property adjusts the transparency of an entire element—including its background, borders, images, and nested text—on a scale from 0.0 to 1.0.',
    detailedExplanation: [
      'A classic mistake is applying opacity: 0.5 to a card when you only wanted a translucent background—doing so also fades the text inside, hurting contrast. Use rgba() or hsla() for transparent backgrounds with solid readable text.',
      'Use opacity when you want the whole unit to fade smoothly, such as dimming disabled controls (opacity: 0.5) or fading image hover overlays.',
    ],
    syntaxTitle: 'Element Opacity vs RGBA Background',
    syntaxCode: `.dimmed-card {
  opacity: 0.6;
}

.translucent-bg {
  background-color: rgba(21, 114, 182, 0.2); /* Text stays 100% opaque */
}`,
    syntaxNotes: [
      'opacity: 0 hides visuals while still keeping space and clickability (add pointer-events: none if needed).',
      'opacity changes are GPU-composited and animate smoothly at 60fps.',
      'Keep disabled UI text legible even when dimmed.',
    ],
    htmlExample: `<button class="btn-solid">Active Button</button>
<button class="btn-solid btn-disabled" disabled>Disabled (opacity: 0.5)</button>`,
    cssExample: `.btn-solid {
  padding: 10px 18px;
  background-color: #1572b6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
}

.btn-disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`,
    editorExplanation:
      'opacity: 0.5 visually distinguishes the disabled button from the active primary button.',
    exercises: [
      {
        id: 'css-29-ex-1',
        title: 'Dim a Disabled Button',
        prompt: 'Style .btn:disabled with opacity: 0.5 and cursor: not-allowed.',
        starterHtml: `<button class="btn" disabled>Unavailable</button>`,
        starterCss: `.btn {
  padding: 10px 18px;
  background-color: #1572b6;
  color: white;
}`,
        solutionCss: `.btn {
  padding: 10px 18px;
  background-color: #1572b6;
  color: white;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`,
        hint: 'Add opacity: 0.5; and cursor: not-allowed; on .btn:disabled.',
        checks: [
          { selector: '.btn:disabled', property: 'opacity', acceptedValues: ['0.5'], message: 'Set opacity: 0.5 on .btn:disabled.' },
          { selector: '.btn:disabled', property: 'cursor', acceptedValues: ['not-allowed'], message: 'Set cursor: not-allowed on .btn:disabled.' },
        ],
        explanation: 'Combining opacity and cursor signals non-interactive state clearly.',
      },
      {
        id: 'css-29-ex-2',
        title: 'Create a Subtle Image Hover Fade',
        prompt: 'Style .photo:hover with opacity: 0.8.',
        starterHtml: `<div class="photo">Hover Photo Card</div>`,
        starterCss: `.photo {
  padding: 24px;
  background-color: #10243a;
  color: white;
}`,
        solutionCss: `.photo {
  padding: 24px;
  background-color: #10243a;
  color: white;
}

.photo:hover {
  opacity: 0.8;
}`,
        hint: 'Add .photo:hover { opacity: 0.8; }.',
        checks: [
          { selector: '.photo:hover', property: 'opacity', acceptedValues: ['0.8'], message: 'Set opacity: 0.8 on .photo:hover.' },
        ],
        explanation: 'Adjusting opacity on hover provides gentle interactive feedback.',
      },
    ],
    quiz: [
      {
        id: 'css-29-q1',
        question: 'What is the valid numeric range for CSS opacity?',
        options: ['0 to 1', '0 to 100', '1 to 10', '-1 to 1'],
        correctIndex: 0,
        explanation: '0 is completely transparent and 1 is fully opaque.',
      },
      {
        id: 'css-29-q2',
        question: 'How should you make ONLY a card’s background semi-transparent while keeping its text 100% solid?',
        options: [
          'Use rgba() or hsla() on background-color',
          'Use opacity: 0.5 on the card',
          'Set color: 1',
          'Use border-opacity',
        ],
        correctIndex: 0,
        explanation: 'opacity affects all children, whereas rgba() transparency applies strictly to the background color.',
      },
      {
        id: 'css-29-q3',
        question: 'Does an element with opacity: 0 still occupy layout space?',
        options: ['Yes', 'No, it behaves like display: none', 'Only in tables', 'Only on mobile'],
        correctIndex: 0,
        explanation: 'opacity: 0 hides pixels visually without collapsing box dimensions.',
      },
    ],
  },
  {
    number: 30,
    slug: 'css-navigation-bar',
    title: 'CSS Navigation Bar',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Turning an unordered list <ul> of links into a clean horizontal or vertical navbar',
      'Styling active page links and hover transitions',
      'Using Flexbox to align brand logos on the left and links on the right',
    ],
    introduction:
      'Every multi-page website relies on an intuitive navigation bar. By pairing a semantic <nav><ul> list with Flexbox and clean link padding, you can craft responsive headers in a dozen lines of CSS.',
    detailedExplanation: [
      'Start by clearing default list styling (list-style: none; margin: 0; padding: 0;), then apply display: flex and gap to arrange links horizontally on one line.',
      'Highlight the active route using an .active class (or [aria-current="page"]) with a crisp contrast color or bottom border.',
    ],
    syntaxTitle: 'Flexbox Horizontal Navbar',
    syntaxCode: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #10243a;
  padding: 12px 20px;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 20px;
  margin: 0;
  padding: 0;
}`,
    syntaxNotes: [
      'justify-content: space-between pushes logo left and links right.',
      'Give links generous padding and white-space: nowrap so items never wrap onto two lines.',
      'Add flex-wrap: wrap for narrow mobile screens or collapse into a toggle menu.',
    ],
    htmlExample: `<nav class="navbar">
  <span class="brand">CSS School</span>
  <ul class="nav-links">
    <li><a class="active" href="#home">Home</a></li>
    <li><a href="#lessons">Lessons</a></li>
    <li><a href="#projects">Projects</a></li>
  </ul>
</nav>`,
    cssExample: `.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #10243a;
  padding: 12px 20px;
  border-radius: 10px;
  font-family: sans-serif;
}

.brand {
  color: #ffffff;
  font-weight: 700;
}

.nav-links {
  list-style: none;
  display: flex;
  gap: 16px;
  margin: 0;
  padding: 0;
}

.nav-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 14px;
}

.nav-links a.active,
.nav-links a:hover {
  color: #ffffff;
}`,
    editorExplanation:
      'Flexbox aligns .brand and .nav-links cleanly on a single row with even gaps between links.',
    exercises: [
      {
        id: 'css-30-ex-1',
        title: 'Arrange Nav Links Horizontally with Flex',
        prompt: 'Style .nav-list with display: flex, list-style: none, and gap: 16px.',
        starterHtml: `<ul class="nav-list">
  <li><a href="#1">Home</a></li>
  <li><a href="#2">CSS</a></li>
  <li><a href="#3">Projects</a></li>
</ul>`,
        starterCss: `.nav-list {
  margin: 0;
  padding: 0;
}`,
        solutionCss: `.nav-list {
  margin: 0;
  padding: 0;
  display: flex;
  list-style: none;
  gap: 16px;
}`,
        hint: 'Add display: flex; list-style: none; gap: 16px; to .nav-list.',
        checks: [
          { selector: '.nav-list', property: 'display', acceptedValues: ['flex'], message: 'Set display: flex on .nav-list.' },
          { selector: '.nav-list', property: 'list-style', acceptedValues: ['none'], message: 'Set list-style: none on .nav-list.' },
          { selector: '.nav-list', property: 'gap', acceptedValues: ['16px'], message: 'Set gap: 16px on .nav-list.' },
        ],
        explanation: 'Flexbox arranges horizontal navigation links cleanly without floats.',
      },
      {
        id: 'css-30-ex-2',
        title: 'Align Header Brand and Links',
        prompt: 'Style .topbar with display: flex, justify-content: space-between, and align-items: center.',
        starterHtml: `<header class="topbar">
  <div>Logo</div>
  <nav>Menu</nav>
</header>`,
        starterCss: `.topbar {
  background-color: #10243a;
  color: white;
  padding: 12px 20px;
}`,
        solutionCss: `.topbar {
  background-color: #10243a;
  color: white;
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}`,
        hint: 'Add display: flex; justify-content: space-between; align-items: center;.',
        checks: [
          { selector: '.topbar', property: 'display', acceptedValues: ['flex'], message: 'Set display: flex on .topbar.' },
          { selector: '.topbar', property: 'justify-content', acceptedValues: ['space-between'], message: 'Set justify-content: space-between on .topbar.' },
          { selector: '.topbar', property: 'align-items', acceptedValues: ['center'], message: 'Set align-items: center on .topbar.' },
        ],
        explanation: 'justify-content: space-between separates the brand and nav links cleanly.',
      },
    ],
    quiz: [
      {
        id: 'css-30-q1',
        question: 'Which Flexbox property places the site logo on the far left and navigation links on the far right?',
        options: ['justify-content: space-between;', 'align-items: stretch;', 'flex-wrap: wrap;', 'text-align: justify;'],
        correctIndex: 0,
        explanation: 'space-between distributes outer items flush to opposite edges.',
      },
      {
        id: 'css-30-q2',
        question: 'Why add white-space: nowrap to navbar links?',
        options: [
          'To keep multi-word link labels like "CSS Projects" on a single crisp line',
          'To hide link text on mobile',
          'To remove underlines',
          'To reverse text direction',
        ],
        correctIndex: 0,
        explanation: 'white-space: nowrap prevents awkward two-line wrapping in header bars.',
      },
      {
        id: 'css-30-q3',
        question: 'Which Flexbox property vertically centers header links inside a 64px navbar?',
        options: ['align-items: center;', 'vertical-align: middle;', 'justify-content: middle;', 'place-self: center;'],
        correctIndex: 0,
        explanation: 'align-items: center aligns flex children along the cross (vertical) axis.',
      },
    ],
  },
  {
    number: 31,
    slug: 'css-dropdown-menus',
    title: 'CSS Dropdown Menus',
    level: 'Intermediate',
    topicCategory: 'Layout & Positioning',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Positioning floating sub-menus below triggers using relative + absolute positioning',
      'Revealing dropdown lists cleanly on :hover and :focus-within',
      'Preventing clipping and ensuring high z-index stacking',
    ],
    introduction:
      'Dropdown menus organize secondary links cleanly beneath a compact trigger button. Pure CSS can reveal nested menus using relative positioning, absolute child panels, and :hover or :focus-within.',
    detailedExplanation: [
      'Wrap both the trigger button and the dropdown panel inside a position: relative container. Hide the panel by default with display: none and reveal it with display: block when the parent receives :hover or :focus-within.',
      'Always include :focus-within alongside :hover so keyboard Tab users can open and navigate the dropdown smoothly.',
    ],
    syntaxTitle: 'Hover & Keyboard-Accessible Dropdown',
    syntaxCode: `.dropdown {
  position: relative;
  display: inline-block;
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 30;
}

.dropdown:hover .dropdown-menu,
.dropdown:focus-within .dropdown-menu {
  display: block;
}`,
    syntaxNotes: [
      'top: 100% aligns the menu right below the trigger without gaps that break hover.',
      ':focus-within keeps the menu open while tabbing through sub-links.',
      'Add a soft box-shadow so the floating menu stands apart from page content.',
    ],
    htmlExample: `<div class="dropdown">
  <button class="drop-trigger">CSS Tracks ▾</button>
  <ul class="dropdown-menu">
    <li><a href="#beg">Beginner (1–19)</a></li>
    <li><a href="#int">Intermediate (20–40)</a></li>
    <li><a href="#adv">Advanced (41–55)</a></li>
  </ul>
</div>`,
    cssExample: `.dropdown {
  position: relative;
  display: inline-block;
  font-family: sans-serif;
}

.drop-trigger {
  padding: 10px 16px;
  background-color: #1572b6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.dropdown-menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 190px;
  margin: 0;
  padding: 6px 0;
  list-style: none;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-shadow: 0 10px 25px rgba(16, 36, 58, 0.12);
  z-index: 20;
}

.dropdown-menu a {
  display: block;
  padding: 8px 14px;
  color: #10243a;
  text-decoration: none;
  font-size: 14px;
}

.dropdown-menu a:hover {
  background-color: #f4f6fa;
}

.dropdown:hover .dropdown-menu,
.dropdown:focus-within .dropdown-menu {
  display: block;
}`,
    editorExplanation:
      'Hover or click the CSS Tracks button in Live Preview to reveal the positioned dropdown panel.',
    exercises: [
      {
        id: 'css-31-ex-1',
        title: 'Position and Hide Dropdown Panel',
        prompt: 'Give .dropdown position: relative, and style .menu with display: none and position: absolute.',
        starterHtml: `<div class="dropdown">
  <button>Menu</button>
  <div class="menu">Item 1</div>
</div>`,
        starterCss: `.dropdown {

}

.menu {

}`,
        solutionCss: `.dropdown {
  position: relative;
  display: inline-block;
}

.menu {
  display: none;
  position: absolute;
  top: 100%;
  left: 0;
}`,
        hint: 'Set position: relative on .dropdown and display: none; position: absolute; on .menu.',
        checks: [
          { selector: '.dropdown', property: 'position', acceptedValues: ['relative'], message: 'Set position: relative on .dropdown.' },
          { selector: '.menu', property: 'display', acceptedValues: ['none'], message: 'Set display: none on .menu.' },
          { selector: '.menu', property: 'position', acceptedValues: ['absolute'], message: 'Set position: absolute on .menu.' },
        ],
        explanation: 'Positioning .menu absolutely below a relative parent prevents layout shifting when opened.',
      },
      {
        id: 'css-31-ex-2',
        title: 'Reveal Dropdown on Hover',
        prompt: 'Write a rule .dropdown:hover .menu setting display to block.',
        starterHtml: `<div class="dropdown">
  <span>Hover Me</span>
  <div class="menu">Submenu Link</div>
</div>`,
        starterCss: `.dropdown { position: relative; }
.menu { display: none; position: absolute; }`,
        solutionCss: `.dropdown { position: relative; }
.menu { display: none; position: absolute; }
.dropdown:hover .menu {
  display: block;
}`,
        hint: 'Add .dropdown:hover .menu { display: block; }.',
        checks: [
          { selector: '.dropdown:hover .menu', property: 'display', acceptedValues: ['block'], message: 'Set display: block on .dropdown:hover .menu.' },
        ],
        explanation: 'Descendant combinator inside :hover shows the child panel while hovering the wrapper.',
      },
    ],
    quiz: [
      {
        id: 'css-31-q1',
        question: 'Which pseudo-class keeps a CSS dropdown open when a keyboard user Tabs into its links?',
        options: [':focus-within', ':hover', ':visited', ':checked'],
        correctIndex: 0,
        explanation: ':focus-within matches the parent whenever any descendant inside it has focus.',
      },
      {
        id: 'css-31-q2',
        question: 'Why place top: 100% directly on an absolute dropdown panel rather than leaving a large gap?',
        options: [
          'A gap causes the mouse to leave the parent hover area before reaching the menu',
          'Because margin-top breaks z-index',
          'top: 100% makes text bold',
          'Otherwise links stay hidden',
        ],
        correctIndex: 0,
        explanation: 'Flush alignment (top: 100%) prevents hover from dropping when moving the cursor down.',
      },
      {
        id: 'css-31-q3',
        question: 'Why should dropdown menus use position: absolute instead of staying in normal flow?',
        options: [
          'So opening the menu floats over content without pushing the entire page downward',
          'Because static menus cannot change background color',
          'To disable scrolling',
          'To reduce font weight',
        ],
        correctIndex: 0,
        explanation: 'Absolute positioning overlays menus cleanly over lower content.',
      },
    ],
  },
  {
    number: 32,
    slug: 'css-image-styling',
    title: 'CSS Image Styling',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Making every image responsive with max-width: 100%; height: auto;',
      'Rounding thumbnails, framing avatars, and adding subtle borders/shadows',
      'Centering standalone images cleanly as display: block',
    ],
    introduction:
      'Images should never burst outside mobile cards or look jagged. Two foundational CSS rules make images responsive, crisp, and cleanly framed across every screen.',
    detailedExplanation: [
      'Always apply max-width: 100%; height: auto; display: block; to content images—this ensures large images shrink smoothly to fit small screens while preserving original aspect ratio and eliminating the tiny baseline gap beneath inline images.',
      'Combine border-radius: 12px for clean cards or border-radius: 50% for circular profile avatars.',
    ],
    syntaxTitle: 'Responsive & Framed Image Styling',
    syntaxCode: `img.responsive {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 12px;
}`,
    syntaxNotes: [
      'display: block removes the mysterious 4px whitespace gap below inline images.',
      'max-width: 100% scales down large images without stretching tiny icons.',
      'Pair with margin: 0 auto to center block images horizontally.',
    ],
    htmlExample: `<figure class="img-frame">
  <img class="styled-svg" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='360' height='160'><rect width='360' height='160' fill='%2310243A'/><circle cx='180' cy='80' r='44' fill='%231572B6'/><text x='180' y='86' fill='white' font-family='sans-serif' font-size='16' text-anchor='middle'>CSS3</text></svg>" alt="CSS3 Artwork">
</figure>`,
    cssExample: `.img-frame {
  margin: 0;
}

.styled-svg {
  display: block;
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  border: 2px solid #cbd5e1;
}`,
    editorExplanation:
      'The inline SVG data image scales responsively inside any viewport width with clean rounded framing.',
    exercises: [
      {
        id: 'css-32-ex-1',
        title: 'Make Images Responsive',
        prompt: 'Style img with display: block, max-width: 100%, and height: auto.',
        starterHtml: `<img src="banner.jpg" alt="Course banner">`,
        starterCss: `img {

}`,
        solutionCss: `img {
  display: block;
  max-width: 100%;
  height: auto;
}`,
        hint: 'Set display: block; max-width: 100%; height: auto; on img.',
        checks: [
          { selector: 'img', property: 'display', acceptedValues: ['block'], message: 'Set display: block on img.' },
          { selector: 'img', property: 'max-width', acceptedValues: ['100%'], message: 'Set max-width: 100% on img.' },
          { selector: 'img', property: 'height', acceptedValues: ['auto'], message: 'Set height: auto on img.' },
        ],
        explanation: 'These three declarations prevent image overflow and baseline gaps.',
      },
      {
        id: 'css-32-ex-2',
        title: 'Frame a Rounded Thumbnail',
        prompt: 'Style .thumb with border-radius: 10px and border: 2px solid #cbd5e1.',
        starterHtml: `<img class="thumb" src="photo.png" alt="Thumb">`,
        starterCss: `.thumb {
  max-width: 100%;
}`,
        solutionCss: `.thumb {
  max-width: 100%;
  border-radius: 10px;
  border: 2px solid #cbd5e1;
}`,
        hint: 'Add border-radius: 10px; and border: 2px solid #cbd5e1;.',
        checks: [
          { selector: '.thumb', property: 'border-radius', acceptedValues: ['10px'], message: 'Set border-radius: 10px on .thumb.' },
          { selector: '.thumb', property: 'border', acceptedValues: ['2px solid #cbd5e1'], message: 'Set border: 2px solid #cbd5e1 on .thumb.' },
        ],
        explanation: 'Rounded corners and subtle hairline borders elevate thumbnail cards.',
      },
    ],
    quiz: [
      {
        id: 'css-32-q1',
        question: 'Why add height: auto alongside max-width: 100% on images?',
        options: [
          'To preserve the image’s natural aspect ratio when scaling down',
          'To force all images to 500px tall',
          'To hide broken image icons',
          'To apply grayscale filters',
        ],
        correctIndex: 0,
        explanation: 'height: auto recalculates proportional height automatically.',
      },
      {
        id: 'css-32-q2',
        question: 'Why do inline images often show a tiny 4px gap underneath inside cards?',
        options: [
          'Inline elements align to text baseline descender space unless set to display: block',
          'Images have default bottom margins',
          'Browsers add padding to <img>',
          'border-radius creates extra height',
        ],
        correctIndex: 0,
        explanation: 'Setting display: block eliminates text-baseline descender space.',
      },
      {
        id: 'css-32-q3',
        question: 'How does max-width: 100% differ from width: 100% on small icons?',
        options: [
          'max-width: 100% shrinks oversized images without stretching small images larger than natural size',
          'They do the exact same thing',
          'max-width hides images on desktop',
          'width: 100% keeps natural size',
        ],
        correctIndex: 0,
        explanation: 'max-width prevents upscaling pixelated tiny images.',
      },
    ],
  },
  {
    number: 33,
    slug: 'css-image-filters',
    title: 'CSS Image Filters',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Applying visual effects with filter: blur(), grayscale(), brightness(), contrast(), and saturate()',
      'Combining multiple filters in one declaration',
      'Animating grayscale-to-color hover effects smoothly',
    ],
    introduction:
      'CSS filter applies Photoshop-like visual effects—blur, grayscale, sepia, contrast, and brightness—directly in the browser with GPU acceleration and zero image editing.',
    detailedExplanation: [
      'You can stack multiple filter functions separated by spaces, such as filter: grayscale(100%) contrast(1.1);. Paired with CSS transition, hovering over a grayscale partner logo or card can smoothly reveal full color.',
      'Beyond <img> tags, filter works on any HTML element, while backdrop-filter blurs content sitting behind translucent glass panels.',
    ],
    syntaxTitle: 'Filter Functions & Hover Reveal',
    syntaxCode: `.logo-img {
  filter: grayscale(100%) opacity(0.8);
  transition: filter 0.25s ease;
}

.logo-img:hover {
  filter: grayscale(0%) opacity(1);
}`,
    syntaxNotes: [
      'blur(4px) blurs pixels; brightness(1.15) brightens by 15%.',
      'filter: none resets all active filters.',
      'Keep blur values gentle over text so readability stays high.',
    ],
    htmlExample: `<div class="filter-row">
  <div class="swatch normal">Original</div>
  <div class="swatch gray">grayscale(100%)</div>
  <div class="swatch blurred">blur(2px)</div>
</div>`,
    cssExample: `.filter-row {
  display: flex;
  gap: 12px;
  font-family: sans-serif;
}

.swatch {
  flex: 1;
  padding: 20px 10px;
  text-align: center;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 8px;
  font-weight: 600;
}

.gray { filter: grayscale(100%); }
.blurred { filter: blur(1.5px); }`,
    editorExplanation:
      'Notice how grayscale(100%) removes hue from the blue card while blur(1.5px) softens edges.',
    exercises: [
      {
        id: 'css-33-ex-1',
        title: 'Apply Grayscale and Hover Reset',
        prompt: 'Style .gallery-img with filter: grayscale(100%) and reset it on .gallery-img:hover with filter: grayscale(0%).',
        starterHtml: `<img class="gallery-img" src="pic.jpg" alt="Gallery photo">`,
        starterCss: `.gallery-img {

}

.gallery-img:hover {

}`,
        solutionCss: `.gallery-img {
  filter: grayscale(100%);
}

.gallery-img:hover {
  filter: grayscale(0%);
}`,
        hint: 'Use filter: grayscale(100%); and reset with filter: grayscale(0%); on hover.',
        checks: [
          { selector: '.gallery-img', property: 'filter', acceptedValues: ['grayscale(100%)'], message: 'Set filter: grayscale(100%) on .gallery-img.' },
          { selector: '.gallery-img:hover', property: 'filter', acceptedValues: ['grayscale(0%)', 'none'], message: 'Reset filter on .gallery-img:hover.' },
        ],
        explanation: 'Toggling grayscale on hover creates crisp interactive galleries.',
      },
      {
        id: 'css-33-ex-2',
        title: 'Brighten and Blur an Overlay',
        prompt: 'Style .soft-bg with filter: blur(4px) brightness(0.9).',
        starterHtml: `<div class="soft-bg">Blurred Layer</div>`,
        starterCss: `.soft-bg {
  background-color: #1572b6;
  padding: 20px;
}`,
        solutionCss: `.soft-bg {
  background-color: #1572b6;
  padding: 20px;
  filter: blur(4px) brightness(0.9);
}`,
        hint: 'Space-separate blur(4px) and brightness(0.9) inside filter.',
        checks: [
          { selector: '.soft-bg', property: 'filter', valuePattern: 'blur\\(4px\\)', message: 'Include blur(4px) in .soft-bg filter.' },
          { selector: '.soft-bg', property: 'filter', valuePattern: 'brightness\\(0\\.9\\)', message: 'Include brightness(0.9) in .soft-bg filter.' },
        ],
        explanation: 'Multiple filter functions chain sequentially from left to right.',
      },
    ],
    quiz: [
      {
        id: 'css-33-q1',
        question: 'Which filter function turns a color photo completely black-and-white?',
        options: ['grayscale(100%)', 'monochrome(1)', 'desaturate(100%)', 'blackwhite(100%)'],
        correctIndex: 0,
        explanation: 'grayscale(100%) removes all color saturation.',
      },
      {
        id: 'css-33-q2',
        question: 'How do you apply multiple CSS filters to one element?',
        options: [
          'Separate them with spaces in one filter property',
          'Separate them with commas',
          'Write two filter properties in the same block',
          'Wrap them in calc()',
        ],
        correctIndex: 0,
        explanation: 'Space-separated filter functions chain cleanly: filter: blur(2px) contrast(1.2);.',
      },
      {
        id: 'css-33-q3',
        question: 'Which property blurs content behind a translucent element rather than the element itself?',
        options: ['backdrop-filter', 'behind-filter', 'glass-blur', 'opacity-filter'],
        correctIndex: 0,
        explanation: 'backdrop-filter applies graphical filters to the area behind an element.',
      },
    ],
  },
  {
    number: 34,
    slug: 'css-gradients',
    title: 'CSS Gradients',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Creating smooth color transitions with linear-gradient() and radial-gradient()',
      'Controlling gradient angles (e.g. 135deg, to right) and color stops',
      'Applying gradients via background-image with solid fallback colors',
    ],
    introduction:
      'CSS gradients render smooth, infinitely crisp color blends directly in the GPU—requiring zero image downloads and scaling cleanly to any screen size.',
    detailedExplanation: [
      'linear-gradient(angle, color1, color2) transitions colors along a straight line (such as 135deg or to right). radial-gradient(circle, color1, color2) radiates outward from a center point.',
      'Gradients are treated by browsers as generated CSS images, so assign them to background-image (or background shorthand) paired with a solid background-color fallback.',
    ],
    syntaxTitle: 'Linear and Radial Gradients',
    syntaxCode: `.hero-gradient {
  background-color: #10243a;
  background-image: linear-gradient(135deg, #10243a 0%, #1572b6 100%);
}

.glow {
  background-image: radial-gradient(circle, #33a9dc, #10243a);
}`,
    syntaxNotes: [
      'linear-gradient defaults to top-to-bottom (180deg) if no angle is specified.',
      'Add percentage color stops (0%, 50%, 100%) to fine-tune blend transitions.',
      'Keep gradient text contrast >= 4.5:1 across the entire color span.',
    ],
    htmlExample: `<div class="grad-linear">Linear Gradient (135deg)</div>
<div class="grad-radial">Radial Gradient Spotlight</div>`,
    cssExample: `.grad-linear, .grad-radial {
  padding: 24px;
  color: #ffffff;
  border-radius: 10px;
  margin-bottom: 12px;
  font-family: sans-serif;
  font-weight: 700;
}

.grad-linear {
  background-image: linear-gradient(135deg, #10243a, #1572b6);
}

.grad-radial {
  background-image: radial-gradient(circle, #1572b6, #10243a);
}`,
    editorExplanation:
      'Both banners render crisp, bandwidth-free gradients directly via background-image.',
    exercises: [
      {
        id: 'css-34-ex-1',
        title: 'Create a 135deg Linear Gradient',
        prompt: 'Style .banner with background-image: linear-gradient(135deg, #10243a, #1572b6).',
        starterHtml: `<div class="banner">Gradient Banner</div>`,
        starterCss: `.banner {
  color: white;
  padding: 24px;
}`,
        solutionCss: `.banner {
  color: white;
  padding: 24px;
  background-image: linear-gradient(135deg, #10243a, #1572b6);
}`,
        hint: 'Use background-image: linear-gradient(135deg, #10243a, #1572b6);.',
        checks: [
          { selector: '.banner', property: 'background-image', valuePattern: 'linear-gradient\\(', message: 'Use linear-gradient(...) on .banner background-image.' },
        ],
        explanation: '135deg sweeps smoothly from top-left toward bottom-right.',
      },
      {
        id: 'css-34-ex-2',
        title: 'Build a Radial Gradient Spotlight',
        prompt: 'Style .spotlight with background-image: radial-gradient(circle, #33a9dc, #10243a).',
        starterHtml: `<div class="spotlight">Radial Glow</div>`,
        starterCss: `.spotlight {
  color: white;
  padding: 24px;
}`,
        solutionCss: `.spotlight {
  color: white;
  padding: 24px;
  background-image: radial-gradient(circle, #33a9dc, #10243a);
}`,
        hint: 'Set background-image using radial-gradient(circle, #33a9dc, #10243a);.',
        checks: [
          { selector: '.spotlight', property: 'background-image', valuePattern: 'radial-gradient\\(', message: 'Use radial-gradient(...) on .spotlight background-image.' },
        ],
        explanation: 'radial-gradient radiates color outward from the center.',
      },
    ],
    quiz: [
      {
        id: 'css-34-q1',
        question: 'Which CSS property renders a linear-gradient()?',
        options: ['background-image (or background)', 'color-gradient', 'gradient-fill', 'border-gradient'],
        correctIndex: 0,
        explanation: 'Browsers treat gradients as generated CSS images assigned to background-image.',
      },
      {
        id: 'css-34-q2',
        question: 'What is the default direction of linear-gradient(red, blue) if no angle is given?',
        options: ['Top to bottom (180deg)', 'Left to right (90deg)', 'Diagonal (45deg)', 'Bottom to top (0deg)'],
        correctIndex: 0,
        explanation: 'Without a direction argument, linear-gradient flows downward from top to bottom.',
      },
      {
        id: 'css-34-q3',
        question: 'Which function radiates color from a central point outward?',
        options: ['radial-gradient()', 'linear-gradient()', 'circle-blend()', 'center-gradient()'],
        correctIndex: 0,
        explanation: 'radial-gradient() produces circular or elliptical outward color blends.',
      },
    ],
  },
  {
    number: 35,
    slug: 'css-shadows',
    title: 'CSS Shadows',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Creating elevation depth with box-shadow (offset-x, offset-y, blur, spread, color)',
      'Using inset shadows for recessed input fields',
      'Adding crisp readability behind hero text with text-shadow',
    ],
    introduction:
      'Subtle shadows give flat UI elements physical depth—lifting cards, floating dropdowns, and hoverable buttons off the page canvas cleanly.',
    detailedExplanation: [
      'box-shadow takes up to four lengths plus a color: horizontal offset, vertical offset, blur radius, and optional spread radius. Using soft translucent blacks like rgba(16, 36, 58, 0.12) looks far more realistic than harsh opaque black.',
      'You can stack multiple comma-separated shadows for crisp multi-layered elevation, or add inset to cast a subtle inner shadow inside inputs.',
    ],
    syntaxTitle: 'Card Elevation & Text Shadow',
    syntaxCode: `.elevated-card {
  box-shadow: 0 10px 25px rgba(16, 36, 58, 0.1);
}

.hero-title {
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);
}`,
    syntaxNotes: [
      'box-shadow: offset-x offset-y blur-radius color is the everyday 3-length pattern.',
      'Keep card shadows subtle (opacity 0.06–0.15) for modern clean interfaces.',
      'box-shadow does not change layout dimensions.',
    ],
    htmlExample: `<div class="shadow-card">
  <h3>Elevated Card</h3>
  <p>Soft translucent box-shadow creates clean depth.</p>
</div>`,
    cssExample: `.shadow-card {
  background-color: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  font-family: sans-serif;
  box-shadow: 0 12px 28px rgba(16, 36, 58, 0.12);
}`,
    editorExplanation:
      'A 12px vertical offset with 28px blur and 12% navy alpha creates a natural soft drop shadow.',
    exercises: [
      {
        id: 'css-35-ex-1',
        title: 'Add Soft Card Elevation',
        prompt: 'Style .card with box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12).',
        starterHtml: `<div class="card">Elevated Card</div>`,
        starterCss: `.card {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
}`,
        solutionCss: `.card {
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
}`,
        hint: 'Add box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12); to .card.',
        checks: [
          { selector: '.card', property: 'box-shadow', valuePattern: '0 8px 20px', message: 'Set box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12) on .card.' },
        ],
        explanation: 'Soft blur radius and low alpha create natural UI elevation.',
      },
      {
        id: 'css-35-ex-2',
        title: 'Add Subtle Text Shadow',
        prompt: 'Style .hero-heading with text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3).',
        starterHtml: `<h1 class="hero-heading">CSS Shadows</h1>`,
        starterCss: `.hero-heading {
  background-color: #1572b6;
  color: white;
  padding: 18px;
}`,
        solutionCss: `.hero-heading {
  background-color: #1572b6;
  color: white;
  padding: 18px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}`,
        hint: 'Add text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);.',
        checks: [
          { selector: '.hero-heading', property: 'text-shadow', valuePattern: '0 2px 4px', message: 'Set text-shadow on .hero-heading.' },
        ],
        explanation: 'Subtle text-shadow improves letter crispness on photo or gradient backdrops.',
      },
    ],
    quiz: [
      {
        id: 'css-35-q1',
        question: 'In box-shadow: 0 10px 25px rgba(0,0,0,0.15); what does 25px control?',
        options: ['Blur radius', 'Horizontal offset', 'Vertical offset', 'Border width'],
        correctIndex: 0,
        explanation: 'Order is: horizontal offset (0), vertical offset (10px), blur radius (25px), color.',
      },
      {
        id: 'css-35-q2',
        question: 'Which keyword makes a box-shadow render inside the container edge instead of outside?',
        options: ['inset', 'inner', 'inside', 'internal'],
        correctIndex: 0,
        explanation: 'Adding inset casts an inner recessed shadow.',
      },
      {
        id: 'css-35-q3',
        question: 'Does box-shadow affect element width or push sibling cards away?',
        options: ['No', 'Yes, equal to blur radius', 'Only horizontal offset', 'Only inside tables'],
        correctIndex: 0,
        explanation: 'Shadows paint visually without occupying layout box geometry.',
      },
    ],
  },
  {
    number: 36,
    slug: 'css-text-effects',
    title: 'CSS Text Effects',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Truncating long single-line text cleanly with text-overflow: ellipsis',
      'Wrapping long unbroken URLs safely with overflow-wrap: break-word',
      'Modern multi-line clamping with -webkit-line-clamp',
    ],
    introduction:
      'Real-world user names, email addresses, and article titles can be unexpectedly long. CSS text overflow and wrapping controls prevent awkward horizontal overflow and truncate text gracefully with "...".',
    detailedExplanation: [
      'Single-line ellipsis truncation requires a trio of declarations working together: white-space: nowrap; overflow: hidden; text-overflow: ellipsis;.',
      'For long unbroken words or URLs inside narrow mobile cards, overflow-wrap: break-word lets the browser wrap cleanly inside word boundaries rather than breaking card width.',
    ],
    syntaxTitle: 'Ellipsis Truncation & Word Wrapping',
    syntaxCode: `.truncate-line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.safe-wrap {
  overflow-wrap: break-word;
}`,
    syntaxNotes: [
      'text-overflow: ellipsis does nothing unless overflow is hidden and white-space is nowrap.',
      'Add title="..." or ensure full text is accessible on the detail page when truncating.',
      'writing-mode: vertical-rl rotates text vertically for editorial side labels.',
    ],
    htmlExample: `<p class="single-line-clip">This very long lesson summary truncates cleanly with an ellipsis instead of wrapping onto multiple lines.</p>`,
    cssExample: `.single-line-clip {
  max-width: 280px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-family: sans-serif;
}`,
    editorExplanation:
      'Combining white-space: nowrap, overflow: hidden, and text-overflow: ellipsis crops the 280px line cleanly at "...".',
    exercises: [
      {
        id: 'css-36-ex-1',
        title: 'Truncate Text with Ellipsis',
        prompt: 'Style .ellipsis with white-space: nowrap, overflow: hidden, and text-overflow: ellipsis.',
        starterHtml: `<p class="ellipsis" style="max-width: 220px;">Very long navigation title that should truncate cleanly</p>`,
        starterCss: `.ellipsis {

}`,
        solutionCss: `.ellipsis {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}`,
        hint: 'All three declarations (white-space: nowrap; overflow: hidden; text-overflow: ellipsis;) are needed.',
        checks: [
          { selector: '.ellipsis', property: 'white-space', acceptedValues: ['nowrap'], message: 'Set white-space: nowrap on .ellipsis.' },
          { selector: '.ellipsis', property: 'overflow', acceptedValues: ['hidden'], message: 'Set overflow: hidden on .ellipsis.' },
          { selector: '.ellipsis', property: 'text-overflow', acceptedValues: ['ellipsis'], message: 'Set text-overflow: ellipsis on .ellipsis.' },
        ],
        explanation: 'All three rules work as a unit to render "..." at the clip edge.',
      },
      {
        id: 'css-36-ex-2',
        title: 'Prevent Long URL Overflow',
        prompt: 'Style .url-box with overflow-wrap: break-word.',
        starterHtml: `<div class="url-box" style="max-width: 180px;">https://example.com/very-long-unbroken-course-slug-url</div>`,
        starterCss: `.url-box {
  border: 1px solid #cbd5e1;
  padding: 10px;
}`,
        solutionCss: `.url-box {
  border: 1px solid #cbd5e1;
  padding: 10px;
  overflow-wrap: break-word;
}`,
        hint: 'Add overflow-wrap: break-word; inside .url-box.',
        checks: [
          { selector: '.url-box', property: 'overflow-wrap', acceptedValues: ['break-word'], message: 'Set overflow-wrap: break-word on .url-box.' },
        ],
        explanation: 'overflow-wrap: break-word wraps unspaced strings only when necessary.',
      },
    ],
    quiz: [
      {
        id: 'css-36-q1',
        question: 'Which three CSS declarations must be paired together to display "..." on a single truncated line?',
        options: [
          'white-space: nowrap; overflow: hidden; text-overflow: ellipsis;',
          'text-wrap: none; clip: true; suffix: "...";',
          'display: inline; overflow: clip; trim: end;',
          'word-break: all; overflow: auto;',
        ],
        correctIndex: 0,
        explanation: 'Ellipsis truncation relies on nowrap + hidden overflow + text-overflow: ellipsis.',
      },
      {
        id: 'css-36-q2',
        question: 'Which property breaks overly long unspaced URLs inside narrow cards?',
        options: ['overflow-wrap: break-word;', 'text-overflow: wrap;', 'white-space: nowrap;', 'letter-spacing: wrap;'],
        correctIndex: 0,
        explanation: 'overflow-wrap: break-word lets browsers wrap unbreakable strings cleanly.',
      },
      {
        id: 'css-36-q3',
        question: 'Which property rotates text vertically for editorial margins?',
        options: ['writing-mode', 'text-rotate', 'direction', 'vertical-text'],
        correctIndex: 0,
        explanation: 'writing-mode: vertical-rl sets vertical text flow.',
      },
    ],
  },
  {
    number: 37,
    slug: 'css-object-fit',
    title: 'CSS Object Fit',
    level: 'Intermediate',
    topicCategory: 'Selectors & Visual Effects',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Preventing squished or stretched images in fixed-size cards with object-fit: cover',
      'Comparing cover, contain, fill, and scale-down',
      'Adjusting focal crop point using object-position',
    ],
    introduction:
      'Whenever an <img> or <video> is placed into a fixed-aspect container—like a 1:1 square avatar or 16:9 card thumbnail—stretching ruins the picture. object-fit: cover crops cleanly without distortion.',
    detailedExplanation: [
      'object-fit works on replaced elements (<img> and <video>) the same way background-size works on background images. object-fit: cover fills the box completely while keeping proportions intact.',
      'Pair object-fit: cover with object-position: top center on portraits so faces stay centered instead of getting cropped.',
    ],
    syntaxTitle: 'Non-Distorting Thumbnail Cropping',
    syntaxCode: `.avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center;
}`,
    syntaxNotes: [
      'Default object-fit is fill, which stretches/squishes mismatched aspect ratios.',
      'contain fits the whole image inside with possible letterbox space; cover fills the whole frame.',
      'Always set both width and height on the image box when using object-fit.',
    ],
    htmlExample: `<img class="thumb-cover" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200'><rect width='400' height='200' fill='%2310243A'/><circle cx='200' cy='100' r='70' fill='%231572B6'/><circle cx='200' cy='100' r='30' fill='%23E34F26'/></svg>" alt="Cropped cover circle">`,
    cssExample: `.thumb-cover {
  width: 140px;
  height: 140px;
  border-radius: 50%;
  object-fit: cover;
  object-position: center;
  border: 3px solid #1572b6;
}`,
    editorExplanation:
      'Even though the source SVG is 400×200 (2:1 wide), object-fit: cover crops it cleanly into a 140×140 circle without squishing the center circles into ovals.',
    exercises: [
      {
        id: 'css-37-ex-1',
        title: 'Crop a Card Photo Cleanly',
        prompt: 'Style .card-img with width: 100%, height: 180px, and object-fit: cover.',
        starterHtml: `<img class="card-img" src="photo.jpg" alt="Course cover">`,
        starterCss: `.card-img {

}`,
        solutionCss: `.card-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}`,
        hint: 'Add width: 100%; height: 180px; object-fit: cover;.',
        checks: [
          { selector: '.card-img', property: 'width', acceptedValues: ['100%'], message: 'Set width: 100% on .card-img.' },
          { selector: '.card-img', property: 'height', acceptedValues: ['180px'], message: 'Set height: 180px on .card-img.' },
          { selector: '.card-img', property: 'object-fit', acceptedValues: ['cover'], message: 'Set object-fit: cover on .card-img.' },
        ],
        explanation: 'object-fit: cover keeps aspect ratio undistorted inside fixed card heights.',
      },
      {
        id: 'css-37-ex-2',
        title: 'Position Portrait Crop Focus',
        prompt: 'Style .portrait with object-fit: cover and object-position: top.',
        starterHtml: `<img class="portrait" src="avatar.jpg" alt="Portrait">`,
        starterCss: `.portrait {
  width: 120px;
  height: 120px;
}`,
        solutionCss: `.portrait {
  width: 120px;
  height: 120px;
  object-fit: cover;
  object-position: top;
}`,
        hint: 'Add object-fit: cover; and object-position: top; to .portrait.',
        checks: [
          { selector: '.portrait', property: 'object-fit', acceptedValues: ['cover'], message: 'Set object-fit: cover on .portrait.' },
          { selector: '.portrait', property: 'object-position', acceptedValues: ['top'], message: 'Set object-position: top on .portrait.' },
        ],
        explanation: 'object-position: top prevents heads from being cropped in tall portraits.',
      },
    ],
    quiz: [
      {
        id: 'css-37-q1',
        question: 'Which object-fit value fills a fixed box completely while preserving image aspect ratio?',
        options: ['cover', 'fill', 'stretch', 'none'],
        correctIndex: 0,
        explanation: 'cover scales proportionally and crops overhanging edges instead of distorting.',
      },
      {
        id: 'css-37-q2',
        question: 'What happens under the default object-fit: fill when image and box ratios differ?',
        options: [
          'The image stretches or squishes to fit the box',
          'The image stays cropped cleanly',
          'The image hides',
          'Margins expand',
        ],
        correctIndex: 0,
        explanation: 'fill distorts proportions to fit exact width and height.',
      },
      {
        id: 'css-37-q3',
        question: 'Which property adjusts which part of a cropped image remains visible under object-fit: cover?',
        options: ['object-position', 'background-position', 'crop-align', 'image-focus'],
        correctIndex: 0,
        explanation: 'object-position aligns the focal point inside the replaced element’s box.',
      },
    ],
  },
  {
    number: 38,
    slug: 'css-variables',
    title: 'CSS Variables',
    level: 'Intermediate',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Declaring reusable custom properties (--brand-blue) inside :root',
      'Reading variables with var(--brand-blue, fallback)',
      'Switching themes cleanly by overriding variables on a class or container',
    ],
    introduction:
      'CSS Variables (officially CSS Custom Properties) let you define colors, spacing, and font sizes once in :root and reuse them across your entire stylesheet—making rebranding or dark mode effortless.',
    detailedExplanation: [
      'Variable names always start with two hyphens (--primary: #1572b6;) and are case-sensitive. Retrieve them anywhere using var(--primary), optionally supplying a fallback value as a second argument: var(--primary, blue).',
      'Unlike preprocessor variables, CSS Variables live in the real browser DOM—so overriding --primary inside a .dark class or @media query updates all dependent styles live.',
    ],
    syntaxTitle: 'Root Variables & Local Overrides',
    syntaxCode: `:root {
  --brand: #1572b6;
  --surface: #ffffff;
  --radius: 10px;
}

.card {
  background-color: var(--surface);
  border: 2px solid var(--brand);
  border-radius: var(--radius);
}`,
    syntaxNotes: [
      ':root matches the <html> element with global scope.',
      'Variable names are case-sensitive (--Accent differs from --accent).',
      'Supply fallback values like var(--gap, 16px) for resilience.',
    ],
    htmlExample: `<div class="var-card">Styled via CSS Variables</div>
<div class="var-card theme-orange">Locally Overridden Variable</div>`,
    cssExample: `:root {
  --accent: #1572b6;
  --pad: 16px;
}

.var-card {
  background-color: var(--accent);
  color: #ffffff;
  padding: var(--pad);
  margin-bottom: 10px;
  border-radius: 8px;
  font-family: sans-serif;
  font-weight: 600;
}

.theme-orange {
  --accent: #e34f26;
}`,
    editorExplanation:
      'Overriding --accent inside .theme-orange recolors the second card automatically without rewriting background-color.',
    exercises: [
      {
        id: 'css-38-ex-1',
        title: 'Define and Use a Root Brand Variable',
        prompt: 'Define --brand: #1572b6 inside :root, then set .btn background-color to var(--brand).',
        starterHtml: `<button class="btn">Themed Button</button>`,
        starterCss: `:root {

}

.btn {
  color: white;
  padding: 10px 18px;
}`,
        solutionCss: `:root {
  --brand: #1572b6;
}

.btn {
  color: white;
  padding: 10px 18px;
  background-color: var(--brand);
}`,
        hint: 'Set --brand: #1572b6; in :root and use background-color: var(--brand); in .btn.',
        checks: [
          { selector: ':root', property: '--brand', acceptedValues: ['#1572b6'], message: 'Define --brand: #1572b6 inside :root.' },
          { selector: '.btn', property: 'background-color', acceptedValues: ['var(--brand)'], message: 'Use var(--brand) for .btn background-color.' },
        ],
        explanation: 'Centralizing colors in :root makes theme maintenance effortless.',
      },
      {
        id: 'css-38-ex-2',
        title: 'Use a Spacing Variable with Fallback',
        prompt: 'Style .box with padding: var(--space, 16px).',
        starterHtml: `<div class="box">Fallback Spacing</div>`,
        starterCss: `.box {
  border: 1px solid #cbd5e1;
}`,
        solutionCss: `.box {
  border: 1px solid #cbd5e1;
  padding: var(--space, 16px);
}`,
        hint: 'Write padding: var(--space, 16px); inside .box.',
        checks: [
          { selector: '.box', property: 'padding', valuePattern: 'var\\(--space,\\s*16px\\)', message: 'Set padding: var(--space, 16px) on .box.' },
        ],
        explanation: 'The second parameter of var() provides a safe fallback if the variable is undefined.',
      },
    ],
    quiz: [
      {
        id: 'css-38-q1',
        question: 'How must every CSS variable name begin?',
        options: ['Double hyphen (--)', 'Dollar sign ($)', 'At sign (@)', 'Hash (#)'],
        correctIndex: 0,
        explanation: 'Custom properties always begin with two dashes, like --primary-color.',
      },
      {
        id: 'css-38-q2',
        question: 'Which selector declares global CSS variables available everywhere in the document?',
        options: [':root', ':global', ':vars', 'body::vars'],
        correctIndex: 0,
        explanation: ':root targets the document root <html> element.',
      },
      {
        id: 'css-38-q3',
        question: 'What does var(--gap, 12px) evaluate to if --gap is not defined?',
        options: ['12px', '0px', 'Invalid syntax', 'auto'],
        correctIndex: 0,
        explanation: 'The second argument inside var() acts as the fallback value.',
      },
    ],
  },
  {
    number: 39,
    slug: 'css-specificity',
    title: 'CSS Specificity',
    level: 'Intermediate',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'How browsers calculate selector specificity: Inline > ID > Class/Attribute/Pseudo > Element',
      'Why source order decides ties when specificity scores are equal',
      'Keeping specificity low and flat using single class selectors',
    ],
    introduction:
      'When two CSS rules target the same element with conflicting colors or sizes, browsers resolve the conflict using CSS specificity—a deterministic scoring system rather than guesswork.',
    detailedExplanation: [
      'Specificity scores rank like a 3-column number (IDs, Classes/Attributes/Pseudo-classes, Elements/Pseudo-elements): an ID selector #nav (1,0,0) beats any number of classes .link.active (0,2,0), which in turn beats element tags div p (0,0,2). Inline styles sit even higher.',
      'When two selectors tie with identical specificity, whichever rule appears later in the stylesheet wins. Keeping selectors clean and class-based avoids specificity wars.',
    ],
    syntaxTitle: 'Specificity Hierarchy Examples',
    syntaxCode: `p { color: gray; }              /* (0, 0, 1) */
.text { color: #1572b6; }       /* (0, 1, 0) - beats p */
p.text { color: #10243a; }      /* (0, 1, 1) - beats .text */
#special { color: #e34f26; }    /* (1, 0, 0) - beats classes */`,
    syntaxNotes: [
      'Universal selector (*) and combinators (>, +, ~) add zero specificity.',
      ':where(.card) intentionally keeps 0 specificity so utility defaults are easy to override.',
      'Avoid overusing IDs for styling because overriding an ID later often tempts developers into !important.',
    ],
    htmlExample: `<p id="hero-line" class="highlight">Which color wins? (#hero-line ID beats .highlight and p)</p>`,
    cssExample: `p {
  color: gray;
  font-family: sans-serif;
}

.highlight {
  color: #1572b6;
}

#hero-line {
  color: #e34f26;
  font-weight: 700;
}`,
    editorExplanation:
      'Even though p and .highlight match the paragraph, #hero-line has specificity (1,0,0) and wins.',
    exercises: [
      {
        id: 'css-39-ex-1',
        title: 'Override Element Styling with Class Specificity',
        prompt: 'Keep p { color: gray; } and add a higher-specificity .alert class setting color to #e34f26.',
        starterHtml: `<p class="alert">High specificity wins!</p>`,
        starterCss: `p { color: gray; }`,
        solutionCss: `p { color: gray; }
.alert {
  color: #e34f26;
}`,
        hint: 'Add .alert { color: #e34f26; }.',
        checks: [
          { selector: 'p', property: 'color', acceptedValues: ['gray'], message: 'Keep p color: gray.' },
          { selector: '.alert', property: 'color', acceptedValues: ['#e34f26'], message: 'Set .alert color to #e34f26.' },
        ],
        explanation: 'A class selector (0,1,0) always beats an element selector (0,0,1).',
      },
      {
        id: 'css-39-ex-2',
        title: 'Combine Tag and Class Selector',
        prompt: 'Write a rule for p.note with color: #1572b6 (specificity 0,1,1) to beat .note alone.',
        starterHtml: `<p class="note">Targeted paragraph note</p>`,
        starterCss: `.note { color: black; }`,
        solutionCss: `.note { color: black; }
p.note {
  color: #1572b6;
}`,
        hint: 'Write p.note { color: #1572b6; }.',
        checks: [
          { selector: 'p.note', property: 'color', acceptedValues: ['#1572b6'], message: 'Add p.note { color: #1572b6; }.' },
        ],
        explanation: 'p.note adds 1 element + 1 class (0,1,1), overriding .note (0,1,0).',
      },
    ],
    quiz: [
      {
        id: 'css-39-q1',
        question: 'Which selector has the highest CSS specificity?',
        options: ['#header', '.nav .link.active', 'header nav ul li a', '*'],
        correctIndex: 0,
        explanation: 'One ID selector (1,0,0) outweighs any number of classes or element tags.',
      },
      {
        id: 'css-39-q2',
        question: 'What decides which declaration wins when two rules have the EXACT same specificity?',
        options: [
          'The rule written later in source order wins',
          'The rule written first wins',
          'Alphabetical property order',
          'Neither applies',
        ],
        correctIndex: 0,
        explanation: 'In the CSS cascade, later source order breaks specificity ties.',
      },
      {
        id: 'css-39-q3',
        question: 'How much specificity does the universal selector (*) contribute?',
        options: ['0 (0, 0, 0)', '1 (0, 0, 1)', '10 (0, 1, 0)', '100 (1, 0, 0)'],
        correctIndex: 0,
        explanation: '* and combinators contribute zero specificity points.',
      },
    ],
  },
  {
    number: 40,
    slug: 'css-important',
    title: 'CSS !important',
    level: 'Intermediate',
    topicCategory: 'Architecture & Accessibility',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'How the !important flag overrides normal specificity and inline styles',
      'Why overusing !important creates unmaintainable stylesheets',
      'Valid real-world uses: utility classes and accessibility overrides',
    ],
    introduction:
      'Adding !important to the end of a CSS declaration forces that single property value to override every competing rule—even higher-specificity IDs and inline styles.',
    detailedExplanation: [
      'Because !important breaks normal cascade logic, the only way to override an !important rule later is with another !important rule of equal or higher specificity—quickly spiraling into messy CSS.',
      'In clean architectures, reserve !important strictly for rare single-purpose utility classes (like .sr-only or .hidden) or overriding third-party widget inline styles.',
    ],
    syntaxTitle: '!important Declaration Syntax',
    syntaxCode: `.force-hidden {
  display: none !important;
}

.urgent {
  color: #e34f26 !important;
}`,
    syntaxNotes: [
      '!important goes after the value and before the semicolon (;).',
      'Always prefer raising specificity cleanly or reordering CSS before reaching for !important.',
      'User accessibility stylesheets and reduced-motion resets sometimes use !important safely.',
    ],
    htmlExample: `<p id="overridden" class="force-blue">This paragraph has an ID rule for gray, overridden by !important blue.</p>`,
    cssExample: `#overridden {
  color: gray;
  font-family: sans-serif;
}

.force-blue {
  color: #1572b6 !important;
  font-weight: 700;
}`,
    editorExplanation:
      'Normally #overridden (ID) would beat .force-blue (class), but !important forces #1572b6 to win.',
    exercises: [
      {
        id: 'css-40-ex-1',
        title: 'Override an ID Rule with !important',
        prompt: 'Keep #box { background-color: gray; } and add .override with background-color: #1572b6 !important.',
        starterHtml: `<div id="box" class="override">Important Override</div>`,
        starterCss: `#box {
  background-color: gray;
  color: white;
  padding: 16px;
}`,
        solutionCss: `#box {
  background-color: gray;
  color: white;
  padding: 16px;
}

.override {
  background-color: #1572b6 !important;
}`,
        hint: 'Add !important right after #1572b6 before the semicolon.',
        rawMustInclude: [{ pattern: '!important', message: 'Use !important in your .override rule.' }],
        checks: [
          { selector: '.override', property: 'background-color', acceptedValues: ['#1572b6 !important'], message: 'Set background-color: #1572b6 !important on .override.' },
        ],
        explanation: '!important elevates that declaration above normal ID specificity.',
      },
      {
        id: 'css-40-ex-2',
        title: 'Build a Hidden Utility Class',
        prompt: 'Style .is-hidden with display: none !important.',
        starterHtml: `<div class="is-hidden">Hidden Utility</div>`,
        starterCss: `/* Utility class */`,
        solutionCss: `.is-hidden {
  display: none !important;
}`,
        hint: 'Write .is-hidden { display: none !important; }.',
        rawMustInclude: [{ pattern: '!important', message: 'Include !important on display: none.' }],
        checks: [
          { selector: '.is-hidden', property: 'display', acceptedValues: ['none !important'], message: 'Set display: none !important on .is-hidden.' },
        ],
        explanation: 'Single-purpose visibility utilities are one of the few clean places for !important.',
      },
    ],
    quiz: [
      {
        id: 'css-40-q1',
        question: 'Where does !important belong in a CSS declaration?',
        options: [
          'Between the property value and the semicolon (color: red !important;)',
          'Before the property name (!important color: red;)',
          'Outside the curly braces',
          'Inside the HTML class attribute',
        ],
        correctIndex: 0,
        explanation: '!important sits at the end of a declaration value before the semicolon.',
      },
      {
        id: 'css-40-q2',
        question: 'Why should !important be avoided for everyday component styling?',
        options: [
          'It breaks normal cascade rules and forces future overrides to use even more !important flags',
          'It slows down image downloads',
          'It disables CSS Grid',
          'Browsers ignore it in external files',
        ],
        correctIndex: 0,
        explanation: 'Excessive !important flags make stylesheets rigid and hard to debug.',
      },
      {
        id: 'css-40-q3',
        question: 'What is a legitimate use case for !important?',
        options: [
          'Single-purpose utility classes like .sr-only or @media (prefers-reduced-motion: reduce)',
          'Every paragraph font-size',
          'Replacing all class selectors',
          'Styling body margin',
        ],
        correctIndex: 0,
        explanation: 'Accessibility overrides and strict state utilities benefit from guaranteed precedence.',
      },
    ],
  },
];
