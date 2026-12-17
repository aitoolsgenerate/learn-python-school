import type { Lesson } from '../../types/curriculum';

export const ADVANCED_LESSONS: Lesson[] = [
  {
    number: 20,
    slug: 'sets',
    title: 'Sets',
    level: 'Advanced',
    topicCategory: 'Data Types',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Creating unordered collections of unique elements with set()',
      'Deduplicating lists in a single line',
      'Set algebra: union (|), intersection (&), difference (-), symmetric difference (^)',
      'Fast O(1) membership checks with in',
    ],
    introduction:
      'Sets store unique, hashable items with no duplicates. They excel at two everyday programming jobs: stripping duplicates from collections and comparing groups using mathematical set operations like intersection and difference.',
    detailedExplanation: [
      'Create a non-empty set with curly braces like {"a", "b"}, or an empty set using set() (note that {} creates an empty dictionary, not a set!).',
      'Because sets automatically ignore duplicate values, passing a list to set(my_list) instantly deduplicates it.',
      'Use a & b to find items in both sets, a | b for items in either set, and a - b for items in a that are missing from b.',
    ],
    syntaxTitle: 'Set Creation and Algebra Operators',
    syntaxCode: `a = {"python", "sql", "git"}
b = {"python", "docker", "linux"}

print("Both:", a & b)
print("Either:", a | b)
print("Only in a:", a - b)`,
    syntaxNotes: [
      'Always use set()—never {}—to create an empty set.',
      'Sets are unordered and do not support indexing like s[0].',
      'Use .add(x) to insert one element and .discard(x) to remove safely without KeyError.',
    ],
    examples: [
      {
        title: 'Deduplicating a List of Tags',
        description: 'Remove duplicate entries and sort alphabetically.',
        code: `raw_tags = ["python", "loops", "python", "lists", "loops"]
unique_sorted = sorted(set(raw_tags))
print(unique_sorted)`,
        expectedOutput: `['lists', 'loops', 'python']`,
        explanation: 'set(raw_tags) strips duplicates and sorted() converts back to an ordered list.',
      },
      {
        title: 'Comparing Course Enrollments',
        description: 'Find students enrolled in both tracks or only one.',
        code: `beginners = {"Maya", "Liam", "Zoe"}
advanced = {"Zoe", "Noah", "Maya"}

print("Both tracks:", sorted(beginners & advanced))
print("Only beginners:", sorted(beginners - advanced))`,
        expectedOutput: `Both tracks: ['Maya', 'Zoe']\nOnly beginners: ['Liam']`,
        explanation: 'Intersection (&) and difference (-) compare memberships cleanly.',
      },
    ],
    editorStarterCode: `required = {"loops", "functions", "dicts"}
completed = {"loops", "lists", "dicts", "strings"}

missing = required - completed
overlap = required & completed

print("Completed required:", overlap)
print("Still needed:", missing)`,
    editorExpectedOutput: `Completed required: {'loops', 'dicts'}\nStill needed: {'functions'}`,
    editorExplanation:
      'Set difference required - completed immediately reveals which required topics remain.',
    exercises: [
      {
        id: 'st-ex-1',
        title: 'Find Common Skills Between Two Candidates',
        prompt:
          'Write a function common_skills(skills_a, skills_b) that takes two lists of strings and returns a sorted list of unique skills shared by both.',
        starterCode: `def common_skills(skills_a, skills_b):
    # Return sorted list of shared unique skills
    return []`,
        solutionCode: `def common_skills(skills_a, skills_b):
    return sorted(set(skills_a) & set(skills_b))`,
        hint: 'Convert both lists with set(...) and use the & operator.',
        testCode: `assert common_skills(["python", "sql", "python"], ["git", "python", "sql"]) == ["python", "sql"]
assert common_skills(["a"], ["b"]) == []`,
        explanation: 'Intersection & finds shared items and sorted() returns a deterministic list.',
      },
      {
        id: 'st-ex-2',
        title: 'Unique Word Count',
        prompt:
          'Write a function unique_word_count(sentence) that splits a lowercase sentence on whitespace and returns the count of distinct words.',
        starterCode: `def unique_word_count(sentence):
    return 0`,
        solutionCode: `def unique_word_count(sentence):
    return len(set(sentence.lower().split()))`,
        hint: 'Use sentence.lower().split() wrapped in set() and len().',
        testCode: `assert unique_word_count("Python is fun and python is clean") == 5
assert unique_word_count("") == 0`,
        explanation: 'Normalizing to lowercase before creating the set ensures "Python" and "python" count once.',
      },
    ],
    quiz: [
      {
        id: 'st-q1',
        question: 'How do you create an empty set in Python?',
        options: ['{}', 'set()', '[]', 'empty_set()'],
        correctIndex: 1,
        explanation: '{} creates an empty dict, so set() is required for an empty set.',
      },
      {
        id: 'st-q2',
        question: 'What does {1, 2, 3} & {2, 3, 4} evaluate to?',
        options: ['{1, 2, 3, 4}', '{2, 3}', '{1, 4}', '{1}'],
        correctIndex: 1,
        explanation: 'The & operator computes the intersection (elements present in both sets).',
      },
      {
        id: 'st-q3',
        question: 'Which method removes an element from a set WITHOUT raising an error if it is absent?',
        options: ['.remove()', '.pop()', '.discard()', '.delete()'],
        correctIndex: 2,
        explanation: '.discard(x) removes x if present and does nothing if missing.',
      },
    ],
  },
  {
    number: 21,
    slug: 'serialization',
    title: 'Serialization',
    level: 'Advanced',
    topicCategory: 'Advanced Python',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Converting Python dicts/lists into JSON strings with json.dumps()',
      'Parsing JSON strings back into Python objects with json.loads()',
      'Reading and writing JSON files with json.dump() and json.load()',
      'Formatting JSON cleanly using indent=2 and sort_keys=True',
    ],
    introduction:
      'Serialization converts in-memory Python data structures into a portable format like JSON so they can be saved to disk, stored in databases, or transmitted across web APIs.',
    detailedExplanation: [
      'Python’s standard json module maps dictionaries to JSON objects, lists/tuples to JSON arrays, strings/numbers/booleans to their JSON equivalents, and None to null.',
      'Use json.dumps(obj) ("dump string") to serialize an object to a JSON string, and json.loads(text) ("load string") to parse JSON text back into Python.',
      'For files, json.dump(obj, file) and json.load(file) work directly with open file handles. Prefer JSON over pickle whenever handling untrusted data, because JSON is safe and human-readable.',
    ],
    syntaxTitle: 'JSON Serialization and Deserialization',
    syntaxCode: `import json

lesson = {"title": "Serialization", "number": 21, "published": True}
payload = json.dumps(lesson, indent=2)
restored = json.loads(payload)

print(payload)
print(restored["title"])`,
    syntaxNotes: [
      'dumps/loads operate on strings; dump/load operate on file objects.',
      'JSON object keys must be strings; integer keys are converted to strings during dumps.',
      'Passing indent=2 produces readable multi-line JSON.',
    ],
    examples: [
      {
        title: 'Round-Tripping Data Through JSON',
        description: 'Serialize a student record and parse it back.',
        code: `import json

record = {"student": "Aria", "scores": [90, 95, 100], "honor": True}
json_text = json.dumps(record)
parsed = json.loads(json_text)
print(type(json_text).__name__, "->", parsed["scores"])`,
        expectedOutput: `str -> [90, 95, 100]`,
        explanation: 'json.dumps returns a str, and json.loads restores the dictionary and list.',
      },
      {
        title: 'Saving and Loading JSON Files',
        description: 'Persist structured data to /tmp/course.json.',
        code: `import json

config = {"track": "Advanced", "chapters": [20, 21, 22]}
with open("/tmp/course.json", "w", encoding="utf-8") as f:
    json.dump(config, f, indent=2)

with open("/tmp/course.json", "r", encoding="utf-8") as f:
    loaded = json.load(f)
print(loaded["track"], loaded["chapters"])`,
        expectedOutput: `Advanced [20, 21, 22]`,
        explanation: 'json.dump writes formatted JSON straight to the open file.',
      },
    ],
    editorStarterCode: `import json

course_data = {
    "school": "Learn Python School",
    "modules": ["Beginner", "Intermediate", "Advanced"],
    "total_lessons": 27,
    "active": True
}

serialized = json.dumps(course_data, indent=2)
print("JSON Output:")
print(serialized)

decoded = json.loads(serialized)
print("Decoded lesson count:", decoded["total_lessons"])`,
    editorExpectedOutput: `JSON Output:\n{\n  "school": "Learn Python School",\n  "modules": [\n    "Beginner",\n    "Intermediate",\n    "Advanced"\n  ],\n  "total_lessons": 27,\n  "active": true\n}\nDecoded lesson count: 27`,
    editorExplanation:
      'Notice Python True becomes JSON lowercase true when serialized, and returns to Python True when decoded.',
    exercises: [
      {
        id: 'sr-ex-1',
        title: 'Serialize Sorted Record to JSON',
        prompt:
          'Write a function to_clean_json(data) that converts a Python dict into a JSON string with keys sorted alphabetically (sort_keys=True).',
        starterCode: `import json

def to_clean_json(data):
    # Return JSON string with sorted keys
    return ""`,
        solutionCode: `import json

def to_clean_json(data):
    return json.dumps(data, sort_keys=True)`,
        hint: 'Pass sort_keys=True to json.dumps().',
        testCode: `import json
res = to_clean_json({"b": 2, "a": 1})
assert isinstance(res, str)
assert res.index('"a"') < res.index('"b"')
assert json.loads(res) == {"a": 1, "b": 2}`,
        explanation: 'sort_keys=True produces deterministic key ordering.',
      },
      {
        id: 'sr-ex-2',
        title: 'Extract Field from JSON String',
        prompt:
          'Write a function extract_field(json_str, key, default=None) that parses json_str and returns the value for key (or default if key is missing or json_str is invalid JSON).',
        starterCode: `import json

def extract_field(json_str, key, default=None):
    # Safely parse JSON and retrieve key
    pass`,
        solutionCode: `import json

def extract_field(json_str, key, default=None):
    try:
        data = json.loads(json_str)
        if isinstance(data, dict):
            return data.get(key, default)
        return default
    except json.JSONDecodeError:
        return default`,
        hint: 'Use try/except json.JSONDecodeError around json.loads(json_str).',
        testCode: `assert extract_field('{"name": "Python"}', "name") == "Python"
assert extract_field('{"name": "Python"}', "age", 0) == 0
assert extract_field('{bad json', "name", "fallback") == "fallback"`,
        explanation: 'Handling json.JSONDecodeError protects against malformed payloads.',
      },
    ],
    quiz: [
      {
        id: 'sr-q1',
        question: 'Which function converts a Python dictionary into a JSON-formatted string?',
        options: ['json.parse()', 'json.loads()', 'json.dumps()', 'json.stringify()'],
        correctIndex: 2,
        explanation: 'json.dumps() serializes a Python object into a JSON string.',
      },
      {
        id: 'sr-q2',
        question: 'How does Python None appear inside a serialized JSON string?',
        options: ['None', 'undefined', 'null', '""'],
        correctIndex: 2,
        explanation: 'JSON represents Python None as null.',
      },
      {
        id: 'sr-q3',
        question: 'Which exception is raised when json.loads() receives invalid JSON?',
        options: ['KeyError', 'json.JSONDecodeError', 'SyntaxError', 'TypeError'],
        correctIndex: 1,
        explanation: 'json.JSONDecodeError (a subclass of ValueError) indicates malformed JSON.',
      },
    ],
  },
  {
    number: 22,
    slug: 'partial-functions',
    title: 'Partial Functions',
    level: 'Advanced',
    topicCategory: 'Functions',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Pre-filling function arguments using functools.partial',
      'Fixing positional and keyword parameters cleanly',
      'Adapting multi-argument functions for callbacks like map() or sorted()',
      'Inspecting .func, .args, and .keywords on partial objects',
    ],
    introduction:
      'Partial functions let you derive a specialized function from a general one by locking in one or more arguments ahead of time. Python’s functools.partial makes this pattern clean and self-documenting.',
    detailedExplanation: [
      'Suppose you have a general power(base, exponent) function. Calling partial(power, exponent=2) creates a brand new callable square(base) that always supplies exponent=2.',
      'Unlike wrapping a function in a manual lambda, functools.partial preserves readable metadata and avoids late-binding loop variable bugs.',
      'Partials are especially handy when a callback expects a 1-argument function (such as map() or button click handlers), while your underlying helper takes extra configuration parameters.',
    ],
    syntaxTitle: 'Creating Specialized Callables with functools.partial',
    syntaxCode: `from functools import partial

def multiply(a, b):
    return a * b

double = partial(multiply, 2)
triple = partial(multiply, 3)
print(double(7), triple(7))`,
    syntaxNotes: [
      'Positional args passed to partial fill parameters from left to right.',
      'Keyword args passed to partial can still be overridden when calling the partial.',
      'Access original function via my_partial.func.',
    ],
    examples: [
      {
        title: 'Pre-Configuring Currency Formatting',
        description: 'Specialize a generic formatter for USD and EUR.',
        code: `from functools import partial

def format_price(amount, symbol="$", decimals=2):
    return f"{symbol}{amount:.{decimals}f}"

format_usd = partial(format_price, symbol="$")
format_eur = partial(format_price, symbol="EUR ")

print(format_usd(19.5))
print(format_eur(19.5))`,
        expectedOutput: `$19.50\nEUR 19.50`,
        explanation: 'Each partial locks in its currency symbol while keeping amount flexible.',
      },
      {
        title: 'Base-2 Integer Parsing',
        description: 'Bind base=2 on Python’s built-in int() function.',
        code: `from functools import partial

from_binary = partial(int, base=2)
print(from_binary("1010"))
print(from_binary("11111111"))`,
        expectedOutput: `10\n255`,
        explanation: 'partial works seamlessly with Python built-ins like int().',
      },
    ],
    editorStarterCode: `from functools import partial

def power(base, exponent):
    return base ** exponent

square = partial(power, exponent=2)
cube = partial(power, exponent=3)

for n in [2, 3, 4, 5]:
    print(f"{n}^2 = {square(n)}, {n}^3 = {cube(n)}")`,
    editorExpectedOutput: `2^2 = 4, 2^3 = 8\n3^2 = 9, 3^3 = 27\n4^2 = 16, 4^3 = 64\n5^2 = 25, 5^3 = 125`,
    editorExplanation:
      'square and cube are partial callables bound to exponent=2 and exponent=3.',
    exercises: [
      {
        id: 'pf-ex-1',
        title: 'Create a Tax Calculator Partial',
        prompt:
          'Using functools.partial and the given add_tax(amount, rate) function, create a partial function named add_vat that fixes rate=0.20.',
        starterCode: `from functools import partial

def add_tax(amount, rate):
    return round(amount * (1 + rate), 2)

# Create add_vat using partial
add_vat = None`,
        solutionCode: `from functools import partial

def add_tax(amount, rate):
    return round(amount * (1 + rate), 2)

add_vat = partial(add_tax, rate=0.20)`,
        hint: 'Use partial(add_tax, rate=0.20).',
        testCode: `from functools import partial
assert isinstance(add_vat, partial), "add_vat must be created with functools.partial"
assert add_vat(100) == 120.0
assert add_vat(50) == 60.0`,
        explanation: 'Fixing rate=0.20 lets callers invoke add_vat(amount) directly.',
      },
      {
        id: 'pf-ex-2',
        title: 'Build a Logger Prefix Partial',
        prompt:
          'Given log_msg(level, message) returning f"[{level}] {message}", create warning_log using partial so warning_log("Disk low") returns "[WARNING] Disk low".',
        starterCode: `from functools import partial

def log_msg(level, message):
    return f"[{level}] {message}"

warning_log = None`,
        solutionCode: `from functools import partial

def log_msg(level, message):
    return f"[{level}] {message}"

warning_log = partial(log_msg, "WARNING")`,
        hint: 'Pass "WARNING" as the first positional argument to partial(log_msg, ...).',
        testCode: `from functools import partial
assert isinstance(warning_log, partial)
assert warning_log("Disk low") == "[WARNING] Disk low"
assert warning_log("Retry") == "[WARNING] Retry"`,
        explanation: 'The first positional argument binds level="WARNING" cleanly.',
      },
    ],
    quiz: [
      {
        id: 'pf-q1',
        question: 'Where do you import partial from in Python’s standard library?',
        options: ['itertools', 'functools', 'operator', 'collections'],
        correctIndex: 1,
        explanation: 'partial lives in the functools module.',
      },
      {
        id: 'pf-q2',
        question: 'What does functools.partial(fn, 10) return?',
        options: [
          'The immediate output of fn(10)',
          'A new callable with 10 pre-bound as the first positional argument',
          'A list of 10 copies of fn',
          'A string representation of fn',
        ],
        correctIndex: 1,
        explanation: 'partial returns a new callable object without running fn immediately.',
      },
      {
        id: 'pf-q3',
        question: 'Can keyword arguments bound in partial(..., rate=0.1) be overridden when called?',
        options: [
          'Yes, by passing rate=0.2 at call time',
          'No, they raise TypeError if passed again',
          'Only if the function uses *args',
          'Only for integer arguments',
        ],
        correctIndex: 0,
        explanation: 'Bound keyword arguments act like defaults that can still be overridden at call time.',
      },
    ],
  },
  {
    number: 23,
    slug: 'code-introspection',
    title: 'Code Introspection',
    level: 'Advanced',
    topicCategory: 'OOP',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Inspecting objects dynamically with type(), isinstance(), and issubclass()',
      'Discovering attributes and methods with dir(), hasattr(), and getattr()',
      'Reading docstrings (__doc__) and function signatures with inspect.signature()',
      'Checking callability with callable()',
    ],
    introduction:
      'Code introspection is Python’s ability to examine its own objects, types, attributes, and functions at runtime. Frameworks, test runners, and debuggers rely heavily on introspection.',
    detailedExplanation: [
      'Use isinstance(obj, ClassName) rather than type(obj) == ClassName when checking types, because isinstance() respects inheritance.',
      'dir(obj) returns a list of attribute and method names available on an object. Pair it with hasattr(obj, "attr") and getattr(obj, "attr", default) to access properties dynamically by string name.',
      'The standard inspect module goes even deeper, letting you read parameter lists with inspect.signature(fn) and retrieve docstrings via inspect.getdoc(fn).',
    ],
    syntaxTitle: 'Built-In and inspect Module Introspection',
    syntaxCode: `import inspect

def greet(name: str, excited: bool = False) -> str:
    """Return a greeting."""
    return f"Hi {name}{'!' if excited else '.'}"

print(isinstance(greet, object), callable(greet))
print("Signature:", inspect.signature(greet))
print("Docstring:", inspect.getdoc(greet))`,
    syntaxNotes: [
      'getattr(obj, name, fallback) avoids AttributeError when an attribute may not exist.',
      'callable(x) returns True for functions, classes, and instances implementing __call__.',
      'Use [m for m in dir(obj) if not m.startswith("_")] to list public attributes.',
    ],
    examples: [
      {
        title: 'Dynamic Attribute Lookup with getattr',
        description: 'Inspect and invoke methods safely by name.',
        code: `class Report:
    title = "Q4 Summary"
    def export(self):
        return "Exported Q4 Summary"

r = Report()
print("Has title:", hasattr(r, "title"))
print("Title:", getattr(r, "title"))
if hasattr(r, "export") and callable(getattr(r, "export")):
    print(getattr(r, "export")())`,
        expectedOutput: `Has title: True\nTitle: Q4 Summary\nExported Q4 Summary`,
        explanation: 'hasattr and getattr let code inspect capabilities safely before calling them.',
      },
      {
        title: 'Listing Public Methods of str',
        description: 'Filter out dunder attributes with dir().',
        code: `public = [name for name in dir("") if not name.startswith("_")]
print("Public str methods count:", len(public))
print("Sample:", public[:6])`,
        expectedOutput: `Public str methods count: 47\nSample: ['capitalize', 'casefold', 'center', 'count', 'encode', 'endswith']`,
        explanation: 'Filtering out names starting with "_" reveals the public API of any Python object.',
      },
    ],
    editorStarterCode: `import inspect

class Course:
    """Represents a Python learning track."""
    def __init__(self, title, lessons):
        self.title = title
        self.lessons = lessons

    def count(self):
        return len(self.lessons)

c = Course("Python", ["Intro", "Types"])
print("Type:", type(c).__name__)
print("Is Course instance:", isinstance(c, Course))
print("Public members:", [a for a in dir(c) if not a.startswith("_")])
print("count signature:", inspect.signature(c.count))`,
    editorExpectedOutput: `Type: Course\nIs Course instance: True\nPublic members: ['count', 'lessons', 'title']\ncount signature: ()`,
    editorExplanation:
      'dir(c) shows both instance attributes (lessons, title) and class methods (count).',
    exercises: [
      {
        id: 'ci-ex-1',
        title: 'Count Public Callable Methods',
        prompt:
          'Write a function public_methods(obj) that returns a sorted list of all public (not starting with "_") attribute names on obj that are callable.',
        starterCode: `def public_methods(obj):
    # Return sorted list of public callable method names
    return []`,
        solutionCode: `def public_methods(obj):
    return sorted([
        name for name in dir(obj)
        if not name.startswith("_") and callable(getattr(obj, name))
    ])`,
        hint: 'Loop over dir(obj), skip names starting with "_", and check callable(getattr(obj, name)).',
        testCode: `class Demo:
    x = 10
    def alpha(self): pass
    def beta(self): pass

assert public_methods(Demo()) == ["alpha", "beta"]`,
        explanation: 'x is excluded because it is an int (not callable), leaving alpha and beta.',
      },
      {
        id: 'ci-ex-2',
        title: 'List Parameter Names with inspect',
        prompt:
          'Import inspect and write param_names(fn) returning a list of parameter names for any Python function fn.',
        starterCode: `import inspect

def param_names(fn):
    # Return list of parameter name strings
    return []`,
        solutionCode: `import inspect

def param_names(fn):
    return list(inspect.signature(fn).parameters.keys())`,
        hint: 'inspect.signature(fn).parameters is an ordered mapping of parameter names.',
        testCode: `def sample(a, b, c=5): pass
assert param_names(sample) == ["a", "b", "c"]`,
        explanation: 'inspect.signature(fn).parameters exposes each parameter name in order.',
      },
    ],
    quiz: [
      {
        id: 'ci-q1',
        question: 'Why is isinstance(x, Animal) usually preferred over type(x) == Animal?',
        options: [
          'isinstance() also returns True for subclasses of Animal',
          'type() only works on strings',
          'isinstance() mutates the object',
          'type() raises TypeError on custom classes',
        ],
        correctIndex: 0,
        explanation: 'isinstance() honors inheritance hierarchies, while type() checks exact identity.',
      },
      {
        id: 'ci-q2',
        question: 'Which built-in retrieves an attribute by string name with an optional fallback?',
        options: ['hasattr()', 'getattr()', 'dir()', 'vars()'],
        correctIndex: 1,
        explanation: 'getattr(obj, "name", default) returns the attribute value or default if missing.',
      },
      {
        id: 'ci-q3',
        question: 'Which standard module provides signature() to inspect function parameters?',
        options: ['introspect', 'meta', 'inspect', 'typing'],
        correctIndex: 2,
        explanation: 'The built-in inspect module exposes inspect.signature().',
      },
    ],
  },
  {
    number: 24,
    slug: 'closures',
    title: 'Closures',
    level: 'Advanced',
    topicCategory: 'Functions',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Nested functions and lexical scoping in Python (LEGB rule)',
      'How a closure remembers variables from its enclosing function',
      'Updating closed-over state using the nonlocal keyword',
      'Factory functions that build stateful helpers without full classes',
    ],
    introduction:
      'In Python, functions are first-class objects: you can define a function inside another function and return it. When the inner function remembers variables from the outer function even after the outer function finishes, that is called a closure.',
    detailedExplanation: [
      'When an outer function returns an inner function, Python bundles the inner function together with references to the enclosing local variables it uses.',
      'Reading an outer variable inside an inner function works automatically. However, if you want to reassign an outer variable (like incrementing a counter), you must declare nonlocal count inside the inner function so Python modifies the enclosing variable rather than creating a new local one.',
      'Closures are the foundation of Python decorators and clean function factories.',
    ],
    syntaxTitle: 'Closure Factory and nonlocal State',
    syntaxCode: `def make_multiplier(factor):
    def multiply(value):
        return value * factor
    return multiply

times_5 = make_multiplier(5)
print(times_5(8))`,
    syntaxNotes: [
      'Python resolves names using LEGB: Local, Enclosing, Global, Built-in.',
      'Use nonlocal var_name to rebind a variable from an enclosing function.',
      'Each call to the outer factory creates an independent closure environment.',
    ],
    examples: [
      {
        title: 'Stateful Counter Closure with nonlocal',
        description: 'Build independent counter functions without a class.',
        code: `def make_counter(start=0):
    count = start
    def step():
        nonlocal count
        count += 1
        return count
    return step

c1 = make_counter()
c2 = make_counter(10)
print(c1(), c1(), c2())`,
        expectedOutput: `1 2 11`,
        explanation: 'c1 and c2 each capture their own separate count variable.',
      },
      {
        title: 'Greeting Factory Closure',
        description: 'Capture configuration in an enclosing scope.',
        code: `def greeter(prefix):
    def greet(name):
        return f"{prefix}, {name}!"
    return greet

welcome = greeter("Welcome")
print(welcome("Nora"))`,
        expectedOutput: `Welcome, Nora!`,
        explanation: 'prefix stays accessible to greet even after greeter() has returned.',
      },
    ],
    editorStarterCode: `def make_threshold_checker(minimum):
    passed_count = 0

    def check(score):
        nonlocal passed_count
        if score >= minimum:
            passed_count += 1
            return f"Pass ({passed_count} passed so far)"
        return "Retry"

    return check

quiz_check = make_threshold_checker(70)
print(quiz_check(65))
print(quiz_check(82))
print(quiz_check(91))`,
    editorExpectedOutput: `Retry\nPass (1 passed so far)\nPass (2 passed so far)`,
    editorExplanation:
      'quiz_check retains both minimum (70) and the mutable passed_count across calls.',
    exercises: [
      {
        id: 'cl-ex-1',
        title: 'Build an Adder Closure Factory',
        prompt:
          'Write a function make_adder(offset) that returns an inner function taking x and returning x + offset.',
        starterCode: `def make_adder(offset):
    # Return closure adding offset to x
    pass`,
        solutionCode: `def make_adder(offset):
    def adder(x):
        return x + offset
    return adder`,
        hint: 'Define def adder(x): inside make_adder and return adder (without parentheses).',
        testCode: `add_10 = make_adder(10)
add_3 = make_adder(3)
assert add_10(5) == 15
assert add_3(5) == 8`,
        explanation: 'Returning adder without calling it returns the closure function itself.',
      },
      {
        id: 'cl-ex-2',
        title: 'Build a Running Accumulator with nonlocal',
        prompt:
          'Write a function make_accumulator(initial=0) that returns a function add(value) which adds value to the running total using nonlocal and returns the updated total.',
        starterCode: `def make_accumulator(initial=0):
    # Maintain total and return inner add(value) function
    pass`,
        solutionCode: `def make_accumulator(initial=0):
    total = initial
    def add(value):
        nonlocal total
        total += value
        return total
    return add`,
        hint: 'Declare nonlocal total inside add(value).',
        testCode: `acc = make_accumulator(10)
assert acc(5) == 15
assert acc(3) == 18
other = make_accumulator()
assert other(7) == 7`,
        explanation: 'nonlocal allows add() to rebind total inside make_accumulator’s scope.',
      },
    ],
    quiz: [
      {
        id: 'cl-q1',
        question: 'What makes a nested function a closure?',
        options: [
          'It is compiled to C',
          'It captures and remembers variables from its enclosing function scope',
          'It always uses global variables',
          'It takes no arguments',
        ],
        correctIndex: 1,
        explanation: 'A closure binds free variables from the enclosing scope so they survive after the outer function returns.',
      },
      {
        id: 'cl-q2',
        question: 'Which keyword lets an inner function reassign a variable in its enclosing function?',
        options: ['global', 'outer', 'nonlocal', 'static'],
        correctIndex: 2,
        explanation: 'nonlocal targets the nearest enclosing function scope (excluding global).',
      },
      {
        id: 'cl-q3',
        question: 'What does Python’s LEGB scope lookup order stand for?',
        options: [
          'Local, Enclosing, Global, Built-in',
          'List, Enum, Generator, Block',
          'Lexical, External, General, Base',
          'Local, Exported, Global, Bound',
        ],
        correctIndex: 0,
        explanation: 'Python resolves identifiers from Local -> Enclosing -> Global -> Built-in.',
      },
    ],
  },
  {
    number: 25,
    slug: 'decorators',
    title: 'Decorators',
    level: 'Advanced',
    topicCategory: 'Functions',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'How decorators wrap functions to add behavior without modifying source code',
      'Applying @decorator syntax cleanly above def',
      'Forwarding arbitrary arguments with *args and **kwargs in wrappers',
      'Preserving function name and docstring with @functools.wraps',
    ],
    introduction:
      'Decorators let you wrap an existing function to add cross-cutting behavior—such as logging, caching, timing, or access checks—using clean @decorator syntax.',
    detailedExplanation: [
      'A decorator is simply a callable that accepts a function func, defines an inner wrapper(*args, **kwargs) function that runs code before and/or after calling func(*args, **kwargs), and returns wrapper.',
      'Writing @my_decorator right above def greet(): is syntactic sugar for greet = my_decorator(greet).',
      'Always decorate your inner wrapper with @functools.wraps(func) so the wrapped function keeps its original __name__ and __doc__ metadata.',
    ],
    syntaxTitle: 'Decorator Pattern with functools.wraps',
    syntaxCode: `from functools import wraps

def log_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"Calling {func.__name__}")
        return func(*args, **kwargs)
    return wrapper

@log_calls
def add(a, b):
    return a + b

print(add(3, 4))`,
    syntaxNotes: [
      'Remember to return the wrapper result: return func(*args, **kwargs).',
      'Using *args and **kwargs inside wrapper makes your decorator reusable on any function signature.',
      '@wraps(func) copies __name__ and __doc__ onto wrapper.',
    ],
    examples: [
      {
        title: 'Uppercase Result Decorator',
        description: 'Transform the return string of any decorated function.',
        code: `from functools import wraps

def shout(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs).upper()
    return wrapper

@shout
def greet(name):
    return f"hello, {name}"

print(greet("python"))`,
        expectedOutput: `HELLO, PYTHON`,
        explanation: 'wrapper intercepts the return value of greet and converts it to uppercase.',
      },
      {
        title: 'Call Counter Decorator',
        description: 'Track how many times a function is called.',
        code: `from functools import wraps

def count_calls(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        wrapper.calls += 1
        return func(*args, **kwargs)
    wrapper.calls = 0
    return wrapper

@count_calls
def ping():
    return "pong"

ping()
ping()
print("Total calls:", ping.calls)`,
        expectedOutput: `Total calls: 2`,
        explanation: 'Attaching .calls to wrapper tracks invocations cleanly.',
      },
    ],
    editorStarterCode: `from functools import wraps

def audit(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        print(f"-> Starting {func.__name__} with {args}")
        result = func(*args, **kwargs)
        print(f"<- Finished {func.__name__} => {result}")
        return result
    return wrapper

@audit
def multiply(x, y):
    """Multiply two numbers."""
    return x * y

print("Result:", multiply(6, 7))
print("Function name preserved:", multiply.__name__)`,
    editorExpectedOutput: `-> Starting multiply with (6, 7)\n<- Finished multiply => 42\nResult: 42\nFunction name preserved: multiply`,
    editorExplanation:
      '@audit wraps multiply, logs entry and exit, returns 42, and keeps multiply.__name__ == "multiply".',
    exercises: [
      {
        id: 'dc2-ex-1',
        title: 'Write a Double-Return Decorator',
        prompt:
          'Write a decorator double_result(func) using @wraps(func) that calls func(*args, **kwargs) and returns its result multiplied by 2.',
        starterCode: `from functools import wraps

def double_result(func):
    # Return wrapper that doubles func's return value
    pass`,
        solutionCode: `from functools import wraps

def double_result(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        return func(*args, **kwargs) * 2
    return wrapper`,
        hint: 'Define wrapper(*args, **kwargs) with @wraps(func) and return func(*args, **kwargs) * 2.',
        testCode: `@double_result
def add(a, b):
    """Add two numbers."""
    return a + b

assert add(3, 4) == 14
assert add.__name__ == "add"`,
        explanation: '3 + 4 = 7, doubled to 14, while @wraps preserves __name__.',
      },
      {
        id: 'dc2-ex-2',
        title: 'Require Positive Arguments Decorator',
        prompt:
          'Write a decorator require_positive(func) that checks all positional args; if any arg <= 0, raise ValueError("Arguments must be positive"), otherwise return func(*args, **kwargs).',
        starterCode: `from functools import wraps

def require_positive(func):
    # Validate all positional args > 0
    pass`,
        solutionCode: `from functools import wraps

def require_positive(func):
    @wraps(func)
    def wrapper(*args, **kwargs):
        for val in args:
            if val <= 0:
                raise ValueError("Arguments must be positive")
        return func(*args, **kwargs)
    return wrapper`,
        hint: 'Loop over val in args inside wrapper before calling func.',
        testCode: `@require_positive
def area(w, h):
    return w * h

assert area(4, 5) == 20
failed = False
try:
    area(-2, 5)
except ValueError:
    failed = True
assert failed`,
        explanation: 'Pre-condition validation in a decorator separates input checks from business math.',
      },
    ],
    quiz: [
      {
        id: 'dc2-q1',
        question: 'What is @dec above def foo(): equivalent to?',
        options: [
          'foo = dec(foo)',
          'dec = foo(dec)',
          'foo = dec()',
          'import dec as foo',
        ],
        correctIndex: 0,
        explanation: '@dec passes foo into dec and rebinds the name foo to the returned wrapper.',
      },
      {
        id: 'dc2-q2',
        question: 'Why is @functools.wraps(func) used inside decorators?',
        options: [
          'To make the wrapper execute asynchronously',
          'To preserve the original function’s __name__ and __doc__',
          'To cache return values automatically',
          'To convert positional args into keyword args',
        ],
        correctIndex: 1,
        explanation: 'Without @wraps(func), the decorated function would report its name as "wrapper".',
      },
      {
        id: 'dc2-q3',
        question: 'Why should a decorator wrapper accept (*args, **kwargs)?',
        options: [
          'So it works on functions with any number of positional or keyword parameters',
          'Because Python forbids zero-arg wrapper functions',
          'To prevent exceptions from being raised',
          'To automatically convert arguments to strings',
        ],
        correctIndex: 0,
        explanation: 'Forwarding *args and **kwargs makes the decorator signature-agnostic.',
      },
    ],
  },
  {
    number: 26,
    slug: 'map-filter-reduce',
    title: 'Map, Filter, Reduce',
    level: 'Advanced',
    topicCategory: 'Functions',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Transforming every element lazily with map(func, iterable)',
      'Selecting matching elements lazily with filter(predicate, iterable)',
      'Combining a sequence into one value with functools.reduce()',
      'Comparing map/filter with Python list comprehensions',
    ],
    introduction:
      'map(), filter(), and functools.reduce() are classic functional programming tools built into Python. They let you express data transformation pipelines as clean compositions of small functions.',
    detailedExplanation: [
      'map(fn, iterable) applies fn to every item and returns a lazy map iterator. Wrap it in list(...) or loop over it to consume the values.',
      'filter(predicate, iterable) keeps only the items for which predicate(item) returns True, also returning a lazy iterator.',
      'reduce(fn, iterable, initializer) from functools repeatedly combines two values at a time from left to right until a single cumulative value remains.',
    ],
    syntaxTitle: 'Functional Pipeline with map, filter, and reduce',
    syntaxCode: `from functools import reduce

nums = [1, 2, 3, 4, 5, 6]
evens = list(filter(lambda n: n % 2 == 0, nums))
doubled = list(map(lambda n: n * 2, evens))
total = reduce(lambda acc, x: acc + x, doubled, 0)

print(evens, doubled, total)`,
    syntaxNotes: [
      'In Python 3, map() and filter() return iterators, not lists—wrap in list() to print or index.',
      'reduce() was moved to the functools module in Python 3.',
      'Supplying an initial value as the 3rd argument to reduce() prevents TypeError on empty iterables.',
    ],
    examples: [
      {
        title: 'Normalizing Strings with map()',
        description: 'Apply str.strip cleanly to every item in a list.',
        code: `raw = ["  python ", " data", "code  "]
cleaned = list(map(str.strip, raw))
print(cleaned)`,
        expectedOutput: `['python', 'data', 'code']`,
        explanation: 'Passing existing functions like str.strip directly to map() avoids needing a lambda.',
      },
      {
        title: 'Product of Numbers with reduce()',
        description: 'Multiply all elements into a single result.',
        code: `from functools import reduce

factors = [2, 3, 4, 5]
product = reduce(lambda acc, x: acc * x, factors, 1)
print("Product:", product)`,
        expectedOutput: `Product: 120`,
        explanation: 'reduce starts with acc=1 and multiplies 1*2*3*4*5 = 120.',
      },
    ],
    editorStarterCode: `from functools import reduce

scores = [45, 72, 88, 61, 95, 54]
passing = list(filter(lambda s: s >= 65, scores))
curved = list(map(lambda s: min(100, s + 5), passing))
combined = reduce(lambda a, b: a + b, curved, 0)

print("Passing:", passing)
print("Curved (+5):", curved)
print("Sum of curved passing scores:", combined)`,
    editorExpectedOutput: `Passing: [72, 88, 95]\nCurved (+5): [77, 93, 100]\nSum of curved passing scores: 270`,
    editorExplanation:
      'filter keeps scores >= 65, map adds 5 capped at 100, and reduce sums the resulting scores.',
    exercises: [
      {
        id: 'mf-ex-1',
        title: 'Filter and Square with filter & map',
        prompt:
          'Write a function square_odds(numbers) using filter() and map() that keeps only odd integers and returns a list of their squares.',
        starterCode: `def square_odds(numbers):
    # Use filter and map to return squares of odd numbers
    return []`,
        solutionCode: `def square_odds(numbers):
    odds = filter(lambda n: n % 2 != 0, numbers)
    return list(map(lambda n: n * n, odds))`,
        hint: 'First filter with n % 2 != 0, then map with n * n, and wrap in list().',
        testCode: `assert square_odds([1, 2, 3, 4, 5]) == [1, 9, 25]
assert square_odds([2, 4, 6]) == []`,
        explanation: 'Chaining filter into map processes only the odd elements lazily.',
      },
      {
        id: 'mf-ex-2',
        title: 'Join Longest String with reduce',
        prompt:
          'Import reduce from functools and write longest_word(words) using reduce() to return the longest string in a non-empty list.',
        starterCode: `from functools import reduce

def longest_word(words):
    # Use reduce to return the longest word
    return ""`,
        solutionCode: `from functools import reduce

def longest_word(words):
    return reduce(lambda best, w: w if len(w) > len(best) else best, words)`,
        hint: 'Compare len(w) > len(best) inside the reduce lambda.',
        testCode: `assert longest_word(["code", "python", "ai"]) == "python"
assert longest_word(["single"]) == "single"`,
        explanation: 'reduce carries forward whichever string has the greater length.',
      },
    ],
    quiz: [
      {
        id: 'mf-q1',
        question: 'What does map(int, ["1", "2", "3"]) return in Python 3?',
        options: [
          'A list [1, 2, 3]',
          'A lazy map iterator object',
          'A tuple (1, 2, 3)',
          'An integer 6',
        ],
        correctIndex: 1,
        explanation: 'Python 3 map() and filter() return lazy iterators; pass them to list() to materialize.',
      },
      {
        id: 'mf-q2',
        question: 'Where is reduce() located in Python 3?',
        options: ['Built-in global scope', 'itertools', 'functools', 'math'],
        correctIndex: 2,
        explanation: 'Import it via from functools import reduce.',
      },
      {
        id: 'mf-q3',
        question: 'What happens when filter(lambda x: x > 10, [4, 12, 8, 15]) is converted with list()?',
        options: ['[False, True, False, True]', '[12, 15]', '[4, 8]', '[10]'],
        correctIndex: 1,
        explanation: 'filter() keeps only items where the predicate returns True.',
      },
    ],
  },
  {
    number: 27,
    slug: 'parsing-csv-files',
    title: 'Parsing CSV Files',
    level: 'Advanced',
    topicCategory: 'Advanced Python',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'Why Python’s csv module is safer than naive .split(",")',
      'Reading rows as lists with csv.reader and as dicts with csv.DictReader',
      'Writing structured rows with csv.writer and csv.DictWriter',
      'Using newline="" when opening CSV files for reading or writing',
    ],
    introduction:
      'Comma-Separated Values (CSV) is the universal tabular format for spreadsheets, exports, and datasets. Python’s built-in csv module handles quoted commas, escaped quotes, and header columns accurately.',
    detailedExplanation: [
      'Splitting CSV lines manually with line.split(",") breaks as soon as a field contains a comma inside quotes, such as "San Francisco, CA". Python’s csv.reader parses quoted fields and delimiters properly.',
      'csv.DictReader automatically treats the first row as column headers and yields each subsequent row as a dictionary keyed by column name (e.g., row["score"]).',
      'When reading or writing CSV files on disk, always pass newline="" to open() so the csv module manages line endings cleanly across operating systems.',
    ],
    syntaxTitle: 'csv.DictReader and csv.writer Usage',
    syntaxCode: `import csv
import io

csv_text = "name,score\\nMaya,94\\nLiam,88"
reader = csv.DictReader(io.StringIO(csv_text))
for row in reader:
    print(row["name"], int(row["score"]))`,
    syntaxNotes: [
      'Every value parsed by csv.reader or csv.DictReader starts as a string—convert numbers with int() or float().',
      'Pass newline="" to open(..., newline="", encoding="utf-8") when working with CSV files.',
      'Use csv.DictWriter(f, fieldnames=[...]) and writer.writeheader() to emit headered CSVs.',
    ],
    examples: [
      {
        title: 'Handling Quoted Commas with csv.reader',
        description: 'Parse rows containing commas inside double quotes.',
        code: `import csv
import io

raw = 'city,population\\n"Austin, TX",974000\\n"Seattle, WA",749000'
rows = list(csv.reader(io.StringIO(raw)))
print("Header:", rows[0])
print("First city:", rows[1][0], rows[1][1])`,
        expectedOutput: `Header: ['city', 'population']\nFirst city: Austin, TX 974000`,
        explanation: 'csv.reader preserves "Austin, TX" as a single field despite the internal comma.',
      },
      {
        title: 'Writing and Reading a CSV File',
        description: 'Write rows to /tmp/grades.csv and aggregate with DictReader.',
        code: `import csv

with open("/tmp/grades.csv", "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["student", "points"])
    writer.writerow(["Aria", 95])
    writer.writerow(["Noah", 87])

with open("/tmp/grades.csv", "r", newline="", encoding="utf-8") as f:
    total = sum(int(row["points"]) for row in csv.DictReader(f))
print("Total points:", total)`,
        expectedOutput: `Total points: 182`,
        explanation: 'csv.DictReader maps each row to {"student": ..., "points": ...} automatically.',
      },
    ],
    editorStarterCode: `import csv
import io

dataset = """lesson,minutes,level
Hello World,10,Beginner
Dictionaries,14,Intermediate
"Map, Filter, Reduce",14,Advanced"""

reader = csv.DictReader(io.StringIO(dataset))
total_minutes = 0

for row in reader:
    mins = int(row["minutes"])
    total_minutes += mins
    print(f"{row['level']}: {row['lesson']} ({mins} min)")

print("Total study minutes:", total_minutes)`,
    editorExpectedOutput: `Beginner: Hello World (10 min)\nIntermediate: Dictionaries (14 min)\nAdvanced: Map, Filter, Reduce (14 min)\nTotal study minutes: 38`,
    editorExplanation:
      'Notice "Map, Filter, Reduce" contains commas yet csv.DictReader parses the lesson title as a single column value.',
    exercises: [
      {
        id: 'cs-ex-1',
        title: 'Sum a CSV Column with DictReader',
        prompt:
          'Write a function sum_csv_column(csv_text, column_name) that parses csv_text (with headers) using io.StringIO and csv.DictReader, and returns the integer sum of column_name.',
        starterCode: `import csv
import io

def sum_csv_column(csv_text, column_name):
    # Parse csv_text and sum integers in column_name
    return 0`,
        solutionCode: `import csv
import io

def sum_csv_column(csv_text, column_name):
    reader = csv.DictReader(io.StringIO(csv_text))
    return sum(int(row[column_name]) for row in reader)`,
        hint: 'Wrap csv_text in io.StringIO(csv_text), pass it to csv.DictReader, and convert row[column_name] with int().',
        testCode: `sample = 'item,qty\\n"Apples, Red",4\\nBananas,6\\nCherries,5'
assert sum_csv_column(sample, "qty") == 15`,
        explanation: 'DictReader handles quoted commas and exposes columns by header name.',
      },
      {
        id: 'cs-ex-2',
        title: 'Export Rows to CSV String',
        prompt:
          'Write a function dicts_to_csv(rows, fieldnames) that uses io.StringIO and csv.DictWriter to serialize a list of dicts (including the header row) and returns the CSV string.',
        starterCode: `import csv
import io

def dicts_to_csv(rows, fieldnames):
    # Use io.StringIO and csv.DictWriter
    return ""`,
        solutionCode: `import csv
import io

def dicts_to_csv(rows, fieldnames):
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=fieldnames)
    writer.writeheader()
    writer.writerows(rows)
    return buf.getvalue().strip()`,
        hint: 'Call writer.writeheader() and writer.writerows(rows), then return buf.getvalue().',
        testCode: `import csv, io
out = dicts_to_csv([{"name": "Ada", "score": 99}], ["name", "score"])
parsed = list(csv.DictReader(io.StringIO(out)))
assert len(parsed) == 1
assert parsed[0]["name"] == "Ada" and parsed[0]["score"] == "99"`,
        explanation: 'DictWriter writes headers and maps dictionary keys to matching columns.',
      },
    ],
    quiz: [
      {
        id: 'cs-q1',
        question: 'Why should you use Python’s csv module instead of line.split(",")?',
        options: [
          'split(",") cannot handle commas inside quoted fields or escaped quotes',
          'csv module automatically converts every value into floats',
          'split(",") only works on files smaller than 1KB',
          'csv module connects directly to spreadsheets online',
        ],
        correctIndex: 0,
        explanation: 'CSV fields like "Austin, TX" contain commas inside quotes that naive split() breaks.',
      },
      {
        id: 'cs-q2',
        question: 'What does csv.DictReader yield for each data row?',
        options: ['A list of strings', 'A tuple of ints', 'A dictionary keyed by header names', 'A JSON string'],
        correctIndex: 2,
        explanation: 'DictReader maps header column names to each row’s values.',
      },
      {
        id: 'cs-q3',
        question: 'Which argument should be passed to open() when reading or writing CSV files?',
        options: ['delimiter=","', 'newline=""', 'csv=True', 'raw=True'],
        correctIndex: 1,
        explanation: 'Passing newline="" prevents double blank lines or newline translation bugs.',
      },
    ],
  },
];
