import type { HtmlLesson } from '../types';

export const BEGINNER_HTML_LESSONS: HtmlLesson[] = [
  {
    number: 1,
    slug: 'introduction-to-html',
    title: 'Introduction to HTML',
    level: 'Beginner',
    topicCategory: 'HTML5',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'What HTML stands for and its role on every webpage',
      'How tags, elements, and attributes describe document structure',
      'How browsers parse HTML markup into a live visual page',
    ],
    introduction:
      'HTML (HyperText Markup Language) is the foundational language of the World Wide Web. Every webpage you visit—from documentation portals to interactive web apps—uses HTML to define headings, paragraphs, links, images, and forms.',
    detailedExplanation: [
      'HTML is a markup language rather than a programming language: you wrap text inside descriptive tags such as <h1> and <p> so browsers know the role and hierarchy of each piece of content.',
      'Modern websites follow the HTML5 standard, declared with <!DOCTYPE html> at the very top of the file. Browsers pair HTML structure with CSS for visual styling and JavaScript for interactivity.',
    ],
    syntaxTitle: 'Minimal HTML5 Document',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First HTML Page</title>
  </head>
  <body>
    <h1>Hello, HTML5!</h1>
    <p>Webpages start with clean markup.</p>
  </body>
</html>`,
    syntaxNotes: [
      '<!DOCTYPE html> tells the browser to use modern HTML5 standards mode.',
      'Visible page content belongs inside the <body> element.',
      'Metadata such as <title> and <meta> lives inside <head>.',
    ],
    examples: [
      {
        title: 'First Welcome Webpage',
        description: 'Combine a main heading and two descriptive paragraphs.',
        code: `<h1>Welcome to Learn HTML School</h1>
<p>HTML gives structure to text, media, and interactive controls.</p>
<p>Edit this markup and click Run Code to see instant results.</p>`,
        explanation: 'The <h1> renders as a primary title and each <p> starts a new paragraph block.',
      },
      {
        title: 'Structured Intro Card',
        description: 'Add inline emphasis inside an HTML paragraph.',
        code: `<article style="font-family: sans-serif; padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;">
  <h2>Why Learn HTML?</h2>
  <p>HTML is <strong>essential</strong> for frontend engineering, SEO, and accessibility.</p>
</article>`,
        explanation: '<strong> conveys strong importance and renders bold by default.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Hello HTML</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h1 style="color: #E34F26;">Hello, HTML5!</h1>
    <p>Welcome to <strong>Learn HTML School</strong>. Edit this code and click <em>Run Code</em>.</p>
  </body>
</html>`,
    editorExplanation:
      'The browser parses <!DOCTYPE html>, reads the <head> title, and renders the styled <h1> and <p> inside <body>.',
    exercises: [
      {
        id: 'html-1-ex-1',
        title: 'Create Your First Heading and Paragraph',
        prompt: 'Write an <h1> heading containing "My First Page" and a <p> paragraph below it.',
        starterCode: `<!-- Add an h1 and a p element -->
`,
        solutionCode: `<h1>My First Page</h1>
<p>Learning HTML step by step.</p>`,
        hint: 'Use <h1>My First Page</h1> followed by <p>...</p>.',
        checks: [
          { selector: 'h1', textIncludes: 'My First Page', message: 'Add an <h1> containing "My First Page".' },
          { selector: 'p', minCount: 1, message: 'Add at least one <p> paragraph.' },
        ],
        explanation: '<h1> defines the top-level heading and <p> wraps body prose.',
      },
      {
        id: 'html-1-ex-2',
        title: 'Include HTML5 DOCTYPE and Body',
        prompt: 'Write a complete document with <!DOCTYPE html>, <html>, <body>, and an <h2> inside <body>.',
        starterCode: `<!DOCTYPE html>
<html>
  <body>
    <!-- Add an h2 heading here -->
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <body>
    <h2>HTML5 Ready</h2>
  </body>
</html>`,
        hint: 'Place <h2>HTML5 Ready</h2> inside <body>...</body>.',
        rawMustInclude: [{ pattern: '<!doctype\\s+html>', message: 'Include <!DOCTYPE html> at the top.' }],
        checks: [{ selector: 'body h2', minCount: 1, message: 'Add an <h2> inside <body>.' }],
        explanation: '<!DOCTYPE html> activates standards mode across browsers.',
      },
    ],
    quiz: [
      {
        id: 'html-1-q1',
        question: 'What does HTML stand for?',
        options: [
          'HyperText Markup Language',
          'HighText Machine Language',
          'Hyperlink Text Modeling Language',
          'Home Tool Markup Language',
        ],
        correctIndex: 0,
        explanation: 'HTML stands for HyperText Markup Language.',
      },
      {
        id: 'html-1-q2',
        question: 'Which declaration activates HTML5 standards mode?',
        options: ['<html5>', '<!DOCTYPE html>', '<meta html="5">', '<?html version="5"?>'],
        correctIndex: 1,
        explanation: '<!DOCTYPE html> is the standard HTML5 doctype declaration.',
      },
      {
        id: 'html-1-q3',
        question: 'Where does visible webpage content belong?',
        options: ['Inside <head>', 'Inside <title>', 'Inside <body>', 'Inside <meta>'],
        correctIndex: 2,
        explanation: 'All visible webpage content goes inside the <body> element.',
      },
    ],
  },
  {
    number: 2,
    slug: 'html-editors',
    title: 'HTML Editors',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 9,
    whatYouWillLearn: [
      'How plain-text code editors (VS Code, CodeMirror, Notepad++) work for HTML',
      'Proper .html file naming conventions and UTF-8 saving',
      'Testing local HTML files in a browser and using live previews',
    ],
    introduction:
      'Because HTML files are pure plain text, you can write them in any code editor—from lightweight editors like VS Code and Sublime Text to interactive browser sandboxes like the CodeMirror editor right here.',
    detailedExplanation: [
      'Avoid word processors like Microsoft Word for writing HTML because they insert hidden formatting bytes. Always use a code editor that saves UTF-8 plain text with a .html extension (such as index.html).',
      'Modern code editors boost productivity with syntax highlighting, auto-closing tags, line numbers, and Emmet abbreviations—while our built-in editor gives you instant live preview on every Run Code click.',
    ],
    syntaxTitle: 'Clean Indentation in an Editor',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: sans-serif;">
    <section>
      <h1>Editor Practice</h1>
      <p>Clean 2-space indentation makes tags easy to scan.</p>
    </section>
  </body>
</html>`,
    syntaxNotes: [
      'Save homepage files as index.html using lowercase letters without spaces.',
      'Indent nested child elements consistently (2 or 4 spaces).',
      'Always close tags cleanly so layout bugs never cascade.',
    ],
    examples: [
      {
        title: 'Indented Card Layout',
        description: 'Structure nested HTML cleanly in an editor.',
        code: `<div style="padding: 16px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px;">
  <h2>Saved as index.html</h2>
  <p>Proper indentation clarifies parent-child relationships.</p>
</div>`,
        explanation: 'The <h2> and <p> are indented one level inside <div>.',
      },
      {
        title: 'Code Tag Display',
        description: 'Show filenames and inline markup with <code>.',
        code: `<p>Create a file named <code>about.html</code> and open it in Chrome or Firefox.</p>`,
        explanation: '<code> renders text in monospace font to denote filenames or code.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h1 style="color: #E34F26;">HTML Editor Workspace</h1>
  <p>File: <code>index.html</code></p>
  <p>Try adding another <code>&lt;p&gt;</code> tag below and click <strong>Run Code</strong>.</p>
</div>`,
    editorExplanation: 'Use &lt; and &gt; entities when displaying literal tag brackets inside HTML text.',
    exercises: [
      {
        id: 'html-2-ex-1',
        title: 'Display a Filename with <code>',
        prompt: 'Create a <p> containing a <code> element with the text "index.html".',
        starterCode: `<p>Open <!-- add code element here --> in your browser.</p>`,
        solutionCode: `<p>Open <code>index.html</code> in your browser.</p>`,
        hint: 'Wrap index.html inside <code>index.html</code>.',
        checks: [
          { selector: 'p code', textIncludes: 'index.html', message: 'Wrap "index.html" inside a <code> element inside <p>.' },
        ],
        explanation: '<code> semantically marks inline code or file paths.',
      },
      {
        id: 'html-2-ex-2',
        title: 'Build a Nested Section',
        prompt: 'Create a <section> containing an <h2> and a <p> cleanly nested inside it.',
        starterCode: `<section>
  <!-- Add h2 and p -->
</section>`,
        solutionCode: `<section>
  <h2>Code Formatting</h2>
  <p>Indentation improves readability.</p>
</section>`,
        hint: 'Put <h2>...</h2> and <p>...</p> between <section> and </section>.',
        checks: [
          { selector: 'section h2', minCount: 1, message: 'Add an <h2> inside <section>.' },
          { selector: 'section p', minCount: 1, message: 'Add a <p> inside <section>.' },
        ],
        explanation: 'Nesting elements inside <section> keeps related content grouped.',
      },
    ],
    quiz: [
      {
        id: 'html-2-q1',
        question: 'Which file extension is standard for HTML documents?',
        options: ['.htmx', '.html', '.web', '.doc'],
        correctIndex: 1,
        explanation: 'Web servers and browsers recognize .html (or .htm) files as HTML documents.',
      },
      {
        id: 'html-2-q2',
        question: 'Why should you avoid rich word processors for editing HTML?',
        options: [
          'They cannot display colors',
          'They embed hidden formatting metadata instead of clean plain text',
          'They do not support English characters',
          'They delete closing tags automatically',
        ],
        correctIndex: 1,
        explanation: 'Rich document editors add proprietary styling markup rather than raw plain text.',
      },
      {
        id: 'html-2-q3',
        question: 'What is the conventional filename for a website’s main landing page?',
        options: ['home.txt', 'main.css', 'index.html', 'start.doc'],
        correctIndex: 2,
        explanation: 'Web servers automatically serve index.html when a directory URL is requested.',
      },
    ],
  },
  {
    number: 3,
    slug: 'html-basic-structure',
    title: 'HTML Basic Structure',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'The four essential structural parts: DOCTYPE, html, head, and body',
      'Setting document language with <html lang="en">',
      'How <head> metadata supports browsers and search engines',
    ],
    introduction:
      'Every valid HTML5 page follows a predictable tree hierarchy. Understanding how <html>, <head>, and <body> fit together prevents subtle layout and encoding bugs.',
    detailedExplanation: [
      'At the root sits <html>, wrapping exactly two direct children: <head> (non-visual metadata such as <meta charset="UTF-8">, <title>, and stylesheets) and <body> (all visible headings, text, media, and scripts).',
      'Adding lang="en" on <html> helps screen readers pronounce text accurately and assists search engines with language indexing.',
    ],
    syntaxTitle: 'Complete HTML5 Skeleton',
    syntaxCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document Structure</title>
  </head>
  <body>
    <header><h1>Site Header</h1></header>
    <main><p>Main body content</p></main>
  </body>
</html>`,
    syntaxNotes: [
      '<meta charset="UTF-8"> ensures symbols and international characters display properly.',
      '<meta name="viewport" ...> enables responsive scaling on mobile phones.',
      'Only one <body> element should exist per HTML document.',
    ],
    examples: [
      {
        title: 'Document with Head Metadata',
        description: 'Pair charset, viewport, and title inside <head>.',
        code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Portfolio</title>
  </head>
  <body style="font-family: sans-serif; padding: 16px;">
    <h1>Alex Rivera</h1>
    <p>Web Developer</p>
  </body>
</html>`,
        explanation: 'The <title> sets the browser tab name while <body> displays the page.',
      },
      {
        title: 'Header, Main, Footer Skeleton',
        description: 'Organize <body> into three clean landmarks.',
        code: `<body style="font-family: sans-serif; padding: 16px;">
  <header><strong>Learn HTML School</strong></header>
  <main><h1>Basic Structure</h1><p>Organized landmarks.</p></main>
  <footer><small>2026 Curriculum</small></footer>
</body>`,
        explanation: 'Landmarks divide the page logically into header, main content, and footer.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>HTML Skeleton</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px;">
    <header style="border-bottom: 2px solid #E34F26; padding-bottom: 8px; margin-bottom: 16px;">
      <strong>Learn HTML School</strong>
    </header>
    <main>
      <h1>HTML Basic Structure</h1>
      <p>Every webpage combines a <code>&lt;head&gt;</code> and a <code>&lt;body&gt;</code>.</p>
    </main>
  </body>
</html>`,
    editorExplanation: 'Try changing the heading inside <main> and running the preview.',
    exercises: [
      {
        id: 'html-3-ex-1',
        title: 'Complete Skeleton with Lang Attribute',
        prompt: 'Create an HTML document with <html lang="en">, a <head> containing <title>, and a <body> containing an <h1>.',
        starterCode: `<!DOCTYPE html>
<html>
  <head>
  </head>
  <body>
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Lesson 3</title>
  </head>
  <body>
    <h1>Basic Structure</h1>
  </body>
</html>`,
        hint: 'Add lang="en" to <html>, <title> inside <head>, and <h1> inside <body>.',
        checks: [
          { selector: 'html', attr: { name: 'lang', value: 'en' }, message: 'Set lang="en" on <html>.' },
          { selector: 'head title', minCount: 1, message: 'Add a <title> inside <head>.' },
          { selector: 'body h1', minCount: 1, message: 'Add an <h1> inside <body>.' },
        ],
        explanation: 'Valid structure includes lang attribute, head title, and body content.',
      },
      {
        id: 'html-3-ex-2',
        title: 'Add UTF-8 Charset Meta Tag',
        prompt: 'Add <meta charset="UTF-8"> inside <head> and a <p> inside <body>.',
        starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <title>Encoding</title>
  </head>
  <body>
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Encoding</title>
  </head>
  <body>
    <p>UTF-8 enabled.</p>
  </body>
</html>`,
        hint: 'Place <meta charset="UTF-8"> inside <head>.',
        checks: [
          { selector: 'head meta[charset]', attr: { name: 'charset', value: 'UTF-8' }, message: 'Add <meta charset="UTF-8"> inside <head>.' },
          { selector: 'body p', minCount: 1, message: 'Add a <p> inside <body>.' },
        ],
        explanation: 'UTF-8 supports virtually all characters and symbols worldwide.',
      },
    ],
    quiz: [
      {
        id: 'html-3-q1',
        question: 'Which element is the root container of an entire HTML page?',
        options: ['<body>', '<head>', '<html>', '<main>'],
        correctIndex: 2,
        explanation: '<html> wraps both <head> and <body>.',
      },
      {
        id: 'html-3-q2',
        question: 'What does <title> inside <head> control?',
        options: [
          'The biggest heading on the page',
          'The browser tab title and bookmark label',
          'The page background color',
          'The footer copyright text',
        ],
        correctIndex: 1,
        explanation: '<title> appears in the browser tab and search result titles.',
      },
      {
        id: 'html-3-q3',
        question: 'Why add lang="en" to the <html> tag?',
        options: [
          'To translate text automatically',
          'To tell screen readers and search engines the page language',
          'To enable JavaScript',
          'To center page text',
        ],
        correctIndex: 1,
        explanation: 'Screen readers rely on lang to pick the right pronunciation rules.',
      },
    ],
  },
  {
    number: 4,
    slug: 'html-elements',
    title: 'HTML Elements',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Anatomy of an HTML element: start tag, content, end tag',
      'Nested elements inside parent containers',
      'Void (empty) elements like <br>, <hr>, and <img> that have no closing tag',
    ],
    introduction:
      'An HTML element usually consists of a start tag, content, and a matching end tag—such as <p>Hello</p>. Elements can contain text, other nested elements, or nothing at all.',
    detailedExplanation: [
      'When nesting elements—like placing <em>important</em> inside <p>This is <em>important</em>.</p>—always close inner tags before outer tags.',
      'Some elements represent self-contained items with no inner content, called void elements: <br> (line break), <hr> (thematic horizontal rule), <img>, and <input>. Void elements never take a closing tag.',
    ],
    syntaxTitle: 'Standard vs. Void Elements',
    syntaxCode: `<p>Nested <strong>bold</strong> and <em>italic</em> elements.</p>
<hr>
<p>Line one.<br>Line two after a break.</p>`,
    syntaxNotes: [
      'HTML tags are case-insensitive, though lowercase is strictly recommended.',
      'Never forget closing tags like </p> or </div>.',
      'Void elements such as <hr> and <br> do not wrap content.',
    ],
    examples: [
      {
        title: 'Nesting Text Formatting Elements',
        description: 'Use <strong>, <em>, and <mark> inside a paragraph.',
        code: `<p>HTML elements can be <strong>nested</strong> to highlight <mark>key concepts</mark>.</p>`,
        explanation: '<strong>, <em>, and <mark> sit cleanly inside <p>.',
      },
      {
        title: 'Using <hr> and <br>',
        description: 'Separate sections with a horizontal rule and break lines in an address.',
        code: `<h3>Campus Location</h3>
<p>100 Web Way<br>Suite 400</p>
<hr>
<p>Open Monday to Friday.</p>`,
        explanation: '<br> inserts a line break inside <p>; <hr> marks a thematic break.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h2>HTML Elements Demo</h2>
  <p>This paragraph contains <strong>bold text</strong> and <em>emphasized text</em>.</p>
  <hr>
  <p>Line 1<br>Line 2</p>
</div>`,
    editorExplanation: 'Notice <hr> and <br> have no closing tags while <p>, <strong>, and <em> do.',
    exercises: [
      {
        id: 'html-4-ex-1',
        title: 'Nest Strong Inside a Paragraph',
        prompt: 'Write a <p> element that includes a <strong> element inside it.',
        starterCode: `<p>HTML <!-- add strong tag here --> elements.</p>`,
        solutionCode: `<p>HTML <strong>uses nested</strong> elements.</p>`,
        hint: 'Place <strong>...</strong> inside <p>...</p>.',
        checks: [{ selector: 'p strong', minCount: 1, message: 'Nest a <strong> element inside a <p>.' }],
        explanation: 'Inline elements like <strong> nest cleanly inside block elements like <p>.',
      },
      {
        id: 'html-4-ex-2',
        title: 'Separate Paragraphs with <hr>',
        prompt: 'Add two <p> elements separated by an <hr> element.',
        starterCode: `<p>First section</p>
<!-- Add hr and second paragraph -->`,
        solutionCode: `<p>First section</p>
<hr>
<p>Second section</p>`,
        hint: 'Insert <hr> between two <p>...</p> tags.',
        checks: [
          { selector: 'p', minCount: 2, message: 'Include at least two <p> elements.' },
          { selector: 'hr', minCount: 1, message: 'Include an <hr> separator.' },
        ],
        explanation: '<hr> creates a thematic horizontal divider.',
      },
    ],
    quiz: [
      {
        id: 'html-4-q1',
        question: 'Which of these is a void (empty) HTML element with no closing tag?',
        options: ['<p>', '<div>', '<br>', '<span>'],
        correctIndex: 2,
        explanation: '<br> is a void element and does not have </br>.',
      },
      {
        id: 'html-4-q2',
        question: 'Which nesting order is properly closed?',
        options: [
          '<p><strong>Text</p></strong>',
          '<p><strong>Text</strong></p>',
          '<strong><p>Text</strong></p>',
          '<p><strong>Text</p>',
        ],
        correctIndex: 1,
        explanation: 'Inner tags must close before outer parent tags.',
      },
      {
        id: 'html-4-q3',
        question: 'What does <hr> represent semantically in HTML5?',
        options: [
          'A header row',
          'A thematic break between content blocks',
          'A hyperlink reference',
          'A horizontal scroll container',
        ],
        correctIndex: 1,
        explanation: '<hr> stands for a thematic horizontal rule.',
      },
    ],
  },
  {
    number: 5,
    slug: 'html-attributes',
    title: 'HTML Attributes',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Writing name="value" attributes inside start tags',
      'Common global attributes: id, class, title, style, lang',
      'Element-specific attributes like href, src, alt, and width',
    ],
    introduction:
      'Attributes provide extra information or configuration for HTML elements. They always live inside the opening tag and usually follow a name="value" pattern.',
    detailedExplanation: [
      'Global attributes such as id, class, title, and hidden work on nearly every HTML element. For example, adding title="Hover tip" shows a browser tooltip when users hover over the element.',
      'Other attributes belong to specific elements: <a> uses href for the link URL, <img> uses src and alt, and <input> uses type and placeholder.',
    ],
    syntaxTitle: 'Attribute Syntax in Opening Tags',
    syntaxCode: `<a href="https://example.com" title="Visit Example">External Link</a>
<p id="intro" class="lead" style="color: #0878E8;">Styled attribute example</p>`,
    syntaxNotes: [
      'Always wrap attribute values in double quotes ("...").',
      'Attributes never appear in closing tags like </p>.',
      'Boolean attributes like disabled or required work simply by being present.',
    ],
    examples: [
      {
        title: 'Tooltip with title Attribute',
        description: 'Hover over the paragraph in the preview to see the tooltip.',
        code: `<p title="HTML5 stands for HyperText Markup Language">Hover over this sentence to read the tooltip.</p>`,
        explanation: 'The title attribute supplies advisory tooltip text.',
      },
      {
        title: 'Combining Multiple Attributes',
        description: 'Attach id, class, and data-* attributes together.',
        code: `<button id="save-btn" class="primary" type="button" data-lesson="5">Save Progress</button>`,
        explanation: 'Multiple attributes are separated by spaces inside the start tag.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h2 id="attr-heading" title="Heading Tooltip" style="color: #E34F26;">HTML Attributes</h2>
  <p lang="en" data-level="beginner">Hover over the heading above to see its <code>title</code> attribute.</p>
  <a href="https://developer.mozilla.org" target="_blank" rel="noopener noreferrer">MDN HTML Docs</a>
</div>`,
    editorExplanation: 'target="_blank" opens the link in a new tab alongside rel="noopener noreferrer".',
    exercises: [
      {
        id: 'html-5-ex-1',
        title: 'Add href and title to a Link',
        prompt: 'Create an <a> tag with href="https://example.com" and a non-empty title attribute.',
        starterCode: `<!-- Create an <a> tag with href and title -->`,
        solutionCode: `<a href="https://example.com" title="Visit Example Site">Open Example</a>`,
        hint: 'Add both href="https://example.com" and title="..." inside <a>.',
        checks: [
          { selector: 'a', attr: { name: 'href', value: 'https://example.com' }, message: 'Set href="https://example.com" on <a>.' },
          { selector: 'a', attr: { name: 'title', nonEmpty: true }, message: 'Add a non-empty title attribute on <a>.' },
        ],
        explanation: 'Attributes configure destination and advisory labels inside the opening tag.',
      },
      {
        id: 'html-5-ex-2',
        title: 'Add id and lang Attributes',
        prompt: 'Create a <p> element with id="bio" and lang="en".',
        starterCode: `<p>Student profile summary.</p>`,
        solutionCode: `<p id="bio" lang="en">Student profile summary.</p>`,
        hint: 'Place id="bio" lang="en" inside the opening <p> tag.',
        checks: [
          { selector: 'p#bio', attr: { name: 'lang', value: 'en' }, message: 'Add id="bio" and lang="en" to the <p> tag.' },
        ],
        explanation: 'Both id and lang are valid global HTML attributes.',
      },
    ],
    quiz: [
      {
        id: 'html-5-q1',
        question: 'Where are HTML attributes placed?',
        options: [
          'Inside the closing tag',
          'Inside the opening tag',
          'Between two elements',
          'Inside a separate CSS file only',
        ],
        correctIndex: 1,
        explanation: 'Attributes are always declared inside the element’s start tag.',
      },
      {
        id: 'html-5-q2',
        question: 'Which attribute provides advisory tooltip text on hover?',
        options: ['tooltip', 'hint', 'title', 'alt'],
        correctIndex: 2,
        explanation: 'The global title attribute displays a tooltip when hovering.',
      },
      {
        id: 'html-5-q3',
        question: 'Which is an example of a boolean HTML attribute?',
        options: ['href', 'disabled', 'src', 'id'],
        correctIndex: 1,
        explanation: 'disabled does not require a value—its presence means true.',
      },
    ],
  },
  {
    number: 6,
    slug: 'html-headings',
    title: 'HTML Headings',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 9,
    whatYouWillLearn: [
      'The six heading levels from <h1> (most important) to <h6>',
      'Why heading order matters for screen readers and SEO',
      'Never choosing heading tags solely for font size',
    ],
    introduction:
      'HTML provides six heading tags: <h1> through <h6>. Headings build a clear outline of your page so readers, assistive technologies, and search engines understand how sections relate.',
    detailedExplanation: [
      'Use one <h1> for the primary page title, <h2> for major sections, and <h3> for subsections beneath <h2>. Skipping from <h1> straight to <h4> confuses screen-reader navigation.',
      'If you simply want larger or smaller text without marking a section heading, use CSS font-size on a <p> or <span> rather than misusing <h1>–<h6>.',
    ],
    syntaxTitle: 'Heading Hierarchy (h1–h6)',
    syntaxCode: `<h1>Main Course Title</h1>
<h2>Chapter Section</h2>
<h3>Subsection Topic</h3>
<h4>Detailed Note</h4>`,
    syntaxNotes: [
      'Keep one primary <h1> per page for clean accessibility and SEO.',
      'Do not skip heading levels (e.g., avoid jumping <h1> -> <h4>).',
      'Browsers render headings bold with decreasing default sizes.',
    ],
    examples: [
      {
        title: 'All Six Heading Levels',
        description: 'Compare default rendering of <h1> through <h6>.',
        code: `<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>`,
        explanation: '<h1> is the highest structural level and <h6> is the lowest.',
      },
      {
        title: 'Article Outline',
        description: 'Nest <h2> and <h3> logically under <h1>.',
        code: `<article style="font-family: sans-serif;">
  <h1>Web Typography</h1>
  <h2>Headings</h2>
  <h3>Accessibility</h3>
  <p>Screen readers jump directly between heading levels.</p>
</article>`,
        explanation: 'Sequential heading levels build an intuitive table of contents.',
      },
    ],
    starterCode: `<main style="font-family: system-ui, sans-serif; padding: 20px;">
  <h1 style="color: #E34F26;">HTML5 Curriculum</h1>
  <h2>Module 1: Foundations</h2>
  <h3>1. Headings and Hierarchy</h3>
  <p>Headings structure your content cleanly.</p>
  <h3>2. Body Paragraphs</h3>
  <p>Paragraphs hold readable prose.</p>
</main>`,
    editorExplanation: 'Notice how Module 1 uses <h2> while topics inside it use <h3>.',
    exercises: [
      {
        id: 'html-6-ex-1',
        title: 'Create a 3-Level Heading Outline',
        prompt: 'Create an <h1>, an <h2>, and an <h3> in sequential order.',
        starterCode: `<!-- Add h1, h2, and h3 -->`,
        solutionCode: `<h1>Python & Web</h1>
<h2>HTML Basics</h2>
<h3>Headings</h3>`,
        hint: 'Write <h1>...</h1>, <h2>...</h2>, and <h3>...</h3>.',
        checks: [
          { selector: 'h1', minCount: 1, message: 'Add an <h1>.' },
          { selector: 'h2', minCount: 1, message: 'Add an <h2>.' },
          { selector: 'h3', minCount: 1, message: 'Add an <h3>.' },
        ],
        explanation: 'h1 -> h2 -> h3 forms a valid three-tier document outline.',
      },
      {
        id: 'html-6-ex-2',
        title: 'Add Two Subsections Under H2',
        prompt: 'Write an <h2> titled "Features" followed by two <h3> headings.',
        starterCode: `<!-- Add one h2 and two h3 elements -->`,
        solutionCode: `<h2>Features</h2>
<h3>Fast Preview</h3>
<h3>Clean Semantics</h3>`,
        hint: 'Use one <h2>Features</h2> and two <h3>...</h3> elements.',
        checks: [
          { selector: 'h2', textIncludes: 'Features', message: 'Include an <h2> containing "Features".' },
          { selector: 'h3', minCount: 2, message: 'Include at least two <h3> elements.' },
        ],
        explanation: 'Sibling topics at the same depth share the same heading level (<h3>).',
      },
    ],
    quiz: [
      {
        id: 'html-6-q1',
        question: 'Which HTML heading represents the highest-importance title?',
        options: ['<h6>', '<h3>', '<h1>', '<head>'],
        correctIndex: 2,
        explanation: '<h1> is the top-level heading in HTML.',
      },
      {
        id: 'html-6-q2',
        question: 'Why should you avoid skipping from <h1> directly to <h4>?',
        options: [
          'Browsers refuse to render <h4>',
          'It breaks logical outline navigation for screen readers and SEO',
          '<h4> requires JavaScript to work',
          'It causes syntax errors in HTML5',
        ],
        correctIndex: 1,
        explanation: 'Assistive technology uses sequential heading levels to navigate sections.',
      },
      {
        id: 'html-6-q3',
        question: 'How should you make normal paragraph text appear larger without making it a section title?',
        options: ['Wrap it in <h1>', 'Use CSS font-size on <p>', 'Use <h6>', 'Use <title>'],
        correctIndex: 1,
        explanation: 'Use CSS for visual sizing and reserve <h1>–<h6> strictly for structural headings.',
      },
    ],
  },
  {
    number: 7,
    slug: 'html-paragraphs',
    title: 'HTML Paragraphs',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 9,
    whatYouWillLearn: [
      'Structuring blocks of text with <p>',
      'How browsers collapse extra spaces and newlines in HTML source',
      'Preserving preformatted whitespace with <pre>',
    ],
    introduction:
      'The <p> element defines a paragraph of text. Browsers automatically add vertical margin above and below every <p> so paragraphs remain visually distinct and readable.',
    detailedExplanation: [
      'In HTML source code, adding 10 spaces or multiple blank lines inside a <p> collapses into a single space when rendered in the browser. To force a line break inside a paragraph (like a postal address), use <br>.',
      'When you genuinely need exact spacing and line breaks preserved—such as displaying ASCII art or code blocks—use the <pre> (preformatted text) element.',
    ],
    syntaxTitle: 'Paragraphs, Line Breaks, and Preformatted Text',
    syntaxCode: `<p>First paragraph with collapsed    extra   spaces.</p>
<p>Second paragraph<br>with a forced break.</p>
<pre>Line 1
  Indented Line 2</pre>`,
    syntaxNotes: [
      'Never use multiple <br><br> tags to fake paragraph spacing—use separate <p> tags.',
      '<pre> renders text in monospace font and preserves spaces/newlines.',
      'Use CSS line-height and max-width for comfortable reading measure.',
    ],
    examples: [
      {
        title: 'Whitespace Collapsing Demo',
        description: 'See how HTML normalizes spaces inside <p> vs <pre>.',
        code: `<p>Multiple     spaces
and line breaks
collapse into single spaces.</p>
<pre>Inside &lt;pre&gt;,
  indentation   and   spacing
stay intact.</pre>`,
        explanation: 'HTML collapses consecutive whitespace inside normal elements.',
      },
      {
        title: 'Inline Quotes & Emphasis',
        description: 'Combine <p> with <q> and <strong>.',
        code: `<p>Tim Berners-Lee said, <q>The power of the Web is in its universality.</q></p>`,
        explanation: '<q> automatically wraps inline quotations in quotation marks.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px; max-width: 60ch; line-height: 1.6;">
  <h2 style="color: #E34F26;">Working with Paragraphs</h2>
  <p>Browsers automatically add clean spacing between separate paragraph elements.</p>
  <p>Line breaks inside one paragraph can be written with<br>a single <code>&lt;br&gt;</code> tag.</p>
  <pre style="background: #f1f5f9; padding: 12px; border-radius: 6px;">Preformatted
    text keeps
        all spaces!</pre>
</div>`,
    editorExplanation: 'Notice how <pre> preserves the exact indentation from your editor.',
    exercises: [
      {
        id: 'html-7-ex-1',
        title: 'Write Two Separate Paragraphs',
        prompt: 'Create two distinct <p> elements describing what HTML does.',
        starterCode: `<!-- Write two <p> elements -->`,
        solutionCode: `<p>HTML defines webpage structure.</p>
<p>Browsers render paragraphs with clean vertical spacing.</p>`,
        hint: 'Use two <p>...</p> tags.',
        checks: [{ selector: 'p', minCount: 2, message: 'Add at least two <p> elements.' }],
        explanation: 'Separate <p> blocks provide semantic and visual separation.',
      },
      {
        id: 'html-7-ex-2',
        title: 'Preserve Indentation with <pre>',
        prompt: 'Create a <pre> element containing at least two lines of preformatted text.',
        starterCode: `<!-- Add a <pre> block -->`,
        solutionCode: `<pre>Step 1: Write HTML
Step 2: Preview in Browser</pre>`,
        hint: 'Wrap multi-line text in <pre>...</pre>.',
        checks: [{ selector: 'pre', minCount: 1, message: 'Include a <pre> element.' }],
        explanation: '<pre> preserves whitespace and line endings verbatim.',
      },
    ],
    quiz: [
      {
        id: 'html-7-q1',
        question: 'How does a browser handle 5 consecutive spaces inside a <p> element?',
        options: [
          'Displays all 5 spaces',
          'Collapses them into a single space',
          'Turns them into a tab',
          'Raises a warning',
        ],
        correctIndex: 1,
        explanation: 'HTML collapses consecutive whitespace into one space inside normal flow elements.',
      },
      {
        id: 'html-7-q2',
        question: 'Which element preserves exact spaces and newlines from the source code?',
        options: ['<p>', '<keep>', '<pre>', '<raw>'],
        correctIndex: 2,
        explanation: '<pre> stands for preformatted text.',
      },
      {
        id: 'html-7-q3',
        question: 'What is the proper way to create two separate paragraphs?',
        options: [
          'Use <br><br> inside one <p>',
          'Use two separate <p>...</p> elements',
          'Put 10 spaces between sentences',
          'Wrap text in <h6>',
        ],
        correctIndex: 1,
        explanation: 'Always use distinct <p> elements for separate paragraphs.',
      },
    ],
  },
  {
    number: 8,
    slug: 'html-links',
    title: 'HTML Links',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Creating hyperlinks with <a href="...">',
      'Opening external links safely with target="_blank" and rel="noopener noreferrer"',
      'Linking to page sections with #id fragments, mailto:, and tel:',
    ],
    introduction:
      'Hyperlinks are what connect webpages together into a web. The anchor element <a> turns text or images into clickable links pointing to other pages, files, email addresses, or sections on the same page.',
    detailedExplanation: [
      'The href attribute specifies the link destination. Absolute URLs start with https:// (pointing to external sites), while relative URLs like ./about.html point to files in your own project.',
      'Whenever you use target="_blank" to open a link in a new tab, always pair it with rel="noopener noreferrer" for security and performance. Write descriptive link text ("Read HTML Forms Guide" instead of "Click here") so screen-reader users know where the link leads.',
    ],
    syntaxTitle: 'Anchor Links and Fragment Jumps',
    syntaxCode: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Visit Example</a>
<a href="#footer-note">Jump to Footer Note</a>
<a href="mailto:hello@example.com">Email Support</a>`,
    syntaxNotes: [
      'Use descriptive link labels rather than vague "click here" text.',
      'Fragment links (#section-id) scroll directly to an element with id="section-id".',
      'mailto: links open the user’s default email client.',
    ],
    examples: [
      {
        title: 'Internal Jump Navigation',
        description: 'Link smoothly to a heading further down the page.',
        code: `<p><a href="#bottom-section">Jump to Bottom Section</a></p>
<div style="height: 120px;"></div>
<h3 id="bottom-section">You arrived at the Bottom Section!</h3>`,
        explanation: 'Clicking href="#bottom-section" scrolls to id="bottom-section".',
      },
      {
        title: 'Safe External Link',
        description: 'Open an external reference in a new browser tab.',
        code: `<a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noopener noreferrer">MDN HTML Reference</a>`,
        explanation: 'rel="noopener noreferrer" prevents the opened tab from accessing window.opener.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px; space-y: 12px;">
  <h2 style="color: #E34F26;">HTML Links Demo</h2>
  <p><a href="#summary">Jump to Summary</a></p>
  <p><a href="https://html.spec.whatwg.org/" target="_blank" rel="noopener noreferrer">WHATWG HTML Standard</a></p>
  <p><a href="mailto:student@example.com">Send Email</a></p>
  <hr>
  <h3 id="summary">Summary Section</h3>
  <p>Anchor tags connect documents, sections, and email links.</p>
</div>`,
    editorExplanation: 'Clicking "Jump to Summary" scrolls to the element with id="summary".',
    exercises: [
      {
        id: 'html-8-ex-1',
        title: 'Create a Safe New-Tab External Link',
        prompt: 'Create an <a> link pointing to "https://example.org" with target="_blank" and rel="noopener noreferrer".',
        starterCode: `<!-- Create safe external link -->`,
        solutionCode: `<a href="https://example.org" target="_blank" rel="noopener noreferrer">Example Organization</a>`,
        hint: 'Set href, target="_blank", and rel="noopener noreferrer".',
        checks: [
          { selector: 'a', attr: { name: 'href', value: 'https://example.org' }, message: 'Set href="https://example.org".' },
          { selector: 'a', attr: { name: 'target', value: '_blank' }, message: 'Set target="_blank".' },
          { selector: 'a', attr: { name: 'rel', nonEmpty: true }, message: 'Include rel="noopener noreferrer".' },
        ],
        explanation: 'Always pair target="_blank" with rel="noopener noreferrer".',
      },
      {
        id: 'html-8-ex-2',
        title: 'Create a Page Anchor Jump Link',
        prompt: 'Create an <a> link with href="#contact" and a <section> with id="contact".',
        starterCode: `<a href="#contact">Go to Contact</a>
<!-- Add section with id="contact" -->`,
        solutionCode: `<a href="#contact">Go to Contact</a>
<section id="contact">
  <h2>Contact Info</h2>
</section>`,
        hint: 'Add id="contact" to a <section> element.',
        checks: [
          { selector: 'a[href="#contact"]', minCount: 1, message: 'Create an <a> with href="#contact".' },
          { selector: 'section#contact', minCount: 1, message: 'Add a <section id="contact">.' },
        ],
        explanation: 'Matching href="#contact" to id="contact" creates an in-page jump.',
      },
    ],
    quiz: [
      {
        id: 'html-8-q1',
        question: 'Which attribute specifies the destination URL of an <a> element?',
        options: ['src', 'link', 'href', 'url'],
        correctIndex: 2,
        explanation: 'href (Hypertext Reference) holds the link destination.',
      },
      {
        id: 'html-8-q2',
        question: 'What does target="_blank" do on a hyperlink?',
        options: [
          'Downloads the link as a PDF',
          'Opens the link in a new tab or window',
          'Clears the current page',
          'Creates a broken link',
        ],
        correctIndex: 1,
        explanation: 'target="_blank" tells the browser to open the destination in a new tab.',
      },
      {
        id: 'html-8-q3',
        question: 'How do you link to an element with id="faq" on the same page?',
        options: ['href="faq"', 'href="#faq"', 'href="/faq"', 'href="@faq"'],
        correctIndex: 1,
        explanation: 'A leading # tells the browser to scroll to the matching id on the current page.',
      },
    ],
  },
  {
    number: 9,
    slug: 'html-images',
    title: 'HTML Images',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Embedding images using the void <img> element',
      'Why the alt attribute is mandatory for accessibility and fallback',
      'Setting explicit width/height and lazy loading with loading="lazy"',
      'Wrapping images with captions using <figure> and <figcaption>',
    ],
    introduction:
      'Images enrich tutorials, articles, and product showcases. In HTML, the <img> tag embeds visual media—and pairing it with a meaningful alt description ensures everyone understands the image even if it fails to load or is read by a screen reader.',
    detailedExplanation: [
      '<img> is a void element requiring two attributes: src (the image URL or inline data URI) and alt (descriptive fallback text). If an image is purely decorative, use an empty alt="".',
      'Providing width and height attributes reserves layout space before the image downloads, preventing annoying page jumping (Cumulative Layout Shift).',
    ],
    syntaxTitle: 'Accessible Image with Figure Caption',
    syntaxCode: `<figure>
  <img src="diagram.svg" alt="HTML5 Document Tree Diagram" width="320" height="180" loading="lazy">
  <figcaption>Figure 1: Basic HTML tree hierarchy.</figcaption>
</figure>`,
    syntaxNotes: [
      'Always provide descriptive alt text on informative images.',
      'Use CSS max-width: 100%; height: auto; so images scale cleanly on mobile screens.',
      '<figure> and <figcaption> associate a visible caption directly with an image.',
    ],
    examples: [
      {
        title: 'Embedded Inline SVG Data Image',
        description: 'Render a crisp geometric graphic via <img> with alt and dimensions.',
        code: `<img
  src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='100'%3E%3Crect width='220' height='100' rx='10' fill='%23E34F26'/%3E%3Ctext x='110' y='56' fill='white' font-family='sans-serif' font-size='20' font-weight='bold' text-anchor='middle'%3EHTML5 Image%3C/text%3E%3C/svg%3E"
  alt="Orange HTML5 banner graphic"
  width="220"
  height="100"
>`,
        explanation: 'Inline SVG data URIs work offline inside sandboxed previews without external requests.',
      },
      {
        title: 'Figure and Figcaption',
        description: 'Pair an image with a semantic caption.',
        code: `<figure style="margin: 0; font-family: sans-serif;">
  <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='90'%3E%3Crect width='180' height='90' rx='8' fill='%2310243A'/%3E%3Ccircle cx='90' cy='45' r='26' fill='%2319C37D'/%3E%3C/svg%3E" alt="Navy card with green circle" width="180" height="90">
  <figcaption style="font-size: 13px; color: #475569; margin-top: 6px;">Figure 1: Geometric badge illustration.</figcaption>
</figure>`,
        explanation: '<figcaption> links descriptive caption text to the <figure>.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h2 style="color: #E34F26;">HTML Images</h2>
  <figure style="margin: 0;">
    <img
      src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='260' height='120'%3E%3Crect width='260' height='120' rx='12' fill='%2310243A'/%3E%3Ctext x='130' y='66' fill='%23FFFFFF' font-family='sans-serif' font-size='20' font-weight='bold' text-anchor='middle'%3ELearn HTML5%3C/text%3E%3C/svg%3E"
      alt="Learn HTML5 badge graphic"
      width="260"
      height="120"
      style="max-width: 100%; height: auto; border-radius: 10px;"
    >
    <figcaption style="margin-top: 8px; color: #475569; font-size: 14px;">
      Accessible image with explicit alt text and dimensions.
    </figcaption>
  </figure>
</div>`,
    editorExplanation: 'Try editing the alt text or dimensions and clicking Run Code.',
    exercises: [
      {
        id: 'html-9-ex-1',
        title: 'Add an Accessible Image Tag',
        prompt: 'Create an <img> element with a non-empty src, non-empty alt, and width="200".',
        starterCode: `<!-- Add an img tag with src, alt, and width="200" -->`,
        solutionCode: `<img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='100'%3E%3Crect width='200' height='100' fill='%23E34F26'/%3E%3C/svg%3E" alt="Orange rectangle banner" width="200">`,
        hint: 'Include src="...", alt="...", and width="200" on <img>.',
        checks: [
          { selector: 'img', attr: { name: 'src', nonEmpty: true }, message: 'Add a non-empty src attribute.' },
          { selector: 'img', attr: { name: 'alt', nonEmpty: true }, message: 'Add descriptive non-empty alt text.' },
          { selector: 'img', attr: { name: 'width', value: '200' }, message: 'Set width="200".' },
        ],
        explanation: 'src locates the image while alt ensures accessibility.',
      },
      {
        id: 'html-9-ex-2',
        title: 'Wrap an Image in <figure> with <figcaption>',
        prompt: 'Create a <figure> containing both an <img> (with alt) and a <figcaption>.',
        starterCode: `<figure>
  <!-- Add img and figcaption -->
</figure>`,
        solutionCode: `<figure>
  <img src="photo.jpg" alt="Sunset over mountains">
  <figcaption>Alpine sunset</figcaption>
</figure>`,
        hint: 'Place <img> and <figcaption>...</figcaption> inside <figure>...</figure>.',
        checks: [
          { selector: 'figure img[alt]', minCount: 1, message: 'Add an <img> with alt inside <figure>.' },
          { selector: 'figure figcaption', minCount: 1, message: 'Add a <figcaption> inside <figure>.' },
        ],
        explanation: '<figure> groups visual media with its caption.',
      },
    ],
    quiz: [
      {
        id: 'html-9-q1',
        question: 'Why is the alt attribute essential on <img> tags?',
        options: [
          'It speeds up image compression',
          'It provides text for screen readers and displays if the image fails to load',
          'It turns the image into a clickable link',
          'It sets the image border color',
        ],
        correctIndex: 1,
        explanation: 'alt describes the image to assistive tools and acts as fallback text.',
      },
      {
        id: 'html-9-q2',
        question: 'Which attribute defers off-screen image downloads until the user scrolls near them?',
        options: ['defer="true"', 'async="img"', 'loading="lazy"', 'scroll="wait"'],
        correctIndex: 2,
        explanation: 'loading="lazy" enables native browser lazy loading.',
      },
      {
        id: 'html-9-q3',
        question: 'Which element provides a caption for an image inside <figure>?',
        options: ['<caption>', '<label>', '<figcaption>', '<legend>'],
        correctIndex: 2,
        explanation: '<figcaption> belongs inside <figure>.',
      },
    ],
  },
  {
    number: 10,
    slug: 'html-lists',
    title: 'HTML Lists',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Creating bulleted unordered lists with <ul> and <li>',
      'Creating numbered ordered lists with <ol> and <li>',
      'Building term/definition lists with <dl>, <dt>, and <dd>',
      'Nesting sub-lists cleanly inside <li> items',
    ],
    introduction:
      'Lists organize related items such as navigation menus, recipe steps, feature checklists, and glossaries. HTML supports unordered lists, ordered lists, and description lists.',
    detailedExplanation: [
      'Use <ul> (unordered list) when item order does not change meaning—such as a shopping list or navigation links. Use <ol> (ordered list) when sequence matters, like step-by-step instructions.',
      'Both <ul> and <ol> only accept <li> (list item) as direct children. To nest a sublist, place the inner <ul> or <ol> inside an <li> element.',
    ],
    syntaxTitle: 'Unordered, Ordered, and Description Lists',
    syntaxCode: `<ul>
  <li>HTML5</li>
  <li>CSS3</li>
</ul>
<ol start="1">
  <li>Write markup</li>
  <li>Click Run Code</li>
</ol>`,
    syntaxNotes: [
      'Direct children of <ul> and <ol> must always be <li> elements.',
      '<ol type="A"> or start="5" customizes numbering style and start value.',
      '<dl> pairs <dt> (term) with <dd> (description).',
    ],
    examples: [
      {
        title: 'Nested Navigation Checklist',
        description: 'Nest a <ul> inside an <li> cleanly.',
        code: `<ul>
  <li>Frontend Basics
    <ul>
      <li>HTML Elements</li>
      <li>HTML Lists</li>
    </ul>
  </li>
  <li>Backend Basics</li>
</ul>`,
        explanation: 'The nested <ul> sits completely inside the first <li>.',
      },
      {
        title: 'Glossary Description List',
        description: 'Pair terms and definitions with <dl>, <dt>, and <dd>.',
        code: `<dl style="font-family: sans-serif;">
  <dt><strong>HTML</strong></dt>
  <dd>Defines webpage content and structure.</dd>
  <dt><strong>CSS</strong></dt>
  <dd>Controls visual styling and layout.</dd>
</dl>`,
        explanation: '<dl> is ideal for key-value metadata and glossaries.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h2 style="color: #E34F26;">HTML Lists</h2>
  <h3>Unordered Checklist</h3>
  <ul>
    <li>Structure with HTML5</li>
    <li>Style with CSS</li>
    <li>Add behavior with JavaScript</li>
  </ul>
  <h3>Ordered Steps</h3>
  <ol>
    <li>Open editor</li>
    <li>Write tags</li>
    <li>Preview live output</li>
  </ol>
</div>`,
    editorExplanation: 'Try adding start="10" on <ol> or nesting another <ul> inside an <li>.',
    exercises: [
      {
        id: 'html-10-ex-1',
        title: 'Create a 3-Item Unordered List',
        prompt: 'Write a <ul> containing at least 3 <li> items.',
        starterCode: `<ul>
  <!-- Add 3 list items -->
</ul>`,
        solutionCode: `<ul>
  <li>Headings</li>
  <li>Paragraphs</li>
  <li>Links</li>
</ul>`,
        hint: 'Add three <li>...</li> elements inside <ul>...</ul>.',
        checks: [{ selector: 'ul > li', minCount: 3, message: 'Add at least 3 <li> items inside <ul>.' }],
        explanation: '<ul> renders bulleted items from its <li> children.',
      },
      {
        id: 'html-10-ex-2',
        title: 'Create an Ordered Recipe List',
        prompt: 'Write an <ol> with at least 2 <li> steps.',
        starterCode: `<!-- Create ordered list -->`,
        solutionCode: `<ol>
  <li>Boil water</li>
  <li>Steep tea</li>
</ol>`,
        hint: 'Use <ol> with two <li>...</li> items.',
        checks: [{ selector: 'ol > li', minCount: 2, message: 'Add at least 2 <li> items inside <ol>.' }],
        explanation: '<ol> automatically numbers its <li> steps.',
      },
    ],
    quiz: [
      {
        id: 'html-10-q1',
        question: 'Which elements are valid direct children of <ul> or <ol>?',
        options: ['<p>', '<div>', '<li>', '<span>'],
        correctIndex: 2,
        explanation: 'Only <li> (and script/template helpers) are valid direct children of <ul>/<ol>.',
      },
      {
        id: 'html-10-q2',
        question: 'When should you prefer <ol> over <ul>?',
        options: [
          'For navigation menus',
          'When the sequence or numbering of items matters',
          'For image galleries',
          'When hiding bullets with CSS',
        ],
        correctIndex: 1,
        explanation: '<ol> communicates meaningful sequential order.',
      },
      {
        id: 'html-10-q3',
        question: 'Which tag defines a term inside a <dl> description list?',
        options: ['<dd>', '<dt>', '<li>', '<term>'],
        correctIndex: 1,
        explanation: '<dt> defines the term and <dd> defines its description.',
      },
    ],
  },
  {
    number: 11,
    slug: 'html-tables',
    title: 'HTML Tables',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Structuring tabular data with <table>, <tr>, <th>, and <td>',
      'Grouping headers and body rows with <thead> and <tbody>',
      'Spanning columns or rows with colspan and rowspan',
      'Adding accessible table captions with <caption>',
    ],
    introduction:
      'HTML tables display structured, two-dimensional data—such as schedules, pricing comparisons, or gradebooks—organized neatly into rows and columns.',
    detailedExplanation: [
      'Every table starts with <table>, contains table rows (<tr>), header cells (<th>), and standard data cells (<td>). Wrapping header rows in <thead> and data rows in <tbody> helps browsers repeat headers when printing and helps assistive tools parse columns.',
      'Never use HTML tables for page layout; reserve tables strictly for genuine tabular data. Use CSS border-collapse: collapse for crisp single-line borders.',
    ],
    syntaxTitle: 'Semantic Data Table Structure',
    syntaxCode: `<table>
  <caption>Course Schedule</caption>
  <thead>
    <tr><th>Chapter</th><th>Topic</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Introduction</td></tr>
  </tbody>
</table>`,
    syntaxNotes: [
      '<th> defaults to bold, centered text and conveys header semantics.',
      'Add scope="col" on column headers for stronger accessibility.',
      'Use colspan="2" to merge two cells horizontally.',
    ],
    examples: [
      {
        title: 'Styled Gradebook Table',
        description: 'Clean borders and padding with <thead> and <tbody>.',
        code: `<table style="border-collapse: collapse; width: 100%; font-family: sans-serif;">
  <thead>
    <tr style="background: #10243A; color: white;">
      <th style="padding: 8px; text-align: left;">Student</th>
      <th style="padding: 8px; text-align: right;">Score</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0;">Maya</td>
      <td style="padding: 8px; border-bottom: 1px solid #e2e8f0; text-align: right;">96%</td>
    </tr>
  </tbody>
</table>`,
        explanation: 'border-collapse: collapse merges adjacent cell borders cleanly.',
      },
      {
        title: 'Using colspan for Summary Row',
        description: 'Span a footer label across multiple columns.',
        code: `<table border="1" cellpadding="6">
  <tr><th>Item</th><th>Cost</th></tr>
  <tr><td>Notebook</td><td>$5</td></tr>
  <tr><td colspan="2">Total: $5</td></tr>
</table>`,
        explanation: 'colspan="2" stretches the cell across both columns.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <table style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1;">
    <caption style="font-weight: bold; margin-bottom: 8px; color: #10243A;">HTML5 Course Tracks</caption>
    <thead>
      <tr style="background: #E34F26; color: white;">
        <th scope="col" style="padding: 10px; text-align: left;">Level</th>
        <th scope="col" style="padding: 10px; text-align: left;">Chapters</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="padding: 10px; border-top: 1px solid #cbd5e1;">Beginner</td>
        <td style="padding: 10px; border-top: 1px solid #cbd5e1;">1–16</td>
      </tr>
      <tr>
        <td style="padding: 10px; border-top: 1px solid #cbd5e1;">Intermediate</td>
        <td style="padding: 10px; border-top: 1px solid #cbd5e1;">17–31</td>
      </tr>
    </tbody>
  </table>
</div>`,
    editorExplanation: '<thead> holds column headings while <tbody> contains data rows.',
    exercises: [
      {
        id: 'html-11-ex-1',
        title: 'Build a 2-Column Data Table',
        prompt: 'Create a <table> with a <thead> row containing two <th> headers and a <tbody> row containing two <td> cells.',
        starterCode: `<table>
  <thead>
    <tr></tr>
  </thead>
  <tbody>
    <tr></tr>
  </tbody>
</table>`,
        solutionCode: `<table>
  <thead>
    <tr><th>Name</th><th>Role</th></tr>
  </thead>
  <tbody>
    <tr><td>Liam</td><td>Developer</td></tr>
  </tbody>
</table>`,
        hint: 'Add two <th> cells in <thead> and two <td> cells in <tbody>.',
        checks: [
          { selector: 'table thead th', minCount: 2, message: 'Add at least 2 <th> headers inside <thead>.' },
          { selector: 'table tbody td', minCount: 2, message: 'Add at least 2 <td> cells inside <tbody>.' },
        ],
        explanation: 'Separating <thead> and <tbody> gives clear row semantics.',
      },
      {
        id: 'html-11-ex-2',
        title: 'Add Caption and Colspan Cell',
        prompt: 'Create a <table> with a <caption> and a <td> that uses colspan="2".',
        starterCode: `<table>
  <!-- Add caption and a row with colspan="2" -->
</table>`,
        solutionCode: `<table>
  <caption>Summary</caption>
  <tr><th>A</th><th>B</th></tr>
  <tr><td colspan="2">Combined Footer</td></tr>
</table>`,
        hint: 'Include <caption>...</caption> and <td colspan="2">...</td>.',
        checks: [
          { selector: 'table caption', minCount: 1, message: 'Include a <caption> inside <table>.' },
          { selector: 'td[colspan="2"]', minCount: 1, message: 'Include a <td> with colspan="2".' },
        ],
        explanation: '<caption> titles the table and colspan="2" spans two columns.',
      },
    ],
    quiz: [
      {
        id: 'html-11-q1',
        question: 'Which tag defines a header cell in an HTML table?',
        options: ['<td>', '<tr>', '<th>', '<theadcell>'],
        correctIndex: 2,
        explanation: '<th> defines a table header cell.',
      },
      {
        id: 'html-11-q2',
        question: 'Which attribute lets a table cell stretch horizontally across 3 columns?',
        options: ['rowspan="3"', 'colspan="3"', 'span="3"', 'width="3"'],
        correctIndex: 1,
        explanation: 'colspan merges columns horizontally.',
      },
      {
        id: 'html-11-q3',
        question: 'What is the semantic purpose of <caption> inside <table>?',
        options: [
          'To add a bottom border',
          'To provide an accessible title for the table',
          'To sort rows alphabetically',
          'To hide empty cells',
        ],
        correctIndex: 1,
        explanation: '<caption> provides the table’s title or summary for all users.',
      },
    ],
  },
  {
    number: 12,
    slug: 'html-block-and-inline-elements',
    title: 'HTML Block and Inline Elements',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'How block-level elements start on a new line and take full available width',
      'How inline elements flow inside a line and size to their content',
      'Common block tags (div, p, h1, ul, section) vs inline tags (span, a, strong, em)',
    ],
    introduction:
      'Every HTML element has a default display behavior: either block-level or inline. Understanding this difference explains why some elements stack vertically while others sit side by side.',
    detailedExplanation: [
      'Block-level elements—like <div>, <p>, <h1>–<h6>, and <ul>—always start on a new line and stretch across the full width of their parent container.',
      'Inline elements—like <span>, <a>, <strong>, <em>, and <code>—only occupy as much width as their content needs and sit side by side on the same line.',
    ],
    syntaxTitle: 'Block vs. Inline Behavior',
    syntaxCode: `<div>Block element 1 (full width)</div>
<div>Block element 2 (starts on a new line)</div>
<p>Inline elements like <strong>bold</strong> and <a href="#">links</a> stay on one line.</p>`,
    syntaxNotes: [
      'Do not place block-level elements like <div> inside inline elements like <span> or <p>.',
      'CSS display: inline-block combines inline flow with custom width/height.',
      'Inspecting outlines in DevTools makes block vs inline bounds obvious.',
    ],
    examples: [
      {
        title: 'Visualizing Block vs Inline Bounds',
        description: 'Compare background widths of <div> vs <span>.',
        code: `<div style="background: #dbeafe; padding: 6px; margin-bottom: 6px;">I am a block &lt;div&gt;</div>
<span style="background: #fed7aa; padding: 4px;">Inline 1</span>
<span style="background: #bbf7d0; padding: 4px;">Inline 2</span>`,
        explanation: 'The <div> fills the entire row while the two <span> tags sit side by side.',
      },
      {
        title: 'Inline Elements Inside a Paragraph',
        description: 'Flow links and emphasis cleanly inside text.',
        code: `<p>Read the <a href="#">HTML guide</a> to master <em>inline</em> formatting.</p>`,
        explanation: '<a> and <em> flow naturally within the line.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <div style="background: #10243A; color: white; padding: 10px; margin-bottom: 10px;">
    Block Element (&lt;div&gt;) — spans full width
  </div>
  <p style="background: #e2e8f0; padding: 10px;">
    Block Paragraph containing
    <span style="background: #E34F26; color: white; padding: 2px 6px;">Inline &lt;span&gt;</span>
    and
    <strong style="background: #19C37D; color: #0A1929; padding: 2px 6px;">Inline &lt;strong&gt;</strong>.
  </p>
</div>`,
    editorExplanation: 'Notice how the block elements stack vertically while inline elements stay on the same line.',
    exercises: [
      {
        id: 'html-12-ex-1',
        title: 'Combine Block and Inline Tags',
        prompt: 'Create a <div> containing a <p> with at least two inline elements (<span> and <strong>).',
        starterCode: `<div>
  <p>Add inline tags here</p>
</div>`,
        solutionCode: `<div>
  <p>Hello <span>inline</span> and <strong>bold</strong> text.</p>
</div>`,
        hint: 'Nest <span>...</span> and <strong>...</strong> inside <p>.',
        checks: [
          { selector: 'div p span', minCount: 1, message: 'Include a <span> inside <p>.' },
          { selector: 'div p strong', minCount: 1, message: 'Include a <strong> inside <p>.' },
        ],
        explanation: 'Inline elements fit seamlessly inside block paragraphs.',
      },
      {
        id: 'html-12-ex-2',
        title: 'Two Inline Links Side by Side',
        prompt: 'Place two <a> tags inside a single <p> element so they render inline.',
        starterCode: `<p>
  <!-- Add two links -->
</p>`,
        solutionCode: `<p>
  <a href="#one">First</a> | <a href="#two">Second</a>
</p>`,
        hint: 'Add two <a href="...">...</a> tags inside <p>.',
        checks: [{ selector: 'p a', minCount: 2, message: 'Put at least two <a> links inside <p>.' }],
        explanation: '<a> is inline, so multiple anchors sit on one line.',
      },
    ],
    quiz: [
      {
        id: 'html-12-q1',
        question: 'Which of these is a block-level element by default?',
        options: ['<span>', '<a>', '<div>', '<strong>'],
        correctIndex: 2,
        explanation: '<div> is a generic block-level container.',
      },
      {
        id: 'html-12-q2',
        question: 'How wide is a default inline element like <span>?',
        options: [
          'Always 100% of the viewport',
          'Only as wide as its content',
          'Always 50% width',
          'Fixed at 300px',
        ],
        correctIndex: 1,
        explanation: 'Inline elements shrink-wrap to fit their content.',
      },
      {
        id: 'html-12-q3',
        question: 'Which of the following is an inline element?',
        options: ['<h1>', '<p>', '<em>', '<section>'],
        correctIndex: 2,
        explanation: '<em> flows inline inside text lines.',
      },
    ],
  },
  {
    number: 13,
    slug: 'html-div-and-span',
    title: 'HTML Div and Span',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Using <div> as a generic block-level layout wrapper',
      'Using <span> as an inline wrapper for styling part of a line',
      'When to prefer semantic tags over generic <div> containers',
    ],
    introduction:
      '<div> and <span> are HTML’s two generic, non-semantic containers. They add zero visual styling on their own, making them ideal hooks for CSS classes when no specific semantic tag applies.',
    detailedExplanation: [
      'Use <div> to group blocks of layout items—such as a card container, flex grid, or button toolbar—when semantic tags like <article>, <section>, or <nav> do not fit better.',
      'Use <span> to wrap a few words inside a heading or sentence so you can apply a distinct color or font style without breaking onto a new line.',
    ],
    syntaxTitle: 'Generic Block (<div>) and Inline (<span>)',
    syntaxCode: `<div class="card">
  <h2>Learn <span style="color: #E34F26;">HTML5</span> Today</h2>
  <p>Status: <span class="highlight">Active</span></p>
</div>`,
    syntaxNotes: [
      'Prefer <header>, <nav>, <main>, <article>, and <footer> before reaching for <div>.',
      '<span> never forces a line break.',
      'Pair <div> and <span> with class attributes for reusable CSS.',
    ],
    examples: [
      {
        title: 'Highlighting Words with <span>',
        description: 'Style a single word inside an <h2> without wrapping lines.',
        code: `<h2 style="font-family: sans-serif;">Build with <span style="color: #E34F26;">HTML5</span> &amp; CSS</h2>`,
        explanation: '<span> targets just "HTML5" while keeping the heading on one line.',
      },
      {
        title: 'Card Grouping with <div>',
        description: 'Wrap multiple elements inside a styled card box.',
        code: `<div style="border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; font-family: sans-serif;">
  <h3 style="margin-top: 0;">Card Title</h3>
  <p style="margin-bottom: 0;">Grouped inside a single &lt;div&gt; wrapper.</p>
</div>`,
        explanation: '<div> lets you apply padding and borders around a group of elements.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px; background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px;">
  <h2 style="margin-top: 0;">Welcome to <span style="color: #E34F26;">Learn HTML School</span></h2>
  <p style="margin-bottom: 0;">
    The outer box is a <code>&lt;div&gt;</code>, and the orange title words are wrapped in a <code>&lt;span&gt;</code>.
  </p>
</div>`,
    editorExplanation: 'Use <div> for boxes and <span> for inline phrases.',
    exercises: [
      {
        id: 'html-13-ex-1',
        title: 'Highlight a Word with <span>',
        prompt: 'Create a <p> containing a <span> with class="accent" around one word.',
        starterCode: `<p>HTML5 is fun to learn.</p>`,
        solutionCode: `<p>HTML5 is <span class="accent">fun</span> to learn.</p>`,
        hint: 'Wrap a word inside <span class="accent">...</span>.',
        checks: [{ selector: 'p span.accent', minCount: 1, message: 'Add <span class="accent"> inside <p>.' }],
        explanation: '<span> lets CSS target specific words inside a paragraph.',
      },
      {
        id: 'html-13-ex-2',
        title: 'Create a Card Container with <div>',
        prompt: 'Create a <div class="card"> containing an <h3> and a <p>.',
        starterCode: `<!-- Create div.card with h3 and p -->`,
        solutionCode: `<div class="card">
  <h3>Lesson Summary</h3>
  <p>Containers organize layout.</p>
</div>`,
        hint: 'Wrap <h3> and <p> inside <div class="card">...</div>.',
        checks: [
          { selector: 'div.card h3', minCount: 1, message: 'Add an <h3> inside <div class="card">.' },
          { selector: 'div.card p', minCount: 1, message: 'Add a <p> inside <div class="card">.' },
        ],
        explanation: '<div class="card"> groups related block elements for layout styling.',
      },
    ],
    quiz: [
      {
        id: 'html-13-q1',
        question: 'What is the key difference between <div> and <span>?',
        options: [
          '<div> is inline and <span> is block-level',
          '<div> is block-level and <span> is inline',
          '<span> can only contain numbers',
          '<div> requires a src attribute',
        ],
        correctIndex: 1,
        explanation: '<div> starts on a new line (block) while <span> flows inline.',
      },
      {
        id: 'html-13-q2',
        question: 'Which container should you choose over <div> for a primary navigation menu?',
        options: ['<span>', '<nav>', '<br>', '<pre>'],
        correctIndex: 1,
        explanation: 'Semantic <nav> communicates navigation landmarks better than a generic <div>.',
      },
      {
        id: 'html-13-q3',
        question: 'Does <span> have any default visual appearance without CSS?',
        options: [
          'Yes, it turns text orange',
          'Yes, it adds bold weight',
          'No, it is visually transparent unless styled',
          'Yes, it adds a bullet point',
        ],
        correctIndex: 2,
        explanation: '<span> is completely unstyled by default.',
      },
    ],
  },
  {
    number: 14,
    slug: 'html-classes',
    title: 'HTML Classes',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Assigning reusable class names with the class attribute',
      'Applying multiple space-separated classes to one element',
      'Targeting classes in CSS (.classname) and JavaScript (querySelectorAll)',
    ],
    introduction:
      'The class attribute lets you label one or many HTML elements so CSS and JavaScript can style or control them as a group. Unlike IDs, the same class can be reused across dozens of elements.',
    detailedExplanation: [
      'In CSS, prefix a class name with a dot—for example .card or .btn-primary. Any HTML element with class="card" automatically receives those styles.',
      'You can assign multiple classes to a single element separated by spaces, such as class="btn btn-orange", combining base layout rules with modifier styles.',
    ],
    syntaxTitle: 'Reusable and Multi-Class Selectors',
    syntaxCode: `<style>
  .note { padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
  .highlight { background: #fff7ed; border-color: #E34F26; }
</style>
<div class="note">Standard note</div>
<div class="note highlight">Important note</div>`,
    syntaxNotes: [
      'Multiple elements can share the same class.',
      'Class names are case-sensitive in CSS selectors.',
      'Separate multiple classes on one element with spaces, not commas.',
    ],
    examples: [
      {
        title: 'Sharing One Class Across Multiple Items',
        description: 'Style three cards uniformly with .topic-card.',
        code: `<style>
  .topic-card { font-family: sans-serif; padding: 10px; margin: 6px 0; border-radius: 6px; background: #f1f5f9; }
</style>
<div class="topic-card">HTML5</div>
<div class="topic-card">CSS3</div>
<div class="topic-card">JavaScript</div>`,
        explanation: 'All three elements share the exact same .topic-card rule.',
      },
      {
        title: 'Combining Base and Modifier Classes',
        description: 'Layer .alert and .alert-success classes.',
        code: `<style>
  .alert { padding: 10px 14px; border-radius: 6px; font-family: sans-serif; }
  .alert-success { background: #dcfce7; color: #166534; }
</style>
<p class="alert alert-success">Saved successfully!</p>`,
        explanation: 'Both .alert and .alert-success styles apply to the paragraph.',
      },
    ],
    starterCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 20px; }
  .card { padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; margin-bottom: 10px; }
  .featured { border-color: #E34F26; background: #fff7ed; }
</style>

<div class="card">Regular Chapter Card</div>
<div class="card featured">Featured HTML5 Chapter Card</div>`,
    editorExplanation: 'The second div uses two classes: "card" for spacing/border and "featured" for orange emphasis.',
    exercises: [
      {
        id: 'html-14-ex-1',
        title: 'Apply a Shared Class to Two Elements',
        prompt: 'Create two <p> elements that both have class="item".',
        starterCode: `<!-- Add two <p class="item"> elements -->`,
        solutionCode: `<p class="item">First item</p>
<p class="item">Second item</p>`,
        hint: 'Use class="item" on two <p> elements.',
        checks: [{ selector: 'p.item', minCount: 2, message: 'Add at least two <p> elements with class="item".' }],
        explanation: 'Classes are designed to be reused across multiple elements.',
      },
      {
        id: 'html-14-ex-2',
        title: 'Combine Two Classes on One Button',
        prompt: 'Create a <button> that has both "btn" and "primary" classes.',
        starterCode: `<button type="button">Submit</button>`,
        solutionCode: `<button type="button" class="btn primary">Submit</button>`,
        hint: 'Write class="btn primary" with a space between the names.',
        checks: [{ selector: 'button.btn.primary', minCount: 1, message: 'Add both "btn" and "primary" classes to <button>.' }],
        explanation: 'Space-separated class names compose multiple style rules cleanly.',
      },
    ],
    quiz: [
      {
        id: 'html-14-q1',
        question: 'Which CSS selector targets elements with class="banner"?',
        options: ['#banner', '.banner', '*banner', 'class(banner)'],
        correctIndex: 1,
        explanation: 'A leading period (.) selects by class name in CSS.',
      },
      {
        id: 'html-14-q2',
        question: 'How do you assign two classes ("card" and "active") to one element?',
        options: [
          'class="card, active"',
          'class="card" class="active"',
          'class="card active"',
          'classes="card+active"',
        ],
        correctIndex: 2,
        explanation: 'Separate multiple class names with a space inside one class="..." attribute.',
      },
      {
        id: 'html-14-q3',
        question: 'Can two different elements on the same page share the same class?',
        options: ['Yes, any number of elements can share a class', 'No, classes must be unique', 'Only inside <ul>', 'Only on <div> tags'],
        correctIndex: 0,
        explanation: 'Reusability across multiple elements is the main purpose of classes.',
      },
    ],
  },
  {
    number: 15,
    slug: 'html-ids',
    title: 'HTML IDs',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'Assigning unique identifiers with the id attribute',
      'Linking form <label for="..."> and anchor #id jumps to IDs',
      'Targeting unique elements with CSS (#id) and document.getElementById()',
    ],
    introduction:
      'The id attribute assigns a unique identifier to a single HTML element on the page. Unlike classes, each id value must appear only once per document.',
    detailedExplanation: [
      'Unique IDs unlock three key capabilities: in-page bookmark links (<a href="#pricing">), accessible form labels (<label for="email"> paired with <input id="email">), and fast JavaScript lookups via document.getElementById("id").',
      'For everyday visual styling, prefer classes over IDs so CSS specificity stays predictable and reusable.',
    ],
    syntaxTitle: 'Unique ID Targeting',
    syntaxCode: `<style>
  #hero-title { color: #E34F26; }
</style>
<h1 id="hero-title">Unique Heading</h1>
<a href="#hero-title">Back to Top</a>`,
    syntaxNotes: [
      'Never duplicate the same id value on two elements on the same page.',
      'ID values must not contain spaces.',
      'In CSS, target an ID using a hash prefix (#hero-title).',
    ],
    examples: [
      {
        title: 'JavaScript getElementById Demo',
        description: 'Update an element by its unique id.',
        code: `<p id="status-msg">Waiting...</p>
<button type="button" onclick="document.getElementById('status-msg').textContent = 'Updated via ID!'">Update Text</button>`,
        explanation: 'document.getElementById locates the exact matching element.',
      },
      {
        title: 'Label-to-Input Association',
        description: 'Click the label text to focus the matching input.',
        code: `<label for="username-box">Username:</label>
<input id="username-box" type="text" placeholder="Enter name">`,
        explanation: 'Matching for="username-box" to id="username-box" links label and input.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <h2 id="main-heading" style="color: #10243A;">HTML IDs</h2>
  <p id="message">Click the button below to modify this paragraph by its ID.</p>
  <button
    type="button"
    style="padding: 8px 14px; background: #E34F26; color: white; border: none; border-radius: 6px; cursor: pointer;"
    onclick="document.getElementById('message').textContent = 'Modified cleanly using document.getElementById!';"
  >
    Change Message
  </button>
</div>`,
    editorExplanation: 'Click "Change Message" inside the Live Preview to test getElementById.',
    exercises: [
      {
        id: 'html-15-ex-1',
        title: 'Create a Unique Heading ID',
        prompt: 'Create an <h2> element with id="chapter-title".',
        starterCode: `<!-- Add h2 with id="chapter-title" -->`,
        solutionCode: `<h2 id="chapter-title">Chapter 15: HTML IDs</h2>`,
        hint: 'Add id="chapter-title" inside <h2>.',
        checks: [{ selector: 'h2#chapter-title', minCount: 1, message: 'Add an <h2> with id="chapter-title".' }],
        explanation: 'id="chapter-title" uniquely identifies this heading.',
      },
      {
        id: 'html-15-ex-2',
        title: 'Link a Label and Input by ID',
        prompt: 'Create a <label for="city"> and an <input id="city" type="text">.',
        starterCode: `<label>City:</label>
<input type="text">`,
        solutionCode: `<label for="city">City:</label>
<input id="city" type="text">`,
        hint: 'Add for="city" on <label> and id="city" on <input>.',
        checks: [
          { selector: 'label[for="city"]', minCount: 1, message: 'Set for="city" on <label>.' },
          { selector: 'input#city', minCount: 1, message: 'Set id="city" on <input>.' },
        ],
        explanation: 'Connecting for and id improves form usability and screen-reader support.',
      },
    ],
    quiz: [
      {
        id: 'html-15-q1',
        question: 'How many elements on a single HTML page should share the same id value?',
        options: ['At most one (must be unique)', 'Up to 3', 'Unlimited', 'Exactly two'],
        correctIndex: 0,
        explanation: 'Every id value must be unique within an HTML document.',
      },
      {
        id: 'html-15-q2',
        question: 'Which CSS selector targets id="navbar"?',
        options: ['.navbar', '#navbar', '*navbar', '@navbar'],
        correctIndex: 1,
        explanation: 'The # symbol selects elements by their id.',
      },
      {
        id: 'html-15-q3',
        question: 'Which label attribute connects a <label> to an <input id="email">?',
        options: ['to="email"', 'target="email"', 'for="email"', 'name="email"'],
        correctIndex: 2,
        explanation: 'label[for] matches input[id].',
      },
    ],
  },
  {
    number: 16,
    slug: 'html-comments',
    title: 'HTML Comments',
    level: 'Beginner',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 8,
    whatYouWillLearn: [
      'Writing single-line and multi-line comments with <!-- ... -->',
      'Temporarily disabling HTML blocks during debugging',
      'Best practices: never put passwords or private notes in HTML comments',
    ],
    introduction:
      'HTML comments let you leave notes inside your markup that browsers ignore when rendering the page. They help teams organize sections and debug layout problems.',
    detailedExplanation: [
      'Comments start with <!-- and end with -->. Anything placed between those delimiters—across one line or many—will not display visually on the page.',
      'Keep in mind that anyone can view HTML source code via "View Page Source", so never leave sensitive credentials, internal URLs, or private notes inside HTML comments.',
    ],
    syntaxTitle: 'Single and Multi-Line Comment Syntax',
    syntaxCode: `<!-- Main Navigation Section -->
<nav>Home | Tutorials</nav>

<!--
  Temporarily hidden banner:
  <p>Maintenance tonight</p>
-->`,
    syntaxNotes: [
      'Do not include double hyphens (--) inside comment text.',
      'Comments cannot be nested inside other comments.',
      'Anyone inspecting page source can read HTML comments.',
    ],
    examples: [
      {
        title: 'Section Markers in HTML',
        description: 'Label layout regions cleanly.',
        code: `<!-- Header Start -->
<header><h2>Learn HTML School</h2></header>
<!-- Header End -->
<p>Only this paragraph and the header appear visually.</p>`,
        explanation: 'The comment lines stay invisible in the rendered page.',
      },
      {
        title: 'Commenting Out an Element',
        description: 'Disable an element temporarily without deleting it.',
        code: `<p>Visible paragraph</p>
<!-- <p>Hidden draft paragraph</p> -->`,
        explanation: 'Wrapping an element in <!-- ... --> hides it from rendering.',
      },
    ],
    starterCode: `<div style="font-family: system-ui, sans-serif; padding: 20px;">
  <!-- Page Heading -->
  <h2 style="color: #E34F26;">HTML Comments</h2>
  <p>The comment above is invisible in Live Preview.</p>
  <!-- <p>Uncomment me by removing the comment markers!</p> -->
</div>`,
    editorExplanation: 'Remove <!-- and --> around the second paragraph and click Run Code to see it appear.',
    exercises: [
      {
        id: 'html-16-ex-1',
        title: 'Add a Section Comment Above a Heading',
        prompt: 'Write an HTML comment <!-- Hero Section --> above an <h1> element.',
        starterCode: `<h1>Welcome</h1>`,
        solutionCode: `<!-- Hero Section -->
<h1>Welcome</h1>`,
        hint: 'Add <!-- Hero Section --> before <h1>Welcome</h1>.',
        rawMustInclude: [{ pattern: '<!--\\s*Hero Section\\s*-->', message: 'Include <!-- Hero Section --> in your markup.' }],
        checks: [{ selector: 'h1', minCount: 1, message: 'Keep the <h1> element.' }],
        explanation: '<!-- ... --> documents sections without affecting rendered layout.',
      },
      {
        id: 'html-16-ex-2',
        title: 'Hide a Draft Paragraph with Comments',
        prompt: 'Comment out a second paragraph so only one <p> renders in the DOM, while keeping an HTML comment in the source.',
        starterCode: `<p>Published text</p>
<p>Draft text</p>`,
        solutionCode: `<p>Published text</p>
<!-- <p>Draft text</p> -->`,
        hint: 'Wrap the second <p> inside <!-- and -->.',
        rawMustInclude: [{ pattern: '<!--[\\s\\S]*<p>[\\s\\S]*-->', message: 'Wrap the draft <p> inside an HTML comment.' }],
        checks: [{ selector: 'p', minCount: 1, message: 'Keep the visible <p>Published text</p>.' }],
        explanation: 'Browsers exclude commented-out tags from the rendered DOM.',
      },
    ],
    quiz: [
      {
        id: 'html-16-q1',
        question: 'Which syntax creates a valid HTML comment?',
        options: ['// comment', '/* comment */', '<!-- comment -->', '# comment'],
        correctIndex: 2,
        explanation: 'HTML comments use <!-- and -->.',
      },
      {
        id: 'html-16-q2',
        question: 'Can visitors read your HTML comments if they inspect the webpage source?',
        options: [
          'Yes, HTML comments are sent to the browser and visible in View Source',
          'No, the browser strips them permanently',
          'Only if CSS is disabled',
          'Only on mobile devices',
        ],
        correctIndex: 0,
        explanation: 'HTML source is public to clients, so never store secrets in HTML comments.',
      },
      {
        id: 'html-16-q3',
        question: 'Which sequence should you avoid inside the middle of an HTML comment?',
        options: ['Single quotes', 'Double hyphens (--)', 'Spaces', 'Capital letters'],
        correctIndex: 1,
        explanation: 'Double hyphens (--) can prematurely close or invalidate HTML comments.',
      },
    ],
  },
];
