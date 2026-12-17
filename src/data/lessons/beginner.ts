import type { Lesson } from '../../types/curriculum';

export const BEGINNER_LESSONS: Lesson[] = [
  {
    number: 1,
    slug: 'hello-world',
    title: 'Hello, World!',
    level: 'Beginner',
    topicCategory: 'Python Basics',
    estimatedMinutes: 10,
    whatYouWillLearn: [
      'What Python is and why indentation matters in Python syntax',
      'How to display text and values with the print() function',
      'How comments (#) document your code without running',
      'How to run and edit your very first Python script',
    ],
    introduction:
      'Python is a readable, general-purpose programming language used across web development, data science, automation, and software engineering. Unlike languages that rely heavily on curly braces and semicolons, Python uses clean lines and indentation so code reads almost like structured English.',
    detailedExplanation: [
      'Every Python program starts by executing statements from top to bottom. The built-in print() function sends text, numbers, or evaluated expressions to the output console.',
      'Text values—called strings—must be wrapped in matching single quotes (\'...\') or double quotes ("..."). You can pass multiple items separated by commas to print(), and Python automatically puts a single space between them.',
      'Lines starting with a hash symbol (#) are comments. Python skips comments completely when running your program, allowing you to leave helpful notes for yourself and other programmers.',
    ],
    syntaxTitle: 'Basic print() and Comment Syntax',
    syntaxCode: `# This is a comment ignored by Python
print("Hello, World!")
print("Python", 3, "is ready")`,
    syntaxNotes: [
      'Parentheses () are required around arguments passed to print() in Python 3.',
      'Quotes must match on both ends: either "..." or \'...\'.',
      'Python is case-sensitive: print() works, while Print() raises a NameError.',
    ],
    examples: [
      {
        title: 'Printing Your First Message',
        description: 'Call print() with a string literal to display a greeting.',
        code: `print("Hello, World!")
print("Welcome to Learn Python School!")`,
        expectedOutput: `Hello, World!\nWelcome to Learn Python School!`,
        explanation:
          'Each print() call writes one line to the console and automatically adds a newline at the end.',
      },
      {
        title: 'Printing Multiple Values & Using sep',
        description: 'Pass several items to print() and customize the separator.',
        code: `print("Score:", 100, "Points")
print("2026", "12", "17", sep="-")`,
        expectedOutput: `Score: 100 Points\n2026-12-17`,
        explanation:
          'By default sep is a single space " ". Passing sep="-" joins the items with hyphens instead.',
      },
    ],
    editorStarterCode: `# Edit the message below and click Run Code
print("Hello, World!")
print("I am learning Python step by step.")`,
    editorExpectedOutput: `Hello, World!\nI am learning Python step by step.`,
    editorExplanation:
      'Line 1 is a comment explaining the script. Lines 2 and 3 invoke print() to output two separate lines of text.',
    exercises: [
      {
        id: 'hw-ex-1',
        title: 'Print a Personal Greeting',
        prompt:
          'Write Python code that prints exactly "Hello, Python!" on the first line and "Ready to code." on the second line.',
        starterCode: `# Write your two print statements below
print("Hello, Python!")`,
        solutionCode: `print("Hello, Python!")
print("Ready to code.")`,
        hint: 'Use two separate print() calls, matching the exact capitalization and punctuation.',
        testCode: `lines = [l.strip() for l in _lps_output.strip().splitlines()]
assert len(lines) >= 2, "Expected at least 2 lines of output."
assert lines[0] == "Hello, Python!", f"First line was {lines[0]!r}, expected 'Hello, Python!'"
assert lines[1] == "Ready to code.", f"Second line was {lines[1]!r}, expected 'Ready to code.'"`,
        explanation:
          'Two sequential print() calls emit two distinct lines to standard output.',
      },
      {
        id: 'hw-ex-2',
        title: 'Format a Date with sep',
        prompt:
          'Use a single print() call with the arguments "Python", "Basics", "Lesson" and sep=" -> " so it prints "Python -> Basics -> Lesson".',
        starterCode: `# Use print() with sep=" -> "
`,
        solutionCode: `print("Python", "Basics", "Lesson", sep=" -> ")`,
        hint: 'Pass sep=" -> " as the last keyword argument inside print(...).',
        testCode: `out = _lps_output.strip()
assert out == "Python -> Basics -> Lesson", f"Got {out!r}, expected 'Python -> Basics -> Lesson'"`,
        explanation:
          'The sep keyword parameter controls what string Python places between positional arguments in print().',
      },
    ],
    quiz: [
      {
        id: 'hw-q1',
        question: 'Which statement correctly prints a greeting in Python 3?',
        options: [
          'print "Hello, World!"',
          'print("Hello, World!")',
          'Print("Hello, World!")',
          'echo("Hello, World!")',
        ],
        correctIndex: 1,
        explanation: 'Python 3 requires parentheses around print() arguments and lowercase print.',
      },
      {
        id: 'hw-q2',
        question: 'How do you write a single-line comment in Python?',
        options: [
          '// comment text',
          '<!-- comment text -->',
          '# comment text',
          '/* comment text */',
        ],
        correctIndex: 2,
        explanation: 'Python uses the # character to begin a single-line comment.',
      },
      {
        id: 'hw-q3',
        question: 'What does print("A", "B", sep="-") output?',
        options: ['A B', 'A-B', 'AB-', '"A"-"B"'],
        correctIndex: 1,
        explanation: 'The sep="-" argument places a hyphen between "A" and "B".',
      },
    ],
  },
  {
    number: 2,
    slug: 'variables-and-types',
    title: 'Variables and Types',
    level: 'Beginner',
    topicCategory: 'Data Types',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'How to create variables using the assignment operator (=)',
      'Core built-in data types: int, float, str, and bool',
      'How to inspect types with type() and convert values safely',
      'Rules for clean, descriptive Python variable names',
    ],
    introduction:
      'Variables act like labeled containers that hold data in memory so your program can reuse and transform values. Because Python is dynamically typed, you do not need to declare a variable type manually—Python infers it from the value you assign.',
    detailedExplanation: [
      'To create a variable, write its name on the left of the equals sign (=) and its value on the right, such as age = 21. Variable names can include letters, numbers, and underscores, but cannot start with a number.',
      'Python has four foundational scalar types: integers (int) for whole numbers like 42, floating-point numbers (float) for decimals like 3.14, strings (str) for text, and booleans (bool) which are strictly True or False.',
      'Use type(value) to check what data type a variable currently holds, and conversion functions like int(), float(), str(), and bool() to transform between compatible types.',
    ],
    syntaxTitle: 'Variable Assignment and Type Inspection',
    syntaxCode: `student_name = "Maya"      # str
lessons_done = 5           # int
completion_rate = 0.85     # float
is_enrolled = True         # bool

print(type(student_name), type(lessons_done))`,
    syntaxNotes: [
      'Use snake_case (lowercase words joined by underscores) for variable names by Python convention.',
      'Booleans True and False must always be capitalized.',
      'Converting "42" with int("42") yields the integer 42.',
    ],
    examples: [
      {
        title: 'Assigning and Updating Variables',
        description: 'Variables can be reassigned to new values or expressions.',
        code: `course = "Python Foundations"
credits = 3
gpa = 3.92
passed = True

credits = credits + 1
print(course, credits, gpa, passed)`,
        expectedOutput: `Python Foundations 4 3.92 True`,
        explanation:
          'credits starts at 3 and is updated to 4 by evaluating credits + 1 and storing the result back in credits.',
      },
      {
        title: 'Type Conversion Between str, int, and float',
        description: 'Convert text digits into numbers before doing arithmetic.',
        code: `raw_price = "19.50"
quantity = "3"
total = float(raw_price) * int(quantity)
print("Total:", total, "Type:", type(total).__name__)`,
        expectedOutput: `Total: 58.5 Type: float`,
        explanation:
          'float("19.50") produces 19.5 and int("3") produces 3, allowing numeric multiplication.',
      },
    ],
    editorStarterCode: `name = "Alex"
hours_studied = 12
average_score = 94.5
certified = False

print("Student:", name)
print("Hours:", hours_studied, type(hours_studied))
print("Score:", average_score, type(average_score))
print("Certified:", certified, type(certified))`,
    editorExpectedOutput: `Student: Alex\nHours: 12 <class 'int'>\nScore: 94.5 <class 'float'>\nCertified: False <class 'bool'>`,
    editorExplanation:
      'Four variables hold a string, an integer, a float, and a boolean. Printing type(x) reveals the internal Python class for each value.',
    exercises: [
      {
        id: 'vt-ex-1',
        title: 'Create Typed Student Variables',
        prompt:
          'Define three variables: language = "Python", version = 3, and pi_approx = 3.14, plus is_fun = True. Then print all four values.',
        starterCode: `# Define language, version, pi_approx, and is_fun
`,
        solutionCode: `language = "Python"
version = 3
pi_approx = 3.14
is_fun = True
print(language, version, pi_approx, is_fun)`,
        hint: 'Make sure version is an integer (no quotes) and is_fun uses capital True.',
        testCode: `assert isinstance(language, str) and language == "Python", "language must be 'Python'"
assert isinstance(version, int) and version == 3, "version must be integer 3"
assert isinstance(pi_approx, float) and abs(pi_approx - 3.14) < 1e-6, "pi_approx must be float 3.14"
assert isinstance(is_fun, bool) and is_fun is True, "is_fun must be True"`,
        explanation: 'Each variable matches its requested Python type: str, int, float, and bool.',
      },
      {
        id: 'vt-ex-2',
        title: 'Convert Strings to Compute Sum',
        prompt:
          'Given a = "15" and b = "27", convert both to integers and store their sum in a variable named total.',
        starterCode: `a = "15"
b = "27"
# Convert a and b to integers and compute total
total = 0
print(total)`,
        solutionCode: `a = "15"
b = "27"
total = int(a) + int(b)
print(total)`,
        hint: 'Use int(a) + int(b) so Python adds numbers rather than joining strings.',
        testCode: `assert isinstance(total, int), "total should be an int"
assert total == 42, f"Expected total == 42, got {total}"`,
        explanation: 'Without int(), "15" + "27" would concatenate into "1527" instead of summing to 42.',
      },
    ],
    quiz: [
      {
        id: 'vt-q1',
        question: 'What is the data type of x = 7.0 in Python?',
        options: ['int', 'float', 'str', 'bool'],
        correctIndex: 1,
        explanation: 'Any number literal containing a decimal point is created as a float.',
      },
      {
        id: 'vt-q2',
        question: 'Which variable name is invalid in Python?',
        options: ['user_age', '_score', '2nd_place', 'totalCount'],
        correctIndex: 2,
        explanation: 'Variable names cannot begin with a digit such as 2.',
      },
      {
        id: 'vt-q3',
        question: 'What does int("8") + 2 evaluate to?',
        options: ['"82"', '10', '"10"', 'TypeError'],
        correctIndex: 1,
        explanation: 'int("8") converts the string "8" into the integer 8, and 8 + 2 equals 10.',
      },
    ],
  },
  {
    number: 3,
    slug: 'lists',
    title: 'Lists',
    level: 'Beginner',
    topicCategory: 'Data Types',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'How to create ordered, mutable lists using square brackets []',
      'Zero-based indexing and negative indexing to access items',
      'How to modify lists using append(), insert(), remove(), and pop()',
      'Slicing sublists with start:stop syntax',
    ],
    introduction:
      'Lists are ordered collections that let you store multiple items under one variable name. You can mix data types if needed, grow or shrink a list at any time, and access elements by their position.',
    detailedExplanation: [
      'Python lists use zero-based indexing: the first element is at index 0, the second at index 1, and so on. Negative indices count backward from the end, so -1 always refers to the last element.',
      'Because lists are mutable, you can reassign an index directly (scores[0] = 99) or call built-in methods: append(item) adds to the end, insert(index, item) adds at a position, and pop() removes and returns the last element.',
      'Slicing extracts a portion of a list using my_list[start:stop], where start is inclusive and stop is exclusive.',
    ],
    syntaxTitle: 'Creating, Indexing, and Modifying Lists',
    syntaxCode: `topics = ["Variables", "Lists", "Loops"]
print(topics[0])       # First item
print(topics[-1])      # Last item
topics.append("Functions")
print(topics[1:3])     # Slice indices 1 and 2`,
    syntaxNotes: [
      'Lists preserve insertion order.',
      'len(my_list) returns the total number of elements.',
      'Accessing an index past len(my_list) - 1 raises an IndexError.',
    ],
    examples: [
      {
        title: 'Building and Updating a Task List',
        description: 'Add, replace, and remove elements in a list.',
        code: `tasks = ["Read lesson", "Write code"]
tasks.append("Run tests")
tasks[1] = "Practice Python"
removed = tasks.pop(0)
print("Removed:", removed)
print("Remaining:", tasks)`,
        expectedOutput: `Removed: Read lesson\nRemaining: ['Practice Python', 'Run tests']`,
        explanation:
          'append() adds "Run tests", index assignment updates item 1, and pop(0) removes the first item.',
      },
      {
        title: 'Slicing and Length',
        description: 'Extract ranges of elements with slicing.',
        code: `numbers = [10, 20, 30, 40, 50]
print("First three:", numbers[:3])
print("Middle:", numbers[1:4])
print("Count:", len(numbers))`,
        expectedOutput: `First three: [10, 20, 30]\nMiddle: [20, 30, 40]\nCount: 5`,
        explanation: 'numbers[:3] takes indices 0, 1, 2; numbers[1:4] takes indices 1, 2, 3.',
      },
    ],
    editorStarterCode: `languages = ["Python", "SQL", "HTML"]
languages.append("JavaScript")
print("All languages:", languages)
print("First:", languages[0])
print("Last:", languages[-1])
print("Total count:", len(languages))`,
    editorExpectedOutput: `All languages: ['Python', 'SQL', 'HTML', 'JavaScript']\nFirst: Python\nLast: JavaScript\nTotal count: 4`,
    editorExplanation:
      'We start with 3 items, append a fourth, then inspect index 0, index -1, and the length with len().',
    exercises: [
      {
        id: 'ls-ex-1',
        title: 'Manage a Fruit Basket List',
        prompt:
          'Create a list named fruits containing "apple", "banana", and "cherry". Then append "orange" to the end and replace "banana" with "blueberry".',
        starterCode: `fruits = ["apple", "banana", "cherry"]
# Append "orange" and replace "banana" with "blueberry"
print(fruits)`,
        solutionCode: `fruits = ["apple", "banana", "cherry"]
fruits.append("orange")
fruits[1] = "blueberry"
print(fruits)`,
        hint: '"banana" is at index 1. Use fruits[1] = "blueberry" and fruits.append("orange").',
        testCode: `assert fruits == ["apple", "blueberry", "cherry", "orange"], f"Got {fruits}"`,
        explanation: 'Lists support both index reassignment and dynamic appending.',
      },
      {
        id: 'ls-ex-2',
        title: 'Extract a Slice of Scores',
        prompt:
          'Given scores = [65, 72, 88, 91, 95], create a variable top_three holding the last three scores using slicing.',
        starterCode: `scores = [65, 72, 88, 91, 95]
top_three = []
print(top_three)`,
        solutionCode: `scores = [65, 72, 88, 91, 95]
top_three = scores[2:]
print(top_three)`,
        hint: 'Use scores[2:] or scores[-3:] to slice from index 2 to the end.',
        testCode: `assert top_three == [88, 91, 95], f"Expected [88, 91, 95], got {top_three}"`,
        explanation: 'Omitting the stop index in scores[2:] slices all the way to the end of the list.',
      },
    ],
    quiz: [
      {
        id: 'ls-q1',
        question: 'Given items = ["a", "b", "c", "d"], what does items[-2] return?',
        options: ['"a"', '"b"', '"c"', '"d"'],
        correctIndex: 2,
        explanation: 'Index -1 is "d" (last), so -2 is "c" (second from last).',
      },
      {
        id: 'ls-q2',
        question: 'Which method adds a single element to the end of a list?',
        options: ['.push()', '.add()', '.append()', '.insertEnd()'],
        correctIndex: 2,
        explanation: 'Python lists use .append(x) to add an element to the end.',
      },
      {
        id: 'ls-q3',
        question: 'What is the output of [10, 20, 30, 40][1:3]?',
        options: ['[10, 20]', '[20, 30]', '[20, 30, 40]', '[10, 20, 30]'],
        correctIndex: 1,
        explanation: 'Slicing includes index 1 (20) and stops before index 3 (40), giving [20, 30].',
      },
    ],
  },
  {
    number: 4,
    slug: 'basic-operators',
    title: 'Basic Operators',
    level: 'Beginner',
    topicCategory: 'Python Basics',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Arithmetic operators: +, -, *, /, //, %, and **',
      'Comparison operators (==, !=, <, >, <=, >=)',
      'Logical operators (and, or, not) for combining conditions',
      'Operator precedence and compound assignment (+=, *=)',
    ],
    introduction:
      'Operators are special symbols that perform computations on values and variables. Whether calculating prices, checking remainders, or combining true/false tests, operators power every expression in Python.',
    detailedExplanation: [
      'Standard division (/) always returns a float (e.g., 8 / 2 gives 4.0). When you want a whole-number quotient, use floor division (//), which rounds down (7 // 2 gives 3). The modulo operator (%) returns the remainder (7 % 2 gives 1), and ** raises a number to a power (2 ** 3 gives 8).',
      'Operators also work on sequences: + concatenates two strings or lists, and * repeats a string or list a given number of times.',
      'Comparison operators always produce a boolean (True or False), which can be combined using and, or, and not.',
    ],
    syntaxTitle: 'Arithmetic, Assignment, and Logical Operators',
    syntaxCode: `x = 17
y = 5
print(x / y, x // y, x % y)
print(2 ** 4)
x += 3   # Same as x = x + 3`,
    syntaxNotes: [
      'Use == to compare equality; = is strictly for assigning variables.',
      'Parentheses () override default precedence rules and make complex math clearer.',
      'x % 2 == 0 is the standard idiom to test if an integer is even.',
    ],
    examples: [
      {
        title: 'Division, Floor Division, Modulo, and Power',
        description: 'Compare Python division and remainder operators.',
        code: `minutes = 135
hours = minutes // 60
remaining = minutes % 60
print(f"{minutes} minutes = {hours}h {remaining}m")
print("2 cubed:", 2 ** 3)`,
        expectedOutput: `135 minutes = 2h 15m\n2 cubed: 8`,
        explanation: '135 // 60 yields 2 full hours and 135 % 60 yields the 15 leftover minutes.',
      },
      {
        title: 'String & List Operators',
        description: 'Repeat and join values with + and *.',
        code: `divider = "-" * 12
combined = [1, 2] + [3, 4]
print(divider)
print(combined)`,
        expectedOutput: `------------\n[1, 2, 3, 4]`,
        explanation: '"-" * 12 repeats the hyphen 12 times; + joins two lists.',
      },
    ],
    editorStarterCode: `a = 10
b = 3
print("Addition:", a + b)
print("True division:", a / b)
print("Floor division:", a // b)
print("Remainder:", a % b)
print("Exponent:", a ** b)`,
    editorExpectedOutput: `Addition: 13\nTrue division: 3.3333333333333335\nFloor division: 3\nRemainder: 1\nExponent: 1000`,
    editorExplanation:
      'Notice the difference between / (floating point 3.333...) and // (whole number 3), while % yields the remainder 1.',
    exercises: [
      {
        id: 'op-ex-1',
        title: 'Compute Quotient and Remainder',
        prompt:
          'Given total_cookies = 29 and people = 4, calculate cookies_each (using floor division) and leftover_cookies (using modulo).',
        starterCode: `total_cookies = 29
people = 4
cookies_each = 0
leftover_cookies = 0
print(cookies_each, leftover_cookies)`,
        solutionCode: `total_cookies = 29
people = 4
cookies_each = total_cookies // people
leftover_cookies = total_cookies % people
print(cookies_each, leftover_cookies)`,
        hint: 'Use // for whole cookies per person and % for the remainder.',
        testCode: `assert cookies_each == 7, f"Expected 7, got {cookies_each}"
assert leftover_cookies == 1, f"Expected 1, got {leftover_cookies}"`,
        explanation: '29 divided by 4 is 7 with a remainder of 1.',
      },
      {
        id: 'op-ex-2',
        title: 'Calculate Compound Expression',
        prompt:
          'Create a variable result equal to (5 + 3) ** 2 minus 10, then create a variable is_even that is True if result is even.',
        starterCode: `# Compute result and is_even
result = 0
is_even = False`,
        solutionCode: `result = (5 + 3) ** 2 - 10
is_even = result % 2 == 0
print(result, is_even)`,
        hint: '8 squared is 64; 64 - 10 is 54. Check evenness with result % 2 == 0.',
        testCode: `assert result == 54, f"Expected 54, got {result}"
assert is_even is True, "54 is even so is_even should be True"`,
        explanation: 'Parentheses evaluate 5 + 3 first, then ** raises 8 to 2, then 10 is subtracted.',
      },
    ],
    quiz: [
      {
        id: 'op-q1',
        question: 'What does 15 // 4 evaluate to in Python?',
        options: ['3.75', '3', '4', '1'],
        correctIndex: 1,
        explanation: 'Floor division // discards the fractional remainder and returns 3.',
      },
      {
        id: 'op-q2',
        question: 'Which operator checks whether two values are NOT equal?',
        options: ['<>', '=/=', '!=', 'not =='],
        correctIndex: 2,
        explanation: '!= checks inequality in Python.',
      },
      {
        id: 'op-q3',
        question: 'What is the result of 3 * "Py"?',
        options: ['"PyPyPy"', '"3Py"', 'TypeError', '"Py3"'],
        correctIndex: 0,
        explanation: 'Multiplying a string by an integer repeats the string that many times.',
      },
    ],
  },
  {
    number: 5,
    slug: 'string-formatting',
    title: 'String Formatting',
    level: 'Beginner',
    topicCategory: 'Data Types',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Using modern Python f-strings (f"...") for clean interpolation',
      'Formatting decimals, percentages, and padded numbers',
      'Using the classic .format() method and % formatting for legacy code',
      'Embedding expressions directly inside formatted strings',
    ],
    introduction:
      'Programs frequently need to combine text labels with dynamic variables such as names, prices, or scores. Python string formatting gives you clean, readable ways to build formatted messages without messy + concatenations.',
    detailedExplanation: [
      'Introduced in Python 3.6, f-strings (formatted string literals) are the preferred style. Prefix a string with f and place any variable or expression inside curly braces {}, such as f"Hello, {name}!".',
      'Inside curly braces, you can add a colon (:) followed by a format specifier. For example, {price:.2f} displays a float rounded to 2 decimal places, and {ratio:.1%} formats 0.875 as 87.5%.',
      'You may also see str.format() ("Hello, {}".format(name)) or older % formatting ("%s is %d" % (name, age)) in existing Python codebases.',
    ],
    syntaxTitle: 'f-Strings and Number Format Specifiers',
    syntaxCode: `user = "Jordan"
price = 49.5
ratio = 0.875
print(f"Student: {user}")
print(f"Price: \${price:.2f} | Accuracy: {ratio:.1%}")`,
    syntaxNotes: [
      'f-strings evaluate expressions at runtime, so f"{2 + 3}" evaluates to "5".',
      'Use :.2f to display exactly two decimal places on floating-point numbers.',
      'Use :, to insert thousands separators, e.g. f"{1000000:,}" -> "1,000,000".',
    ],
    examples: [
      {
        title: 'Clean f-String Interpolation',
        description: 'Format names, numbers, and inline math in a single string.',
        code: `item = "Python Course"
modules = 3
lessons_per_module = 9
print(f"{item} includes {modules * lessons_per_module} lessons.")`,
        expectedOutput: `Python Course includes 27 lessons.`,
        explanation: 'The expression modules * lessons_per_module is evaluated directly inside {}.',
      },
      {
        title: 'Currency and Alignment Formatting',
        description: 'Format decimals cleanly for invoices or reports.',
        code: `subtotal = 19.9
tax = subtotal * 0.08
print(f"Subtotal: \${subtotal:.2f}")
print(f"Tax (8%): \${tax:.2f}")
print(f"Total:    \${subtotal + tax:.2f}")`,
        expectedOutput: `Subtotal: $19.90\nTax (8%): $1.59\nTotal:    $21.49`,
        explanation: ':.2f ensures $19.90 displays the trailing zero consistently.',
      },
    ],
    editorStarterCode: `student = "Elena"
completed = 18
total = 27
progress = completed / total

print(f"Welcome back, {student}!")
print(f"Completed: {completed}/{total} ({progress:.1%})")
print("Legacy format: {} - {:.0f}%".format(student, progress * 100))`,
    editorExpectedOutput: `Welcome back, Elena!\nCompleted: 18/27 (66.7%)\nLegacy format: Elena - 67%`,
    editorExplanation:
      'progress:.1% automatically multiplies 0.6667 by 100 and appends a % sign with 1 decimal place.',
    exercises: [
      {
        id: 'sf-ex-1',
        title: 'Format a Welcome Receipt',
        prompt:
          'Given name = "Sam" and balance = 42.5, assign to variable summary the exact formatted string "Account: Sam | Balance: $42.50" using an f-string.',
        starterCode: `name = "Sam"
balance = 42.5
summary = ""
print(summary)`,
        solutionCode: `name = "Sam"
balance = 42.5
summary = f"Account: {name} | Balance: \${balance:.2f}"
print(summary)`,
        hint: 'Use {balance:.2f} inside an f-string to format 42.5 with two decimal places.',
        testCode: `assert summary == "Account: Sam | Balance: $42.50", f"Got {summary!r}"`,
        explanation: 'The :.2f format specifier turns 42.5 into "42.50".',
      },
      {
        id: 'sf-ex-2',
        title: 'Format a Percentage Score',
        prompt:
          'Given correct = 7 and total = 8, create a string variable report formatted as "Score: 87.5%" using an f-string.',
        starterCode: `correct = 7
total = 8
report = ""
print(report)`,
        solutionCode: `correct = 7
total = 8
report = f"Score: {correct / total:.1%}"
print(report)`,
        hint: 'Use {correct / total:.1%} inside an f-string.',
        testCode: `assert report == "Score: 87.5%", f"Got {report!r}"`,
        explanation: 'The % format type multiplies by 100 and appends the % symbol automatically.',
      },
    ],
    quiz: [
      {
        id: 'sf-q1',
        question: 'Which syntax correctly creates an f-string in Python?',
        options: [
          '"Hello {name}"',
          'f"Hello {name}"',
          '$"Hello {name}"',
          'format("Hello {name}")',
        ],
        correctIndex: 1,
        explanation: 'Prefixing a string literal with f or F enables f-string interpolation.',
      },
      {
        id: 'sf-q2',
        question: 'What does f"{3.14159:.2f}" produce?',
        options: ['"3.14"', '"3.141"', '"3.1"', '"3.14159"'],
        correctIndex: 0,
        explanation: ':.2f formats a floating-point number with exactly two digits after the decimal.',
      },
      {
        id: 'sf-q3',
        question: 'What does f"{12500:,}" output?',
        options: ['"12500"', '"12,500"', '"12.500"', 'ValueError'],
        correctIndex: 1,
        explanation: 'The comma specifier :, adds standard thousands grouping commas.',
      },
    ],
  },
  {
    number: 6,
    slug: 'basic-string-operations',
    title: 'Basic String Operations',
    level: 'Beginner',
    topicCategory: 'Data Types',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Measuring string length with len() and indexing characters',
      'Slicing substrings and reversing strings with [::-1]',
      'Essential string methods: upper(), lower(), strip(), replace(), split()',
      'Checking substrings with in, startswith(), and endswith()',
    ],
    introduction:
      'Strings are sequences of characters, which means many list-like indexing and slicing operations work on them directly. Python also bundles dozens of built-in string methods for cleaning, searching, and splitting text.',
    detailedExplanation: [
      'Strings in Python are immutable—methods like .upper() or .strip() return a brand new modified string rather than changing the original string in place.',
      'Common text-cleaning workflows rely on .strip() to remove leading and trailing whitespace, .lower() for case-insensitive comparisons, and .replace(old, new) to swap substrings.',
      '.split(delimiter) breaks a string into a list of words or fields, while delimiter.join(list) glues a list of strings back together.',
    ],
    syntaxTitle: 'String Methods and Slicing',
    syntaxCode: `text = "  Learn Python School  "
clean = text.strip()
print(clean.upper())
print(clean.split(" "))
print(clean[:5])`,
    syntaxNotes: [
      'Strings are immutable: clean.upper() does not alter clean unless you reassign it.',
      '"Python" in clean returns True if the substring appears anywhere inside clean.',
      's[::-1] uses a step of -1 to reverse a string.',
    ],
    examples: [
      {
        title: 'Cleaning and Splitting User Text',
        description: 'Normalize whitespace and split a sentence into words.',
        code: `raw = "  python,data,automation  "
cleaned = raw.strip().replace(",", " | ")
tags = raw.strip().split(",")
print(cleaned)
print(tags, "count:", len(tags))`,
        expectedOutput: `python | data | automation\n['python', 'data', 'automation'] count: 3`,
        explanation:
          'Method chaining runs strip() first, then replace() or split() on the trimmed result.',
      },
      {
        title: 'Slicing and Searching Characters',
        description: 'Inspect prefixes, suffixes, and reversed text.',
        code: `word = "developer"
print("First 3:", word[:3])
print("Reversed:", word[::-1])
print("Starts with dev:", word.startswith("dev"))
print("Count of e:", word.count("e"))`,
        expectedOutput: `First 3: dev\nReversed: repoleved\nStarts with dev: True\nCount of e: 3`,
        explanation: 'word.count("e") counts non-overlapping occurrences of "e".',
      },
    ],
    editorStarterCode: `phrase = "  Python makes coding clear and fun  "
trimmed = phrase.strip()
words = trimmed.split()

print("Original length:", len(phrase))
print("Trimmed:", trimmed)
print("Uppercase:", trimmed.upper())
print("Word list:", words)
print("Joined with dashes:", "-".join(words))`,
    editorExpectedOutput: `Original length: 37\nTrimmed: Python makes coding clear and fun\nUppercase: PYTHON MAKES CODING CLEAR AND FUN\nWord list: ['Python', 'makes', 'coding', 'clear', 'and', 'fun']\nJoined with dashes: Python-makes-coding-clear-and-fun`,
    editorExplanation:
      'Calling split() with no arguments splits on any whitespace, and "-".join(words) joins the resulting list with hyphens.',
    exercises: [
      {
        id: 'so-ex-1',
        title: 'Clean and Normalize a Title',
        prompt:
          'Given messy = "   hello python world   ", create a variable result that strips surrounding spaces, replaces "python" with "Python", and converts the entire string to title case? Wait: just strip spaces and replace "python" with "Python" so result equals "hello Python world".',
        starterCode: `messy = "   hello python world   "
result = ""
print(result)`,
        solutionCode: `messy = "   hello python world   "
result = messy.strip().replace("python", "Python")
print(result)`,
        hint: 'Chain .strip() and .replace("python", "Python").',
        testCode: `assert result == "hello Python world", f"Got {result!r}"`,
        explanation: 'strip() removes outer whitespace and replace() capitalizes Python.',
      },
      {
        id: 'so-ex-2',
        title: 'Split CSV Words and Reverse',
        prompt:
          'Given data = "red,green,blue", split it into a list named colors, and also create reversed_first containing the first color reversed ("der").',
        starterCode: `data = "red,green,blue"
colors = []
reversed_first = ""
print(colors, reversed_first)`,
        solutionCode: `data = "red,green,blue"
colors = data.split(",")
reversed_first = colors[0][::-1]
print(colors, reversed_first)`,
        hint: 'Use data.split(",") and slice colors[0][::-1].',
        testCode: `assert colors == ["red", "green", "blue"], f"Got {colors}"
assert reversed_first == "der", f"Got {reversed_first!r}"`,
        explanation: 'split(",") produces a list of strings, and [::-1] reverses the first element.',
      },
    ],
    quiz: [
      {
        id: 'so-q1',
        question: 'What does "  abc  ".strip() return?',
        options: ['"  abc"', '"abc  "', '"abc"', '"abc "'],
        correctIndex: 2,
        explanation: '.strip() removes whitespace from both the start and the end of a string.',
      },
      {
        id: 'so-q2',
        question: 'What is the result of "python"[1:4]?',
        options: ['"pyt"', '"yth"', '"ytho"', '"tho"'],
        correctIndex: 1,
        explanation: 'Indices 1, 2, and 3 of "python" are "y", "t", and "h".',
      },
      {
        id: 'so-q3',
        question: 'Which expression joins ["a", "b", "c"] into "a-b-c"?',
        options: [
          '["a", "b", "c"].join("-")',
          '"-".join(["a", "b", "c"])',
          'join("-", ["a", "b", "c"])',
          '"a" + "-" + ["b", "c"]',
        ],
        correctIndex: 1,
        explanation: 'In Python, .join() is a method on the separator string.',
      },
    ],
  },
  {
    number: 7,
    slug: 'conditions',
    title: 'Conditions',
    level: 'Beginner',
    topicCategory: 'Conditions',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Writing decision branches with if, elif, and else',
      'How indentation defines code blocks in Python',
      'Combining conditions using and, or, not, and in',
      'Truthiness of empty vs non-empty collections and values',
    ],
    introduction:
      'Programs become intelligent when they can make decisions based on data. Python uses if, elif, and else statements to choose which block of indented code runs when certain conditions are true.',
    detailedExplanation: [
      'An if statement checks a boolean condition followed by a colon (:). Every line indented underneath (conventionally 4 spaces) runs only if that condition evaluates to True.',
      'You can chain multiple mutually exclusive checks with elif ("else if"), and finish with an optional else block that runs when none of the earlier conditions matched.',
      'In Python, empty values like "", [], {}, 0, and None evaluate to False ("falsy"), while non-empty collections and non-zero numbers evaluate to True ("truthy").',
    ],
    syntaxTitle: 'if / elif / else Block Structure',
    syntaxCode: `score = 86

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
else:
    grade = "C"

print("Grade:", grade)`,
    syntaxNotes: [
      'Always end if, elif, and else lines with a colon (:).',
      'Use consistent 4-space indentation for lines inside each branch.',
      'Only the first matching branch in an if/elif/else chain executes.',
    ],
    examples: [
      {
        title: 'Multi-Branch Grading Logic',
        description: 'Classify a score into letter grades.',
        code: `score = 78
if score >= 90:
    print("Excellent: A")
elif score >= 75:
    print("Good job: B")
else:
    print("Keep practicing: C")`,
        expectedOutput: `Good job: B`,
        explanation: '78 is less than 90 so the first branch skips, then 78 >= 75 matches the elif branch.',
      },
      {
        title: 'Combining Conditions with and / in',
        description: 'Check membership and age requirements together.',
        code: `age = 20
allowed_roles = ["student", "mentor"]
role = "student"

if age >= 18 and role in allowed_roles:
    print("Access granted")
else:
    print("Access denied")`,
        expectedOutput: `Access granted`,
        explanation: 'Both age >= 18 and role in allowed_roles evaluate to True.',
      },
    ],
    editorStarterCode: `temperature = 24
is_raining = False

if temperature >= 20 and not is_raining:
    print("Great weather for coding outdoors!")
elif temperature >= 20 and is_raining:
    print("Warm, but bring an umbrella.")
else:
    print("Better stay cozy inside with Python.")`,
    editorExpectedOutput: `Great weather for coding outdoors!`,
    editorExplanation:
      'Since temperature is 24 and not is_raining is True, the first branch runs.',
    exercises: [
      {
        id: 'cd-ex-1',
        title: 'Classify Positive, Negative, or Zero',
        prompt:
          'Write a function classify_number(n) that returns "positive" if n > 0, "negative" if n < 0, and "zero" if n == 0.',
        starterCode: `def classify_number(n):
    # Return "positive", "negative", or "zero"
    pass

print(classify_number(5))`,
        solutionCode: `def classify_number(n):
    if n > 0:
        return "positive"
    elif n < 0:
        return "negative"
    else:
        return "zero"`,
        hint: 'Use if n > 0, elif n < 0, and else.',
        testCode: `assert classify_number(10) == "positive"
assert classify_number(-3) == "negative"
assert classify_number(0) == "zero"`,
        explanation: 'Three mutually exclusive branches cover every possible integer or float.',
      },
      {
        id: 'cd-ex-2',
        title: 'Ticket Discount Check',
        prompt:
          'Write a function ticket_price(age, is_student) that returns 10 if age < 18 or is_student is True, otherwise returns 20.',
        starterCode: `def ticket_price(age, is_student):
    # Return 10 or 20
    pass`,
        solutionCode: `def ticket_price(age, is_student):
    if age < 18 or is_student:
        return 10
    return 20`,
        hint: 'Combine age < 18 and is_student using the or operator.',
        testCode: `assert ticket_price(15, False) == 10
assert ticket_price(22, True) == 10
assert ticket_price(30, False) == 20`,
        explanation: 'Using or ensures either youth or student status qualifies for the $10 rate.',
      },
    ],
    quiz: [
      {
        id: 'cd-q1',
        question: 'Which keyword introduces an alternative condition if the previous if was False?',
        options: ['elseif', 'else if', 'elif', 'otherwise'],
        correctIndex: 2,
        explanation: 'Python uses the keyword elif.',
      },
      {
        id: 'cd-q2',
        question: 'Which value is considered falsy in a Python if statement?',
        options: ['"False"', '[0]', '[]', '1'],
        correctIndex: 2,
        explanation: 'An empty list [] is falsy, whereas non-empty strings or lists like [0] are truthy.',
      },
      {
        id: 'cd-q3',
        question: 'What happens if you omit indentation inside an if block?',
        options: [
          'Python ignores the block',
          'IndentationError is raised',
          'Python adds spaces automatically',
          'Only the first line runs',
        ],
        correctIndex: 1,
        explanation: 'Python strictly requires indented lines after an if statement colon.',
      },
    ],
  },
  {
    number: 8,
    slug: 'loops',
    title: 'Loops',
    level: 'Beginner',
    topicCategory: 'Loops',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Iterating over sequences and range() using for loops',
      'Repeating until a condition changes using while loops',
      'Controlling loop flow with break and continue',
      'Pairing items with their index using enumerate()',
    ],
    introduction:
      'Loops eliminate repetitive code by automatically running a block of instructions multiple times—whether stepping through every item in a list or repeating an operation while a condition holds.',
    detailedExplanation: [
      'A for loop iterates over each item in an iterable such as a list, string, or range(start, stop). For example, range(5) generates the integers 0, 1, 2, 3, 4.',
      'A while loop checks a condition before every iteration and keeps running as long as the condition stays True. Always make sure something inside a while loop updates the condition so it does not loop forever.',
      'Inside any loop, break exits the loop immediately, whereas continue skips the rest of the current iteration and jumps straight to the next cycle.',
    ],
    syntaxTitle: 'for and while Loop Patterns',
    syntaxCode: `for i in range(1, 4):
    print("Step", i)

count = 3
while count > 0:
    print("Countdown:", count)
    count -= 1`,
    syntaxNotes: [
      'range(start, stop) includes start and stops before stop.',
      'Use enumerate(items) when you need both index and value in a for loop.',
      'break exits the innermost enclosing loop.',
    ],
    examples: [
      {
        title: 'Summing Numbers with a for Loop',
        description: 'Accumulate a running total across a list.',
        code: `prices = [12, 18, 5, 15]
total = 0
for price in prices:
    total += price
print("Total:", total)`,
        expectedOutput: `Total: 50`,
        explanation: 'total starts at 0 and adds each element from prices one by one.',
      },
      {
        title: 'Using continue and break',
        description: 'Skip odd numbers and stop when reaching a target.',
        code: `for n in range(1, 10):
    if n % 2 != 0:
        continue
    if n > 6:
        break
    print(n)`,
        expectedOutput: `2\n4\n6`,
        explanation: 'Odd numbers trigger continue; once n becomes 8 (> 6), break ends the loop.',
      },
    ],
    editorStarterCode: `chapters = ["Variables", "Lists", "Conditions", "Loops"]
for idx, topic in enumerate(chapters, start=1):
    print(f"{idx}. {topic}")

power = 1
while power <= 16:
    print("Power of 2:", power)
    power *= 2`,
    editorExpectedOutput: `1. Variables\n2. Lists\n3. Conditions\n4. Loops\nPower of 2: 1\nPower of 2: 2\nPower of 2: 4\nPower of 2: 8\nPower of 2: 16`,
    editorExplanation:
      'enumerate(..., start=1) numbers items starting at 1, and the while loop doubles power until it exceeds 16.',
    exercises: [
      {
        id: 'lp-ex-1',
        title: 'Sum Even Numbers up to n',
        prompt:
          'Write a function sum_evens(n) that uses a loop to return the sum of all even integers from 1 through n inclusive.',
        starterCode: `def sum_evens(n):
    total = 0
    # Loop from 1 to n and add even numbers
    return total

print(sum_evens(10))`,
        solutionCode: `def sum_evens(n):
    total = 0
    for num in range(1, n + 1):
        if num % 2 == 0:
            total += num
    return total`,
        hint: 'Use range(1, n + 1) and check num % 2 == 0.',
        testCode: `assert sum_evens(10) == 30, f"Expected 30, got {sum_evens(10)}"
assert sum_evens(5) == 6, f"Expected 6, got {sum_evens(5)}"
assert sum_evens(1) == 0`,
        explanation: 'For n=10, 2 + 4 + 6 + 8 + 10 = 30.',
      },
      {
        id: 'lp-ex-2',
        title: 'Find First Multiple Above Target',
        prompt:
          'Write a function first_divisible(start, divisor) using a while loop that returns the first integer >= start that is evenly divisible by divisor.',
        starterCode: `def first_divisible(start, divisor):
    num = start
    # Increment num until num % divisor == 0
    return num`,
        solutionCode: `def first_divisible(start, divisor):
    num = start
    while num % divisor != 0:
        num += 1
    return num`,
        hint: 'Loop while num % divisor != 0 and add 1 to num each step.',
        testCode: `assert first_divisible(10, 7) == 14
assert first_divisible(15, 5) == 15
assert first_divisible(22, 9) == 27`,
        explanation: 'The while loop advances num until the remainder is zero.',
      },
    ],
    quiz: [
      {
        id: 'lp-q1',
        question: 'What numbers does list(range(2, 6)) generate?',
        options: ['[2, 3, 4, 5, 6]', '[2, 3, 4, 5]', '[3, 4, 5, 6]', '[2, 4, 6]'],
        correctIndex: 1,
        explanation: 'range(2, 6) starts at 2 and stops before 6.',
      },
      {
        id: 'lp-q2',
        question: 'What does the continue keyword do inside a loop?',
        options: [
          'Terminates the entire program',
          'Exits the loop completely',
          'Skips to the next iteration of the loop',
          'Restarts the loop from the first item',
        ],
        correctIndex: 2,
        explanation: 'continue skips remaining statements in the current iteration and starts the next one.',
      },
      {
        id: 'lp-q3',
        question: 'Which built-in pairs each item with its index during a for loop?',
        options: ['zip()', 'enumerate()', 'items()', 'index()'],
        correctIndex: 1,
        explanation: 'enumerate(iterable) yields (index, item) pairs.',
      },
    ],
  },
  {
    number: 9,
    slug: 'functions',
    title: 'Functions',
    level: 'Beginner',
    topicCategory: 'Functions',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Defining reusable blocks of code with def',
      'Passing parameters and setting default argument values',
      'Returning computed values with return vs printing',
      'Writing clear docstrings to document function behavior',
    ],
    introduction:
      'Functions let you package a specific task into a named, reusable unit. Instead of copying and pasting the same logic across your program, you define a function once and call it whenever you need it.',
    detailedExplanation: [
      'Define a function with def function_name(parameters): followed by an indented body. Parameters act as placeholders for the inputs passed when the function is called.',
      'Use return to hand a result back to the caller. If a function reaches the end without a return statement, it automatically returns None.',
      'Default parameter values (such as greeting="Hello") make arguments optional when calling the function.',
    ],
    syntaxTitle: 'Function Definition and Default Arguments',
    syntaxCode: `def greet(name, greeting="Hello"):
    """Return a formatted greeting string."""
    return f"{greeting}, {name}!"

message = greet("Nora")
print(message)`,
    syntaxNotes: [
      'Parameters with default values must come after parameters without defaults.',
      'return immediately exits the function and sends back the specified value.',
      'Docstrings inside triple quotes """...""" document what a function does.',
    ],
    examples: [
      {
        title: 'Pure Function Returning a Calculation',
        description: 'Compute rectangle area and perimeter cleanly.',
        code: `def rectangle_area(width, height):
    return width * height

area = rectangle_area(8, 5)
print("Area:", area)`,
        expectedOutput: `Area: 40`,
        explanation: 'Returning a value lets the caller store, print, or combine it in other calculations.',
      },
      {
        title: 'Optional Default Parameters',
        description: 'Provide sensible defaults while allowing overrides.',
        code: `def apply_discount(price, percent=10):
    return price * (1 - percent / 100)

print(apply_discount(100))
print(apply_discount(100, 25))`,
        expectedOutput: `90.0\n75.0`,
        explanation: 'Calling apply_discount(100) uses percent=10; passing 25 overrides it.',
      },
    ],
    editorStarterCode: `def celsius_to_fahrenheit(celsius):
    """Convert Celsius temperature to Fahrenheit."""
    return (celsius * 9 / 5) + 32

for temp_c in [0, 20, 37, 100]:
    temp_f = celsius_to_fahrenheit(temp_c)
    print(f"{temp_c}C -> {temp_f:.1f}F")`,
    editorExpectedOutput: `0C -> 32.0F\n20C -> 68.0F\n37C -> 98.6F\n100C -> 212.0F`,
    editorExplanation:
      'Calling celsius_to_fahrenheit inside a loop reuses the exact same conversion formula for every temperature.',
    exercises: [
      {
        id: 'fn-ex-1',
        title: 'Calculate Average of a List',
        prompt:
          'Write a function average(numbers) that returns the arithmetic mean of a non-empty list of numbers, or 0 if the list is empty.',
        starterCode: `def average(numbers):
    # Return the mean or 0 if empty
    pass

print(average([10, 20, 30]))`,
        solutionCode: `def average(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)`,
        hint: 'Check if not numbers first, then return sum(numbers) / len(numbers).',
        testCode: `assert average([10, 20, 30]) == 20
assert average([5, 10]) == 7.5
assert average([]) == 0`,
        explanation: 'Guarding against empty lists prevents ZeroDivisionError.',
      },
      {
        id: 'fn-ex-2',
        title: 'Format Full Name with Optional Middle',
        prompt:
          'Write a function format_name(first, last, middle="") that returns "First Middle Last" when middle is non-empty, or "First Last" when middle is empty.',
        starterCode: `def format_name(first, last, middle=""):
    # Return formatted full name
    pass`,
        solutionCode: `def format_name(first, last, middle=""):
    if middle:
        return f"{first} {middle} {last}"
    return f"{first} {last}"`,
        hint: 'Check if middle: inside the function and use an f-string for each case.',
        testCode: `assert format_name("Ada", "Lovelace") == "Ada Lovelace"
assert format_name("Grace", "Hopper", "Brewster") == "Grace Brewster Hopper"`,
        explanation: 'Default parameter middle="" lets callers pass two or three arguments.',
      },
    ],
    quiz: [
      {
        id: 'fn-q1',
        question: 'What does a Python function return if it has no return statement?',
        options: ['0', '""', 'None', 'False'],
        correctIndex: 2,
        explanation: 'Every Python function implicitly returns None if no return value is specified.',
      },
      {
        id: 'fn-q2',
        question: 'Which keyword is used to define a function in Python?',
        options: ['function', 'func', 'def', 'define'],
        correctIndex: 2,
        explanation: 'Functions are declared using the def keyword.',
      },
      {
        id: 'fn-q3',
        question: 'Which function signature is valid in Python?',
        options: [
          'def f(a=1, b):',
          'def f(a, b=1):',
          'def f(a=1, b, c=2):',
          'def f(default a=1):',
        ],
        correctIndex: 1,
        explanation: 'Non-default parameters must always precede parameters with default values.',
      },
    ],
  },
  {
    number: 10,
    slug: 'classes-and-objects',
    title: 'Classes and Objects',
    level: 'Beginner',
    topicCategory: 'OOP',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'Object-oriented modeling with classes (blueprints) and instances (objects)',
      'Initializing object attributes inside __init__(self, ...)',
      'Writing instance methods that operate on self',
      'Inheritance to extend a base class into specialized subclasses',
    ],
    introduction:
      'Object-Oriented Programming (OOP) organizes code around real-world or conceptual entities—bundling data (attributes) and behavior (methods) together inside classes.',
    detailedExplanation: [
      'A class is a blueprint (e.g., Student or BankAccount), and calling the class creates an object instance. The special __init__ method runs automatically when an instance is created so you can set initial attributes on self.',
      'The first parameter of every instance method is self, which refers to the specific object on which the method is called.',
      'Inheritance allows a subclass like HonorStudent(Student) to inherit all attributes and methods from Student while adding or customizing behavior.',
    ],
    syntaxTitle: 'Class Definition, __init__, and Methods',
    syntaxCode: `class Student:
    def __init__(self, name, track="Beginner"):
        self.name = name
        self.track = track

    def describe(self):
        return f"{self.name} ({self.track})"

s = Student("Liam")
print(s.describe())`,
    syntaxNotes: [
      'Class names use PascalCase (e.g. BankAccount) by Python convention.',
      'self is passed automatically by Python when you call obj.method().',
      'Use super().__init__(...) inside subclasses to call the parent initializer.',
    ],
    examples: [
      {
        title: 'BankAccount Class with State Methods',
        description: 'Encapsulate balance updates cleanly inside methods.',
        code: `class BankAccount:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount
        return self.balance

acct = BankAccount("Priya", 100)
print(acct.deposit(50))`,
        expectedOutput: `150`,
        explanation: 'acct.deposit(50) modifies self.balance on that specific BankAccount instance.',
      },
      {
        title: 'Inheritance with super()',
        description: 'Extend a base Vehicle class into ElectricCar.',
        code: `class Vehicle:
    def __init__(self, brand):
        self.brand = brand

class ElectricCar(Vehicle):
    def __init__(self, brand, battery_kwh):
        super().__init__(brand)
        self.battery_kwh = battery_kwh

ev = ElectricCar("Polestar", 78)
print(ev.brand, ev.battery_kwh)`,
        expectedOutput: `Polestar 78`,
        explanation: 'super().__init__(brand) initializes the inherited brand attribute.',
      },
    ],
    editorStarterCode: `class CourseTracker:
    def __init__(self, student_name):
        self.student_name = student_name
        self.completed = []

    def complete(self, lesson_title):
        self.completed.append(lesson_title)

    def summary(self):
        return f"{self.student_name} completed {len(self.completed)} lessons"

tracker = CourseTracker("Maya")
tracker.complete("Hello, World!")
tracker.complete("Classes and Objects")
print(tracker.summary())`,
    editorExpectedOutput: `Maya completed 2 lessons`,
    editorExplanation:
      'Each CourseTracker instance maintains its own completed list and exposes complete() and summary() methods.',
    exercises: [
      {
        id: 'oo-ex-1',
        title: 'Build a Book Class',
        prompt:
          'Create a class Book with __init__(self, title, pages) storing self.title and self.pages, and a method info(self) returning "<title> (<pages> pages)".',
        starterCode: `class Book:
    # Implement __init__ and info
    pass`,
        solutionCode: `class Book:
    def __init__(self, title, pages):
        self.title = title
        self.pages = pages

    def info(self):
        return f"{self.title} ({self.pages} pages)"`,
        hint: 'Store title and pages on self inside __init__, then format them in info().',
        testCode: `b = Book("Fluent Python", 770)
assert b.title == "Fluent Python"
assert b.pages == 770
assert b.info() == "Fluent Python (770 pages)"`,
        explanation: 'Instance attributes are attached to self in __init__ and read inside info().',
      },
      {
        id: 'oo-ex-2',
        title: 'Counter Class with Increment and Reset',
        prompt:
          'Create a class Counter starting with self.value = 0, an increment(self, step=1) method that adds step to self.value, and a reset(self) method that sets self.value back to 0.',
        starterCode: `class Counter:
    # Implement __init__, increment, and reset
    pass`,
        solutionCode: `class Counter:
    def __init__(self):
        self.value = 0

    def increment(self, step=1):
        self.value += step

    def reset(self):
        self.value = 0`,
        hint: 'Set self.value = 0 in __init__, and use step=1 as a default parameter in increment.',
        testCode: `c = Counter()
assert c.value == 0
c.increment()
c.increment(4)
assert c.value == 5
c.reset()
assert c.value == 0`,
        explanation: 'Methods mutate self.value cleanly across multiple calls.',
      },
    ],
    quiz: [
      {
        id: 'oo-q1',
        question: 'What is the purpose of the __init__ method in a Python class?',
        options: [
          'It deletes an object from memory',
          'It initializes a newly created object instance',
          'It converts a class into a dictionary',
          'It imports external modules',
        ],
        correctIndex: 1,
        explanation: '__init__ is the initializer run automatically right after a new instance is constructed.',
      },
      {
        id: 'oo-q2',
        question: 'What does self represent inside an instance method?',
        options: [
          'The global module scope',
          'The parent class only',
          'The specific object instance calling the method',
          'A reserved string keyword',
        ],
        correctIndex: 2,
        explanation: 'self binds the method to the particular instance on which it was called.',
      },
      {
        id: 'oo-q3',
        question: 'How do you call a parent class initializer from a subclass?',
        options: ['parent.__init__()', 'base.init()', 'super().__init__()', 'this.__init__()'],
        correctIndex: 2,
        explanation: 'super().__init__() delegates initialization to the parent class.',
      },
    ],
  },
];
