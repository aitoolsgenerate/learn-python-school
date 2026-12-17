import type { HtmlLesson } from '../types';

export const INTERMEDIATE_HTML_LESSONS: HtmlLesson[] = [
  {
    number: 17,
    slug: 'html-forms',
    title: 'HTML Forms',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'How the <form> element collects and submits user input',
      'The difference between GET and POST form methods',
      'How action, method, and label association improve usability',
    ],
    introduction:
      'HTML forms allow visitors to sign in, search content, send messages, and place orders. The <form> element wraps interactive controls and tells the browser where and how to transmit user data.',
    detailedExplanation: [
      'Every <form> can specify an action attribute (the destination URL) and a method attribute (typically GET for searches or POST for mutations like registrations and payments).',
      'Pairing every control with a <label> element linked by matching for and id attributes boosts accessibility for screen readers and expands the clickable hit area.',
    ],
    syntaxTitle: 'Basic HTML Form Structure',
    syntaxCode: `<form action="/subscribe" method="post">
  <label for="user-email">Email Address</label>
  <input id="user-email" name="email" type="email" required>
  <button type="submit">Subscribe</button>
</form>`,
    syntaxNotes: [
      'name determines the key sent when the form is submitted.',
      'method="get" appends fields to the URL query string; method="post" sends them in the request body.',
      'Adding event.preventDefault() in demos lets you test submission safely without leaving the page.',
    ],
    examples: [
      {
        title: 'Newsletter Signup Form',
        description: 'A clean form with label, email input, and submit button.',
        code: `<form onsubmit="event.preventDefault(); document.getElementById('msg').textContent='Subscribed: ' + this.email.value;" style="font-family: sans-serif; max-width: 340px;">
  <label for="news-email" style="display:block; font-weight:600; margin-bottom:6px;">Email</label>
  <input id="news-email" name="email" type="email" required placeholder="alex@example.com" style="width:100%; padding:8px; margin-bottom:10px; border:1px solid #cbd5e1; border-radius:6px;">
  <button type="submit" style="padding:8px 16px; background:#E34F26; color:#fff; border:none; border-radius:6px; cursor:pointer;">Join</button>
  <p id="msg" style="color:#0F5132; font-size:14px;"></p>
</form>`,
        explanation: 'Submitting the form triggers onsubmit and displays the entered email address.',
      },
      {
        title: 'Search Bar with GET Method',
        description: 'Use method="get" for read-only search queries.',
        code: `<form action="/search" method="get" onsubmit="event.preventDefault(); alert('Query: ' + this.q.value);">
  <label for="q">Search Docs:</label>
  <input id="q" name="q" type="search" placeholder="HTML forms">
  <button type="submit">Search</button>
</form>`,
        explanation: 'Search inputs work naturally with GET requests because queries can be bookmarked.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Student Feedback Form</h2>
    <form onsubmit="event.preventDefault(); document.getElementById('status').textContent = 'Thank you, ' + this.studentName.value + '!';" style="max-width: 360px; display: grid; gap: 12px;">
      <div>
        <label for="studentName" style="display:block; font-weight:600; margin-bottom:4px;">Your Name</label>
        <input id="studentName" name="studentName" type="text" required placeholder="Jordan Lee" style="width:100%; padding:8px; border:1px solid #cbd5e1; border-radius:6px;">
      </div>
      <button type="submit" style="padding:10px 16px; background:#E34F26; color:white; border:none; border-radius:6px; font-weight:600; cursor:pointer;">Submit Feedback</button>
      <p id="status" style="color:#118A56; font-weight:600; margin:0;"></p>
    </form>
  </body>
</html>`,
    editorExplanation:
      'The <form> wraps a labeled text <input> and a submit <button>. Intercepting submit with event.preventDefault() updates the status paragraph right inside the preview.',
    exercises: [
      {
        id: 'html-17-ex-1',
        title: 'Build a Login Form',
        prompt: 'Create a <form> with method="post", a labeled username <input>, and a submit <button>.',
        starterCode: `<form>
  <!-- Add label, input, and submit button -->
</form>`,
        solutionCode: `<form method="post">
  <label for="username">Username</label>
  <input id="username" name="username" type="text">
  <button type="submit">Log In</button>
</form>`,
        hint: 'Set method="post" on <form>, include <label> + <input>, and a <button type="submit">.',
        checks: [
          { selector: 'form', attr: { name: 'method', value: 'post' }, message: 'Set method="post" on <form>.' },
          { selector: 'form label', minCount: 1, message: 'Include a <label> inside the form.' },
          { selector: 'form input', minCount: 1, message: 'Include an <input> inside the form.' },
          { selector: 'form button[type="submit"]', minCount: 1, message: 'Add a <button type="submit"> inside the form.' },
        ],
        explanation: 'POST is used for authentication forms so credentials are not placed in the URL.',
      },
      {
        id: 'html-17-ex-2',
        title: 'Create a Contact Form Action',
        prompt: 'Add a <form> with action="/contact" containing an email <input type="email"> and a submit button.',
        starterCode: `<!-- Write your contact form -->`,
        solutionCode: `<form action="/contact" method="post">
  <label for="contact-email">Email</label>
  <input id="contact-email" name="email" type="email" required>
  <button type="submit">Send</button>
</form>`,
        hint: 'Set action="/contact" on <form> and include input[type="email"].',
        checks: [
          { selector: 'form', attr: { name: 'action', value: '/contact' }, message: 'Set action="/contact" on <form>.' },
          { selector: 'form input[type="email"]', minCount: 1, message: 'Include an <input type="email">.' },
          { selector: 'form button', minCount: 1, message: 'Include a submit button.' },
        ],
        explanation: 'The action attribute tells the browser which endpoint receives the submitted payload.',
      },
    ],
    quiz: [
      {
        id: 'html-17-q1',
        question: 'Which HTTP form method should be used when sending passwords or private data?',
        options: ['POST', 'GET', 'HEAD', 'TITLE'],
        correctIndex: 0,
        explanation: 'POST sends data in the HTTP request body rather than exposing it in the URL query string.',
      },
      {
        id: 'html-17-q2',
        question: 'Which attribute connects a <label> directly to an <input> by its id?',
        options: ['for', 'name', 'target', 'action'],
        correctIndex: 0,
        explanation: 'The <label for="id"> attribute binds the label to the control sharing that exact id.',
      },
      {
        id: 'html-17-q3',
        question: 'Why must form inputs include a name attribute?',
        options: [
          'It acts as the key when the browser submits form data',
          'It styles the border width automatically',
          'It replaces the DOCTYPE declaration',
          'It prevents CSS from applying',
        ],
        correctIndex: 0,
        explanation: 'Without a name attribute, a control value is omitted during form submission.',
      },
    ],
  },
  {
    number: 18,
    slug: 'html-form-elements',
    title: 'HTML Form Elements',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Core form building blocks: <fieldset>, <legend>, <label>, <input>, <select>, and <output>',
      'How <fieldset> and <legend> group related controls for clarity and accessibility',
      'Using <datalist> for native autocomplete suggestions',
    ],
    introduction:
      'Beyond <input>, HTML includes specialized structural and interactive form elements like <fieldset>, <legend>, <datalist>, <select>, <textarea>, and <output>.',
    detailedExplanation: [
      'Grouping related fields inside <fieldset> with a descriptive <legend> helps all users—especially screen reader users—understand multi-part forms such as shipping addresses or billing preferences.',
      'The <datalist> element attaches a predefined list of autocomplete suggestions to an <input> via its list attribute while still letting users type custom values.',
    ],
    syntaxTitle: 'Grouped Controls with Fieldset and Datalist',
    syntaxCode: `<form>
  <fieldset>
    <legend>Course Preferences</legend>
    <label for="track">Track:</label>
    <input id="track" name="track" list="tracks">
    <datalist id="tracks">
      <option value="HTML5 Foundations">
      <option value="Semantic Layouts">
      <option value="Accessibility">
    </datalist>
  </fieldset>
</form>`,
    syntaxNotes: [
      '<legend> must be the first child inside <fieldset>.',
      'The input list attribute must match the <datalist> id.',
      '<output> displays calculated results from form inputs.',
    ],
    examples: [
      {
        title: 'Grouped Address Fieldset',
        description: 'Organize shipping details inside a labeled fieldset.',
        code: `<form style="font-family: sans-serif; max-width: 340px;">
  <fieldset style="border: 1px solid #cbd5e1; border-radius: 8px; padding: 14px;">
    <legend style="font-weight: 700; padding: 0 6px; color: #10243A;">Shipping Details</legend>
    <label for="city" style="display:block; margin-bottom:4px;">City</label>
    <input id="city" name="city" type="text" placeholder="Austin" style="width:100%; padding:6px;">
  </fieldset>
</form>`,
        explanation: '<fieldset> draws a clean grouped container titled by <legend>.',
      },
      {
        title: 'Live Calculation with <output>',
        description: 'Combine range input and <output> to show live numeric feedback.',
        code: `<form oninput="result.value = hours.value + ' hours/week'">
  <label for="hours">Weekly Study Hours:</label>
  <input id="hours" name="hours" type="range" min="1" max="20" value="5">
  <output name="result" for="hours">5 hours/week</output>
</form>`,
        explanation: 'The <output> element semantically announces dynamic calculation results.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <form oninput="total.value = '$' + (qty.value * 15)">
      <fieldset style="border: 1px solid #cbd5e1; border-radius: 10px; padding: 16px; max-width: 380px;">
        <legend style="font-weight: 700; color: #E34F26; padding: 0 8px;">Workshop Registration</legend>
        <p style="margin-top:0;">
          <label for="topic">Choose Topic:</label><br>
          <input id="topic" list="topics" placeholder="Start typing..." style="width: 100%; padding: 8px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 6px;">
          <datalist id="topics">
            <option value="HTML5 Semantics">
            <option value="Accessible Forms">
            <option value="SVG Graphics">
          </datalist>
        </p>
        <p style="margin-bottom:0;">
          <label for="qty">Seats (1–5):</label>
          <input id="qty" name="qty" type="number" min="1" max="5" value="2" style="width: 60px; padding: 4px;">
          — Total: <output name="total" for="qty" style="font-weight: 700;">$30</output>
        </p>
      </fieldset>
    </form>
  </body>
</html>`,
    editorExplanation:
      'Notice how <fieldset> groups the controls, <datalist> provides suggestions for the text input, and <output> dynamically updates the seat price.',
    exercises: [
      {
        id: 'html-18-ex-1',
        title: 'Group Fields with Fieldset and Legend',
        prompt: 'Create a <form> containing a <fieldset> with a <legend> titled "Profile" and one <input>.',
        starterCode: `<form>
  <!-- Add fieldset, legend, and input -->
</form>`,
        solutionCode: `<form>
  <fieldset>
    <legend>Profile</legend>
    <label for="bio">Display Name</label>
    <input id="bio" name="bio" type="text">
  </fieldset>
</form>`,
        hint: 'Place <legend>Profile</legend> as the first child of <fieldset>.',
        checks: [
          { selector: 'form fieldset', minCount: 1, message: 'Add a <fieldset> inside <form>.' },
          { selector: 'fieldset legend', textIncludes: 'Profile', message: 'Add a <legend> containing "Profile".' },
          { selector: 'fieldset input', minCount: 1, message: 'Add an <input> inside the fieldset.' },
        ],
        explanation: '<fieldset> and <legend> organize related controls for visual and assistive clarity.',
      },
      {
        id: 'html-18-ex-2',
        title: 'Attach a Datalist of Browsers',
        prompt: 'Create an <input list="browsers"> linked to a <datalist id="browsers"> containing at least two <option> tags.',
        starterCode: `<form>
  <input id="browser" list="browsers">
  <!-- Add datalist with two options -->
</form>`,
        solutionCode: `<form>
  <input id="browser" list="browsers">
  <datalist id="browsers">
    <option value="Firefox">
    <option value="Chrome">
  </datalist>
</form>`,
        hint: 'Ensure <datalist id="browsers"> matches list="browsers" and has two <option> elements.',
        checks: [
          { selector: 'input[list="browsers"]', minCount: 1, message: 'Keep <input list="browsers">.' },
          { selector: 'datalist#browsers option', minCount: 2, message: 'Add at least 2 <option> elements inside <datalist id="browsers">.' },
        ],
        explanation: '<datalist> enables native autocomplete options without restricting custom user input.',
      },
    ],
    quiz: [
      {
        id: 'html-18-q1',
        question: 'Which element gives a caption or title to a <fieldset> group?',
        options: ['<legend>', '<caption>', '<figcaption>', '<label>'],
        correctIndex: 0,
        explanation: '<legend> serves as the caption for a <fieldset>, whereas <caption> is for <table>.',
      },
      {
        id: 'html-18-q2',
        question: 'Which attribute connects an <input> to a <datalist>?',
        options: ['list', 'for', 'source', 'options'],
        correctIndex: 0,
        explanation: 'The input list attribute must match the id of the <datalist>.',
      },
      {
        id: 'html-18-q3',
        question: 'What is the semantic purpose of the <output> element?',
        options: [
          'Representing the result of a calculation or user action',
          'Sending an email automatically',
          'Replacing <textarea> for essays',
          'Loading external scripts',
        ],
        correctIndex: 0,
        explanation: '<output> marks up computed or dynamic form results.',
      },
    ],
  },
  {
    number: 19,
    slug: 'html-input-types',
    title: 'HTML Input Types',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Common HTML5 input types: text, email, password, number, date, color, range, checkbox, and radio',
      'How specialized input types improve mobile keyboards and built-in validation',
      'When to choose radio buttons versus checkboxes',
    ],
    introduction:
      'The <input> tag adapts to dozens of UI controls through its type attribute. Choosing the right type gives visitors built-in validation, date pickers, sliders, and tailored mobile keyboards for free.',
    detailedExplanation: [
      'For mutually exclusive choices, use type="radio" with identical name attributes across the group. For independent toggles where multiple selections are valid, use type="checkbox".',
      'HTML5 types such as email, url, tel, number, date, color, and range automatically adapt browser widgets without requiring extra JavaScript libraries.',
    ],
    syntaxTitle: 'HTML5 Input Type Showcase',
    syntaxCode: `<input type="text" name="fullName">
<input type="email" name="email">
<input type="password" name="pwd">
<input type="number" name="age" min="1" max="120">
<input type="date" name="startDate">
<input type="checkbox" name="agree">
<input type="radio" name="plan" value="free">`,
    syntaxNotes: [
      'If type is omitted, <input> defaults to type="text".',
      'Radio buttons share a name so only one option in the group can be checked at a time.',
      'type="password" masks typed characters on screen.',
    ],
    examples: [
      {
        title: 'Radio Group vs Checkboxes',
        description: 'Pick one skill level (radio) and multiple interests (checkboxes).',
        code: `<form style="font-family: sans-serif;">
  <p><strong>Skill Level:</strong><br>
    <label><input type="radio" name="level" value="beginner" checked> Beginner</label>
    <label><input type="radio" name="level" value="pro"> Advanced</label>
  </p>
  <p><strong>Topics:</strong><br>
    <label><input type="checkbox" name="topic" value="html" checked> HTML5</label>
    <label><input type="checkbox" name="topic" value="css"> CSS3</label>
  </p>
</form>`,
        explanation: 'Sharing name="level" links the radio buttons into one exclusive selection.',
      },
      {
        title: 'Color, Range, and Date Pickers',
        description: 'Native browser widgets with zero JavaScript.',
        code: `<form style="font-family: sans-serif; display: grid; gap: 10px; max-width: 280px;">
  <label>Theme Color: <input type="color" value="#E34F26"></label>
  <label>Start Date: <input type="date"></label>
  <label>Zoom: <input type="range" min="50" max="150" value="100"></label>
</form>`,
        explanation: 'Browsers render dedicated pickers for color, date, and range inputs.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Input Gallery</h2>
    <form style="display: grid; gap: 12px; max-width: 360px;">
      <label>Email: <input type="email" placeholder="you@school.org" style="padding:6px; width:100%;"></label>
      <label>Password: <input type="password" value="secret123" style="padding:6px; width:100%;"></label>
      <label>Accent Color: <input type="color" value="#E34F26"></label>
      <label>Graduation Date: <input type="date"></label>
      <label>Confidence (1–10): <input type="range" min="1" max="10" value="8"></label>
    </form>
  </body>
</html>`,
    editorExplanation:
      'Each <input> uses a distinct HTML5 type attribute, producing tailored pickers and masked password characters automatically.',
    exercises: [
      {
        id: 'html-19-ex-1',
        title: 'Add Password and Date Inputs',
        prompt: 'Inside <form>, add one <input type="password"> and one <input type="date">.',
        starterCode: `<form>
  <!-- Add password and date inputs -->
</form>`,
        solutionCode: `<form>
  <label for="pw">Password</label>
  <input id="pw" name="pw" type="password">
  <label for="dob">Date</label>
  <input id="dob" name="dob" type="date">
</form>`,
        hint: 'Use type="password" and type="date" on two <input> elements.',
        checks: [
          { selector: 'form input[type="password"]', minCount: 1, message: 'Add an <input type="password">.' },
          { selector: 'form input[type="date"]', minCount: 1, message: 'Add an <input type="date">.' },
        ],
        explanation: 'type="password" obscures characters while type="date" provides a calendar control.',
      },
      {
        id: 'html-19-ex-2',
        title: 'Create Two Linked Radio Buttons',
        prompt: 'Add two <input type="radio"> controls that share name="choice".',
        starterCode: `<form>
  <!-- Add two radio inputs sharing name="choice" -->
</form>`,
        solutionCode: `<form>
  <label><input type="radio" name="choice" value="yes"> Yes</label>
  <label><input type="radio" name="choice" value="no"> No</label>
</form>`,
        hint: 'Set type="radio" and name="choice" on both <input> tags.',
        checks: [
          { selector: 'form input[type="radio"][name="choice"]', minCount: 2, message: 'Add at least 2 radio inputs with name="choice".' },
        ],
        explanation: 'Matching name attributes connect radio buttons into a single-select group.',
      },
    ],
    quiz: [
      {
        id: 'html-19-q1',
        question: 'What is the default type if the type attribute is omitted from <input>?',
        options: ['text', 'submit', 'number', 'hidden'],
        correctIndex: 0,
        explanation: 'Browsers treat <input> without a type attribute as type="text".',
      },
      {
        id: 'html-19-q2',
        question: 'Which input type allows selecting only one item from a shared group?',
        options: ['radio', 'checkbox', 'range', 'color'],
        correctIndex: 0,
        explanation: 'Radio buttons sharing a name attribute permit only a single active selection.',
      },
      {
        id: 'html-19-q3',
        question: 'Which input type displays a slider control?',
        options: ['range', 'number', 'step', 'slider'],
        correctIndex: 0,
        explanation: 'HTML5 uses type="range" to render a numeric slider.',
      },
    ],
  },
  {
    number: 20,
    slug: 'html-input-attributes',
    title: 'HTML Input Attributes',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Using placeholder, required, readonly, and disabled appropriately',
      'Enforcing constraints with min, max, step, maxlength, and pattern',
      'Pre-filling controls with value and autofocus',
    ],
    introduction:
      'Input attributes refine how users interact with form fields and allow browsers to validate input before a form is ever submitted to a server.',
    detailedExplanation: [
      'Constraint attributes like required, maxlength, min, max, and pattern let HTML5 validate form data natively. For example, required prevents empty submission while min and max bound numeric ranges.',
      'Be careful to distinguish readonly from disabled: a readonly field cannot be edited by the user, yet its value is still submitted with the form; a disabled field is dimmed and completely excluded from submission.',
    ],
    syntaxTitle: 'Validation and Behavior Attributes',
    syntaxCode: `<input type="text" name="code" value="HTML5" readonly>
<input type="text" name="nick" maxlength="12" placeholder="Max 12 chars" required>
<input type="number" name="score" min="0" max="100" step="5">
<input type="text" name="zip" pattern="[0-9]{5}" title="5-digit ZIP">`,
    syntaxNotes: [
      'placeholder offers a short hint and should never replace a visible <label>.',
      'readonly values are submitted; disabled values are ignored on submit.',
      'pattern validates text against a regular expression.',
    ],
    examples: [
      {
        title: 'Readonly vs Disabled Fields',
        description: 'Compare how readonly and disabled behave visually and on submit.',
        code: `<form style="font-family: sans-serif; display: grid; gap: 8px; max-width: 300px;">
  <label>Course ID (readonly): <input type="text" value="HTML-101" readonly></label>
  <label>Legacy Code (disabled): <input type="text" value="OLD-00" disabled></label>
</form>`,
        explanation: 'Both prevent editing, but only readonly remains focusable and included in submission.',
      },
      {
        title: 'Numeric Constraints with Min, Max, and Step',
        description: 'Allow multiples of 5 between 10 and 50.',
        code: `<form onsubmit="event.preventDefault(); alert('Valid quantity: ' + this.qty.value);">
  <label for="qty">Quantity (10–50, step 5):</label>
  <input id="qty" name="qty" type="number" min="10" max="50" step="5" value="15" required>
  <button type="submit">Validate</button>
</form>`,
        explanation: 'Clicking Validate checks native HTML5 constraints automatically.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <form onsubmit="event.preventDefault(); document.getElementById('ok').textContent='All constraints passed!';" style="display:grid; gap:12px; max-width:340px;">
      <label>School Code (readonly):
        <input type="text" value="LHS-2026" readonly style="width:100%; padding:6px; background:#F4F6FA;">
      </label>
      <label>Username (required, max 10 chars):
        <input type="text" required maxlength="10" placeholder="e.g. ada_love" style="width:100%; padding:6px;">
      </label>
      <label>Points (0 to 100, step 10):
        <input type="number" min="0" max="100" step="10" value="80" style="width:100%; padding:6px;">
      </label>
      <button type="submit" style="padding:8px 14px; background:#E34F26; color:#fff; border:none; border-radius:6px; cursor:pointer;">Test Validation</button>
      <p id="ok" style="color:#118A56; margin:0; font-weight:600;"></p>
    </form>
  </body>
</html>`,
    editorExplanation:
      'Try leaving the username blank or entering 83 in Points, then click Test Validation to see built-in browser validation tooltips.',
    exercises: [
      {
        id: 'html-20-ex-1',
        title: 'Add Required and Maxlength',
        prompt: 'Create a text <input> with both required and maxlength="20" attributes, plus a helpful placeholder.',
        starterCode: `<form>
  <input type="text">
</form>`,
        solutionCode: `<form>
  <input type="text" name="title" required maxlength="20" placeholder="Enter lesson title">
</form>`,
        hint: 'Add required, maxlength="20", and placeholder="..." onto the <input>.',
        checks: [
          { selector: 'input[required][maxlength="20"]', minCount: 1, message: 'Set required and maxlength="20" on the input.' },
          { selector: 'input[placeholder]', attr: { name: 'placeholder', nonEmpty: true }, message: 'Include a non-empty placeholder attribute.' },
        ],
        explanation: 'Combining required and maxlength enforces client-side presence and length limits.',
      },
      {
        id: 'html-20-ex-2',
        title: 'Constrain a Number Input',
        prompt: 'Add an <input type="number"> with min="1", max="10", and readonly or value="5". Specifically set min="1" and max="10".',
        starterCode: `<form>
  <!-- Add constrained number input -->
</form>`,
        solutionCode: `<form>
  <input type="number" name="rating" min="1" max="10" value="5">
</form>`,
        hint: 'Use <input type="number" min="1" max="10" value="5">.',
        checks: [
          { selector: 'input[type="number"][min="1"][max="10"]', minCount: 1, message: 'Add input[type="number"] with min="1" and max="10".' },
        ],
        explanation: 'min and max restrict accepted numeric values and configure stepper buttons.',
      },
    ],
    quiz: [
      {
        id: 'html-20-q1',
        question: 'Which attribute prevents editing while STILL submitting the input value with the form?',
        options: ['readonly', 'disabled', 'hidden', 'locked'],
        correctIndex: 0,
        explanation: 'readonly locks edits while preserving form submission; disabled excludes the field.',
      },
      {
        id: 'html-20-q2',
        question: 'Should placeholder replace a <label> element?',
        options: [
          'No, placeholders disappear on typing and hurt accessibility',
          'Yes, labels are deprecated in HTML5',
          'Only for password fields',
          'Only inside tables',
        ],
        correctIndex: 0,
        explanation: 'Placeholders vanish once typing begins; persistent <label> tags are required for accessible forms.',
      },
      {
        id: 'html-20-q3',
        question: 'Which attribute restricts text input using a regular expression?',
        options: ['pattern', 'regex', 'match', 'rule'],
        correctIndex: 0,
        explanation: 'The pattern attribute accepts a JavaScript-style regular expression matched against the entire value.',
      },
    ],
  },
  {
    number: 21,
    slug: 'html-buttons',
    title: 'HTML Buttons',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'The three <button> types: submit, reset, and button',
      'Why explicit type attributes prevent accidental form submissions',
      'Using <button> instead of <input type="button"> for rich inner markup',
    ],
    introduction:
      'Buttons trigger actions such as submitting a form, clearing fields, opening a dialog, or running interactive JavaScript. Using the right type attribute ensures predictable behavior.',
    detailedExplanation: [
      'Inside a <form>, a <button> without a type attribute defaults to type="submit". If you place a plain button inside a form to toggle a password or open a menu, always set type="button" explicitly.',
      'Unlike <input type="button">, the <button> element is a container that can hold icons, <strong> text, or SVG artwork.',
    ],
    syntaxTitle: 'Button Types in HTML',
    syntaxCode: `<button type="submit">Submit Form</button>
<button type="reset">Clear Inputs</button>
<button type="button" onclick="alert('Clicked!')">Run Action</button>`,
    syntaxNotes: [
      'Default type inside a <form> is submit—always write type="button" for non-submit buttons.',
      'Use disabled on a button to prevent clicks while loading or invalid.',
      'Never use a clickable <div> when a native <button> works—native buttons include keyboard focus and Enter/Space activation.',
    ],
    examples: [
      {
        title: 'Submit and Reset Pair',
        description: 'Reset restores initial default values inside a form.',
        code: `<form onsubmit="event.preventDefault(); alert('Saved!');" style="font-family: sans-serif;">
  <input type="text" value="HTML5 Learner">
  <button type="submit">Save</button>
  <button type="reset">Reset</button>
</form>`,
        explanation: 'Clicking Reset returns the text box back to "HTML5 Learner".',
      },
      {
        title: 'Interactive Counter Button',
        description: 'Use type="button" for client-side actions.',
        code: `<button type="button" onclick="this.dataset.n = (+(this.dataset.n||0)+1); this.textContent='Clicks: ' + this.dataset.n;" style="padding:10px 18px; background:#10243A; color:#fff; border:none; border-radius:8px; cursor:pointer;">
  Clicks: 0
</button>`,
        explanation: 'Native <button> supports keyboard activation with Space and Enter out of the box.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <form onsubmit="event.preventDefault(); document.getElementById('out').textContent='Submitted: ' + this.note.value;" style="display:flex; flex-wrap:wrap; gap:10px; align-items:center;">
      <input name="note" type="text" value="Ready to code" style="padding:8px 10px; border:1px solid #cbd5e1; border-radius:6px;">
      <button type="submit" style="padding:8px 14px; background:#E34F26; color:white; border:none; border-radius:6px; cursor:pointer;">Submit</button>
      <button type="reset" style="padding:8px 14px; background:#e2e8f0; color:#10243A; border:none; border-radius:6px; cursor:pointer;">Reset</button>
      <button type="button" onclick="document.getElementById('out').textContent='Preview action clicked!'" style="padding:8px 14px; background:#10243A; color:white; border:none; border-radius:6px; cursor:pointer;">Custom Action</button>
    </form>
    <p id="out" style="margin-top:14px; color:#0878E8; font-weight:600;"></p>
  </body>
</html>`,
    editorExplanation:
      'Compare how Submit triggers form submission, Reset reverts the input value, and type="button" executes a custom click handler without submitting.',
    exercises: [
      {
        id: 'html-21-ex-1',
        title: 'Create Action and Submit Buttons',
        prompt: 'Inside <form>, add one <button type="submit"> and one <button type="button">.',
        starterCode: `<form>
  <!-- Add submit and button type buttons -->
</form>`,
        solutionCode: `<form>
  <button type="submit">Send</button>
  <button type="button">Cancel</button>
</form>`,
        hint: 'Add type="submit" on one button and type="button" on the second.',
        checks: [
          { selector: 'form button[type="submit"]', minCount: 1, message: 'Add a <button type="submit">.' },
          { selector: 'form button[type="button"]', minCount: 1, message: 'Add a <button type="button">.' },
        ],
        explanation: 'Explicit button types prevent accidental form submission from UI helper buttons.',
      },
      {
        id: 'html-21-ex-2',
        title: 'Add a Disabled Reset Button',
        prompt: 'Create a <button type="reset" disabled>Clear</button>.',
        starterCode: `<form>
  <!-- Add a disabled reset button -->
</form>`,
        solutionCode: `<form>
  <button type="reset" disabled>Clear</button>
</form>`,
        hint: 'Include both type="reset" and the disabled attribute.',
        checks: [
          { selector: 'button[type="reset"][disabled]', textIncludes: 'Clear', message: 'Add <button type="reset" disabled>Clear</button>.' },
        ],
        explanation: 'disabled prevents user interaction and signals unavailable state to assistive tech.',
      },
    ],
    quiz: [
      {
        id: 'html-21-q1',
        question: 'If a <button> inside a <form> has no type attribute, what is its default behavior?',
        options: ['submit', 'button', 'reset', 'disabled'],
        correctIndex: 0,
        explanation: 'A <button> inside a form defaults to type="submit" unless specified otherwise.',
      },
      {
        id: 'html-21-q2',
        question: 'Why prefer <button> over <div onclick="..."> for actions?',
        options: [
          '<button> provides built-in keyboard focus, Enter/Space triggers, and screen reader role',
          '<div> cannot have background colors',
          '<button> automatically saves to a database',
          '<div> is removed in HTML5',
        ],
        correctIndex: 0,
        explanation: 'Native <button> elements carry full keyboard and accessibility semantics automatically.',
      },
      {
        id: 'html-21-q3',
        question: 'Which button type restores all controls in its parent form to their initial values?',
        options: ['type="reset"', 'type="clear"', 'type="button"', 'type="undo"'],
        correctIndex: 0,
        explanation: 'type="reset" resets all form controls to their initial HTML values.',
      },
    ],
  },
  {
    number: 22,
    slug: 'html-dropdown-lists',
    title: 'HTML Dropdown Lists',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Building dropdown menus with <select> and <option>',
      'Grouping related options using <optgroup>',
      'Using selected, disabled, and multiple attributes',
    ],
    introduction:
      'When users must pick from a compact list of predefined options—such as a country, language, or skill track—the <select> element creates a native, accessible dropdown menu.',
    detailedExplanation: [
      'Each choice inside <select> is an <option> with a value attribute sent on submission and inner text displayed to the user. Add selected to pre-select a default option.',
      'For longer lists, wrap related <option> items inside <optgroup label="Group Name"> so users can scan categories effortlessly.',
    ],
    syntaxTitle: 'Select, Optgroup, and Option',
    syntaxCode: `<label for="lang">Choose Language:</label>
<select id="lang" name="language">
  <optgroup label="Web Core">
    <option value="html" selected>HTML5</option>
    <option value="css">CSS3</option>
  </optgroup>
  <optgroup label="Programming">
    <option value="python">Python</option>
  </optgroup>
</select>`,
    syntaxNotes: [
      'Always pair <select> with a <label> using matching for and id.',
      'Set value="" on a first placeholder option if you want required validation to reject unselected defaults.',
      'Adding multiple lets users pick more than one option.',
    ],
    examples: [
      {
        title: 'Country Selector Dropdown',
        description: 'A clean select menu displaying live choice feedback.',
        code: `<label for="country">Country:</label>
<select id="country" onchange="document.getElementById('picked').textContent = 'Selected: ' + this.value;">
  <option value="">-- Select --</option>
  <option value="US">United States</option>
  <option value="CA">Canada</option>
  <option value="UK">United Kingdom</option>
</select>
<p id="picked"></p>`,
        explanation: 'Changing the dropdown fires onchange and reads this.value.',
      },
      {
        title: 'Categorized Menu with Optgroup',
        description: 'Group beginner and advanced tracks cleanly.',
        code: `<select name="course">
  <optgroup label="Frontend">
    <option value="html">HTML5</option>
    <option value="svg">SVG Graphics</option>
  </optgroup>
  <optgroup label="Backend">
    <option value="python">Python</option>
  </optgroup>
</select>`,
        explanation: '<optgroup> headings are non-selectable labels that structure long menus.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <label for="track" style="font-weight: 600; display: block; margin-bottom: 6px;">Select Your HTML Track:</label>
    <select id="track" name="track" onchange="document.getElementById('choice').textContent = 'Active track: ' + this.options[this.selectedIndex].text;" style="padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 14px;">
      <optgroup label="Core Curriculum">
        <option value="beginner" selected>Beginner HTML5 (1–16)</option>
        <option value="intermediate">Intermediate HTML5 (17–31)</option>
      </optgroup>
      <optgroup label="Specialization">
        <option value="advanced">Advanced APIs &amp; SEO (32–48)</option>
      </optgroup>
    </select>
    <p id="choice" style="margin-top: 12px; color: #E34F26; font-weight: 600;">Active track: Beginner HTML5 (1–16)</p>
  </body>
</html>`,
    editorExplanation:
      'Selecting an option inside <select> triggers onchange and displays the selected track label below.',
    exercises: [
      {
        id: 'html-22-ex-1',
        title: 'Build a Labeled Role Dropdown',
        prompt: 'Create a <label> and a <select name="role"> with at least three <option> tags, marking one selected.',
        starterCode: `<form>
  <!-- Add label and select with 3 options -->
</form>`,
        solutionCode: `<form>
  <label for="role">Role</label>
  <select id="role" name="role">
    <option value="student" selected>Student</option>
    <option value="teacher">Teacher</option>
    <option value="mentor">Mentor</option>
  </select>
</form>`,
        hint: 'Add <select name="role"> containing 3 <option> tags and put selected on one of them.',
        checks: [
          { selector: 'select[name="role"]', minCount: 1, message: 'Create a <select name="role">.' },
          { selector: 'select[name="role"] option', minCount: 3, message: 'Include at least 3 <option> items.' },
          { selector: 'select[name="role"] option[selected]', minCount: 1, message: 'Mark one <option> with selected.' },
        ],
        explanation: 'The selected attribute sets the initial chosen option when the page loads.',
      },
      {
        id: 'html-22-ex-2',
        title: 'Group Options with Optgroup',
        prompt: 'Create a <select> containing two <optgroup> elements, each with at least one <option>.',
        starterCode: `<select name="framework">
  <!-- Add two optgroup elements -->
</select>`,
        solutionCode: `<select name="framework">
  <optgroup label="Markup">
    <option value="html5">HTML5</option>
  </optgroup>
  <optgroup label="Scripting">
    <option value="python">Python</option>
  </optgroup>
</select>`,
        hint: 'Wrap <option> elements inside two <optgroup label="..."> blocks.',
        checks: [
          { selector: 'select optgroup', minCount: 2, message: 'Add at least 2 <optgroup> elements.' },
          { selector: 'select optgroup option', minCount: 2, message: 'Add <option> elements inside the optgroups.' },
        ],
        explanation: '<optgroup> groups related dropdown options under non-clickable headers.',
      },
    ],
    quiz: [
      {
        id: 'html-22-q1',
        question: 'Which element defines an individual choice inside a <select> dropdown?',
        options: ['<option>', '<item>', '<choice>', '<li>'],
        correctIndex: 0,
        explanation: '<option> defines each selectable item within <select>.',
      },
      {
        id: 'html-22-q2',
        question: 'Which attribute groups options under a category header inside <select>?',
        options: ['<optgroup>', '<fieldset>', '<group>', '<section>'],
        correctIndex: 0,
        explanation: '<optgroup label="..."> creates visual and semantic option groups.',
      },
      {
        id: 'html-22-q3',
        question: 'What attribute allows choosing multiple options from a <select> list?',
        options: ['multiple', 'multi', 'many', 'checkbox'],
        correctIndex: 0,
        explanation: 'Adding the boolean multiple attribute turns <select> into a multi-select listbox.',
      },
    ],
  },
  {
    number: 23,
    slug: 'html-textarea',
    title: 'HTML Textarea',
    level: 'Intermediate',
    topicCategory: 'Forms & Inputs',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'When to use <textarea> instead of <input type="text">',
      'Controlling default dimensions with rows and cols',
      'Adding placeholder, maxlength, and character counters',
    ],
    introduction:
      'While <input type="text"> handles single-line strings, <textarea> captures multi-line text such as comments, biographies, support messages, or code snippets.',
    detailedExplanation: [
      'Unlike <input>, <textarea> is a paired tag (<textarea>...</textarea>) whose initial content goes between the opening and closing tags rather than in a value attribute.',
      'You can guide expected size using rows and cols attributes, limit length with maxlength, and restrict resizing behavior via CSS if needed.',
    ],
    syntaxTitle: 'Multi-line Textarea Syntax',
    syntaxCode: `<label for="bio">Short Bio:</label><br>
<textarea id="bio" name="bio" rows="4" cols="40" maxlength="200" placeholder="Tell us about your coding goals..."></textarea>`,
    syntaxNotes: [
      '<textarea> requires both opening and closing tags.',
      'Whitespace between <textarea> and </textarea> renders literally inside the box.',
      'Use maxlength to cap character counts natively.',
    ],
    examples: [
      {
        title: 'Comment Box with Character Counter',
        description: 'Display remaining characters as the user types.',
        code: `<div style="font-family: sans-serif; max-width: 360px;">
  <label for="comment"><strong>Review (max 120 chars):</strong></label>
  <textarea id="comment" rows="4" maxlength="120" oninput="document.getElementById('cnt').textContent = this.value.length + ' / 120';" style="width:100%; margin-top:6px; padding:8px;"></textarea>
  <div id="cnt" style="font-size:12px; color:#64748B;">0 / 120</div>
</div>`,
        explanation: 'oninput fires on every keystroke to keep the counter accurate.',
      },
      {
        title: 'Pre-filled Editable Template',
        description: 'Place default text directly between the textarea tags.',
        code: `<textarea rows="3" cols="42">Hello Learn HTML School team,
I have a question about Lesson 23.</textarea>`,
        explanation: 'Any text between the tags appears as editable initial content.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <form style="max-width: 400px; display: grid; gap: 10px;">
      <label for="notes" style="font-weight: 600;">Lesson Reflection Notes</label>
      <textarea id="notes" name="notes" rows="5" cols="40" maxlength="250" placeholder="Write what you learned today..." oninput="document.getElementById('chars').textContent = (250 - this.value.length) + ' characters left';" style="padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; font-family: inherit;"></textarea>
      <span id="chars" style="font-size: 13px; color: #64748B;">250 characters left</span>
    </form>
  </body>
</html>`,
    editorExplanation:
      'Type inside the <textarea> to watch the live character counter compute remaining characters using maxlength="250".',
    exercises: [
      {
        id: 'html-23-ex-1',
        title: 'Create a Labeled Message Textarea',
        prompt: 'Add a <label for="msg"> and a <textarea id="msg" name="msg" rows="5" cols="35"> with a placeholder.',
        starterCode: `<form>
  <!-- Add label and textarea -->
</form>`,
        solutionCode: `<form>
  <label for="msg">Message</label>
  <textarea id="msg" name="msg" rows="5" cols="35" placeholder="Write your message"></textarea>
</form>`,
        hint: 'Set id="msg", name="msg", rows="5", cols="35", and placeholder on <textarea>.',
        checks: [
          { selector: 'label[for="msg"]', minCount: 1, message: 'Add a <label for="msg">.' },
          { selector: 'textarea#msg[name="msg"][rows="5"][cols="35"]', minCount: 1, message: 'Add <textarea id="msg" name="msg" rows="5" cols="35">.' },
          { selector: 'textarea[placeholder]', attr: { name: 'placeholder', nonEmpty: true }, message: 'Include a placeholder on textarea.' },
        ],
        explanation: 'rows and cols define the baseline multi-line box dimensions.',
      },
      {
        id: 'html-23-ex-2',
        title: 'Required Bio with Max Length',
        prompt: 'Create a required <textarea> with maxlength="150" and initial text inside it.',
        starterCode: `<!-- Add required textarea with maxlength 150 -->`,
        solutionCode: `<textarea name="bio" rows="4" maxlength="150" required>Student at Learn HTML School</textarea>`,
        hint: 'Put initial text between <textarea ...> and </textarea>.',
        checks: [
          { selector: 'textarea[required][maxlength="150"]', minCount: 1, message: 'Add required and maxlength="150" on <textarea>.' },
        ],
        explanation: 'Initial text inside <textarea> sits between the start and end tags.',
      },
    ],
    quiz: [
      {
        id: 'html-23-q1',
        question: 'Where should default text for a <textarea> be placed?',
        options: [
          'Between the <textarea> and </textarea> tags',
          'In a default="..." attribute',
          'In a value="..." attribute',
          'Inside <head>',
        ],
        correctIndex: 0,
        explanation: 'Unlike <input>, <textarea> stores initial text as its element text content.',
      },
      {
        id: 'html-23-q2',
        question: 'Which attributes set the visible height (lines) and width (characters) of a <textarea>?',
        options: ['rows and cols', 'height and width', 'lines and chars', 'min and max'],
        correctIndex: 0,
        explanation: 'rows controls visible lines and cols sets approximate character columns.',
      },
      {
        id: 'html-23-q3',
        question: 'Which tag is best for collecting a multi-paragraph blog post?',
        options: ['<textarea>', '<input type="text">', '<select>', '<output>'],
        correctIndex: 0,
        explanation: '<textarea> natively supports multi-line editing and wrapping.',
      },
    ],
  },
  {
    number: 24,
    slug: 'html-semantic-elements',
    title: 'HTML Semantic Elements',
    level: 'Intermediate',
    topicCategory: 'Semantic HTML',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Why semantic tags beat generic <div> soup for accessibility and SEO',
      'Roles of <header>, <nav>, <main>, <article>, <section>, <aside>, and <footer>',
      'Using <figure> and <figcaption> for captioned media',
    ],
    introduction:
      'A semantic element clearly communicates its meaning to both human developers and machines such as screen readers and search engines. Replacing vague <div> wrappers with semantic landmarks makes pages dramatically easier to navigate.',
    detailedExplanation: [
      'Landmarks like <header>, <nav>, <main>, <aside>, and <footer> expose structural regions directly to assistive technology, enabling keyboard users to jump straight to main content.',
      '<article> represents self-contained content (like a blog post or lesson card) that makes sense on its own, whereas <section> groups related thematic blocks inside a document.',
    ],
    syntaxTitle: 'Semantic Page Landmarks',
    syntaxCode: `<header>
  <h1>Site Title</h1>
  <nav><a href="#home">Home</a></nav>
</header>
<main>
  <article>
    <h2>Semantic HTML5</h2>
    <p>Meaningful tags help everyone.</p>
  </article>
  <aside>Related links</aside>
</main>
<footer>Copyright 2026</footer>`,
    syntaxNotes: [
      'Use only one visible <main> element per webpage.',
      '<article> is for standalone distributable content; <section> groups a thematic sub-part.',
      '<figure> + <figcaption> semantically binds an illustration or diagram to its caption.',
    ],
    examples: [
      {
        title: 'Semantic Article & Sidebar Layout',
        description: 'Clean article paired with an aside callout.',
        code: `<main style="font-family: sans-serif; display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
  <article style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px;">
    <h2>Why Semantics Matter</h2>
    <p>Screen readers announce landmarks automatically.</p>
  </article>
  <aside style="padding: 16px; background: #F4F6FA; border-radius: 8px;">
    <strong>Tip:</strong> Reserve &lt;div&gt; for styling wrappers only.
  </aside>
</main>`,
        explanation: 'Assistive tech immediately distinguishes primary article content from tangential <aside> notes.',
      },
      {
        title: 'Captioned Diagram with <figure>',
        description: 'Associate an SVG or image with a <figcaption>.',
        code: `<figure style="margin: 0; font-family: sans-serif;">
  <svg width="120" height="50" aria-label="Orange progress bar">
    <rect width="120" height="24" rx="6" fill="#E2E8F0"/>
    <rect width="90" height="24" rx="6" fill="#E34F26"/>
  </svg>
  <figcaption style="font-size: 13px; color: #475569;">Figure 1: Semantic HTML adoption progress</figcaption>
</figure>`,
        explanation: '<figcaption> is programmatically linked to the <figure> content.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; margin: 0; padding: 20px; background: #F4F6FA; color: #10243A;">
    <header style="background: #10243A; color: white; padding: 16px; border-radius: 10px; margin-bottom: 16px;">
      <h1 style="margin: 0; font-size: 20px;">Semantic News Portal</h1>
    </header>
    <main style="display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
      <article style="background: white; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <h2 style="margin-top: 0; color: #E34F26;">HTML5 Landmarks Explained</h2>
        <p>Using <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, and <code>&lt;footer&gt;</code> improves SEO and accessibility.</p>
      </article>
      <aside style="background: white; padding: 16px; border-radius: 10px; border: 1px solid #e2e8f0;">
        <h3 style="margin-top: 0;">Quick Note</h3>
        <p style="font-size: 14px; margin-bottom: 0;">Every page should have exactly one primary <code>&lt;main&gt;</code> landmark.</p>
      </aside>
    </main>
    <footer style="margin-top: 16px; font-size: 13px; color: #64748B;">Learn HTML School</footer>
  </body>
</html>`,
    editorExplanation:
      'Every major region—header, main, article, aside, and footer—uses a descriptive semantic tag instead of generic divs.',
    exercises: [
      {
        id: 'html-24-ex-1',
        title: 'Structure a Semantic Document',
        prompt: 'Create a page layout using <header>, <main> containing an <article> with a heading, and a <footer>.',
        starterCode: `<!-- Add header, main > article, and footer -->`,
        solutionCode: `<header>
  <h1>Tech Journal</h1>
</header>
<main>
  <article>
    <h2>Clean HTML5</h2>
    <p>Semantic markup keeps code readable.</p>
  </article>
</main>
<footer>
  <p>Published 2026</p>
</footer>`,
        hint: 'Place <article> inside <main>, preceded by <header> and followed by <footer>.',
        checks: [
          { selector: 'header', minCount: 1, message: 'Add a <header> element.' },
          { selector: 'main article h2', minCount: 1, message: 'Place an <article> with an <h2> inside <main>.' },
          { selector: 'footer', minCount: 1, message: 'Add a <footer> element.' },
        ],
        explanation: 'This three-part landmark structure forms the backbone of accessible HTML5 pages.',
      },
      {
        id: 'html-24-ex-2',
        title: 'Build a Figure with Caption',
        prompt: 'Create a <figure> element containing an <img> (with alt) and a <figcaption>.',
        starterCode: `<!-- Add figure, img, and figcaption -->`,
        solutionCode: `<figure>
  <img src="chart.png" alt="Monthly study hours">
  <figcaption>Weekly HTML practice progress</figcaption>
</figure>`,
        hint: 'Put both <img> and <figcaption> inside <figure>.',
        checks: [
          { selector: 'figure img[alt]', minCount: 1, message: 'Add an <img alt="..."> inside <figure>.' },
          { selector: 'figure figcaption', minCount: 1, message: 'Add a <figcaption> inside <figure>.' },
        ],
        explanation: '<figure> and <figcaption> group visual media and its caption semantically.',
      },
    ],
    quiz: [
      {
        id: 'html-24-q1',
        question: 'Which semantic tag wraps the dominant, unique content of a document?',
        options: ['<main>', '<section>', '<div>', '<aside>'],
        correctIndex: 0,
        explanation: '<main> identifies the primary content landmark unique to that page.',
      },
      {
        id: 'html-24-q2',
        question: 'Which tag is ideal for a self-contained blog post or forum entry?',
        options: ['<article>', '<aside>', '<nav>', '<footer>'],
        correctIndex: 0,
        explanation: '<article> represents independent, self-contained compositions.',
      },
      {
        id: 'html-24-q3',
        question: 'Which element pairs a caption directly with an image or diagram inside <figure>?',
        options: ['<figcaption>', '<caption>', '<legend>', '<summary>'],
        correctIndex: 0,
        explanation: '<figcaption> provides a semantic caption for a <figure>.',
      },
    ],
  },
  {
    number: 25,
    slug: 'html-navigation',
    title: 'HTML Navigation',
    level: 'Intermediate',
    topicCategory: 'Semantic HTML',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Creating semantic navigation landmarks with <nav>',
      'Why navigation menus commonly use <ul> and <li> lists of links',
      'Accessibility attributes like aria-label and aria-current="page"',
    ],
    introduction:
      'Navigation menus guide visitors across a site’s sections. Wrapping primary links in <nav> turns a group of anchors into a recognized landmark for keyboard and screen reader navigation.',
    detailedExplanation: [
      'By convention, navigation bars place <a> elements inside an unordered list (<ul> / <li>) inside <nav>. Screen readers announce the exact number of links in the menu before reading each one.',
      'When a page contains multiple <nav> regions (for example, a header menu and a footer menu), distinguish them with aria-label="Main navigation" and mark the current link with aria-current="page".',
    ],
    syntaxTitle: 'Accessible Navigation Bar Pattern',
    syntaxCode: `<nav aria-label="Primary navigation">
  <ul>
    <li><a href="/" aria-current="page">Home</a></li>
    <li><a href="/tutorials">Tutorials</a></li>
    <li><a href="/contact">Contact</a></li>
  </ul>
</nav>`,
    syntaxNotes: [
      'Reserve <nav> for major navigation blocks rather than every standalone link.',
      'aria-current="page" tells assistive tools which menu item matches the active page.',
      'Breadcrumb trails also use <nav aria-label="Breadcrumb"> with an <ol>.',
    ],
    examples: [
      {
        title: 'Horizontal Flex Navbar',
        description: 'Style a semantic <nav><ul> list into a crisp header bar.',
        code: `<nav aria-label="Site menu" style="background:#10243A; padding:12px 16px; border-radius:8px; font-family:sans-serif;">
  <ul style="list-style:none; margin:0; padding:0; display:flex; gap:18px;">
    <li><a href="#home" aria-current="page" style="color:#E34F26; font-weight:700; text-decoration:none;">Home</a></li>
    <li><a href="#html" style="color:#fff; text-decoration:none;">HTML5</a></li>
    <li><a href="#forms" style="color:#fff; text-decoration:none;">Forms</a></li>
  </ul>
</nav>`,
        explanation: 'Removing list bullets with CSS preserves semantic list structure while displaying items horizontally.',
      },
      {
        title: 'Breadcrumb Navigation Trail',
        description: 'Show hierarchical position using an ordered list inside <nav>.',
        code: `<nav aria-label="Breadcrumb" style="font-family:sans-serif; font-size:14px;">
  <ol style="list-style:none; display:flex; gap:8px; padding:0; margin:0;">
    <li><a href="#home">Home</a> /</li>
    <li><a href="#intermediate">Intermediate</a> /</li>
    <li aria-current="page"><strong>HTML Navigation</strong></li>
  </ol>
</nav>`,
        explanation: 'Breadcrumbs use <ol> because hierarchy order matters.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; margin: 0; padding: 24px; color: #10243A;">
    <nav aria-label="Primary" style="background: #10243A; padding: 14px 20px; border-radius: 10px;">
      <ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 20px;">
        <li><a href="#intro" aria-current="page" style="color: #F06529; font-weight: 700; text-decoration: none;">Home</a></li>
        <li><a href="#tutorials" style="color: white; text-decoration: none;">HTML Tutorials</a></li>
        <li><a href="#exercises" style="color: white; text-decoration: none;">Exercises</a></li>
        <li><a href="#quiz" style="color: white; text-decoration: none;">Quiz</a></li>
      </ul>
    </nav>
    <p style="margin-top: 16px;">Inspect the <code>aria-label</code> and <code>aria-current="page"</code> attributes in the markup above.</p>
  </body>
</html>`,
    editorExplanation:
      'The menu uses <nav aria-label="Primary"> around a clean <ul> of links with aria-current="page" on the active item.',
    exercises: [
      {
        id: 'html-25-ex-1',
        title: 'Create a Semantic Nav Menu',
        prompt: 'Build a <nav aria-label="Main"> containing a <ul> with three <li> items, each holding an <a> link.',
        starterCode: `<!-- Build semantic navigation bar -->`,
        solutionCode: `<nav aria-label="Main">
  <ul>
    <li><a href="#home">Home</a></li>
    <li><a href="#lessons">Lessons</a></li>
    <li><a href="#about">About</a></li>
  </ul>
</nav>`,
        hint: 'Nest <ul> -> 3 <li> -> <a> inside <nav aria-label="Main">.',
        checks: [
          { selector: 'nav[aria-label]', minCount: 1, message: 'Add a <nav> with an aria-label attribute.' },
          { selector: 'nav ul li a', minCount: 3, message: 'Include at least 3 <a> links inside <li> items.' },
        ],
        explanation: 'Combining <nav>, <ul>, and <a> creates an intuitive, screen-reader-friendly menu.',
      },
      {
        id: 'html-25-ex-2',
        title: 'Mark the Active Navigation Link',
        prompt: 'Create a <nav> with two links where the active link includes aria-current="page".',
        starterCode: `<nav>
  <!-- Add two links, one with aria-current="page" -->
</nav>`,
        solutionCode: `<nav>
  <a href="/home" aria-current="page">Home</a>
  <a href="/courses">Courses</a>
</nav>`,
        hint: 'Add aria-current="page" onto the active <a> element.',
        checks: [
          { selector: 'nav a', minCount: 2, message: 'Include at least 2 links inside <nav>.' },
          { selector: 'nav a[aria-current="page"]', minCount: 1, message: 'Add aria-current="page" to the active link.' },
        ],
        explanation: 'aria-current="page" signals which page is currently open.',
      },
    ],
    quiz: [
      {
        id: 'html-25-q1',
        question: 'Which HTML5 element semantically defines a major block of navigation links?',
        options: ['<nav>', '<menu>', '<links>', '<header>'],
        correctIndex: 0,
        explanation: '<nav> creates a dedicated navigation landmark.',
      },
      {
        id: 'html-25-q2',
        question: 'Which attribute identifies the currently active page inside a <nav> menu?',
        options: ['aria-current="page"', 'active="true"', 'selected="page"', 'current="yes"'],
        correctIndex: 0,
        explanation: 'aria-current="page" is the standard accessibility signal for the active page link.',
      },
      {
        id: 'html-25-q3',
        question: 'Should every single footer or inline link be wrapped in its own <nav>?',
        options: [
          'No, reserve <nav> for major blocks of navigation links',
          'Yes, every <a> tag must have its own <nav>',
          'Only external links use <nav>',
          'Only buttons go inside <nav>',
        ],
        correctIndex: 0,
        explanation: 'Too many <nav> landmarks clutter navigation menus for assistive technologies.',
      },
    ],
  },
  {
    number: 26,
    slug: 'html-audio',
    title: 'HTML Audio',
    level: 'Intermediate',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Embedding native audio players using the <audio> element',
      'Providing multiple codec fallbacks with <source>',
      'Essential attributes: controls, loop, muted, and preload',
    ],
    introduction:
      'HTML5 brought native sound playback to browsers via the <audio> element—eliminating legacy plugins and giving users built-in play, pause, scrub, and volume controls.',
    detailedExplanation: [
      'Adding the controls attribute displays the browser’s native audio player interface. Inside <audio>, multiple <source> children let you list formats such as MP3 and Ogg Vorbis so each browser plays the first format it supports.',
      'Fallback text placed after the <source> tags displays only if an ancient browser does not support <audio> at all.',
    ],
    syntaxTitle: 'HTML5 Audio Player Syntax',
    syntaxCode: `<audio controls preload="metadata">
  <source src="lesson-intro.mp3" type="audio/mpeg">
  <source src="lesson-intro.ogg" type="audio/ogg">
  Your browser does not support the audio element.
</audio>`,
    syntaxNotes: [
      'Always include controls unless you build custom JavaScript play/pause buttons.',
      'Avoid autoplay with sound—modern browsers block unmuted autoplay.',
      'Use preload="metadata" to fetch duration without downloading the entire file upfront.',
    ],
    examples: [
      {
        title: 'Synthesized Audio Demo + Native Player',
        description: 'Generate an in-memory WAV tone so the native <audio controls> player works right in the preview.',
        code: `<div style="font-family:sans-serif;">
  <audio id="demoAudio" controls></audio>
  <script>
    // Tiny silent/beep WAV data URI generated in JS
    const sampleRate = 8000, secs = 0.6, len = sampleRate * secs;
    const buf = new ArrayBuffer(44 + len);
    const v = new DataView(buf);
    const str = (o, s) => [...s].forEach((c,i)=>v.setUint8(o+i,c.charCodeAt(0)));
    str(0,'RIFF'); v.setUint32(4,36+len,true); str(8,'WAVEfmt ');
    v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
    v.setUint32(24,sampleRate,true); v.setUint32(28,sampleRate,true);
    v.setUint16(32,1,true); v.setUint16(34,8,true); str(36,'data'); v.setUint32(40,len,true);
    for (let i=0; i<len; i++) v.setUint8(44+i, 128 + 40 * Math.sin(2*Math.PI*440*i/sampleRate));
    document.getElementById('demoAudio').src = URL.createObjectURL(new Blob([buf], {type:'audio/wav'}));
  </script>
</div>`,
        explanation: 'This creates a real playable 440Hz tone inside the standard HTML5 <audio controls> bar.',
      },
      {
        title: 'Looping Muted Audio Element',
        description: 'Combine boolean attributes controls, loop, and muted.',
        code: `<audio controls loop muted>
  <source src="ambient-study.mp3" type="audio/mpeg">
  Audio fallback message.
</audio>`,
        explanation: 'Boolean attributes require only their name to enable the behavior.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Audio Player</h2>
    <p>Click play below to hear a synthesized A4 (440Hz) test tone in the native player:</p>
    <audio id="player" controls preload="metadata" style="width: 100%; max-width: 380px;">
      Your browser does not support HTML5 audio.
    </audio>
    <script>
      const sr = 8000, n = 4000, b = new ArrayBuffer(44 + n), d = new DataView(b);
      const w = (o, s) => [...s].forEach((c, i) => d.setUint8(o + i, c.charCodeAt(0)));
      w(0,'RIFF'); d.setUint32(4,36+n,true); w(8,'WAVEfmt '); d.setUint32(16,16,true);
      d.setUint16(20,1,true); d.setUint16(22,1,true); d.setUint32(24,sr,true);
      d.setUint32(28,sr,true); d.setUint16(32,1,true); d.setUint16(34,8,true);
      w(36,'data'); d.setUint32(40,n,true);
      for (let i=0; i<n; i++) d.setUint8(44+i, 128 + 35 * Math.sin(2 * Math.PI * 440 * i / sr));
      document.getElementById('player').src = URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
    </script>
  </body>
</html>`,
    editorExplanation:
      'The native <audio controls> element renders full browser controls backed by a dynamically generated WAV audio Blob.',
    exercises: [
      {
        id: 'html-26-ex-1',
        title: 'Embed Audio with Controls and Source',
        prompt: 'Write an <audio controls> element containing a <source src="podcast.mp3" type="audio/mpeg"> and fallback text.',
        starterCode: `<!-- Add audio element with controls and source -->`,
        solutionCode: `<audio controls>
  <source src="podcast.mp3" type="audio/mpeg">
  Your browser does not support the audio element.
</audio>`,
        hint: 'Place <source src="podcast.mp3" type="audio/mpeg"> inside <audio controls>...</audio>.',
        checks: [
          { selector: 'audio[controls]', minCount: 1, message: 'Add <audio controls>.' },
          { selector: 'audio source[src="podcast.mp3"][type="audio/mpeg"]', minCount: 1, message: 'Add <source src="podcast.mp3" type="audio/mpeg"> inside <audio>.' },
        ],
        explanation: 'Multiple <source> elements allow cross-browser codec fallbacks.',
      },
      {
        id: 'html-26-ex-2',
        title: 'Configure Loop and Muted Audio',
        prompt: 'Create an <audio> element with controls, loop, muted, and at least two <source> children.',
        starterCode: `<audio controls>
  <!-- Add loop, muted, and two sources -->
</audio>`,
        solutionCode: `<audio controls loop muted>
  <source src="track.mp3" type="audio/mpeg">
  <source src="track.ogg" type="audio/ogg">
</audio>`,
        hint: 'Add loop and muted to <audio controls> and place two <source> elements inside.',
        checks: [
          { selector: 'audio[controls][loop][muted]', minCount: 1, message: 'Include controls, loop, and muted on <audio>.' },
          { selector: 'audio source', minCount: 2, message: 'Include at least 2 <source> children.' },
        ],
        explanation: 'Browsers pick the first <source> codec they are able to decode.',
      },
    ],
    quiz: [
      {
        id: 'html-26-q1',
        question: 'Which attribute displays the built-in play, pause, and volume bar on <audio>?',
        options: ['controls', 'player', 'ui', 'buttons'],
        correctIndex: 0,
        explanation: 'Without the controls attribute, an <audio> element is invisible by default.',
      },
      {
        id: 'html-26-q2',
        question: 'Why include multiple <source> elements inside <audio>?',
        options: [
          'To provide fallback audio formats for different browsers',
          'To play two songs simultaneously',
          'To double the audio volume',
          'To create a playlist automatically',
        ],
        correctIndex: 0,
        explanation: 'Browsers evaluate <source> tags top-to-bottom and play the first supported MIME type.',
      },
      {
        id: 'html-26-q3',
        question: 'What is the correct MIME type for an MP3 <source>?',
        options: ['audio/mpeg', 'audio/mp3-file', 'sound/mp3', 'video/mp3'],
        correctIndex: 0,
        explanation: 'MP3 files use the standard MIME type audio/mpeg.',
      },
    ],
  },
  {
    number: 27,
    slug: 'html-video',
    title: 'HTML Video',
    level: 'Intermediate',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Embedding native video with <video>, controls, width, height, and poster',
      'Using <source> tags for MP4 and WebM formats',
      'Adding captions and subtitles with the <track> element',
    ],
    introduction:
      'The HTML5 <video> element lets you embed video directly inside webpages with native playback controls, thumbnail posters, and accessible caption tracks.',
    detailedExplanation: [
      'Pair <video controls poster="thumb.jpg"> with <source> elements for MP4 (video/mp4) and WebM (video/webm) so browsers select the optimal stream.',
      'To make video content accessible to deaf or hard-of-hearing viewers—and searchable by engines—add a <track kind="captions" src="captions.vtt" srclang="en" label="English"> inside <video>.',
    ],
    syntaxTitle: 'Accessible HTML5 Video Markup',
    syntaxCode: `<video controls width="640" poster="preview.jpg">
  <source src="intro.mp4" type="video/mp4">
  <source src="intro.webm" type="video/webm">
  <track kind="captions" src="subtitles_en.vtt" srclang="en" label="English" default>
  Your browser does not support HTML5 video.
</video>`,
    syntaxNotes: [
      'poster shows a preview image before the user clicks Play.',
      'autoplay generally requires muted to be honored by modern browsers.',
      '<track kind="captions"> loads WebVTT (.vtt) text cues synchronized with timestamps.',
    ],
    examples: [
      {
        title: 'Responsive Video Container',
        description: 'Ensure video scales smoothly inside narrow screens.',
        code: `<video controls poster="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='225'><rect width='400' height='225' fill='%2310243A'/><text x='50%' y='50%' fill='%23FFFFFF' font-family='sans-serif' font-size='20' text-anchor='middle'>HTML5 Video Poster</text></svg>" style="max-width:100%; border-radius:10px;">
  <source src="lesson.mp4" type="video/mp4">
</video>`,
        explanation: 'The SVG data URI demonstrates how the poster image renders prior to playback.',
      },
      {
        title: 'Auto-playing Background Video Pattern',
        description: 'Background loops combine autoplay, muted, loop, and playsinline.',
        code: `<video autoplay muted loop playsinline width="320">
  <source src="hero-bg.mp4" type="video/mp4">
</video>`,
        explanation: 'playsinline prevents iOS Safari from forcing fullscreen takeover.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML5 Video &amp; Poster Preview</h2>
    <video
      controls
      width="420"
      poster="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='420' height='236'><rect width='420' height='236' fill='%2310243A'/><circle cx='210' cy='118' r='34' fill='%23E34F26'/><polygon points='200,102 200,134 228,118' fill='white'/><text x='210' y='184' fill='%23CBD5E1' font-family='sans-serif' font-size='14' text-anchor='middle'>HTML5 Video Poster Preview</text></svg>"
      style="max-width: 100%; border-radius: 10px; border: 1px solid #cbd5e1;"
    >
      <source src="sample-lesson.mp4" type="video/mp4">
      <track kind="captions" src="captions.vtt" srclang="en" label="English" default>
      Your browser does not support HTML5 video.
    </video>
  </body>
</html>`,
    editorExplanation:
      'The poster attribute displays a custom SVG thumbnail over the <video> frame, accompanied by native controls and an English WebVTT <track>.',
    exercises: [
      {
        id: 'html-27-ex-1',
        title: 'Create a Video Element with Poster',
        prompt: 'Write a <video controls poster="thumb.jpg"> containing a <source src="clip.mp4" type="video/mp4">.',
        starterCode: `<!-- Add video element with controls, poster, and source -->`,
        solutionCode: `<video controls width="480" poster="thumb.jpg">
  <source src="clip.mp4" type="video/mp4">
</video>`,
        hint: 'Set controls and poster="thumb.jpg" on <video>, then nest <source>.',
        checks: [
          { selector: 'video[controls][poster="thumb.jpg"]', minCount: 1, message: 'Add <video controls poster="thumb.jpg">.' },
          { selector: 'video source[src="clip.mp4"][type="video/mp4"]', minCount: 1, message: 'Include <source src="clip.mp4" type="video/mp4">.' },
        ],
        explanation: 'poster displays a still preview image until the user starts playback.',
      },
      {
        id: 'html-27-ex-2',
        title: 'Add Accessibility Captions Track',
        prompt: 'Create a <video controls> with one <source> and a <track kind="captions" srclang="en"> element.',
        starterCode: `<video controls>
  <source src="demo.mp4" type="video/mp4">
  <!-- Add captions track -->
</video>`,
        solutionCode: `<video controls>
  <source src="demo.mp4" type="video/mp4">
  <track kind="captions" src="demo_en.vtt" srclang="en" label="English">
</video>`,
        hint: 'Insert <track kind="captions" src="demo_en.vtt" srclang="en" label="English"> inside <video>.',
        checks: [
          { selector: 'video track[kind="captions"][srclang="en"]', minCount: 1, message: 'Add <track kind="captions" srclang="en"> inside <video>.' },
        ],
        explanation: 'The <track> element supplies timed captions in WebVTT format for accessible playback.',
      },
    ],
    quiz: [
      {
        id: 'html-27-q1',
        question: 'Which attribute sets a preview thumbnail image before a <video> plays?',
        options: ['poster', 'cover', 'thumbnail', 'alt'],
        correctIndex: 0,
        explanation: 'The poster attribute specifies the URL of an image displayed while the video is idle.',
      },
      {
        id: 'html-27-q2',
        question: 'Which element attaches WebVTT subtitles or captions to a <video>?',
        options: ['<track>', '<caption >', '<subtitles>', '<text>'],
        correctIndex: 0,
        explanation: '<track kind="captions" src="..."> attaches synchronized text tracks.',
      },
      {
        id: 'html-27-q3',
        question: 'Which attribute pair is typically required for silent looping background video autoplay?',
        options: ['autoplay and muted', 'controls and poster', 'preload and src', 'title and alt'],
        correctIndex: 0,
        explanation: 'Browsers permit autoplay automatically only when muted is also present.',
      },
    ],
  },
  {
    number: 28,
    slug: 'html-iframes',
    title: 'HTML Iframes',
    level: 'Intermediate',
    topicCategory: 'Media & Graphics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Embedding an HTML document inside another page using <iframe>',
      'Accessibility requirement: always give iframes a descriptive title',
      'Restricting embedded pages safely with sandbox and loading="lazy"',
    ],
    introduction:
      'An <iframe> (inline frame) embeds another HTML page inside a rectangular viewport on your webpage—ideal for maps, interactive sandboxes, and embedded widgets.',
    detailedExplanation: [
      'Every <iframe> should include a meaningful title attribute so screen reader users know what is inside the frame before entering it.',
      'To protect your main site from untrusted third-party scripts, add the sandbox attribute (optionally allowing specific capabilities like allow-scripts) and use loading="lazy" to defer off-screen frames.',
    ],
    syntaxTitle: 'Accessible Sandboxed Iframe',
    syntaxCode: `<iframe
  src="https://example.org/embed"
  title="Interactive Map Preview"
  width="600"
  height="320"
  loading="lazy"
  sandbox="allow-scripts">
</iframe>`,
    syntaxNotes: [
      'title is essential for screen reader accessibility.',
      'srcdoc lets you pass inline HTML directly into an iframe without an external URL.',
      'Empty sandbox="" applies maximum security restrictions.',
    ],
    examples: [
      {
        title: 'Inline Document Using srcdoc',
        description: 'Render standalone mini-HTML inside an iframe via srcdoc.',
        code: `<iframe
  title="Mini HTML Card"
  width="100%"
  height="130"
  sandbox=""
  style="border: 1px solid #cbd5e1; border-radius: 8px;"
  srcdoc="<body style='font-family:sans-serif;padding:16px;background:#F4F6FA;'><h3 style='margin:0;color:#E34F26;'>Inside srcdoc Iframe</h3><p>Isolated HTML document.</p></body>">
</iframe>`,
        explanation: 'srcdoc renders inline HTML inside a sandboxed frame—just like our live editor preview!',
      },
      {
        title: 'Lazy-Loaded External Frame',
        description: 'Defer loading below-the-fold frames until scrolled near.',
        code: `<iframe
  src="about:blank"
  title="Deferred documentation frame"
  loading="lazy"
  width="400"
  height="120">
</iframe>`,
        explanation: 'loading="lazy" improves initial page load speed.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">Sandboxed Inline Frame Demo</h2>
    <iframe
      title="Student Mini Preview"
      width="100%"
      height="160"
      sandbox=""
      style="border: 2px solid #10243A; border-radius: 10px;"
      srcdoc="<body style='font-family:sans-serif;margin:0;padding:20px;background:#10243A;color:white;'><h3 style='margin-top:0;color:#F06529;'>Sandboxed Child Page</h3><p>Scripts and popups are blocked by sandbox=&quot;&quot;.</p></body>"
    ></iframe>
  </body>
</html>`,
    editorExplanation:
      'The parent page renders an isolated child document inside an <iframe> using srcdoc and strict sandbox="" isolation.',
    exercises: [
      {
        id: 'html-28-ex-1',
        title: 'Create a Titled Iframe',
        prompt: 'Add an <iframe> with src="widget.html", a descriptive title, width="500", and height="300".',
        starterCode: `<!-- Add titled iframe -->`,
        solutionCode: `<iframe src="widget.html" title="Weather Widget" width="500" height="300"></iframe>`,
        hint: 'Ensure src="widget.html", title, width="500", and height="300" are present.',
        checks: [
          { selector: 'iframe[src="widget.html"][width="500"][height="300"]', minCount: 1, message: 'Set src="widget.html", width="500", and height="300".' },
          { selector: 'iframe[title]', attr: { name: 'title', nonEmpty: true }, message: 'Include a non-empty title attribute for accessibility.' },
        ],
        explanation: 'Screen readers announce the iframe title so users can choose whether to navigate inside.',
      },
      {
        id: 'html-28-ex-2',
        title: 'Add a Sandboxed Srcdoc Frame',
        prompt: 'Write an <iframe> with title, sandbox="", and a srcdoc attribute containing an <h1>.',
        starterCode: `<!-- Add sandboxed srcdoc iframe -->`,
        solutionCode: `<iframe title="Inline Demo" sandbox="" srcdoc="<h1>Hello Frame</h1>"></iframe>`,
        hint: 'Use sandbox="" and srcdoc="<h1>Hello Frame</h1>" on your <iframe>.',
        checks: [
          { selector: 'iframe[title][sandbox][srcdoc]', minCount: 1, message: 'Include title, sandbox, and srcdoc on <iframe>.' },
        ],
        explanation: 'sandbox="" enforces strict isolation on inline srcdoc content.',
      },
    ],
    quiz: [
      {
        id: 'html-28-q1',
        question: 'Which attribute is critical for screen reader accessibility on every <iframe>?',
        options: ['title', 'alt', 'caption', 'placeholder'],
        correctIndex: 0,
        explanation: 'Screen readers rely on the iframe title attribute to describe the embedded frame.',
      },
      {
        id: 'html-28-q2',
        question: 'What does adding sandbox="" to an <iframe> accomplish?',
        options: [
          'Enables extra security restrictions blocking scripts, forms, and popups',
          'Adds a rounded CSS border',
          'Speeds up CSS animations',
          'Allows cross-site cookie tracking',
        ],
        correctIndex: 0,
        explanation: 'sandbox restricts potentially dangerous behaviors inside embedded frames.',
      },
      {
        id: 'html-28-q3',
        question: 'Which attribute embeds inline HTML markup directly inside an <iframe> without an external URL?',
        options: ['srcdoc', 'inline', 'html', 'content'],
        correctIndex: 0,
        explanation: 'srcdoc accepts an HTML string that renders directly inside the iframe.',
      },
    ],
  },
  {
    number: 29,
    slug: 'html-file-paths',
    title: 'HTML File Paths',
    level: 'Intermediate',
    topicCategory: 'HTML Basics',
    estimatedMinutes: 11,
    whatYouWillLearn: [
      'Absolute URLs vs relative file paths in HTML',
      'Navigating folders with ./ (current) and ../ (parent)',
      'Why relative paths prevent broken assets on subpath deployments like GitHub Pages',
    ],
    introduction:
      'File paths tell HTML attributes like src and href where to locate images, stylesheets, scripts, and other pages. Mastering relative paths ensures your site works identically locally and when deployed inside a subfolder.',
    detailedExplanation: [
      'An absolute path includes the full protocol and domain (https://example.com/images/logo.png). A relative path points to a file relative to the current HTML page—for example, images/logo.png or ./images/logo.png.',
      'Use ../ to step up one folder level. Avoid leading root slashes like /images/logo.png if your website is hosted in a repository subfolder such as /learn-python-school/, because a leading slash jumps all the way to the domain root.',
    ],
    syntaxTitle: 'Relative vs Root-Relative vs Absolute Paths',
    syntaxCode: `<!-- Same directory -->
<img src="banner.png" alt="Same folder">

<!-- Child subdirectory -->
<img src="assets/logo.png" alt="Subfolder">

<!-- Parent directory -->
<a href="../index.html">Back to Parent Folder</a>

<!-- Absolute URL -->
<a href="https://developer.mozilla.org/">MDN Docs</a>`,
    syntaxNotes: [
      './ refers to the current directory.',
      '../ moves up one directory level.',
      'Relative paths (assets/logo.png) work cleanly across subfolders like GitHub Pages.',
    ],
    examples: [
      {
        title: 'Multi-Folder Project Tree Links',
        description: 'Link between pages inside a nested site structure.',
        code: `<nav style="font-family: monospace; line-height: 1.8;">
  <div>Current page: /lessons/html/paths.html</div>
  <div>• <a href="images.html">Sibling: images.html</a></div>
  <div>• <a href="../index.html">Parent index: ../index.html</a></div>
  <div>• <a href="./assets/diagram.svg">Subfolder: ./assets/diagram.svg</a></div>
</nav>`,
        explanation: 'Each relative link resolves cleanly from the current directory.',
      },
      {
        title: 'Subpath-Safe Relative Asset Path',
        description: 'Compare leading-slash vs relative asset references.',
        code: `<ul>
  <li>Subpath-safe: <code>&lt;img src="./images/shield.svg" alt="HTML5"&gt;</code></li>
  <li>External absolute: <code>&lt;a href="https://w3.org"&gt;W3C&lt;/a&gt;</code></li>
</ul>`,
        explanation: 'Using ./images/shield.svg preserves any base subpath prefix automatically.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; padding: 24px; color: #10243A;">
    <h2 style="margin-top:0;">HTML File Path Resolver</h2>
    <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
      <thead>
        <tr style="background:#10243A; color:white; text-align:left;">
          <th style="padding:10px;">Path Syntax</th>
          <th style="padding:10px;">Meaning</th>
        </tr>
      </thead>
      <tbody>
        <tr><td style="padding:10px; border:1px solid #cbd5e1;"><code>photo.jpg</code></td><td style="padding:10px; border:1px solid #cbd5e1;">In the current folder</td></tr>
        <tr><td style="padding:10px; border:1px solid #cbd5e1;"><code>images/photo.jpg</code></td><td style="padding:10px; border:1px solid #cbd5e1;">Inside child <code>images</code> folder</td></tr>
        <tr><td style="padding:10px; border:1px solid #cbd5e1;"><code>../photo.jpg</code></td><td style="padding:10px; border:1px solid #cbd5e1;">One level up in parent folder</td></tr>
        <tr><td style="padding:10px; border:1px solid #cbd5e1;"><code>https://...</code></td><td style="padding:10px; border:1px solid #cbd5e1;">Full absolute external URL</td></tr>
      </tbody>
    </table>
  </body>
</html>`,
    editorExplanation:
      'Review the four standard HTML path forms in the comparison table—relative paths are portable across local folders and hosted subdirectories.',
    exercises: [
      {
        id: 'html-29-ex-1',
        title: 'Link to a Parent and Subfolder File',
        prompt: 'Create one link pointing to "../index.html" and one image pointing to "images/hero.png" (with alt).',
        starterCode: `<!-- Add parent link and subfolder image -->`,
        solutionCode: `<a href="../index.html">Back Home</a>
<img src="images/hero.png" alt="Course banner">`,
        hint: 'Use href="../index.html" on <a> and src="images/hero.png" on <img>.',
        checks: [
          { selector: 'a[href="../index.html"]', minCount: 1, message: 'Add <a href="../index.html">.' },
          { selector: 'img[src="images/hero.png"][alt]', minCount: 1, message: 'Add <img src="images/hero.png" alt="...">.' },
        ],
        explanation: '../ steps up one folder while images/... enters a child folder.',
      },
      {
        id: 'html-29-ex-2',
        title: 'Use Current-Folder Relative Path',
        prompt: 'Add a stylesheet <link rel="stylesheet" href="./styles.css"> and an absolute external link starting with "https://".',
        starterCode: `<!-- Add relative link tag and https anchor -->`,
        solutionCode: `<link rel="stylesheet" href="./styles.css">
<a href="https://developer.mozilla.org">MDN Reference</a>`,
        hint: 'Use href="./styles.css" on <link> and an https:// URL on <a>.',
        checks: [
          { selector: 'link[rel="stylesheet"][href="./styles.css"]', minCount: 1, message: 'Add <link rel="stylesheet" href="./styles.css">.' },
          { selector: 'a[href^="https://"]', minCount: 1, message: 'Add an <a> whose href starts with https://.' },
        ],
        explanation: './ explicitly references the current directory; https:// indicates an absolute URL.',
      },
    ],
    quiz: [
      {
        id: 'html-29-q1',
        question: 'What does ../ mean at the start of a relative HTML path?',
        options: [
          'Move up one directory to the parent folder',
          'Jump to the website domain root',
          'Open the link in a new tab',
          'Load the file over HTTPS',
        ],
        correctIndex: 0,
        explanation: '../ navigates upward one level in the folder hierarchy.',
      },
      {
        id: 'html-29-q2',
        question: 'Which path stays safe when a site is hosted under a subpath like /learn-python-school/?',
        options: [
          'Relative path: ./assets/logo.png',
          'Root-relative path: /assets/logo.png',
          'Local disk path: C:\\site\\logo.png',
          'Empty src=""',
        ],
        correctIndex: 0,
        explanation: 'Relative paths resolve against the active base URL rather than stripping the repository subpath.',
      },
      {
        id: 'html-29-q3',
        question: 'Where does <img src="icons/star.svg"> look for star.svg?',
        options: [
          'Inside an icons subfolder in the current folder',
          'One folder above the current folder',
          'On an external CDN server',
          'Inside the <head> element',
        ],
        correctIndex: 0,
        explanation: 'A path starting with a folder name descends into that child subdirectory.',
      },
    ],
  },
  {
    number: 30,
    slug: 'html-layout',
    title: 'HTML Layout',
    level: 'Intermediate',
    topicCategory: 'Semantic HTML',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Classic semantic page regions: header, nav, main, sidebar, footer',
      'Why tables must NEVER be used for visual page layouts',
      'Combining semantic HTML structure with CSS Flexbox and CSS Grid',
    ],
    introduction:
      'Modern HTML layouts pair semantic landmarks with CSS Flexbox and CSS Grid. Keeping layout concerns in CSS while keeping structural meaning in HTML produces maintainable, responsive pages.',
    detailedExplanation: [
      'Years ago, developers abused <table> tags to position columns and banners. That practice breaks responsive scaling and confuses screen readers. Today, HTML declares semantic landmarks (<header>, <main>, <aside>, <footer>) and CSS arranges them.',
      'CSS Grid excels at two-dimensional page shells (header, sidebar, main content, footer), while Flexbox handles one-dimensional rows like navbars and button groups.',
    ],
    syntaxTitle: 'Semantic Layout + CSS Grid Shell',
    syntaxCode: `<div style="display: grid; grid-template-columns: 3fr 1fr; gap: 16px;">
  <header style="grid-column: 1 / -1;">Header</header>
  <main>Primary Content</main>
  <aside>Sidebar</aside>
  <footer style="grid-column: 1 / -1;">Footer</footer>
</div>`,
    syntaxNotes: [
      'Use CSS Grid or Flexbox for layouts; reserve <table> strictly for tabular data.',
      'grid-column: 1 / -1 spans an item across all grid columns.',
      'Keep DOM order logical so keyboard Tab navigation flows naturally.',
    ],
    examples: [
      {
        title: '75% Content / 25% Sidebar Layout',
        description: 'A classic documentation layout matching Learn HTML School.',
        code: `<div style="font-family:sans-serif; display:grid; grid-template-columns: 3fr 1fr; gap:14px;">
  <main style="background:#fff; padding:16px; border:1px solid #cbd5e1; border-radius:8px;">
    <h2 style="margin-top:0;">Main Lesson</h2>
    <p>75% width primary workspace.</p>
  </main>
  <aside style="background:#F4F6FA; padding:16px; border:1px solid #cbd5e1; border-radius:8px;">
    <strong>Sidebar (25%)</strong>
    <p style="font-size:13px;">Chapter links here.</p>
  </aside>
</div>`,
        explanation: '3fr and 1fr divide available horizontal space into 75% and 25%.',
      },
      {
        title: 'Card Grid with Flexbox/Grid',
        description: 'Arrange three equal-height cards cleanly.',
        code: `<section style="display:grid; grid-template-columns: repeat(3, 1fr); gap:12px; font-family:sans-serif;">
  <article style="padding:12px; border:1px solid #cbd5e1; border-radius:8px;">Beginner</article>
  <article style="padding:12px; border:1px solid #cbd5e1; border-radius:8px;">Intermediate</article>
  <article style="padding:12px; border:1px solid #cbd5e1; border-radius:8px;">Advanced</article>
</section>`,
        explanation: 'repeat(3, 1fr) creates three balanced columns.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <body style="font-family: system-ui, sans-serif; margin: 0; padding: 16px; background: #F4F6FA; color: #10243A;">
    <div style="display: grid; grid-template-columns: 3fr 1fr; gap: 14px;">
      <header style="grid-column: 1 / -1; background: #10243A; color: white; padding: 14px 18px; border-radius: 8px;">
        <strong>Site Header &amp; Navigation</strong>
      </header>
      <main style="background: white; padding: 18px; border-radius: 8px; border: 1px solid #cbd5e1;">
        <h2 style="margin-top: 0; color: #E34F26;">Main Content Area (75%)</h2>
        <p>Semantic landmarks combined with CSS Grid give clean, maintainable structure.</p>
      </main>
      <aside style="background: white; padding: 18px; border-radius: 8px; border: 1px solid #cbd5e1;">
        <h3 style="margin-top: 0;">Sidebar (25%)</h3>
        <ul style="padding-left: 18px; margin-bottom: 0;">
          <li>Chapter 1</li>
          <li>Chapter 2</li>
          <li>Chapter 3</li>
        </ul>
      </aside>
      <footer style="grid-column: 1 / -1; background: #e2e8f0; padding: 12px 18px; border-radius: 8px; font-size: 13px;">
        Footer Region
      </footer>
    </div>
  </body>
</html>`,
    editorExplanation:
      'CSS Grid positions the <header> and <footer> across both columns while placing <main> and <aside> side by side in a 3:1 ratio.',
    exercises: [
      {
        id: 'html-30-ex-1',
        title: 'Build a Semantic Two-Column Shell',
        prompt: 'Create a page with <header>, <main>, <aside>, and <footer> elements.',
        starterCode: `<!-- Create header, main, aside, and footer -->`,
        solutionCode: `<header><h1>Docs</h1></header>
<main><h2>Topic</h2><p>Content</p></main>
<aside><h3>Chapters</h3></aside>
<footer><p>Learn HTML School</p></footer>`,
        hint: 'Include all four semantic tags: <header>, <main>, <aside>, <footer>.',
        checks: [
          { selector: 'header', minCount: 1, message: 'Add a <header>.' },
          { selector: 'main', minCount: 1, message: 'Add a <main>.' },
          { selector: 'aside', minCount: 1, message: 'Add an <aside>.' },
          { selector: 'footer', minCount: 1, message: 'Add a <footer>.' },
        ],
        explanation: 'These four semantic tags define the standard documentation shell.',
      },
      {
        id: 'html-30-ex-2',
        title: 'Create a Three-Card Section Grid',
        prompt: 'Inside a <section>, create three <article> cards, each containing an <h3>.',
        starterCode: `<section>
  <!-- Add 3 article cards with h3 headings -->
</section>`,
        solutionCode: `<section style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
  <article><h3>Track 1</h3></article>
  <article><h3>Track 2</h3></article>
  <article><h3>Track 3</h3></article>
</section>`,
        hint: 'Put 3 <article> elements inside <section>, each with an <h3>.',
        checks: [
          { selector: 'section article', minCount: 3, message: 'Include 3 <article> elements inside <section>.' },
          { selector: 'section article h3', minCount: 3, message: 'Include an <h3> inside each <article>.' },
        ],
        explanation: 'Grouping repeated <article> cards inside a CSS Grid <section> keeps layouts clean and responsive.',
      },
    ],
    quiz: [
      {
        id: 'html-30-q1',
        question: 'Which HTML element should NEVER be used for modern full-page visual layouts?',
        options: ['<table>', '<main>', '<section>', '<aside>'],
        correctIndex: 0,
        explanation: '<table> is strictly for tabular data; use CSS Grid or Flexbox with semantic tags for layout.',
      },
      {
        id: 'html-30-q2',
        question: 'Which semantic tag holds complementary sidebar content next to <main>?',
        options: ['<aside>', '<sidebar>', '<right>', '<extra>'],
        correctIndex: 0,
        explanation: '<aside> marks up sidebars, callouts, and related content.',
      },
      {
        id: 'html-30-q3',
        question: 'Why does logical HTML source order matter even when using CSS Grid?',
        options: [
          'Keyboard Tab navigation and screen readers follow the HTML DOM order',
          'Browsers refuse to render Grid without alphabetical tags',
          'Images do not load unless inside <footer>',
          'CSS Grid ignores media queries',
        ],
        correctIndex: 0,
        explanation: 'Screen readers and Tab order follow the HTML document flow.',
      },
    ],
  },
  {
    number: 31,
    slug: 'responsive-html-concepts',
    title: 'Responsive HTML Concepts',
    level: 'Intermediate',
    topicCategory: 'Semantic HTML',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Configuring the mandatory HTML viewport meta tag for mobile devices',
      'Fluid media sizing and responsive images with <picture> and srcset',
      'Mobile-first structural thinking in HTML5',
    ],
    introduction:
      'Over half of web traffic arrives on phones and tablets. Responsive web design begins directly in HTML with the viewport meta tag, fluid containers, and responsive image elements.',
    detailedExplanation: [
      'Without <meta name="viewport" content="width=device-width, initial-scale=1.0">, mobile browsers pretend your site is 980px wide and zoom it out into tiny unreadable text.',
      'Beyond viewport setup, HTML provides <picture> and the srcset / sizes attributes on <img> so phones do not waste bandwidth downloading giant desktop banners.',
    ],
    syntaxTitle: 'Viewport Meta and Responsive Picture',
    syntaxCode: `<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<picture>
  <source media="(min-width: 768px)" srcset="desktop-wide.jpg">
  <img src="mobile-compact.jpg" alt="Responsive course showcase" style="max-width: 100%; height: auto;">
</picture>`,
    syntaxNotes: [
      'Always include width=device-width, initial-scale=1.0 inside <head>.',
      'Avoid user-scalable=no because disabling zoom breaks accessibility.',
      'max-width: 100%; height: auto prevents images from overflowing small screens.',
    ],
    examples: [
      {
        title: 'Responsive Auto-Fit Card Grid',
        description: 'Cards automatically reflow from 1 column on mobile to multi-column on desktop.',
        code: `<div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap:12px; font-family:sans-serif;">
  <div style="padding:14px; background:#10243A; color:white; border-radius:8px;">Card A</div>
  <div style="padding:14px; background:#E34F26; color:white; border-radius:8px;">Card B</div>
  <div style="padding:14px; background:#0878E8; color:white; border-radius:8px;">Card C</div>
</div>`,
        explanation: 'repeat(auto-fit, minmax(150px, 1fr)) adapts columns to any viewport width.',
      },
      {
        title: 'Responsive <picture> Art Direction',
        description: 'Serve distinct images based on media breakpoints.',
        code: `<picture>
  <source media="(min-width: 650px)" srcset="banner-large.png">
  <img src="banner-small.png" alt="HTML5 responsive banner" style="max-width:100%; height:auto;">
</picture>`,
        explanation: 'The browser picks the first matching <source> or falls back to the inner <img>.',
      },
    ],
    starterCode: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Responsive HTML Demo</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 20px; color: #10243A;">
    <h2 style="margin-top:0;">Responsive Auto-Fit Layout</h2>
    <p>Resize the editor window or toggle fullscreen to watch the cards wrap automatically:</p>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px;">
      <section style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; background: #F4F6FA;">
        <strong>Mobile Ready</strong>
        <p style="font-size: 13px; margin-bottom: 0;">Viewport meta scales 1:1.</p>
      </section>
      <section style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; background: #F4F6FA;">
        <strong>Fluid Grid</strong>
        <p style="font-size: 13px; margin-bottom: 0;">Zero horizontal scrollbars.</p>
      </section>
      <section style="padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; background: #F4F6FA;">
        <strong>Flexible Media</strong>
        <p style="font-size: 13px; margin-bottom: 0;"><code>max-width: 100%</code> keeps assets inside.</p>
      </section>
    </div>
  </body>
</html>`,
    editorExplanation:
      'The <meta name="viewport"> tag establishes proper mobile scaling while repeat(auto-fit, minmax(...)) automatically adjusts columns.',
    exercises: [
      {
        id: 'html-31-ex-1',
        title: 'Add the Viewport Meta Tag',
        prompt: 'Write a document <head> containing <meta name="viewport" content="width=device-width, initial-scale=1.0"> and a <body> heading.',
        starterCode: `<!DOCTYPE html>
<html>
  <head>
    <!-- Add viewport meta tag -->
  </head>
  <body>
    <h1>Responsive Site</h1>
  </body>
</html>`,
        solutionCode: `<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body>
    <h1>Responsive Site</h1>
  </body>
</html>`,
        hint: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> inside <head>.',
        checks: [
          { selector: 'head meta[name="viewport"]', attr: { name: 'content', nonEmpty: true }, message: 'Add <meta name="viewport" content="width=device-width, initial-scale=1.0"> inside <head>.' },
          { selector: 'body h1', minCount: 1, message: 'Keep an <h1> inside <body>.' },
        ],
        explanation: 'The viewport meta tag tells mobile browsers to match the CSS width to the device screen width.',
      },
      {
        id: 'html-31-ex-2',
        title: 'Build a Responsive Picture Element',
        prompt: 'Create a <picture> element with at least one <source media="..."> and a fallback <img alt="...">.',
        starterCode: `<!-- Create responsive picture element -->`,
        solutionCode: `<picture>
  <source media="(min-width: 768px)" srcset="wide.jpg">
  <img src="narrow.jpg" alt="Responsive hero artwork">
</picture>`,
        hint: 'Nest <source media="(min-width: 768px)" srcset="..."> and <img src="..." alt="..."> inside <picture>.',
        checks: [
          { selector: 'picture source[media][srcset]', minCount: 1, message: 'Add a <source> with media and srcset inside <picture>.' },
          { selector: 'picture img[alt]', minCount: 1, message: 'Add a fallback <img> with an alt attribute inside <picture>.' },
        ],
        explanation: '<picture> lets browsers pick different image crops or resolutions based on viewport conditions.',
      },
    ],
    quiz: [
      {
        id: 'html-31-q1',
        question: 'Which <meta> tag ensures mobile browsers do not zoom out desktop-wide layouts?',
        options: [
          '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
          '<meta name="mobile" content="responsive">',
          '<meta charset="responsive">',
          '<meta name="screen" content="100%">',
        ],
        correctIndex: 0,
        explanation: 'width=device-width, initial-scale=1.0 aligns CSS pixels with the device viewport.',
      },
      {
        id: 'html-31-q2',
        question: 'Which HTML element wraps multiple <source> image variants for responsive art direction?',
        options: ['<picture>', '<gallery>', '<media>', '<responsive>'],
        correctIndex: 0,
        explanation: '<picture> coordinates responsive <source> rules with a fallback <img>.',
      },
      {
        id: 'html-31-q3',
        question: 'Why should you avoid setting user-scalable=no in the viewport tag?',
        options: [
          'It prevents visually impaired users from zooming text',
          'It disables CSS colors',
          'It breaks HTML forms',
          'It deletes localStorage',
        ],
        correctIndex: 0,
        explanation: 'Blocking pinch-to-zoom violates WCAG accessibility guidelines.',
      },
    ],
  },
];
