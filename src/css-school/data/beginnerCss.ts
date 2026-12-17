import type { CssLesson } from '../types';

export const BEGINNER_CSS_LESSONS: CssLesson[] = [
  {
    number: 1,
    slug: 'introduction-to-css',
    title: 'Introduction to CSS',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'What CSS stands for and how it controls visual presentation',
      'How CSS separates styling rules from HTML document structure',
      'How browsers combine HTML and CSS to render modern layouts',
    ],
    introduction:
      'CSS (Cascading Style Sheets) is the language used to style and lay out webpages—controlling colors, typography, spacing, borders, responsive grids, and animations.',
    detailedExplanation: [
      'While HTML defines the semantic skeleton of a document (headings, paragraphs, lists, buttons), CSS controls every visual detail: font families, background surfaces, alignment, and spacing.',
      'By separating styling into CSS rules, a single stylesheet can restyle dozens of HTML pages consistently while keeping markup clean and accessible.',
    ],
    syntaxTitle: 'Basic CSS Rule Structure',
    syntaxCode: `body {
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
}

h1 {
  color: #0878e8;
  text-align: center;
}`,
    syntaxNotes: [
      'A CSS rule pairs a selector (such as h1) with a declaration block wrapped in { }.',
      'Each declaration ends with a semicolon (;) and separates property from value with a colon (:).',
      'Modern CSS cascades—meaning later or more specific rules cleanly override earlier defaults.',
    ],
    htmlExample: `<h1>Welcome to Learn CSS School</h1>
<p>Learn CSS step by step.</p>`,
    cssExample: `body {
  background-color: #f4f6fa;
  font-family: Arial, sans-serif;
  padding: 24px;
}

h1 {
  color: #0878e8;
  text-align: center;
}

p {
  color: #333333;
  text-align: center;
}`,
    editorExplanation:
      'The body rule sets a soft gray canvas and font family, while the h1 and p rules center and color the text.',
    exercises: [
      {
        id: 'css-1-ex-1',
        title: 'Center and Color a Heading Red',
        prompt: 'Write CSS targeting h1 to set color to red and text-align to center.',
        starterHtml: `<h1>Welcome to Learn CSS School</h1>
<p>Practice styling headings in CSS.</p>`,
        starterCss: `h1 {
  /* Set color to red and center align */
}`,
        solutionCss: `h1 {
  color: red;
  text-align: center;
}`,
        hint: 'Inside h1 { ... }, add color: red; and text-align: center;.',
        checks: [
          { selector: 'h1', property: 'color', acceptedValues: ['red'], message: 'Set h1 color to red.' },
          { selector: 'h1', property: 'text-align', acceptedValues: ['center'], message: 'Set h1 text-align to center.' },
        ],
        explanation: 'color styles the text color and text-align: center centers inline text horizontally.',
      },
      {
        id: 'css-1-ex-2',
        title: 'Style Body Background and Paragraph Color',
        prompt: 'Style body with background-color: #f4f6fa and style p with color: #10243a.',
        starterHtml: `<h1>CSS Basics</h1>
<p>Clean styling starts here.</p>`,
        starterCss: `body {

}

p {

}`,
        solutionCss: `body {
  background-color: #f4f6fa;
}

p {
  color: #10243a;
}`,
        hint: 'Use background-color: #f4f6fa; inside body and color: #10243a; inside p.',
        checks: [
          { selector: 'body', property: 'background-color', acceptedValues: ['#f4f6fa'], message: 'Set body background-color to #f4f6fa.' },
          { selector: 'p', property: 'color', acceptedValues: ['#10243a'], message: 'Set p color to #10243a.' },
        ],
        explanation: 'Applying rules to body and p styles the canvas and paragraph text.',
      },
    ],
    quiz: [
      {
        id: 'css-1-q1',
        question: 'What does CSS stand for?',
        options: [
          'Cascading Style Sheets',
          'Creative Styling System',
          'Computer Style Syntax',
          'Coded Sheet Structure',
        ],
        correctIndex: 0,
        explanation: 'CSS stands for Cascading Style Sheets.',
      },
      {
        id: 'css-1-q2',
        question: 'Which language handles page structure while CSS handles visual presentation?',
        options: ['HTML', 'SQL', 'JSON', 'SVG'],
        correctIndex: 0,
        explanation: 'HTML defines document structure and CSS styles its appearance.',
      },
      {
        id: 'css-1-q3',
        question: 'Which CSS property changes the text color of an element?',
        options: ['color', 'text-color', 'font-color', 'foreground'],
        correctIndex: 0,
        explanation: 'The color property sets the foreground text color.',
      },
    ],
  },
  {
    number: 2,
    slug: 'css-syntax',
    title: 'CSS Syntax',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Anatomy of a CSS ruleset: selector, curly braces, properties, and values',
      'Proper punctuation using colons and semicolons',
      'Why missing semicolons or unclosed braces break subsequent rules',
    ],
    introduction:
      'Every CSS stylesheet is built from rulesets. Understanding exact CSS syntax—selectors, declaration blocks, properties, colons, and semicolons—prevents silent styling bugs.',
    detailedExplanation: [
      'A ruleset begins with a selector pointing to HTML elements (like p or .card), followed by a declaration block enclosed in curly braces { }.',
      'Inside the braces, each declaration consists of a property name, a colon (:), a value, and a trailing semicolon (;). Always include the final semicolon so adding another line never causes syntax errors.',
    ],
    syntaxTitle: 'Anatomy of a Ruleset',
    syntaxCode: `selector {
  property: value;
  another-property: value;
}`,
    syntaxNotes: [
      'Property names and values are separated by a colon (:).',
      'Multiple declarations inside { } are separated by semicolons (;).',
      'CSS ignores extra whitespace and line breaks outside property names.',
    ],
    htmlExample: `<h2 class="title">CSS Syntax Guide</h2>
<p class="lead">Every declaration uses property: value; syntax.</p>`,
    cssExample: `.title {
  color: #1572b6;
  font-size: 26px;
}

.lead {
  color: #334155;
  line-height: 1.6;
}`,
    editorExplanation:
      'Two clean rulesets style .title and .lead using valid property: value; declarations inside curly braces.',
    exercises: [
      {
        id: 'css-2-ex-1',
        title: 'Fix Broken CSS Punctuation',
        prompt: 'Write a valid h2 rule setting color to #1572b6 and font-size to 24px.',
        starterHtml: `<h2>Clean CSS Syntax</h2>`,
        starterCss: `/* Write valid syntax for h2 */`,
        solutionCss: `h2 {
  color: #1572b6;
  font-size: 24px;
}`,
        hint: 'Wrap declarations in { } with a colon after each property and a semicolon after each value.',
        checks: [
          { selector: 'h2', property: 'color', acceptedValues: ['#1572b6'], message: 'Set h2 color to #1572b6.' },
          { selector: 'h2', property: 'font-size', acceptedValues: ['24px'], message: 'Set h2 font-size to 24px.' },
        ],
        explanation: 'Proper colons and semicolons ensure both declarations apply cleanly.',
      },
      {
        id: 'css-2-ex-2',
        title: 'Write a Two-Property Paragraph Rule',
        prompt: 'Style p with background-color: #ffffff and padding: 16px.',
        starterHtml: `<p>Syntax matters in every stylesheet.</p>`,
        starterCss: `p {
  /* Add background-color and padding */
}`,
        solutionCss: `p {
  background-color: #ffffff;
  padding: 16px;
}`,
        hint: 'Add background-color: #ffffff; and padding: 16px; inside p { }.',
        checks: [
          { selector: 'p', property: 'background-color', acceptedValues: ['#ffffff', 'white'], message: 'Set p background-color to #ffffff.' },
          { selector: 'p', property: 'padding', acceptedValues: ['16px'], message: 'Set p padding to 16px.' },
        ],
        explanation: 'Separate multiple declarations cleanly on their own lines ending with semicolons.',
      },
    ],
    quiz: [
      {
        id: 'css-2-q1',
        question: 'Which character separates a CSS property from its value?',
        options: ['Colon (:)', 'Semicolon (;)', 'Equals (=)', 'Comma (,)'],
        correctIndex: 0,
        explanation: 'CSS declarations always follow property: value; syntax.',
      },
      {
        id: 'css-2-q2',
        question: 'Which character terminates each CSS declaration?',
        options: ['Semicolon (;)', 'Period (.)', 'Slash (/)', 'Hash (#)'],
        correctIndex: 0,
        explanation: 'Each declaration ends with a semicolon (;).',
      },
      {
        id: 'css-2-q3',
        question: 'What surrounds a CSS declaration block?',
        options: ['Curly braces { }', 'Parentheses ( )', 'Square brackets [ ]', 'Angle brackets < >'],
        correctIndex: 0,
        explanation: 'Declaration blocks are always enclosed in curly braces { }.',
      },
    ],
  },
  {
    number: 3,
    slug: 'how-to-add-css',
    title: 'How to Add CSS',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'The three ways to attach CSS: External, Internal (<style>), and Inline (style="")',
      'Why external stylesheets are preferred for real websites',
      'Cascade priority order when multiple CSS sources conflict',
    ],
    introduction:
      'Browsers can load CSS from an external .css file via <link>, an internal <style> block inside <head>, or an inline style attribute directly on an HTML tag.',
    detailedExplanation: [
      'External CSS (<link rel="stylesheet" href="styles.css">) is best for multi-page sites because one file styles the entire website and can be cached by browsers.',
      'Internal <style> tags work for single-page prototypes, while inline style="..." attributes carry the highest normal specificity—making them hard to maintain at scale.',
    ],
    syntaxTitle: 'External, Internal, and Inline Methods',
    syntaxCode: `<!-- 1. External CSS -->
<link rel="stylesheet" href="./styles.css">

<!-- 2. Internal CSS inside <head> -->
<style>
  h1 { color: #1572b6; }
</style>

<!-- 3. Inline CSS -->
<p style="color: #E34F26;">Inline styled text</p>`,
    syntaxNotes: [
      'External <link> belongs inside <head>.',
      'Inline styles override internal and external rules unless !important is used.',
      'Our editor injects the CSS tab automatically as a clean stylesheet for your HTML.',
    ],
    htmlExample: `<div class="banner">
  <h2>Connected Stylesheet</h2>
  <p>Styled cleanly via external CSS rules.</p>
</div>`,
    cssExample: `.banner {
  background-color: #10243a;
  color: #ffffff;
  padding: 20px;
  border-radius: 10px;
}`,
    editorExplanation:
      'Keeping CSS rules in the stylesheet tab mirrors best-practice external CSS architecture.',
    exercises: [
      {
        id: 'css-3-ex-1',
        title: 'Style an HTML Card Externally',
        prompt: 'Write CSS for .card setting background-color to #ffffff and border-radius to 8px.',
        starterHtml: `<div class="card">
  <h3>External CSS Card</h3>
  <p>Clean separation of concerns.</p>
</div>`,
        starterCss: `.card {
  /* Add background-color and border-radius */
}`,
        solutionCss: `.card {
  background-color: #ffffff;
  border-radius: 8px;
}`,
        hint: 'Add background-color: #ffffff; and border-radius: 8px; inside .card.',
        checks: [
          { selector: '.card', property: 'background-color', acceptedValues: ['#ffffff', 'white'], message: 'Set .card background-color to #ffffff.' },
          { selector: '.card', property: 'border-radius', acceptedValues: ['8px'], message: 'Set .card border-radius to 8px.' },
        ],
        explanation: 'Class rules in an external stylesheet keep HTML clean and reusable.',
      },
      {
        id: 'css-3-ex-2',
        title: 'Style Body Font and Text Color',
        prompt: 'Set body font-family to sans-serif and color to #10243a.',
        starterHtml: `<h1>How to Add CSS</h1>
<p>Three methods, one cascade.</p>`,
        starterCss: `body {

}`,
        solutionCss: `body {
  font-family: sans-serif;
  color: #10243a;
}`,
        hint: 'Set font-family: sans-serif; and color: #10243a; on body.',
        checks: [
          { selector: 'body', property: 'font-family', acceptedValues: ['sans-serif'], message: 'Set body font-family to sans-serif.' },
          { selector: 'body', property: 'color', acceptedValues: ['#10243a'], message: 'Set body color to #10243a.' },
        ],
        explanation: 'Defining typography on body propagates down to child elements.',
      },
    ],
    quiz: [
      {
        id: 'css-3-q1',
        question: 'Which method of adding CSS is recommended for multi-page production websites?',
        options: ['External stylesheet via <link>', 'Inline style="" on every tag', 'Deprecated <font> tags', 'HTML comments'],
        correctIndex: 0,
        explanation: 'External stylesheets centralize styling and enable browser caching across pages.',
      },
      {
        id: 'css-3-q2',
        question: 'Where should <link rel="stylesheet" href="styles.css"> be placed?',
        options: ['Inside <head>', 'Inside <footer>', 'After </html>', 'Inside <script>'],
        correctIndex: 0,
        explanation: 'Stylesheet links belong in <head> so styles load before body rendering.',
      },
      {
        id: 'css-3-q3',
        question: 'Which CSS insertion method has the highest normal cascade precedence?',
        options: ['Inline style attribute', 'External stylesheet', 'Browser default stylesheet', 'Internal <style> before external <link>'],
        correctIndex: 0,
        explanation: 'Inline styles on an element override external and internal rules.',
      },
    ],
  },
  {
    number: 4,
    slug: 'css-selectors',
    title: 'CSS Selectors',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Element, class (.), ID (#), universal (*), and grouping (,) selectors',
      'When to favor reusable classes over unique IDs for styling',
      'Targeting multiple elements with comma-separated selector lists',
    ],
    introduction:
      'CSS selectors tell the browser which HTML elements should receive a set of styles. Mastering selectors gives you surgical precision over every component on a webpage.',
    detailedExplanation: [
      'Element selectors (p, h1) style all tags of that type. Class selectors (.alert) style any element carrying class="alert", making classes the workhorse of scalable CSS.',
      'ID selectors (#hero) target a single unique id, while grouping selectors (h1, h2, h3) share identical rules across multiple selectors without duplicating code.',
    ],
    syntaxTitle: 'Core CSS Selector Types',
    syntaxCode: `* { box-sizing: border-box; }
p { color: #334155; }
.highlight { background-color: #fef3c7; }
#banner { background-color: #10243a; color: white; }
h1, h2 { font-weight: 700; }`,
    syntaxNotes: [
      'Class selectors start with a dot (.) and can be reused on many elements.',
      'ID selectors start with a hash (#) and match a single unique element.',
      'Grouping selectors with commas prevents repeating identical declarations.',
    ],
    htmlExample: `<h1 id="main-title">Selector Showcase</h1>
<p class="highlight">Styled with a reusable .highlight class.</p>
<p>Plain paragraph styled by the p element selector.</p>`,
    cssExample: `#main-title {
  color: #1572b6;
}

.highlight {
  background-color: #e0f2fe;
  padding: 10px;
  border-radius: 6px;
}

p {
  font-family: sans-serif;
}`,
    editorExplanation:
      '#main-title uses an ID selector, .highlight targets a class, and p sets the base font for all paragraphs.',
    exercises: [
      {
        id: 'css-4-ex-1',
        title: 'Target Class and ID Selectors',
        prompt: 'Style .notice with color: #1572b6 and #hero with background-color: #10243a.',
        starterHtml: `<div id="hero">Hero Banner</div>
<p class="notice">Important CSS note</p>`,
        starterCss: `/* Style .notice and #hero */`,
        solutionCss: `.notice {
  color: #1572b6;
}

#hero {
  background-color: #10243a;
}`,
        hint: 'Use .notice { color: #1572b6; } and #hero { background-color: #10243a; }.',
        checks: [
          { selector: '.notice', property: 'color', acceptedValues: ['#1572b6'], message: 'Style .notice with color: #1572b6.' },
          { selector: '#hero', property: 'background-color', acceptedValues: ['#10243a'], message: 'Style #hero with background-color: #10243a.' },
        ],
        explanation: 'Dot (.) matches class attributes while hash (#) matches id attributes.',
      },
      {
        id: 'css-4-ex-2',
        title: 'Use the Universal Selector',
        prompt: 'Add a universal selector (*) rule setting box-sizing to border-box.',
        starterHtml: `<div class="box">Box</div>`,
        starterCss: `/* Add universal selector rule */`,
        solutionCss: `* {
  box-sizing: border-box;
}`,
        hint: 'Write * { box-sizing: border-box; }.',
        checks: [
          { selector: '*', property: 'box-sizing', acceptedValues: ['border-box'], message: 'Set box-sizing: border-box on the * selector.' },
        ],
        explanation: 'Using * { box-sizing: border-box; } makes element widths predictable across layouts.',
      },
    ],
    quiz: [
      {
        id: 'css-4-q1',
        question: 'Which prefix selects an HTML element by its class attribute?',
        options: ['Dot (.)', 'Hash (#)', 'Asterisk (*)', 'At (@)'],
        correctIndex: 0,
        explanation: 'Class selectors always start with a period (.), like .btn.',
      },
      {
        id: 'css-4-q2',
        question: 'What does the * universal selector target?',
        options: ['All elements in the document', 'Only headings', 'Only links', 'Only body'],
        correctIndex: 0,
        explanation: 'The universal selector (*) matches every HTML element.',
      },
      {
        id: 'css-4-q3',
        question: 'How do you apply the exact same style to both h1 and h2?',
        options: ['h1, h2 { ... }', 'h1 + h2 { ... }', 'h1 & h2 { ... }', 'h1.h2 { ... }'],
        correctIndex: 0,
        explanation: 'Commas group multiple selectors to share one declaration block.',
      },
    ],
  },
  {
    number: 5,
    slug: 'css-comments',
    title: 'CSS Comments',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 8,
    whatYouWillLearn: [
      'Single-line and multi-line comment syntax (/* ... */)',
      'Why // double-slash comments are invalid in standard CSS',
      'Using comments to document layout sections or temporarily disable rules',
    ],
    introduction:
      'CSS comments explain why a rule exists, organize large stylesheets into clear sections, and let you toggle properties off while debugging—completely ignored by browsers.',
    detailedExplanation: [
      'Standard CSS supports only one comment syntax: /* comment text */. That same syntax works on a single line or across multiple lines.',
      'Be careful not to use // comments (which belong to JavaScript, not CSS): a // line will corrupt the CSS declaration right beneath it.',
    ],
    syntaxTitle: 'Single-Line and Multi-Line CSS Comments',
    syntaxCode: `/* Primary button styling */
.btn {
  background-color: #1572b6;
  /* color: yellow;  disabled test color */
  color: #ffffff;
}`,
    syntaxNotes: [
      'Always open with /* and close with */.',
      'Never nest /* /* ... */ */ inside another CSS comment.',
      'Remove leftover debugging comments before shipping production CSS.',
    ],
    htmlExample: `<button class="btn">Styled Button</button>`,
    cssExample: `/* Button component styles */
.btn {
  background-color: #1572b6;
  color: #ffffff;
  /* font-size: 24px; */
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
}`,
    editorExplanation:
      'The /* ... */ comments document the component and disable the old 24px font-size line cleanly.',
    exercises: [
      {
        id: 'css-5-ex-1',
        title: 'Add a Descriptive CSS Comment',
        prompt: 'Write a CSS comment /* Header styles */ and style h1 with color: #1572b6.',
        starterHtml: `<h1>CSS Comments</h1>`,
        starterCss: `/* Add your comment and h1 rule below */`,
        solutionCss: `/* Header styles */
h1 {
  color: #1572b6;
}`,
        hint: 'Write /* Header styles */ followed by h1 { color: #1572b6; }.',
        rawMustInclude: [{ pattern: '/\\*[\\s\\S]*?\\*/', message: 'Include a valid /* ... */ CSS comment.' }],
        checks: [
          { selector: 'h1', property: 'color', acceptedValues: ['#1572b6'], message: 'Set h1 color to #1572b6.' },
        ],
        explanation: '/* ... */ comments remain ignored by the CSS engine.',
      },
      {
        id: 'css-5-ex-2',
        title: 'Comment Out an Unwanted Color',
        prompt: 'Keep a multi-line or inline /* ... */ comment and ensure p has color: green.',
        starterHtml: `<p>Commented test rule</p>`,
        starterCss: `p {
  color: red;
}`,
        solutionCss: `/* Temporarily switch paragraph color */
p {
  /* color: red; */
  color: green;
}`,
        hint: 'Comment out color: red; with /* color: red; */ and set color: green;.',
        rawMustInclude: [{ pattern: '/\\*[\\s\\S]*?\\*/', message: 'Wrap the comment in /* and */.' }],
        checks: [
          { selector: 'p', property: 'color', acceptedValues: ['green'], message: 'Ensure active p color is green.' },
        ],
        explanation: 'Commenting out old declarations lets you compare styles without losing work.',
      },
    ],
    quiz: [
      {
        id: 'css-5-q1',
        question: 'Which syntax creates a valid comment in standard CSS?',
        options: ['/* comment */', '// comment', '<!-- comment -->', '# comment'],
        correctIndex: 0,
        explanation: 'Standard CSS uses /* ... */ for both single-line and multi-line comments.',
      },
      {
        id: 'css-5-q2',
        question: 'What happens if you use // inside a CSS file?',
        options: [
          'It is invalid CSS syntax and can break the next rule',
          'It creates a fast single-line comment',
          'It hides HTML elements',
          'It enables !important',
        ],
        correctIndex: 0,
        explanation: '// is not valid CSS comment syntax.',
      },
      {
        id: 'css-5-q3',
        question: 'Can /* ... */ CSS comments span multiple lines?',
        options: ['Yes', 'No, only one line', 'Only inside @media', 'Only in inline styles'],
        correctIndex: 0,
        explanation: 'Anything between /* and */ is ignored across as many lines as needed.',
      },
    ],
  },
  {
    number: 6,
    slug: 'css-colors',
    title: 'CSS Colors',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Four major CSS color formats: named colors, HEX, RGB/RGBA, and HSL/HSLA',
      'Using alpha transparency in rgba() and hsla()',
      'Keeping foreground text and background contrast readable',
    ],
    introduction:
      'CSS supports 140+ named colors alongside full 24-bit HEX codes (#1572B6), RGB channels, and human-friendly HSL values—giving you complete control over brand palettes and alpha transparency.',
    detailedExplanation: [
      'Hexadecimal colors (#RRGGBB) pair two hex digits each for Red, Green, and Blue. RGB uses 0–255 integers (rgb(21, 114, 182)), and rgba() adds an alpha channel from 0 (transparent) to 1 (opaque).',
      'HSL (Hue, Saturation, Lightness) makes building light and dark variations effortless—keep Hue constant and adjust Lightness up or down.',
    ],
    syntaxTitle: 'CSS Color Formats',
    syntaxCode: `.named { color: tomato; }
.hex { color: #1572b6; }
.rgb { background-color: rgba(21, 114, 182, 0.15); }
.hsl { color: hsl(205, 79%, 40%); }`,
    syntaxNotes: [
      '3-digit HEX (#f00) is shorthand for #ff0000.',
      'Alpha transparency in rgba(r, g, b, a) affects only that color, unlike opacity which fades child text too.',
      'Aim for at least 4.5:1 text-to-background contrast for WCAG AA legibility.',
    ],
    htmlExample: `<div class="swatch hex">HEX #1572B6</div>
<div class="swatch rgba">RGBA Soft Tint</div>
<div class="swatch hsl">HSL Accent</div>`,
    cssExample: `.swatch {
  padding: 12px 16px;
  margin-bottom: 8px;
  border-radius: 8px;
  font-family: sans-serif;
  font-weight: 600;
}

.hex { background-color: #1572b6; color: #ffffff; }
.rgba { background-color: rgba(21, 114, 182, 0.15); color: #10243a; }
.hsl { background-color: hsl(14, 77%, 52%); color: #ffffff; }`,
    editorExplanation:
      'Three swatches demonstrate HEX, semi-transparent RGBA, and HSL color declarations side by side.',
    exercises: [
      {
        id: 'css-6-ex-1',
        title: 'Apply HEX and RGB Colors',
        prompt: 'Set .box background-color to #1572b6 and color to #ffffff.',
        starterHtml: `<div class="box">CSS3 Blue Banner</div>`,
        starterCss: `.box {
  padding: 16px;
}`,
        solutionCss: `.box {
  padding: 16px;
  background-color: #1572b6;
  color: #ffffff;
}`,
        hint: 'Add background-color: #1572b6; and color: #ffffff; to .box.',
        checks: [
          { selector: '.box', property: 'background-color', acceptedValues: ['#1572b6'], message: 'Set .box background-color to #1572b6.' },
          { selector: '.box', property: 'color', acceptedValues: ['#ffffff', 'white'], message: 'Set .box color to #ffffff.' },
        ],
        explanation: 'High-contrast white text over #1572B6 blue reads crisply.',
      },
      {
        id: 'css-6-ex-2',
        title: 'Use RGBA Transparency',
        prompt: 'Set .overlay background-color using rgba(...) with an alpha below 1.',
        starterHtml: `<div class="overlay">Translucent Panel</div>`,
        starterCss: `.overlay {
  padding: 16px;
}`,
        solutionCss: `.overlay {
  padding: 16px;
  background-color: rgba(16, 36, 58, 0.85);
  color: #ffffff;
}`,
        hint: 'Use background-color: rgba(16, 36, 58, 0.85);.',
        checks: [
          { selector: '.overlay', property: 'background-color', valuePattern: 'rgba\\(', message: 'Use rgba(...) for .overlay background-color.' },
        ],
        explanation: 'rgba() adds background transparency without fading inner text.',
      },
    ],
    quiz: [
      {
        id: 'css-6-q1',
        question: 'What does the "A" in rgba(21, 114, 182, 0.5) control?',
        options: ['Alpha transparency (0 to 1)', 'Alignment', 'Animation speed', 'Angle'],
        correctIndex: 0,
        explanation: 'Alpha controls transparency from 0.0 (invisible) to 1.0 (solid).',
      },
      {
        id: 'css-6-q2',
        question: 'Which HEX code represents pure white?',
        options: ['#ffffff', '#000000', '#ff0000', '#1572b6'],
        correctIndex: 0,
        explanation: '#ffffff maximizes red, green, and blue channels to form white.',
      },
      {
        id: 'css-6-q3',
        question: 'What do the three parameters of hsl(205, 80%, 40%) stand for?',
        options: ['Hue, Saturation, Lightness', 'Height, Scale, Luminance', 'Hex, Shade, Level', 'Hue, Size, Layer'],
        correctIndex: 0,
        explanation: 'HSL stands for Hue (0–360°), Saturation (%), and Lightness (%).',
      },
    ],
  },
  {
    number: 7,
    slug: 'css-backgrounds',
    title: 'CSS Backgrounds',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Using background-color, background-image, background-repeat, and background-position',
      'Scaling hero backgrounds with background-size: cover vs contain',
      'Writing clean background shorthand rules',
    ],
    introduction:
      'CSS background properties paint solid fills, subtle patterns, gradients, and responsive full-bleed photos behind any HTML container.',
    detailedExplanation: [
      'background-size: cover scales a background image so it fills the entire box without distortion (cropping edges if needed), while contain ensures the whole image stays visible inside the box.',
      'Combine background-repeat: no-repeat and background-position: center to keep graphics centered cleanly.',
    ],
    syntaxTitle: 'Background Properties',
    syntaxCode: `.hero {
  background-color: #10243a;
  background-image: linear-gradient(135deg, #10243a, #1572b6);
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
}`,
    syntaxNotes: [
      'Always pair background-image with a fallback background-color.',
      'background-size: cover fills hero sections cleanly across aspect ratios.',
      'Multiple backgrounds can be layered using commas.',
    ],
    htmlExample: `<section class="hero-bg">
  <h2>CSS Background Cover</h2>
  <p>Always include readable foreground contrast.</p>
</section>`,
    cssExample: `.hero-bg {
  background-color: #10243a;
  background-image: linear-gradient(120deg, #10243a 0%, #1572b6 100%);
  background-size: cover;
  background-position: center;
  color: #ffffff;
  padding: 28px;
  border-radius: 12px;
  font-family: sans-serif;
}`,
    editorExplanation:
      'A dark navy fallback color pairs with a directional gradient positioned and sized cleanly.',
    exercises: [
      {
        id: 'css-7-ex-1',
        title: 'Configure Background Size and Position',
        prompt: 'Style .banner with background-color: #10243a, background-repeat: no-repeat, and background-size: cover.',
        starterHtml: `<div class="banner">Hero Banner</div>`,
        starterCss: `.banner {
  color: white;
  padding: 24px;
}`,
        solutionCss: `.banner {
  color: white;
  padding: 24px;
  background-color: #10243a;
  background-repeat: no-repeat;
  background-size: cover;
}`,
        hint: 'Add background-color, background-repeat: no-repeat, and background-size: cover.',
        checks: [
          { selector: '.banner', property: 'background-color', acceptedValues: ['#10243a'], message: 'Set background-color: #10243a on .banner.' },
          { selector: '.banner', property: 'background-repeat', acceptedValues: ['no-repeat'], message: 'Set background-repeat: no-repeat.' },
          { selector: '.banner', property: 'background-size', acceptedValues: ['cover'], message: 'Set background-size: cover.' },
        ],
        explanation: 'cover fills the container proportionally while no-repeat prevents tiling.',
      },
      {
        id: 'css-7-ex-2',
        title: 'Center a Background Pattern',
        prompt: 'Style .panel with background-color: #f4f6fa and background-position: center.',
        starterHtml: `<section class="panel">Content Panel</section>`,
        starterCss: `.panel {
  padding: 20px;
}`,
        solutionCss: `.panel {
  padding: 20px;
  background-color: #f4f6fa;
  background-position: center;
}`,
        hint: 'Set background-color: #f4f6fa; and background-position: center; inside .panel.',
        checks: [
          { selector: '.panel', property: 'background-color', acceptedValues: ['#f4f6fa'], message: 'Set background-color: #f4f6fa.' },
          { selector: '.panel', property: 'background-position', acceptedValues: ['center'], message: 'Set background-position: center.' },
        ],
        explanation: 'background-position: center anchors focal artwork cleanly.',
      },
    ],
    quiz: [
      {
        id: 'css-7-q1',
        question: 'Which background-size value scales an image to cover the entire container without leaving blank gaps?',
        options: ['cover', 'contain', 'tile', 'stretch'],
        correctIndex: 0,
        explanation: 'cover scales the image until both width and height cover the container.',
      },
      {
        id: 'css-7-q2',
        question: 'How do you stop a small background image from repeating across the box?',
        options: ['background-repeat: no-repeat;', 'background-tile: off;', 'background-loop: false;', 'repeat: none;'],
        correctIndex: 0,
        explanation: 'background-repeat: no-repeat displays the image only once.',
      },
      {
        id: 'css-7-q3',
        question: 'Why provide a background-color alongside background-image?',
        options: [
          'It acts as a fallback before the image loads or if loading fails',
          'It doubles download speed',
          'It disables CSS borders',
          'It converts PNGs to SVGs',
        ],
        correctIndex: 0,
        explanation: 'Fallback colors ensure text remains legible if the background image is slow or missing.',
      },
    ],
  },
  {
    number: 8,
    slug: 'css-borders',
    title: 'CSS Borders',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Using border-width, border-style, border-color, and border shorthand',
      'Applying borders to individual sides like border-bottom',
      'Rounding corners smoothly with border-radius',
    ],
    introduction:
      'Borders frame cards, highlight active inputs, and separate sections cleanly. With CSS shorthand and border-radius, you can craft everything from crisp hairline dividers to pill buttons and circular avatars.',
    detailedExplanation: [
      'A border requires a border-style (such as solid, dashed, or dotted) to become visible. The standard shorthand border: 2px solid #1572b6 combines width, style, and color in one clean declaration.',
      'Use border-radius: 50% on a square element to produce a perfect circle, or subtle values like 8px and 12px for modern UI cards.',
    ],
    syntaxTitle: 'Border Shorthand and Radius',
    syntaxCode: `.card {
  border: 1px solid #cbd5e1;
  border-radius: 10px;
}

.avatar {
  border: 3px solid #1572b6;
  border-radius: 50%;
}`,
    syntaxNotes: [
      'border: width style color is the standard order.',
      'Individual sides use border-top, border-right, border-bottom, border-left.',
      'border: none removes default borders on buttons or inputs when restyling.',
    ],
    htmlExample: `<div class="card-border">Hairline Card Border</div>
<div class="dashed-box">Dashed Dropzone</div>`,
    cssExample: `.card-border {
  border: 2px solid #1572b6;
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 12px;
  font-family: sans-serif;
}

.dashed-box {
  border: 2px dashed #e34f26;
  border-radius: 8px;
  padding: 16px;
  font-family: sans-serif;
}`,
    editorExplanation:
      'Solid and dashed borders combined with border-radius visually distinguish card containers and drop zones.',
    exercises: [
      {
        id: 'css-8-ex-1',
        title: 'Create a Rounded Solid Border',
        prompt: 'Style .card with a 2px solid #1572b6 border and border-radius: 12px.',
        starterHtml: `<div class="card">Bordered Card</div>`,
        starterCss: `.card {
  padding: 16px;
}`,
        solutionCss: `.card {
  padding: 16px;
  border: 2px solid #1572b6;
  border-radius: 12px;
}`,
        hint: 'Write border: 2px solid #1572b6; and border-radius: 12px;.',
        checks: [
          { selector: '.card', property: 'border', acceptedValues: ['2px solid #1572b6'], message: 'Set border: 2px solid #1572b6 on .card.' },
          { selector: '.card', property: 'border-radius', acceptedValues: ['12px'], message: 'Set border-radius: 12px on .card.' },
        ],
        explanation: 'border shorthand defines width, style, and color cleanly together.',
      },
      {
        id: 'css-8-ex-2',
        title: 'Create a Circular Avatar Frame',
        prompt: 'Style .avatar with border: 3px solid #e34f26 and border-radius: 50%.',
        starterHtml: `<div class="avatar">CSS</div>`,
        starterCss: `.avatar {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
}`,
        solutionCss: `.avatar {
  width: 72px;
  height: 72px;
  display: grid;
  place-items: center;
  border: 3px solid #e34f26;
  border-radius: 50%;
}`,
        hint: 'Add border: 3px solid #e34f26; and border-radius: 50%;.',
        checks: [
          { selector: '.avatar', property: 'border', acceptedValues: ['3px solid #e34f26'], message: 'Set border: 3px solid #e34f26.' },
          { selector: '.avatar', property: 'border-radius', acceptedValues: ['50%'], message: 'Set border-radius: 50% for a circle.' },
        ],
        explanation: '50% radius on equal width/height boxes forms a circle.',
      },
    ],
    quiz: [
      {
        id: 'css-8-q1',
        question: 'Which border property MUST be set for a border to be visible?',
        options: ['border-style', 'border-radius', 'border-gap', 'border-shadow'],
        correctIndex: 0,
        explanation: 'border-style defaults to none, so a border is invisible until a style like solid or dashed is chosen.',
      },
      {
        id: 'css-8-q2',
        question: 'Which border-radius value turns a 100px × 100px square into a circle?',
        options: ['50%', '10px', '100deg', '1em'],
        correctIndex: 0,
        explanation: 'border-radius: 50% rounds each corner half the element width and height.',
      },
      {
        id: 'css-8-q3',
        question: 'What does border: 1px solid #cbd5e1; represent?',
        options: ['Width, style, and color shorthand', 'Margin, padding, and color', 'Top border only', 'Outline width'],
        correctIndex: 0,
        explanation: 'border shorthand accepts width, style, and color in one rule.',
      },
    ],
  },
  {
    number: 9,
    slug: 'css-margins',
    title: 'CSS Margins',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Creating outer spacing between elements with margin',
      '1-, 2-, and 4-value margin shorthand (clockwise: top right bottom left)',
      'Centering block containers horizontally with margin: 0 auto',
    ],
    introduction:
      'Margins create transparent breathing room outside an element’s border—pushing neighboring cards, headings, and sections apart cleanly.',
    detailedExplanation: [
      'You can set margins per side (margin-top, margin-bottom) or via shorthand: margin: 16px (all sides), margin: 20px auto (top/bottom 20px, left/right centered), or margin: 10px 20px 15px 5px (clockwise TRBL).',
      'Note margin collapse: when two vertical block margins touch (like a heading’s bottom margin and a paragraph’s top margin), browsers collapse them into the larger of the two values rather than adding them.',
    ],
    syntaxTitle: 'Margin Shorthand & Auto Centering',
    syntaxCode: `.container {
  max-width: 600px;
  margin: 24px auto;
}

.spacer {
  margin: 10px 16px 20px 16px; /* top right bottom left */
}`,
    syntaxNotes: [
      'margin: 0 auto centers a block with an explicit width or max-width.',
      'Vertical margins collapse between sibling blocks; Flexbox/Grid gaps do not collapse.',
      'Margins are always transparent and never show background color.',
    ],
    htmlExample: `<div class="center-box">Centered Box (margin: 20px auto)</div>
<div class="second-box">Separated by bottom margin</div>`,
    cssExample: `.center-box {
  max-width: 320px;
  margin: 20px auto;
  padding: 16px;
  background-color: #1572b6;
  color: #ffffff;
  font-family: sans-serif;
  text-align: center;
  border-radius: 8px;
}

.second-box {
  max-width: 320px;
  margin: 0 auto;
  padding: 16px;
  background-color: #10243a;
  color: #ffffff;
  font-family: sans-serif;
  text-align: center;
  border-radius: 8px;
}`,
    editorExplanation:
      'Both boxes stay horizontally centered inside the preview viewport because of auto left and right margins.',
    exercises: [
      {
        id: 'css-9-ex-1',
        title: 'Center a Container with Auto Margins',
        prompt: 'Style .wrapper with max-width: 480px and margin: 24px auto.',
        starterHtml: `<div class="wrapper">Centered Content</div>`,
        starterCss: `.wrapper {
  background-color: #ffffff;
  padding: 16px;
}`,
        solutionCss: `.wrapper {
  background-color: #ffffff;
  padding: 16px;
  max-width: 480px;
  margin: 24px auto;
}`,
        hint: 'Add max-width: 480px; and margin: 24px auto;.',
        checks: [
          { selector: '.wrapper', property: 'max-width', acceptedValues: ['480px'], message: 'Set max-width: 480px on .wrapper.' },
          { selector: '.wrapper', property: 'margin', acceptedValues: ['24px auto'], message: 'Set margin: 24px auto on .wrapper.' },
        ],
        explanation: 'Setting left and right margins to auto distributes remaining width evenly.',
      },
      {
        id: 'css-9-ex-2',
        title: 'Add Bottom Margin Between Cards',
        prompt: 'Style .item with margin-bottom: 20px.',
        starterHtml: `<div class="item">Card 1</div>
<div class="item">Card 2</div>`,
        starterCss: `.item {
  border: 1px solid #cbd5e1;
  padding: 12px;
}`,
        solutionCss: `.item {
  border: 1px solid #cbd5e1;
  padding: 12px;
  margin-bottom: 20px;
}`,
        hint: 'Add margin-bottom: 20px; inside .item.',
        checks: [
          { selector: '.item', property: 'margin-bottom', acceptedValues: ['20px'], message: 'Set margin-bottom: 20px on .item.' },
        ],
        explanation: 'margin-bottom adds consistent vertical separation below each card.',
      },
    ],
    quiz: [
      {
        id: 'css-9-q1',
        question: 'In 4-value margin shorthand (margin: 10px 20px 30px 40px), what is the side order?',
        options: ['Top, Right, Bottom, Left', 'Top, Bottom, Left, Right', 'Left, Right, Top, Bottom', 'Bottom, Left, Top, Right'],
        correctIndex: 0,
        explanation: 'CSS shorthand always goes clockwise starting at Top (TRouBLe).',
      },
      {
        id: 'css-9-q2',
        question: 'Which margin value centers a width-constrained block element horizontally?',
        options: ['margin: 0 auto;', 'margin: center;', 'margin: 50%;', 'margin: align;'],
        correctIndex: 0,
        explanation: 'Auto left and right margins center block boxes.',
      },
      {
        id: 'css-9-q3',
        question: 'Does an element’s background-color fill its margin area?',
        options: ['No, margins are always transparent', 'Yes, always', 'Only for positive margins', 'Only inside tables'],
        correctIndex: 0,
        explanation: 'Background fills padding and content, stopping at the border; margins are transparent.',
      },
    ],
  },
  {
    number: 10,
    slug: 'css-padding',
    title: 'CSS Padding',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Creating comfortable inner breathing room between content and border',
      'Difference between padding (inside) and margin (outside)',
      'Asymmetric button padding (horizontal 2x vertical)',
    ],
    introduction:
      'Padding adds internal cushion between an element’s text or child elements and its border. Unlike margin, padding inherits the element’s background color—making buttons and cards look spacious and clickable.',
    detailedExplanation: [
      'Buttons look cramped when padding is equal on all sides. A classic UI rule gives buttons roughly twice as much horizontal padding as vertical padding, such as padding: 10px 22px.',
      'Like margin, padding accepts 1, 2, or 4 shorthand values or side-specific rules like padding-left and padding-top.',
    ],
    syntaxTitle: 'Padding Shorthand Rules',
    syntaxCode: `.card {
  padding: 24px;          /* all 4 sides */
}

.cta-button {
  padding: 10px 24px;     /* top/bottom 10px, left/right 24px */
}`,
    syntaxNotes: [
      'Negative padding values are invalid in CSS (unlike negative margins).',
      'Padding expands clickable touch targets on links and buttons.',
      'With box-sizing: border-box, padding stays inside the declared width.',
    ],
    htmlExample: `<div class="padded-card">Spacious inner card padding</div>
<button class="pill-btn">Comfortable Button Padding</button>`,
    cssExample: `.padded-card {
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  padding: 24px;
  margin-bottom: 16px;
  border-radius: 10px;
  font-family: sans-serif;
}

.pill-btn {
  background-color: #1572b6;
  color: #ffffff;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
}`,
    editorExplanation:
      'Notice how the card background fills the 24px padding and the button uses 12px vertical / 24px horizontal padding.',
    exercises: [
      {
        id: 'css-10-ex-1',
        title: 'Add Balanced Button Padding',
        prompt: 'Style .btn with padding: 12px 24px.',
        starterHtml: `<button class="btn">Enroll Free</button>`,
        starterCss: `.btn {
  background-color: #1572b6;
  color: white;
  border: none;
}`,
        solutionCss: `.btn {
  background-color: #1572b6;
  color: white;
  border: none;
  padding: 12px 24px;
}`,
        hint: 'Add padding: 12px 24px; inside .btn.',
        checks: [
          { selector: '.btn', property: 'padding', acceptedValues: ['12px 24px'], message: 'Set padding: 12px 24px on .btn.' },
        ],
        explanation: '2-value shorthand sets vertical then horizontal padding.',
      },
      {
        id: 'css-10-ex-2',
        title: 'Pad a Card Interior',
        prompt: 'Style .card with padding: 20px and background-color: #f4f6fa.',
        starterHtml: `<div class="card">Card text should never touch the border.</div>`,
        starterCss: `.card {
  border: 1px solid #cbd5e1;
}`,
        solutionCss: `.card {
  border: 1px solid #cbd5e1;
  padding: 20px;
  background-color: #f4f6fa;
}`,
        hint: 'Set padding: 20px; and background-color: #f4f6fa;.',
        checks: [
          { selector: '.card', property: 'padding', acceptedValues: ['20px'], message: 'Set padding: 20px on .card.' },
          { selector: '.card', property: 'background-color', acceptedValues: ['#f4f6fa'], message: 'Set background-color: #f4f6fa on .card.' },
        ],
        explanation: 'Padding keeps text cleanly separated from card borders.',
      },
    ],
    quiz: [
      {
        id: 'css-10-q1',
        question: 'Where does CSS padding appear in the box model?',
        options: ['Between the content and the border', 'Outside the border', 'Around the entire webpage', 'Behind the margin only'],
        correctIndex: 0,
        explanation: 'Padding sits inside the border, buffering the content area.',
      },
      {
        id: 'css-10-q2',
        question: 'Are negative values allowed for padding?',
        options: ['No, negative padding is invalid', 'Yes, always', 'Only on padding-top', 'Only with inline elements'],
        correctIndex: 0,
        explanation: 'Unlike margins, padding must be 0 or positive.',
      },
      {
        id: 'css-10-q3',
        question: 'What does padding: 10px 20px; apply?',
        options: ['10px top/bottom and 20px left/right', '10px left/right and 20px top/bottom', '10px top only', '20px bottom only'],
        correctIndex: 0,
        explanation: 'Two-value shorthand sets vertical first, horizontal second.',
      },
    ],
  },
  {
    number: 11,
    slug: 'css-height-and-width',
    title: 'CSS Height and Width',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Setting fixed and percentage dimensions with width and height',
      'Why max-width prevents horizontal scrolling on mobile screens',
      'Using min-height for flexible hero sections and cards',
    ],
    introduction:
      'Controlling element dimensions with width, height, max-width, and min-height lets containers adapt gracefully from narrow phones to wide desktop displays.',
    detailedExplanation: [
      'Fixed widths like width: 800px break mobile layouts by overflowing narrow screens. Pairing width: 100% with max-width: 800px shrinks fluidly on phones while capping line lengths on large monitors.',
      'Similarly, prefer min-height over rigid height on text containers so expanding content never overflows or gets clipped.',
    ],
    syntaxTitle: 'Fluid Width & Minimum Height',
    syntaxCode: `.container {
  width: 100%;
  max-width: 720px;
  min-height: 160px;
}`,
    syntaxNotes: [
      'Use max-width on page containers and images (max-width: 100%).',
      'Viewport units (100vh, 100vw) scale relative to browser window size.',
      'Avoid fixed height on multi-line text boxes; use min-height instead.',
    ],
    htmlExample: `<div class="fluid-box">
  Resize preview between Desktop, 768px, and 375px to see max-width adapt!
</div>`,
    cssExample: `.fluid-box {
  width: 100%;
  max-width: 480px;
  min-height: 120px;
  padding: 20px;
  background-color: #1572b6;
  color: #ffffff;
  border-radius: 10px;
  font-family: sans-serif;
  box-sizing: border-box;
}`,
    editorExplanation:
      'Using width: 100% with max-width: 480px keeps the box responsive across all viewport sizes.',
    exercises: [
      {
        id: 'css-11-ex-1',
        title: 'Build a Fluid Container',
        prompt: 'Style .container with width: 100% and max-width: 640px.',
        starterHtml: `<div class="container">Responsive Container</div>`,
        starterCss: `.container {
  background-color: #ffffff;
  padding: 16px;
}`,
        solutionCss: `.container {
  background-color: #ffffff;
  padding: 16px;
  width: 100%;
  max-width: 640px;
}`,
        hint: 'Add width: 100%; and max-width: 640px;.',
        checks: [
          { selector: '.container', property: 'width', acceptedValues: ['100%'], message: 'Set width: 100% on .container.' },
          { selector: '.container', property: 'max-width', acceptedValues: ['640px'], message: 'Set max-width: 640px on .container.' },
        ],
        explanation: 'max-width caps desktop width while width: 100% shrinks on small viewports.',
      },
      {
        id: 'css-11-ex-2',
        title: 'Set Minimum Hero Height',
        prompt: 'Style .hero with min-height: 220px.',
        starterHtml: `<section class="hero">Hero Section</section>`,
        starterCss: `.hero {
  background-color: #10243a;
  color: white;
  padding: 24px;
}`,
        solutionCss: `.hero {
  background-color: #10243a;
  color: white;
  padding: 24px;
  min-height: 220px;
}`,
        hint: 'Add min-height: 220px; inside .hero.',
        checks: [
          { selector: '.hero', property: 'min-height', acceptedValues: ['220px'], message: 'Set min-height: 220px on .hero.' },
        ],
        explanation: 'min-height establishes visual presence while letting longer content grow safely.',
      },
    ],
    quiz: [
      {
        id: 'css-11-q1',
        question: 'Why is max-width: 800px better than width: 800px for responsive containers?',
        options: [
          'It allows the container to shrink cleanly on screens narrower than 800px',
          'It forces horizontal scrollbars on mobile',
          'It removes all margins',
          'It hides overflow automatically',
        ],
        correctIndex: 0,
        explanation: 'max-width prevents horizontal overflow on phones.',
      },
      {
        id: 'css-11-q2',
        question: 'Why prefer min-height over fixed height on cards holding dynamic text?',
        options: [
          'So extra lines of text expand the card instead of overflowing',
          'Because height is deprecated in CSS3',
          'To center text vertically automatically',
          'To reduce font size',
        ],
        correctIndex: 0,
        explanation: 'min-height sets a floor while letting content grow naturally.',
      },
      {
        id: 'css-11-q3',
        question: 'What does 100vh represent?',
        options: ['100% of the browser viewport height', '100 pixels', '100% of parent width', '100 vertical headings'],
        correctIndex: 0,
        explanation: 'vh stands for viewport height.',
      },
    ],
  },
  {
    number: 12,
    slug: 'css-box-model',
    title: 'CSS Box Model',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'The four layers of every HTML box: Content, Padding, Border, and Margin',
      'How content-box vs border-box changes total rendered element width',
      'Why box-sizing: border-box is standard in modern CSS resets',
    ],
    introduction:
      'Every element on a webpage—from headings to buttons—is a rectangular box composed of four nested layers: content, padding, border, and margin.',
    detailedExplanation: [
      'Under the browser default (box-sizing: content-box), setting width: 300px plus padding: 20px and border: 2px makes the rendered box 344px wide—causing two 50%-width columns to overflow and wrap unexpectedly.',
      'Switching to box-sizing: border-box tells the browser to include padding and border inside the declared width, keeping 300px truly 300px wide.',
    ],
    syntaxTitle: 'Content-Box vs Border-Box',
    syntaxCode: `* {
  box-sizing: border-box;
}

.box {
  width: 280px;
  padding: 20px;
  border: 4px solid #1572b6;
  margin: 16px;
}`,
    syntaxNotes: [
      'Layers from inside out: Content -> Padding -> Border -> Margin.',
      'border-box ensures width = content + padding + border.',
      'Margins always sit outside the declared box width.',
    ],
    htmlExample: `<div class="box-demo">
  Total visual width stays exactly 280px thanks to border-box!
</div>`,
    cssExample: `.box-demo {
  box-sizing: border-box;
  width: 280px;
  padding: 20px;
  border: 4px solid #1572b6;
  margin: 16px auto;
  background-color: #e0f2fe;
  color: #10243a;
  font-family: sans-serif;
}`,
    editorExplanation:
      'All four box model layers are active: text content, 20px padding, 4px blue border, and 16px auto margin.',
    exercises: [
      {
        id: 'css-12-ex-1',
        title: 'Apply Border-Box Sizing',
        prompt: 'Style .card with box-sizing: border-box, width: 300px, padding: 20px, and border: 2px solid #1572b6.',
        starterHtml: `<div class="card">Box Model Card</div>`,
        starterCss: `.card {

}`,
        solutionCss: `.card {
  box-sizing: border-box;
  width: 300px;
  padding: 20px;
  border: 2px solid #1572b6;
}`,
        hint: 'Set box-sizing: border-box; alongside width, padding, and border.',
        checks: [
          { selector: '.card', property: 'box-sizing', acceptedValues: ['border-box'], message: 'Set box-sizing: border-box.' },
          { selector: '.card', property: 'width', acceptedValues: ['300px'], message: 'Set width: 300px.' },
          { selector: '.card', property: 'padding', acceptedValues: ['20px'], message: 'Set padding: 20px.' },
        ],
        explanation: 'border-box prevents padding and border from inflating the 300px width.',
      },
      {
        id: 'css-12-ex-2',
        title: 'Add All Four Box Layers',
        prompt: 'Style .panel with padding: 16px, border: 1px solid #cbd5e1, and margin: 20px.',
        starterHtml: `<div class="panel">Four Layers</div>`,
        starterCss: `.panel {

}`,
        solutionCss: `.panel {
  padding: 16px;
  border: 1px solid #cbd5e1;
  margin: 20px;
}`,
        hint: 'Define padding, border, and margin inside .panel.',
        checks: [
          { selector: '.panel', property: 'padding', acceptedValues: ['16px'], message: 'Set padding: 16px.' },
          { selector: '.panel', property: 'border', acceptedValues: ['1px solid #cbd5e1'], message: 'Set border: 1px solid #cbd5e1.' },
          { selector: '.panel', property: 'margin', acceptedValues: ['20px'], message: 'Set margin: 20px.' },
        ],
        explanation: 'Padding cushions content, border frames it, and margin spaces neighbors.',
      },
    ],
    quiz: [
      {
        id: 'css-12-q1',
        question: 'Which order lists the CSS Box Model layers from innermost to outermost?',
        options: [
          'Content, Padding, Border, Margin',
          'Margin, Border, Padding, Content',
          'Content, Margin, Padding, Border',
          'Padding, Content, Margin, Border',
        ],
        correctIndex: 0,
        explanation: 'Content is inside Padding, surrounded by Border, spaced externally by Margin.',
      },
      {
        id: 'css-12-q2',
        question: 'Under box-sizing: content-box, what is the rendered width of width: 200px; padding: 10px; border: 5px solid black;?',
        options: ['230px', '200px', '215px', '220px'],
        correctIndex: 0,
        explanation: '200 + 10*2 (padding) + 5*2 (border) = 230px.',
      },
      {
        id: 'css-12-q3',
        question: 'Which declaration makes declared width include padding and border?',
        options: ['box-sizing: border-box;', 'box-sizing: content-box;', 'width-mode: include;', 'box-model: compact;'],
        correctIndex: 0,
        explanation: 'box-sizing: border-box includes padding and border inside width and height.',
      },
    ],
  },
  {
    number: 13,
    slug: 'css-outline',
    title: 'CSS Outline',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'How outline differs from border (takes zero layout space)',
      'Using outline and outline-offset for clear keyboard focus rings',
      'Why you should never remove focus outlines without replacing them',
    ],
    introduction:
      'An outline is a line drawn outside an element’s border without taking up any layout space or shifting neighboring elements. It is especially vital for accessible keyboard focus indicators.',
    detailedExplanation: [
      'Because outline does not change element dimensions, adding an outline on :focus never makes buttons or links jump around the page.',
      'Pair outline: 2px solid #1572b6 with outline-offset: 3px to create a crisp, high-contrast focus halo around buttons and inputs.',
    ],
    syntaxTitle: 'Outline & Focus Accessibility',
    syntaxCode: `.focus-btn:focus-visible {
  outline: 3px solid #1572b6;
  outline-offset: 3px;
}`,
    syntaxNotes: [
      'Unlike border, outline cannot be styled per side (no outline-top).',
      'outline-offset creates breathing room between the border and the outline.',
      'Use :focus-visible so outlines appear prominently for keyboard Tab navigation.',
    ],
    htmlExample: `<button class="action">Tab or Click to Focus</button>
<p class="outlined-note">Outlined callout box (zero layout shift)</p>`,
    cssExample: `.action {
  padding: 10px 18px;
  background-color: #10243a;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  outline: 2px solid #1572b6;
  outline-offset: 3px;
}

.outlined-note {
  margin-top: 20px;
  padding: 12px;
  border: 1px solid #cbd5e1;
  outline: 2px dashed #e34f26;
  outline-offset: 4px;
}`,
    editorExplanation:
      'Notice the gap created by outline-offset separating the outer outline from each element’s edge.',
    exercises: [
      {
        id: 'css-13-ex-1',
        title: 'Add a Focus Outline with Offset',
        prompt: 'Style .btn:focus with outline: 3px solid #1572b6 and outline-offset: 3px.',
        starterHtml: `<button class="btn">Keyboard Focusable</button>`,
        starterCss: `.btn {
  padding: 10px 18px;
}`,
        solutionCss: `.btn {
  padding: 10px 18px;
}

.btn:focus {
  outline: 3px solid #1572b6;
  outline-offset: 3px;
}`,
        hint: 'Add a .btn:focus rule with outline and outline-offset.',
        checks: [
          { selector: '.btn:focus', property: 'outline', acceptedValues: ['3px solid #1572b6'], message: 'Set outline: 3px solid #1572b6 on .btn:focus.' },
          { selector: '.btn:focus', property: 'outline-offset', acceptedValues: ['3px'], message: 'Set outline-offset: 3px on .btn:focus.' },
        ],
        explanation: 'Clear focus outlines ensure keyboard users always see where focus sits.',
      },
      {
        id: 'css-13-ex-2',
        title: 'Create a Dashed Outline',
        prompt: 'Style .box with outline: 2px dashed #e34f26.',
        starterHtml: `<div class="box">Outlined Box</div>`,
        starterCss: `.box {
  padding: 16px;
}`,
        solutionCss: `.box {
  padding: 16px;
  outline: 2px dashed #e34f26;
}`,
        hint: 'Use outline: 2px dashed #e34f26;.',
        checks: [
          { selector: '.box', property: 'outline', acceptedValues: ['2px dashed #e34f26'], message: 'Set outline: 2px dashed #e34f26 on .box.' },
        ],
        explanation: 'Outlines accept width, style, and color shorthand just like borders.',
      },
    ],
    quiz: [
      {
        id: 'css-13-q1',
        question: 'Does adding a 4px outline change an element’s layout width or shift neighbors?',
        options: ['No, outlines take zero layout space', 'Yes, it expands width by 8px', 'Only on buttons', 'Only with border-box'],
        correctIndex: 0,
        explanation: 'Outlines paint outside the border without occupying layout box dimensions.',
      },
      {
        id: 'css-13-q2',
        question: 'Which property adds space between an element’s border and its outline?',
        options: ['outline-offset', 'outline-margin', 'outline-padding', 'border-gap'],
        correctIndex: 0,
        explanation: 'outline-offset controls the distance outside the border edge.',
      },
      {
        id: 'css-13-q3',
        question: 'Why should outline: none be avoided unless replaced with a custom focus style?',
        options: [
          'Keyboard-only users rely on focus outlines to know which control is active',
          'It deletes CSS variables',
          'It breaks Flexbox',
          'It hides images',
        ],
        correctIndex: 0,
        explanation: 'Removing focus outlines without an accessible replacement fails WCAG accessibility.',
      },
    ],
  },
  {
    number: 14,
    slug: 'css-text',
    title: 'CSS Text',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Aligning text with text-align and removing link underlines with text-decoration',
      'Controlling letter-spacing, word-spacing, and line-height for readability',
      'Adjusting capitalization with text-transform',
    ],
    introduction:
      'Readable prose is the foundation of great web design. CSS text properties control alignment, line spacing, character tracking, underlines, and capitalization.',
    detailedExplanation: [
      'Body paragraphs are easiest to read at line-height: 1.5 to 1.7. Tight line heights (like 1.0) make lines crowd together, while generous line height lets the eye jump smoothly to the next line.',
      'Use text-decoration: none carefully on navigation links (paired with clear hover states) and text-transform: uppercase sparingly for tiny labels rather than long paragraphs.',
    ],
    syntaxTitle: 'Essential Text Styling Properties',
    syntaxCode: `.article-title {
  text-align: left;
  letter-spacing: -0.02em;
  text-transform: capitalize;
}

.article-body {
  line-height: 1.65;
  text-decoration: none;
}`,
    syntaxNotes: [
      'Unitless line-height (e.g., 1.6) scales proportionally when font-size changes.',
      'Avoid text-align: justify on narrow mobile screens because it creates uneven word rivers.',
      'letter-spacing supports negative values for tight display headings.',
    ],
    htmlExample: `<h2 class="heading">Editorial Typography</h2>
<p class="prose">Comfortable line-height (1.65) and balanced alignment keep long tutorials effortless to scan and read.</p>`,
    cssExample: `.heading {
  color: #10243a;
  letter-spacing: -0.02em;
  text-transform: uppercase;
  font-family: sans-serif;
}

.prose {
  color: #334155;
  line-height: 1.65;
  max-width: 560px;
  font-family: sans-serif;
}`,
    editorExplanation:
      'Notice how uppercase tracking on the heading contrasts cleanly with comfortable 1.65 line-height body prose.',
    exercises: [
      {
        id: 'css-14-ex-1',
        title: 'Improve Paragraph Readability',
        prompt: 'Style p with line-height: 1.6 and text-align: left.',
        starterHtml: `<p>Typography determines how enjoyable an article feels to read across screens.</p>`,
        starterCss: `p {
  color: #10243a;
}`,
        solutionCss: `p {
  color: #10243a;
  line-height: 1.6;
  text-align: left;
}`,
        hint: 'Add line-height: 1.6; and text-align: left; to p.',
        checks: [
          { selector: 'p', property: 'line-height', acceptedValues: ['1.6'], message: 'Set p line-height to 1.6.' },
          { selector: 'p', property: 'text-align', acceptedValues: ['left'], message: 'Set p text-align to left.' },
        ],
        explanation: 'Unitless 1.6 line-height gives clean vertical rhythm.',
      },
      {
        id: 'css-14-ex-2',
        title: 'Format Heading Tracking and Transform',
        prompt: 'Style h1 with text-transform: uppercase and letter-spacing: 2px.',
        starterHtml: `<h1>Learn CSS Text</h1>`,
        starterCss: `h1 {

}`,
        solutionCss: `h1 {
  text-transform: uppercase;
  letter-spacing: 2px;
}`,
        hint: 'Add text-transform: uppercase; and letter-spacing: 2px;.',
        checks: [
          { selector: 'h1', property: 'text-transform', acceptedValues: ['uppercase'], message: 'Set text-transform: uppercase on h1.' },
          { selector: 'h1', property: 'letter-spacing', acceptedValues: ['2px'], message: 'Set letter-spacing: 2px on h1.' },
        ],
        explanation: 'Slight letter spacing improves readability of uppercase headlines.',
      },
    ],
    quiz: [
      {
        id: 'css-14-q1',
        question: 'Why are unitless values like line-height: 1.6 preferred over fixed pixels like 24px?',
        options: [
          'They scale proportionally if font-size changes',
          'Pixels do not work on paragraphs',
          'Unitless values bold the font',
          'They disable wrapping',
        ],
        correctIndex: 0,
        explanation: 'Unitless line-height multiplies cleanly against each element’s computed font-size.',
      },
      {
        id: 'css-14-q2',
        question: 'Which property removes the underline from an <a> link?',
        options: ['text-decoration: none;', 'underline: off;', 'text-style: plain;', 'font-line: none;'],
        correctIndex: 0,
        explanation: 'text-decoration: none removes default link underlines.',
      },
      {
        id: 'css-14-q3',
        question: 'Which property capitalizes every letter via CSS without editing HTML?',
        options: ['text-transform: uppercase;', 'font-case: upper;', 'text-caps: all;', 'letter-case: big;'],
        correctIndex: 0,
        explanation: 'text-transform supports uppercase, lowercase, and capitalize.',
      },
    ],
  },
  {
    number: 15,
    slug: 'css-fonts',
    title: 'CSS Fonts',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Building resilient font-family fallback stacks',
      'Controlling size, weight, and style (font-size, font-weight, font-style)',
      'Using rem vs px for accessible, user-scalable typography',
    ],
    introduction:
      'Typography shapes a site’s voice immediately. CSS font properties define font families with safe fallbacks, typographic hierarchy sizes, weights, and italic styles.',
    detailedExplanation: [
      'Always provide a fallback stack in font-family—starting with your preferred font, followed by system fonts, and ending in a generic family like sans-serif, serif, or monospace.',
      'Prefer rem units (relative to the root <html> font size, typically 16px) for font-size so users who adjust their browser default font size get proportional scaling.',
    ],
    syntaxTitle: 'Font Stack, Weight, and Size',
    syntaxCode: `body {
  font-family: "DM Sans", system-ui, sans-serif;
  font-size: 1rem;
}

h1 {
  font-weight: 700;
  font-size: 2rem;
}`,
    syntaxNotes: [
      'Wrap multi-word font names like "Plus Jakarta Sans" in quotes.',
      'Numeric font-weight ranges from 100 (thin) to 900 (black); 400 is normal and 700 is bold.',
      'font-style: italic renders italicized text.',
    ],
    htmlExample: `<h1 class="display">Expressive Display Title</h1>
<p class="body-copy">Readable 1rem body copy with <em>italic emphasis</em>.</p>`,
    cssExample: `.display {
  font-family: Georgia, serif;
  font-size: 28px;
  font-weight: 700;
  color: #10243a;
}

.body-copy {
  font-family: system-ui, sans-serif;
  font-size: 16px;
  font-weight: 400;
  color: #334155;
}`,
    editorExplanation:
      'Pairing a serif display title with clean sans-serif body text demonstrates deliberate font contrast.',
    exercises: [
      {
        id: 'css-15-ex-1',
        title: 'Create a Safe Font Stack',
        prompt: 'Style body with font-family: Arial, sans-serif and font-size: 16px.',
        starterHtml: `<p>Font stacks guarantee readable text on every OS.</p>`,
        starterCss: `body {

}`,
        solutionCss: `body {
  font-family: Arial, sans-serif;
  font-size: 16px;
}`,
        hint: 'List Arial before the generic sans-serif fallback.',
        checks: [
          { selector: 'body', property: 'font-family', acceptedValues: ['arial, sans-serif'], message: 'Set font-family: Arial, sans-serif on body.' },
          { selector: 'body', property: 'font-size', acceptedValues: ['16px'], message: 'Set font-size: 16px on body.' },
        ],
        explanation: 'Always end a font-family list with a generic family keyword.',
      },
      {
        id: 'css-15-ex-2',
        title: 'Set Bold Weight and Italic Style',
        prompt: 'Style .quote with font-style: italic and font-weight: 600.',
        starterHtml: `<blockquote class="quote">Design is how it works.</blockquote>`,
        starterCss: `.quote {

}`,
        solutionCss: `.quote {
  font-style: italic;
  font-weight: 600;
}`,
        hint: 'Add font-style: italic; and font-weight: 600; to .quote.',
        checks: [
          { selector: '.quote', property: 'font-style', acceptedValues: ['italic'], message: 'Set font-style: italic on .quote.' },
          { selector: '.quote', property: 'font-weight', acceptedValues: ['600'], message: 'Set font-weight: 600 on .quote.' },
        ],
        explanation: '600 creates semibold emphasis paired cleanly with italics.',
      },
    ],
    quiz: [
      {
        id: 'css-15-q1',
        question: 'Why should font-family end with a generic keyword like sans-serif or monospace?',
        options: [
          'As a guaranteed fallback if earlier fonts are missing on the user’s device',
          'Because browsers ignore the first font otherwise',
          'To automatically download Google Fonts',
          'To set font-weight to 700',
        ],
        correctIndex: 0,
        explanation: 'Generic family keywords ensure the browser picks an appropriate system font fallback.',
      },
      {
        id: 'css-15-q2',
        question: 'Which numeric font-weight corresponds to standard bold?',
        options: ['700', '400', '100', '300'],
        correctIndex: 0,
        explanation: '400 is normal weight and 700 is standard bold.',
      },
      {
        id: 'css-15-q3',
        question: 'What is 1rem relative to?',
        options: ['The root <html> element font size', 'The immediate parent element', 'The viewport width', 'The body border width'],
        correctIndex: 0,
        explanation: 'rem stands for "root em" and scales relative to <html>.',
      },
    ],
  },
  {
    number: 16,
    slug: 'css-icons',
    title: 'CSS Icons',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Sizing and coloring inline SVG icons cleanly with CSS',
      'Using currentColor so icons automatically match button text color',
      'Aligning icons beside labels using Flexbox',
    ],
    introduction:
      'Crisp icons guide navigation and clarify buttons. Modern web apps style inline SVG icons directly with CSS width, height, and currentColor so icons scale sharply and adapt to hover states.',
    detailedExplanation: [
      'Setting fill="currentColor" or stroke="currentColor" on an inline SVG tells the icon to inherit the parent element’s CSS color property—so changing button color on :hover updates both text and icon simultaneously.',
      'Align icons vertically alongside text using display: inline-flex; align-items: center; gap: 8px;.',
    ],
    syntaxTitle: 'Styling Inline SVG Icons with currentColor',
    syntaxCode: `.icon-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: #1572b6;
}

.icon {
  width: 20px;
  height: 20px;
}`,
    syntaxNotes: [
      'currentColor inherits the computed color of the button or link.',
      'Keep decorative icons accessible with aria-hidden="true" in HTML.',
      'Use CSS width and height on .icon for consistent sizing.',
    ],
    htmlExample: `<button class="icon-btn">
  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M5 12h14M12 5l7 7-7 7"/>
  </svg>
  <span>Next Lesson</span>
</button>`,
    cssExample: `.icon-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  background-color: #1572b6;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.icon {
  width: 18px;
  height: 18px;
}`,
    editorExplanation:
      'Because the SVG uses stroke="currentColor", it automatically renders white inside the blue button.',
    exercises: [
      {
        id: 'css-16-ex-1',
        title: 'Size and Align an Icon Button',
        prompt: 'Style .icon-btn with display: inline-flex, align-items: center, and gap: 8px.',
        starterHtml: `<button class="icon-btn"><span>★</span><span>Star</span></button>`,
        starterCss: `.icon-btn {
  padding: 8px 14px;
}`,
        solutionCss: `.icon-btn {
  padding: 8px 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}`,
        hint: 'Add display: inline-flex; align-items: center; gap: 8px; to .icon-btn.',
        checks: [
          { selector: '.icon-btn', property: 'display', acceptedValues: ['inline-flex'], message: 'Set display: inline-flex on .icon-btn.' },
          { selector: '.icon-btn', property: 'align-items', acceptedValues: ['center'], message: 'Set align-items: center on .icon-btn.' },
          { selector: '.icon-btn', property: 'gap', acceptedValues: ['8px'], message: 'Set gap: 8px on .icon-btn.' },
        ],
        explanation: 'inline-flex with align-items: center aligns icons and text cleanly on one baseline.',
      },
      {
        id: 'css-16-ex-2',
        title: 'Size an SVG Icon Class',
        prompt: 'Style .icon with width: 24px, height: 24px, and color: #1572b6.',
        starterHtml: `<svg class="icon" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/></svg>`,
        starterCss: `.icon {

}`,
        solutionCss: `.icon {
  width: 24px;
  height: 24px;
  color: #1572b6;
}`,
        hint: 'Set width: 24px; height: 24px; color: #1572b6; on .icon.',
        checks: [
          { selector: '.icon', property: 'width', acceptedValues: ['24px'], message: 'Set .icon width to 24px.' },
          { selector: '.icon', property: 'height', acceptedValues: ['24px'], message: 'Set .icon height to 24px.' },
          { selector: '.icon', property: 'color', acceptedValues: ['#1572b6'], message: 'Set .icon color to #1572b6.' },
        ],
        explanation: 'color passes directly into currentColor inside inline SVGs.',
      },
    ],
    quiz: [
      {
        id: 'css-16-q1',
        question: 'What does fill="currentColor" do on an inline SVG icon?',
        options: [
          'Makes the SVG adopt the parent element’s CSS color value',
          'Always paints the icon black',
          'Removes the icon border',
          'Converts the icon to PNG',
        ],
        correctIndex: 0,
        explanation: 'currentColor links SVG fill or stroke directly to CSS color.',
      },
      {
        id: 'css-16-q2',
        question: 'Which CSS display value best aligns an icon and text side-by-side inside a button?',
        options: ['inline-flex', 'block', 'table-cell', 'inline'],
        correctIndex: 0,
        explanation: 'display: inline-flex with align-items: center vertically centers icon and label.',
      },
      {
        id: 'css-16-q3',
        question: 'Which HTML attribute hides decorative icons inside labeled buttons from screen readers?',
        options: ['aria-hidden="true"', 'alt="icon"', 'role="link"', 'hidden'],
        correctIndex: 0,
        explanation: 'aria-hidden="true" prevents redundant icon announcements.',
      },
    ],
  },
  {
    number: 17,
    slug: 'css-links',
    title: 'CSS Links',
    level: 'Beginner',
    topicCategory: 'CSS Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Styling the four link states: :link, :visited, :hover, and :active',
      'Proper LVHA ordering so hover and active styles always win',
      'Designing accessible, clear link hover cues',
    ],
    introduction:
      'Links communicate interactivity through clear state feedback. CSS lets you style unvisited, visited, hovered, focused, and actively clicked states independently.',
    detailedExplanation: [
      'Remember the acronym LoVe HAte (LVHA): declare a:link, then a:visited, then a:hover, then a:active. Because cascade order breaks ties, putting :hover before :visited would let visited colors hide your hover effect.',
      'Even when removing default underlines on header navigation links, keep a visible hover underline or color contrast shift so users recognize clickable destinations.',
    ],
    syntaxTitle: 'LVHA Link State Order',
    syntaxCode: `a:link { color: #1572b6; }
a:visited { color: #4338ca; }
a:hover { color: #e34f26; text-decoration: underline; }
a:active { color: #10243a; }`,
    syntaxNotes: [
      'Follow LVHA order: :link -> :visited -> :hover -> :active.',
      'Pair :hover with :focus-visible for keyboard parity.',
      'Ensure link text remains distinguishable from surrounding prose.',
    ],
    htmlExample: `<p>Explore the <a class="nav-link" href="#demo">CSS Link States</a> demo.</p>`,
    cssExample: `.nav-link {
  color: #1572b6;
  text-decoration: none;
  font-weight: 600;
  font-family: sans-serif;
}

.nav-link:hover {
  color: #e34f26;
  text-decoration: underline;
}`,
    editorExplanation:
      'Hover over the link in Live Preview to see the color switch from #1572b6 to #e34f26 with an underline.',
    exercises: [
      {
        id: 'css-17-ex-1',
        title: 'Style Default and Hover Link States',
        prompt: 'Style a with color: #1572b6 and text-decoration: none, then add a:hover with text-decoration: underline.',
        starterHtml: `<a href="#learn">Explore CSS Tutorials</a>`,
        starterCss: `a {

}

a:hover {

}`,
        solutionCss: `a {
  color: #1572b6;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}`,
        hint: 'Set color and text-decoration: none on a, and text-decoration: underline on a:hover.',
        checks: [
          { selector: 'a', property: 'color', acceptedValues: ['#1572b6'], message: 'Set a color to #1572b6.' },
          { selector: 'a', property: 'text-decoration', acceptedValues: ['none'], message: 'Set a text-decoration to none.' },
          { selector: 'a:hover', property: 'text-decoration', acceptedValues: ['underline'], message: 'Set a:hover text-decoration to underline.' },
        ],
        explanation: 'Revealing underlines on hover keeps navigation clean yet clearly interactive.',
      },
      {
        id: 'css-17-ex-2',
        title: 'Add Visited and Active States',
        prompt: 'Add a:visited with color: #4338ca and a:active with color: #e34f26.',
        starterHtml: `<a href="#topic">CSS Reference</a>`,
        starterCss: `a:link { color: #1572b6; }`,
        solutionCss: `a:link { color: #1572b6; }
a:visited { color: #4338ca; }
a:hover { color: #10243a; }
a:active { color: #e34f26; }`,
        hint: 'Follow LVHA order and define color on a:visited and a:active.',
        checks: [
          { selector: 'a:visited', property: 'color', acceptedValues: ['#4338ca'], message: 'Set a:visited color to #4338ca.' },
          { selector: 'a:active', property: 'color', acceptedValues: ['#e34f26'], message: 'Set a:active color to #e34f26.' },
        ],
        explanation: 'LVHA order guarantees :hover and :active override :visited properly.',
      },
    ],
    quiz: [
      {
        id: 'css-17-q1',
        question: 'What is the correct order to write link pseudo-class rules?',
        options: [
          ':link, :visited, :hover, :active',
          ':hover, :active, :link, :visited',
          ':active, :hover, :visited, :link',
          ':visited, :hover, :link, :active',
        ],
        correctIndex: 0,
        explanation: 'Remember LVHA: Link, Visited, Hover, Active.',
      },
      {
        id: 'css-17-q2',
        question: 'When does :active apply to a link?',
        options: [
          'During the moment the user presses down on the link',
          'After the user visits the page',
          'Whenever the cursor hovers over it',
          'On initial page load',
        ],
        correctIndex: 0,
        explanation: ':active matches while the element is being activated (clicked or pressed).',
      },
      {
        id: 'css-17-q3',
        question: 'Which pseudo-class styles links the user has already opened?',
        options: [':visited', ':opened', ':history', ':read'],
        correctIndex: 0,
        explanation: ':visited matches URLs recorded in browser history.',
      },
    ],
  },
  {
    number: 18,
    slug: 'css-lists',
    title: 'CSS Lists',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Changing bullet or numbering styles with list-style-type',
      'Removing bullets cleanly with list-style: none for navigation menus',
      'Controlling bullet alignment with list-style-position',
    ],
    introduction:
      'HTML lists power both bulleted checklists and horizontal site navigation bars. CSS list properties let you customize marker symbols or strip them away completely.',
    detailedExplanation: [
      'Use list-style-type to swap default discs for square, upper-roman, lower-alpha, or decimal-leading-zero markers.',
      'For menus and clean card lists, list-style: none alongside padding-left: 0 removes default browser bullets and left indentation.',
    ],
    syntaxTitle: 'List Marker & Reset Styles',
    syntaxCode: `ul.checklist {
  list-style-type: square;
  list-style-position: inside;
}

ul.clean-nav {
  list-style: none;
  padding-left: 0;
}`,
    syntaxNotes: [
      'list-style: none is shorthand removing type, image, and position.',
      'Remember to reset padding-left: 0 when removing bullets so items align flush left.',
      '::marker pseudo-element lets you color bullets independently.',
    ],
    htmlExample: `<ul class="styled-list">
  <li>Box Model</li>
  <li>Flexbox</li>
  <li>CSS Grid</li>
</ul>`,
    cssExample: `.styled-list {
  list-style-type: square;
  list-style-position: inside;
  background-color: #ffffff;
  padding: 16px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-family: sans-serif;
  line-height: 1.8;
}`,
    editorExplanation:
      'Square markers sit inside the padded card boundary thanks to list-style-position: inside.',
    exercises: [
      {
        id: 'css-18-ex-1',
        title: 'Reset List Bullets for Navigation',
        prompt: 'Style .nav-list with list-style: none and padding-left: 0.',
        starterHtml: `<ul class="nav-list">
  <li>Home</li>
  <li>Tutorials</li>
</ul>`,
        starterCss: `.nav-list {

}`,
        solutionCss: `.nav-list {
  list-style: none;
  padding-left: 0;
}`,
        hint: 'Set list-style: none; and padding-left: 0; on .nav-list.',
        checks: [
          { selector: '.nav-list', property: 'list-style', acceptedValues: ['none'], message: 'Set list-style: none on .nav-list.' },
          { selector: '.nav-list', property: 'padding-left', acceptedValues: ['0', '0px'], message: 'Set padding-left: 0 on .nav-list.' },
        ],
        explanation: 'Clearing both list-style and padding-left prepares lists for clean navbars.',
      },
      {
        id: 'css-18-ex-2',
        title: 'Use Square List Markers',
        prompt: 'Style ul.features with list-style-type: square.',
        starterHtml: `<ul class="features">
  <li>Fast</li>
  <li>Accessible</li>
</ul>`,
        starterCss: `ul.features {

}`,
        solutionCss: `ul.features {
  list-style-type: square;
}`,
        hint: 'Add list-style-type: square; inside ul.features.',
        checks: [
          { selector: 'ul.features', property: 'list-style-type', acceptedValues: ['square'], message: 'Set list-style-type: square on ul.features.' },
        ],
        explanation: 'list-style-type switches bullet shapes without touching HTML.',
      },
    ],
    quiz: [
      {
        id: 'css-18-q1',
        question: 'Which declaration removes bullets or numbers from a list?',
        options: ['list-style: none;', 'bullets: hidden;', 'marker: off;', 'display: no-list;'],
        correctIndex: 0,
        explanation: 'list-style: none disables list markers.',
      },
      {
        id: 'css-18-q2',
        question: 'Why also set padding-left: 0 when building a clean vertical list or navbar?',
        options: [
          'Browsers add default left padding to <ul> and <ol>',
          'Otherwise links stop clicking',
          'Bullets still appear at the bottom',
          'It centers text automatically',
        ],
        correctIndex: 0,
        explanation: 'Default user-agent stylesheets indent lists using left padding.',
      },
      {
        id: 'css-18-q3',
        question: 'Which list-style-position value places markers inside the list item’s content flow?',
        options: ['inside', 'outside', 'inline', 'center'],
        correctIndex: 0,
        explanation: 'inside brings bullets inside the text block box.',
      },
    ],
  },
  {
    number: 19,
    slug: 'css-tables',
    title: 'CSS Tables',
    level: 'Beginner',
    topicCategory: 'Box Model & Typography',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Merging double cell borders cleanly using border-collapse: collapse',
      'Styling header rows, cell padding, and zebra-striped rows with :nth-child(even)',
      'Aligning numeric columns and adding row hover highlights',
    ],
    introduction:
      'Raw HTML tables render cramped cells with ugly double borders. A handful of CSS rules transform data tables into crisp, scannable, modern grids.',
    detailedExplanation: [
      'Always apply border-collapse: collapse; on <table> so adjacent cell borders merge into crisp single hairlines instead of double boxes.',
      'Pair generous padding on th and td with subtle zebra striping (tr:nth-child(even)) so readers can track wide rows effortlessly.',
    ],
    syntaxTitle: 'Clean Data Table Styling',
    syntaxCode: `table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  padding: 12px;
  border: 1px solid #cbd5e1;
  text-align: left;
}

tr:nth-child(even) {
  background-color: #f8fafc;
}`,
    syntaxNotes: [
      'border-collapse: collapse eliminates double gaps between cell borders.',
      'tr:nth-child(even) alternates row background colors cleanly.',
      'Wrap wide tables in a div with overflow-x: auto for mobile scrolling.',
    ],
    htmlExample: `<table>
  <thead>
    <tr><th>Topic</th><th>Level</th></tr>
  </thead>
  <tbody>
    <tr><td>CSS Box Model</td><td>Beginner</td></tr>
    <tr><td>CSS Flexbox</td><td>Advanced</td></tr>
  </tbody>
</table>`,
    cssExample: `table {
  width: 100%;
  border-collapse: collapse;
  font-family: sans-serif;
}

th, td {
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  text-align: left;
}

th {
  background-color: #10243a;
  color: #ffffff;
}

tbody tr:nth-child(even) {
  background-color: #f4f6fa;
}`,
    editorExplanation:
      'border-collapse: collapse merges cell borders cleanly while dark header styling and zebra stripes improve scannability.',
    exercises: [
      {
        id: 'css-19-ex-1',
        title: 'Collapse Table Borders and Pad Cells',
        prompt: 'Style table with border-collapse: collapse and style th, td with padding: 10px.',
        starterHtml: `<table>
  <tr><th>Course</th><th>Lessons</th></tr>
  <tr><td>CSS3</td><td>55</td></tr>
</table>`,
        starterCss: `table {

}

th, td {
  border: 1px solid #cbd5e1;
}`,
        solutionCss: `table {
  border-collapse: collapse;
}

th, td {
  border: 1px solid #cbd5e1;
  padding: 10px;
}`,
        hint: 'Add border-collapse: collapse; on table and padding: 10px; on th, td.',
        checks: [
          { selector: 'table', property: 'border-collapse', acceptedValues: ['collapse'], message: 'Set border-collapse: collapse on table.' },
          { selector: 'th', property: 'padding', acceptedValues: ['10px'], message: 'Set padding: 10px on th and td.' },
        ],
        explanation: 'border-collapse: collapse turns double borders into clean single lines.',
      },
      {
        id: 'css-19-ex-2',
        title: 'Add Zebra Striping to Rows',
        prompt: 'Add a tr:nth-child(even) rule setting background-color to #f4f6fa.',
        starterHtml: `<table>
  <tr><td>Row 1</td></tr>
  <tr><td>Row 2</td></tr>
</table>`,
        starterCss: `table { width: 100%; border-collapse: collapse; }`,
        solutionCss: `table { width: 100%; border-collapse: collapse; }
tr:nth-child(even) {
  background-color: #f4f6fa;
}`,
        hint: 'Use tr:nth-child(even) { background-color: #f4f6fa; }.',
        checks: [
          { selector: 'tr:nth-child(even)', property: 'background-color', acceptedValues: ['#f4f6fa'], message: 'Set background-color: #f4f6fa on tr:nth-child(even).' },
        ],
        explanation: 'Alternating row backgrounds guide the eye across wide tables.',
      },
    ],
    quiz: [
      {
        id: 'css-19-q1',
        question: 'Which property merges adjacent HTML table cell borders into a single clean line?',
        options: ['border-collapse: collapse;', 'border-merge: single;', 'cell-spacing: 0;', 'table-border: flat;'],
        correctIndex: 0,
        explanation: 'border-collapse: collapse removes spacing and merges neighboring borders.',
      },
      {
        id: 'css-19-q2',
        question: 'Which selector styles every even-numbered table row for zebra striping?',
        options: ['tr:nth-child(even)', 'tr:even', 'tr:every(2)', 'table-row:alt'],
        correctIndex: 0,
        explanation: ':nth-child(even) targets rows 2, 4, 6, etc.',
      },
      {
        id: 'css-19-q3',
        question: 'Where should padding be applied to give table text breathing room?',
        options: ['th and td cells', 'Only <table>', 'Only <thead>', 'Margin on <tr>'],
        correctIndex: 0,
        explanation: 'Padding on th and td creates inner spacing inside each cell.',
      },
    ],
  },
];
