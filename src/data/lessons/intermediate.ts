import type { Lesson } from '../../types/curriculum';

export const INTERMEDIATE_LESSONS: Lesson[] = [
  {
    number: 11,
    slug: 'dictionaries',
    title: 'Dictionaries',
    level: 'Intermediate',
    topicCategory: 'Data Types',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Storing key-value pairs using curly braces {}',
      'Safe lookups with .get(key, default) vs bracket indexing',
      'Adding, updating, and deleting keys with del and .pop()',
      'Iterating over .keys(), .values(), and .items()',
    ],
    introduction:
      'Dictionaries map unique keys to values, giving you instant O(1) lookup by name instead of searching through a list by numeric index. They are ideal for representing structured records, configuration maps, and frequency counts.',
    detailedExplanation: [
      'Each entry in a dictionary is a key: value pair separated by commas. Keys must be immutable (strings, numbers, or tuples), while values can be any Python object including lists or nested dictionaries.',
      'Accessing a missing key with d["missing"] raises a KeyError, whereas d.get("missing", fallback) safely returns your fallback value (or None by default).',
      'When looping over a dictionary, d.items() yields (key, value) tuples so you can unpack both cleanly in a single for loop.',
    ],
    syntaxTitle: 'Dictionary Creation, Access, and Iteration',
    syntaxCode: `student = {"name": "Aria", "grade": 92, "active": True}
print(student.get("track", "General"))
student["grade"] = 95

for key, val in student.items():
    print(f"{key}: {val}")`,
    syntaxNotes: [
      'Dictionary keys are unique; assigning an existing key overwrites its previous value.',
      'Use "key" in my_dict to check membership quickly.',
      'Dictionaries preserve insertion order in Python 3.7+.',
    ],
    examples: [
      {
        title: 'Counting Word Frequencies',
        description: 'Build a frequency map with .get().',
        code: `words = ["py", "js", "py", "sql", "py", "js"]
counts = {}
for w in words:
    counts[w] = counts.get(w, 0) + 1
print(counts)`,
        expectedOutput: `{'py': 3, 'js': 2, 'sql': 1}`,
        explanation: 'counts.get(w, 0) returns 0 the first time a word is seen, then increments cleanly.',
      },
      {
        title: 'Updating and Merging Dictionaries',
        description: 'Combine dictionary entries with | or .update().',
        code: `defaults = {"theme": "light", "font_size": 14}
overrides = {"font_size": 16, "line_numbers": True}
settings = defaults | overrides
print(settings)`,
        expectedOutput: `{'theme': 'light', 'font_size': 16, 'line_numbers': True}`,
        explanation: 'The | merge operator creates a new dictionary where right-hand keys override left-hand keys.',
      },
    ],
    editorStarterCode: `phonebook = {
    "Maya": "555-0142",
    "Noah": "555-0198",
    "Elena": "555-0115"
}

phonebook["Liam"] = "555-0177"
del phonebook["Noah"]

for name, number in phonebook.items():
    print(f"{name} -> {number}")`,
    editorExpectedOutput: `Maya -> 555-0142\nElena -> 555-0115\nLiam -> 555-0177`,
    editorExplanation:
      'We add "Liam", remove "Noah" with del, and iterate over the remaining entries with .items().',
    exercises: [
      {
        id: 'dc-ex-1',
        title: 'Build a Character Frequency Counter',
        prompt:
          'Write a function char_counts(text) that returns a dictionary mapping each character in text to how many times it appears.',
        starterCode: `def char_counts(text):
    counts = {}
    # Count each character in text
    return counts

print(char_counts("banana"))`,
        solutionCode: `def char_counts(text):
    counts = {}
    for ch in text:
        counts[ch] = counts.get(ch, 0) + 1
    return counts`,
        hint: 'Iterate over ch in text and update counts[ch] = counts.get(ch, 0) + 1.',
        testCode: `assert char_counts("banana") == {"b": 1, "a": 3, "n": 2}
assert char_counts("") == {}`,
        explanation: '.get(ch, 0) avoids KeyError when encountering a character for the first time.',
      },
      {
        id: 'dc-ex-2',
        title: 'Total Price from Inventory Dictionary',
        prompt:
          'Write a function cart_total(prices, cart) where prices is a dict like {"apple": 2, "bread": 3} and cart is a list of item names. Return the total cost (ignore items not in prices).',
        starterCode: `def cart_total(prices, cart):
    total = 0
    # Sum prices for items present in cart
    return total`,
        solutionCode: `def cart_total(prices, cart):
    total = 0
    for item in cart:
        total += prices.get(item, 0)
    return total`,
        hint: 'Use prices.get(item, 0) inside a loop over cart.',
        testCode: `p = {"apple": 2, "bread": 3, "milk": 4}
assert cart_total(p, ["apple", "milk", "apple"]) == 8
assert cart_total(p, ["unknown"]) == 0`,
        explanation: 'Using prices.get(item, 0) safely adds 0 if an item is missing from prices.',
      },
    ],
    quiz: [
      {
        id: 'dc-q1',
        question: 'What happens if you access d["missing_key"] when the key is absent?',
        options: ['Returns None', 'Returns ""', 'Raises KeyError', 'Creates the key'],
        correctIndex: 2,
        explanation: 'Square-bracket lookup raises KeyError for missing keys; use .get() to supply a default.',
      },
      {
        id: 'dc-q2',
        question: 'Which dictionary method yields both keys and values during iteration?',
        options: ['.pairs()', '.entries()', '.items()', '.values()'],
        correctIndex: 2,
        explanation: 'dict.items() returns (key, value) pairs.',
      },
      {
        id: 'dc-q3',
        question: 'Which object CANNOT be used as a Python dictionary key?',
        options: ['A string "age"', 'An integer 42', 'A tuple (1, 2)', 'A list [1, 2]'],
        correctIndex: 3,
        explanation: 'Lists are mutable and unhashable, so they cannot be dictionary keys.',
      },
    ],
  },
  {
    number: 12,
    slug: 'modules-and-packages',
    title: 'Modules and Packages',
    level: 'Intermediate',
    topicCategory: 'Python Basics',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Importing Python standard library modules with import and from ... import',
      'Aliasing modules with as for concise code',
      'How packages organize related modules with __init__.py',
      'Exploring standard modules like math, random, datetime, and collections',
    ],
    introduction:
      'As programs grow beyond a single file, organizing code into modules and packages keeps projects maintainable. A module is simply a .py file containing reusable functions and classes, and Python ships with a rich standard library of built-in modules.',
    detailedExplanation: [
      'Use import math to load the entire math module and access math.sqrt(25). Alternatively, from math import sqrt, pi brings specific symbols directly into your current namespace.',
      'A package is a directory containing multiple modules (and optionally an __init__.py file), allowing structured imports like from urllib.parse import urlparse.',
      'The if __name__ == "__main__": guard lets a module define reusable functions while only running script-level demo code when executed directly.',
    ],
    syntaxTitle: 'Import Patterns and Module Aliases',
    syntaxCode: `import math
from datetime import date
import statistics as stats

print(math.sqrt(81))
print(stats.mean([10, 20, 30]))
print(date(2026, 12, 17))`,
    syntaxNotes: [
      'Prefer explicit imports (from math import sqrt) over wildcard imports (from math import *).',
      'dir(module) lists the functions and attributes exposed by any imported module.',
      'Standard library modules work immediately without installing external packages.',
    ],
    examples: [
      {
        title: 'Using math and statistics Modules',
        description: 'Perform numeric calculations using standard library tools.',
        code: `import math
import statistics as stats

scores = [78, 85, 92, 88, 97]
print("Mean:", stats.mean(scores))
print("Ceiling of pi:", math.ceil(math.pi))`,
        expectedOutput: `Mean: 88\nCeiling of pi: 4`,
        explanation: 'math and statistics provide tested mathematical functions right out of the box.',
      },
      {
        title: 'Using collections.Counter',
        description: 'Import Counter from the collections package.',
        code: `from collections import Counter

votes = ["python", "python", "sql", "python", "sql"]
tally = Counter(votes)
print(tally.most_common(2))`,
        expectedOutput: `[('python', 3), ('sql', 2)]`,
        explanation: 'Counter is a dictionary subclass in collections built for counting hashable items.',
      },
    ],
    editorStarterCode: `import math
from collections import defaultdict

grouped = defaultdict(list)
students = [("Beginner", "Leo"), ("Advanced", "Maya"), ("Beginner", "Zoe")]

for level, name in students:
    grouped[level].append(name)

print("Hypotenuse(3, 4):", math.hypot(3, 4))
print("Grouped:", dict(grouped))`,
    editorExpectedOutput: `Hypotenuse(3, 4): 5.0\nGrouped: {'Beginner': ['Leo', 'Zoe'], 'Advanced': ['Maya']}`,
    editorExplanation:
      'defaultdict(list) automatically creates an empty list for unseen keys, and math.hypot computes sqrt(3^2 + 4^2).',
    exercises: [
      {
        id: 'mp-ex-1',
        title: 'Circle Geometry with math',
        prompt:
          'Import the math module and write a function circle_area(radius) returning math.pi * radius ** 2 rounded to 2 decimal places.',
        starterCode: `import math

def circle_area(radius):
    # Return area rounded to 2 decimals
    pass`,
        solutionCode: `import math

def circle_area(radius):
    return round(math.pi * radius ** 2, 2)`,
        hint: 'Use round(math.pi * radius ** 2, 2).',
        testCode: `assert circle_area(1) == 3.14
assert circle_area(5) == 78.54`,
        explanation: 'math.pi provides high-precision pi and round(..., 2) rounds to 2 decimal places.',
      },
      {
        id: 'mp-ex-2',
        title: 'Most Frequent Word with Counter',
        prompt:
          'Import Counter from collections and write top_word(words) returning the single most common word from a non-empty list.',
        starterCode: `from collections import Counter

def top_word(words):
    # Return the most frequent string in words
    pass`,
        solutionCode: `from collections import Counter

def top_word(words):
    return Counter(words).most_common(1)[0][0]`,
        hint: 'Counter(words).most_common(1) returns a list with one (word, count) tuple.',
        testCode: `assert top_word(["a", "b", "a", "c", "a"]) == "a"
assert top_word(["python", "code", "code"]) == "code"`,
        explanation: 'most_common(1)[0][0] extracts the top key from the (item, count) tuple.',
      },
    ],
    quiz: [
      {
        id: 'mp-q1',
        question: 'Which statement imports only the sqrt function from the math module?',
        options: [
          'import math.sqrt',
          'from math import sqrt',
          'include sqrt from math',
          'using math.sqrt',
        ],
        correctIndex: 1,
        explanation: 'from <module> import <symbol> imports a specific object directly.',
      },
      {
        id: 'mp-q2',
        question: 'Why do developers use import statistics as stats?',
        options: [
          'To make the module run faster',
          'To give the module a shorter local alias',
          'To copy the module onto disk',
          'To convert functions into classes',
        ],
        correctIndex: 1,
        explanation: 'The as keyword binds the module to a convenient alias in the current file.',
      },
      {
        id: 'mp-q3',
        question: 'What is the purpose of if __name__ == "__main__": in a module?',
        options: [
          'It forces the file to be imported twice',
          'It prevents functions from being defined',
          'It runs the block only when the file is executed directly, not when imported',
          'It declares a class constructor',
        ],
        correctIndex: 2,
        explanation: 'When imported, __name__ equals the module name; when run directly, __name__ is "__main__".',
      },
    ],
  },
  {
    number: 13,
    slug: 'input-and-output',
    title: 'Input and Output',
    level: 'Intermediate',
    topicCategory: 'Python Basics',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Reading and writing files safely with the with open(...) context manager',
      'File modes: "r" (read), "w" (write/overwrite), and "a" (append)',
      'Reading lines cleanly with .read(), .readline(), and iteration',
      'Using io.StringIO as an in-memory text stream',
    ],
    introduction:
      'Real applications persist notes, logs, and reports to files and read data back later. Python’s open() function paired with the with statement guarantees files are closed automatically—even if an error happens.',
    detailedExplanation: [
      'Always prefer with open(path, mode, encoding="utf-8") as f: over manually calling f.close(). When execution exits the indented with block, Python closes the file handle automatically.',
      'Mode "w" creates a new file or truncates an existing one, "a" appends to the end, and "r" opens an existing file for reading.',
      'For testing or streaming text in memory without touching disk, io.StringIO behaves exactly like an open text file object.',
    ],
    syntaxTitle: 'Context Manager File I/O',
    syntaxCode: `with open("/tmp/notes.txt", "w", encoding="utf-8") as f:
    f.write("Line 1\\nLine 2\\n")

with open("/tmp/notes.txt", "r", encoding="utf-8") as f:
    for line in f:
        print(line.strip())`,
    syntaxNotes: [
      'Always specify encoding="utf-8" for cross-platform text consistency.',
      '.write() does not automatically append a newline character (\\n).',
      'Iterating directly over a file object (for line in f) is memory-efficient for large files.',
    ],
    examples: [
      {
        title: 'Writing, Appending, and Reading a File',
        description: 'Run real file I/O inside the browser virtual filesystem.',
        code: `with open("/tmp/journal.txt", "w", encoding="utf-8") as f:
    f.write("Day 1: Started Python\\n")

with open("/tmp/journal.txt", "a", encoding="utf-8") as f:
    f.write("Day 2: Learned File I/O\\n")

with open("/tmp/journal.txt", "r", encoding="utf-8") as f:
    print(f.read().strip())`,
        expectedOutput: `Day 1: Started Python\nDay 2: Learned File I/O`,
        explanation: 'First "w" writes Day 1, then "a" appends Day 2, and "r" reads the full content.',
      },
      {
        title: 'In-Memory Streams with io.StringIO',
        description: 'Treat an in-memory string buffer just like a file.',
        code: `import io

buffer = io.StringIO("alpha\\nbeta\\ngamma")
lines = [line.strip().upper() for line in buffer]
print(lines)`,
        expectedOutput: `['ALPHA', 'BETA', 'GAMMA']`,
        explanation: 'io.StringIO supports .read(), .write(), and line-by-line iteration.',
      },
    ],
    editorStarterCode: `path = "/tmp/tasks.txt"
tasks = ["Review loops", "Practice file I/O", "Build a project"]

with open(path, "w", encoding="utf-8") as f:
    for t in tasks:
        f.write(t + "\\n")

with open(path, "r", encoding="utf-8") as f:
    loaded = [line.strip() for line in f]

print("Loaded tasks:", loaded)`,
    editorExpectedOutput: `Loaded tasks: ['Review loops', 'Practice file I/O', 'Build a project']`,
    editorExplanation:
      'Pyodide provides an in-browser virtual filesystem so /tmp/tasks.txt writes and reads cleanly.',
    exercises: [
      {
        id: 'io-ex-1',
        title: 'Write and Count Lines in a File',
        prompt:
          'Write a function save_and_count(filepath, lines) that writes each string in lines as a separate line to filepath, then reads filepath back and returns the number of non-empty lines.',
        starterCode: `def save_and_count(filepath, lines):
    # Write lines to filepath, then read and count non-empty lines
    pass`,
        solutionCode: `def save_and_count(filepath, lines):
    with open(filepath, "w", encoding="utf-8") as f:
        for item in lines:
            f.write(item + "\\n")
    with open(filepath, "r", encoding="utf-8") as f:
        return sum(1 for line in f if line.strip())`,
        hint: 'Use two with open(...) blocks: first with "w", then with "r".',
        testCode: `n = save_and_count("/tmp/test_io.txt", ["one", "two", "", "three"])
assert n == 3, f"Expected 3, got {n}"`,
        explanation: 'The context manager closes the write handle before opening for reading.',
      },
      {
        id: 'io-ex-2',
        title: 'Parse Non-Blank Lines from StringIO',
        prompt:
          'Given an io.StringIO stream, write read_clean_lines(stream) that returns a list of stripped, non-empty lines.',
        starterCode: `import io

def read_clean_lines(stream):
    # Return list of stripped non-empty lines
    pass`,
        solutionCode: `import io

def read_clean_lines(stream):
    return [line.strip() for line in stream if line.strip()]`,
        hint: 'Iterate over line in stream and filter with if line.strip().',
        testCode: `s = io.StringIO("  first \\n\\n  second\\n   \\nthird")
assert read_clean_lines(s) == ["first", "second", "third"]`,
        explanation: 'Filtering on line.strip() skips blank and whitespace-only lines.',
      },
    ],
    quiz: [
      {
        id: 'io-q1',
        question: 'Why is the with open(...) statement recommended over manual open/close?',
        options: [
          'It automatically closes the file even if an exception occurs',
          'It encrypts the file contents',
          'It converts binary files to JSON',
          'It prevents other programs from reading any files',
        ],
        correctIndex: 0,
        explanation: 'Context managers guarantee deterministic cleanup of file handles.',
      },
      {
        id: 'io-q2',
        question: 'Which open() mode adds new data to the end of an existing file without erasing it?',
        options: ['"r"', '"w"', '"a"', '"x"'],
        correctIndex: 2,
        explanation: 'Mode "a" stands for append.',
      },
      {
        id: 'io-q3',
        question: 'What does input() always return in Python 3?',
        options: ['int', 'str', 'bytes', 'bool'],
        correctIndex: 1,
        explanation: 'input() always returns a string (str); convert it with int() or float() if needed.',
      },
    ],
  },
  {
    number: 14,
    slug: 'generators',
    title: 'Generators',
    level: 'Intermediate',
    topicCategory: 'Functions',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Creating lazy iterators using functions with yield',
      'Difference between return and yield execution state',
      'Writing concise generator expressions with parentheses (...)',
      'Why generators save memory on large or infinite sequences',
    ],
    introduction:
      'A generator is a special kind of function that produces a sequence of values one at a time on demand, instead of building an entire list in memory up front. This lazy evaluation makes generators fast and memory-efficient.',
    detailedExplanation: [
      'Whenever a function contains the yield keyword, calling it returns a generator object rather than running the body immediately. Each time next(gen) or a for loop requests the next value, execution resumes right after the last yield.',
      'Unlike return—which destroys local variables and exits permanently—yield pauses the function and preserves all local state until the next item is requested.',
      'You can also create inline generators using generator expressions like (x * x for x in range(10)), which look like list comprehensions with parentheses instead of square brackets.',
    ],
    syntaxTitle: 'Generator Function and Generator Expression',
    syntaxCode: `def countdown(n):
    while n > 0:
        yield n
        n -= 1

for num in countdown(3):
    print(num)

squares = (x * x for x in range(4))
print(list(squares))`,
    syntaxNotes: [
      'A generator can only be exhausted once; iterating again yields nothing.',
      'Passing a generator expression directly to sum(), max(), or any() avoids allocating a temporary list.',
      'StopIteration is raised automatically when a generator finishes.',
    ],
    examples: [
      {
        title: 'Fibonacci Sequence Generator',
        description: 'Generate Fibonacci numbers lazily without storing a huge list.',
        code: `def fibonacci(limit):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print(list(fibonacci(7)))`,
        expectedOutput: `[0, 1, 1, 2, 3, 5, 8]`,
        explanation: 'Each call to next() yields a and advances the (a, b) pair.',
      },
      {
        title: 'Memory-Friendly Sum with Generator Expression',
        description: 'Compute sum of squares without building an intermediate list.',
        code: `total = sum(n * n for n in range(1, 6))
print("Sum of squares:", total)`,
        expectedOutput: `Sum of squares: 55`,
        explanation: 'sum() pulls values one by one from the generator expression.',
      },
    ],
    editorStarterCode: `def even_numbers(limit):
    n = 0
    while n <= limit:
        yield n
        n += 2

gen = even_numbers(8)
print("First:", next(gen))
print("Second:", next(gen))
print("Remaining:", list(gen))`,
    editorExpectedOutput: `First: 0\nSecond: 2\nRemaining: [4, 6, 8]`,
    editorExplanation:
      'next(gen) consumes 0 and 2, leaving 4, 6, and 8 when list(gen) consumes the rest.',
    exercises: [
      {
        id: 'gn-ex-1',
        title: 'Countdown Generator Function',
        prompt:
          'Write a generator function count_down(start) that yields integers from start down to 1.',
        starterCode: `def count_down(start):
    # Yield start down to 1
    pass

print(list(count_down(4)))`,
        solutionCode: `def count_down(start):
    while start >= 1:
        yield start
        start -= 1`,
        hint: 'Use a while start >= 1 loop with yield start.',
        testCode: `import types
g = count_down(4)
assert isinstance(g, types.GeneratorType), "count_down must be a generator function using yield"
assert list(g) == [4, 3, 2, 1]
assert list(count_down(0)) == []`,
        explanation: 'Using yield turns count_down into a generator object.',
      },
      {
        id: 'gn-ex-2',
        title: 'Running Total Generator',
        prompt:
          'Write a generator function running_sum(numbers) that yields the cumulative sum after each element in numbers.',
        starterCode: `def running_sum(numbers):
    # Yield cumulative sums one by one
    pass`,
        solutionCode: `def running_sum(numbers):
    total = 0
    for n in numbers:
        total += n
        yield total`,
        hint: 'Maintain total = 0, add each n, and yield total inside the loop.',
        testCode: `import types
g = running_sum([2, 5, 3])
assert isinstance(g, types.GeneratorType)
assert list(g) == [2, 7, 10]`,
        explanation: 'Local variable total persists between yields across loop iterations.',
      },
    ],
    quiz: [
      {
        id: 'gn-q1',
        question: 'Which keyword turns a Python function into a generator?',
        options: ['return', 'async', 'yield', 'next'],
        correctIndex: 2,
        explanation: 'Any function body containing yield produces a generator.',
      },
      {
        id: 'gn-q2',
        question: 'What is the main advantage of generators over lists for large sequences?',
        options: [
          'They compute items lazily and use minimal memory',
          'They automatically sort values',
          'They allow random index access like gen[500]',
          'They persist data to disk automatically',
        ],
        correctIndex: 0,
        explanation: 'Generators yield one item at a time instead of holding the full sequence in RAM.',
      },
      {
        id: 'gn-q3',
        question: 'What happens if you call list(gen) a second time on an already exhausted generator?',
        options: [
          'It restarts from the beginning',
          'It returns an empty list []',
          'It raises MemoryError',
          'It repeats the last yielded value',
        ],
        correctIndex: 1,
        explanation: 'Generators are single-pass iterators; once exhausted, further reads yield nothing.',
      },
    ],
  },
  {
    number: 15,
    slug: 'list-comprehensions',
    title: 'List Comprehensions',
    level: 'Intermediate',
    topicCategory: 'Data Types',
    estimatedMinutes: 13,
    whatYouWillLearn: [
      'Transforming lists concisely with [expr for item in iterable]',
      'Filtering elements inside comprehensions with if clauses',
      'Using conditional expressions (a if cond else b) in comprehensions',
      'Dictionary and set comprehensions',
    ],
    introduction:
      'List comprehensions provide a crisp, Pythonic syntax for creating a new list by transforming and filtering an existing iterable in a single readable line.',
    detailedExplanation: [
      'Instead of initializing an empty list and calling .append() inside a for loop, a list comprehension combines iteration, optional filtering, and element transformation inside square brackets.',
      'The syntax [expression for item in iterable if condition] evaluates expression for every item that satisfies condition.',
      'The same pattern extends to dictionaries ({k: v for ...}) and sets ({x for ...}). Keep comprehensions simple; if logic gets deeply nested, a regular for loop is easier to read.',
    ],
    syntaxTitle: 'List, Filter, and Dict Comprehension Syntax',
    syntaxCode: `nums = [1, 2, 3, 4, 5, 6]
evens_squared = [n * n for n in nums if n % 2 == 0]
name_lengths = {name: len(name) for name in ["Ada", "Grace"]}
print(evens_squared)
print(name_lengths)`,
    syntaxNotes: [
      'Filter conditions go at the end: [x for x in seq if x > 0].',
      'Inline if/else transformations go before for: ["even" if x % 2 == 0 else "odd" for x in seq].',
      'Avoid side effects like print() inside comprehensions.',
    ],
    examples: [
      {
        title: 'Cleaning and Filtering Strings',
        description: 'Strip whitespace and keep only non-empty names.',
        code: `raw = ["  alice ", "", "  bob", "   ", "carol  "]
clean = [name.strip().title() for name in raw if name.strip()]
print(clean)`,
        expectedOutput: `['Alice', 'Bob', 'Carol']`,
        explanation: 'if name.strip() filters out empty strings before calling .strip().title().',
      },
      {
        title: 'Building a Lookup Dictionary',
        description: 'Map numbers to their squares using a dict comprehension.',
        code: `squares = {n: n ** 2 for n in range(1, 6)}
print(squares)`,
        expectedOutput: `{1: 1, 2: 4, 3: 9, 4: 16, 5: 25}`,
        explanation: 'Curly braces with key: value syntax build a dictionary cleanly.',
      },
    ],
    editorStarterCode: `prices = [12.0, 45.5, 8.25, 60.0, 19.99]
discounted_above_15 = [round(p * 0.9, 2) for p in prices if p >= 15]
labels = ["high" if p >= 30 else "standard" for p in prices]

print("Discounted:", discounted_above_15)
print("Labels:", labels)`,
    editorExpectedOutput: `Discounted: [40.95, 54.0, 17.99]\nLabels: ['standard', 'high', 'standard', 'high', 'standard']`,
    editorExplanation:
      'The first comprehension filters prices >= 15 and applies a 10% discount; the second labels every price.',
    exercises: [
      {
        id: 'lc-ex-1',
        title: 'Filter Positive Squares',
        prompt:
          'Write a function positive_squares(numbers) using a list comprehension that returns the square of every number strictly greater than 0.',
        starterCode: `def positive_squares(numbers):
    # Return squares of positive numbers using a comprehension
    return []`,
        solutionCode: `def positive_squares(numbers):
    return [n * n for n in numbers if n > 0]`,
        hint: 'Use [n * n for n in numbers if n > 0].',
        testCode: `assert positive_squares([-3, 0, 2, 4, -1]) == [4, 16]
assert positive_squares([-5, -2]) == []`,
        explanation: 'Only elements where n > 0 are squared and included.',
      },
      {
        id: 'lc-ex-2',
        title: 'Extract Word Lengths Dictionary',
        prompt:
          'Write a function word_lengths(words) using a dictionary comprehension that maps each word to its character length.',
        starterCode: `def word_lengths(words):
    return {}`,
        solutionCode: `def word_lengths(words):
    return {w: len(w) for w in words}`,
        hint: 'Use {w: len(w) for w in words}.',
        testCode: `assert word_lengths(["python", "code", "ai"]) == {"python": 6, "code": 4, "ai": 2}
assert word_lengths([]) == {}`,
        explanation: 'Dictionary comprehensions evaluate key: value for each word in the input.',
      },
    ],
    quiz: [
      {
        id: 'lc-q1',
        question: 'What does [x * 2 for x in range(4)] evaluate to?',
        options: ['[0, 2, 4, 6]', '[2, 4, 6, 8]', '[0, 2, 4]', '(0, 2, 4, 6)'],
        correctIndex: 0,
        explanation: 'range(4) gives 0, 1, 2, 3, and multiplying each by 2 gives [0, 2, 4, 6].',
      },
      {
        id: 'lc-q2',
        question: 'Where is a filter condition placed in a list comprehension?',
        options: [
          'Before the expression',
          'After the for clause',
          'Inside parentheses before [',
          'In a separate return statement',
        ],
        correctIndex: 1,
        explanation: 'Filter clauses follow the iterable: [expr for item in seq if condition].',
      },
      {
        id: 'lc-q3',
        question: 'Which syntax creates a dictionary comprehension?',
        options: [
          '[k: v for k, v in pairs]',
          '(k: v for k, v in pairs)',
          '{k: v for k, v in pairs}',
          'dict[k, v for k, v in pairs]',
        ],
        correctIndex: 2,
        explanation: 'Curly braces with a colon between key and value create a dictionary comprehension.',
      },
    ],
  },
  {
    number: 16,
    slug: 'lambda-functions',
    title: 'Lambda Functions',
    level: 'Intermediate',
    topicCategory: 'Functions',
    estimatedMinutes: 12,
    whatYouWillLearn: [
      'Writing single-expression anonymous functions using lambda',
      'Passing lambdas as sorting keys to sorted() and list.sort()',
      'When to prefer def over lambda for clarity',
      'Multi-argument lambda expressions',
    ],
    introduction:
      'A lambda function is a compact, unnamed function restricted to a single expression. Rather than defining a full def function for a one-off callback or sort key, lambdas let you write inline logic cleanly right where it is used.',
    detailedExplanation: [
      'The syntax lambda arguments: expression creates a function object that evaluates expression and returns its result automatically—no return keyword is needed or allowed.',
      'Lambdas shine when passed as the key= parameter to sorted(), min(), or max(), such as sorting a list of student tuples or dictionaries by score.',
      'PEP 8 recommends using def instead of assigning a lambda to a variable name (f = lambda x: ...), reserving lambdas for inline arguments.',
    ],
    syntaxTitle: 'Lambda Syntax and Custom Sort Keys',
    syntaxCode: `students = [("Maya", 88), ("Liam", 95), ("Aria", 91)]
by_score = sorted(students, key=lambda item: item[1], reverse=True)
print(by_score)`,
    syntaxNotes: [
      'Lambdas can take zero, one, or multiple arguments: lambda x, y: x + y.',
      'A lambda body can only be a single expression, not multi-line statements.',
      'sorted(..., key=lambda ...) returns a new sorted list without mutating the original.',
    ],
    examples: [
      {
        title: 'Sorting Dictionaries by Field',
        description: 'Sort product records by price using a lambda key.',
        code: `items = [
    {"name": "Keyboard", "price": 75},
    {"name": "Mouse", "price": 35},
    {"name": "Monitor", "price": 240},
]
cheapest_first = sorted(items, key=lambda p: p["price"])
print([p["name"] for p in cheapest_first])`,
        expectedOutput: `['Mouse', 'Keyboard', 'Monitor']`,
        explanation: 'sorted() calls the lambda on each dict to extract its price for comparison.',
      },
      {
        title: 'Finding Max by Custom Metric',
        description: 'Find the longest word using max() and lambda.',
        code: `words = ["list", "comprehension", "loop", "decorator"]
longest = max(words, key=lambda w: len(w))
print("Longest:", longest)`,
        expectedOutput: `Longest: comprehension`,
        explanation: 'key=lambda w: len(w) compares words by character count.',
      },
    ],
    editorStarterCode: `tasks = [
    ("Write tests", 2),
    ("Fix critical bug", 1),
    ("Update docs", 3)
]

ordered = sorted(tasks, key=lambda t: t[1])
for title, priority in ordered:
    print(f"Priority {priority}: {title}")`,
    editorExpectedOutput: `Priority 1: Fix critical bug\nPriority 2: Write tests\nPriority 3: Update docs`,
    editorExplanation:
      'sorted() compares tuple index 1 (priority) via lambda t: t[1].',
    exercises: [
      {
        id: 'lm-ex-1',
        title: 'Sort People by Age Descending',
        prompt:
          'Write a function sort_oldest_first(people) where people is a list of dicts with "name" and "age". Use sorted() with a lambda key to return a new list sorted from oldest to youngest.',
        starterCode: `def sort_oldest_first(people):
    # Return new list sorted by age descending
    return []`,
        solutionCode: `def sort_oldest_first(people):
    return sorted(people, key=lambda person: person["age"], reverse=True)`,
        hint: 'Pass key=lambda person: person["age"] and reverse=True to sorted().',
        testCode: `data = [{"name": "A", "age": 20}, {"name": "B", "age": 35}, {"name": "C", "age": 28}]
res = sort_oldest_first(data)
assert [p["name"] for p in res] == ["B", "C", "A"]`,
        explanation: 'reverse=True orders ages from highest to lowest.',
      },
      {
        id: 'lm-ex-2',
        title: 'Sort Strings by Last Character',
        prompt:
          'Write a function sort_by_last_char(words) that uses sorted() with a lambda to sort a list of non-empty strings by their final character.',
        starterCode: `def sort_by_last_char(words):
    return []`,
        solutionCode: `def sort_by_last_char(words):
    return sorted(words, key=lambda w: w[-1])`,
        hint: 'Index the last character of w using w[-1].',
        testCode: `assert sort_by_last_char(["cat", "apple", "dog"]) == ["apple", "dog", "cat"]`,
        explanation: 'The last letters are "e", "g", "t", which sort alphabetically as apple, dog, cat.',
      },
    ],
    quiz: [
      {
        id: 'lm-q1',
        question: 'Which statement accurately describes a Python lambda function?',
        options: [
          'It can contain multiple return statements and loops',
          'It is an anonymous function limited to a single expression',
          'It can only take one parameter',
          'It must always be imported from functools',
        ],
        correctIndex: 1,
        explanation: 'A lambda holds one expression whose value is implicitly returned.',
      },
      {
        id: 'lm-q2',
        question: 'What does (lambda x, y: x * y)(4, 5) return?',
        options: ['9', '20', 'None', 'SyntaxError'],
        correctIndex: 1,
        explanation: 'Calling the lambda with 4 and 5 evaluates 4 * 5 = 20.',
      },
      {
        id: 'lm-q3',
        question: 'Where is a lambda function most idiomatically used?',
        options: [
          'As a 20-line database handler',
          'As an inline key= argument to sorted(), min(), or max()',
          'Inside class __init__ definitions',
          'To replace all def functions',
        ],
        correctIndex: 1,
        explanation: 'Short inline callbacks and sort keys are the ideal use case for lambda.',
      },
    ],
  },
  {
    number: 17,
    slug: 'multiple-function-arguments',
    title: 'Multiple Function Arguments',
    level: 'Intermediate',
    topicCategory: 'Functions',
    estimatedMinutes: 15,
    whatYouWillLearn: [
      'Positional vs keyword arguments when calling functions',
      'Accepting arbitrary positional arguments with *args',
      'Accepting arbitrary keyword arguments with **kwargs',
      'Unpacking lists (*) and dicts (**) into function calls',
    ],
    introduction:
      'Sometimes a function needs to accept any number of inputs—like summing an arbitrary list of numbers or forwarding flexible configuration options. Python’s *args and **kwargs syntax makes variable-arity functions clean and explicit.',
    detailedExplanation: [
      'Adding *args to a parameter list collects any extra positional arguments into a tuple named args. You can iterate over args or pass it to sum(args).',
      'Adding **kwargs collects any extra keyword arguments (like color="blue", size=12) into a dictionary named kwargs.',
      'In reverse, placing * before a list or ** before a dictionary when calling a function unpacks its contents as separate positional or keyword arguments.',
    ],
    syntaxTitle: 'Variable Arguments (*args and **kwargs)',
    syntaxCode: `def log_event(event_type, *tags, **details):
    print("Event:", event_type)
    print("Tags tuple:", tags)
    print("Details dict:", details)

log_event("quiz_submit", "python", "beginner", score=3, max_score=3)`,
    syntaxNotes: [
      'Parameter order must be: standard params, *args, keyword-only params, **kwargs.',
      'The names args and kwargs are conventions; the * and ** prefixes are what matter.',
      'Call fn(*my_list, **my_dict) to unpack existing collections into arguments.',
    ],
    examples: [
      {
        title: 'Flexible Sum Function with *args',
        description: 'Accept any number of numeric arguments.',
        code: `def multiply_all(*numbers):
    product = 1
    for n in numbers:
        product *= n
    return product

print(multiply_all(2, 3, 4))
print(multiply_all(5, 10))`,
        expectedOutput: `24\n50`,
        explanation: '*numbers packs all positional arguments into a tuple.',
      },
      {
        title: 'Building a Config with **kwargs',
        description: 'Accept dynamic named options.',
        code: `def create_profile(username, **options):
    profile = {"username": username}
    profile.update(options)
    return profile

print(create_profile("maya", track="Intermediate", active=True))`,
        expectedOutput: `{'username': 'maya', 'track': 'Intermediate', 'active': True}`,
        explanation: '**options captures track="Intermediate" and active=True into a dict.',
      },
    ],
    editorStarterCode: `def describe_order(customer, *items, **meta):
    print(f"Customer: {customer}")
    print(f"Items ({len(items)}):", ", ".join(items))
    for k, v in meta.items():
        print(f"  {k}: {v}")

describe_order("Alex", "Notebook", "Pen", express=True, gift_wrap=False)`,
    editorExpectedOutput: `Customer: Alex\nItems (2): Notebook, Pen\n  express: True\n  gift_wrap: False`,
    editorExplanation:
      '"Alex" binds to customer, "Notebook" and "Pen" pack into items, and express/gift_wrap pack into meta.',
    exercises: [
      {
        id: 'ma-ex-1',
        title: 'Flexible Maximum Function',
        prompt:
          'Write a function max_of_many(first, *rest) that accepts at least one number and returns the largest value among all arguments.',
        starterCode: `def max_of_many(first, *rest):
    # Return the maximum of first and all items in rest
    pass`,
        solutionCode: `def max_of_many(first, *rest):
    best = first
    for val in rest:
        if val > best:
            best = val
    return best`,
        hint: 'Initialize best = first, then loop over val in rest.',
        testCode: `assert max_of_many(7) == 7
assert max_of_many(3, 19, 8, 2) == 19
assert max_of_many(-10, -3, -20) == -3`,
        explanation: 'Requiring first guarantees at least one argument while *rest handles any extras.',
      },
      {
        id: 'ma-ex-2',
        title: 'Filter Keyword Options',
        prompt:
          'Write a function truthy_keys(**kwargs) that returns a sorted list of keyword names whose values are truthy.',
        starterCode: `def truthy_keys(**kwargs):
    # Return sorted list of keys with truthy values
    return []`,
        solutionCode: `def truthy_keys(**kwargs):
    return sorted([k for k, v in kwargs.items() if v])`,
        hint: 'Iterate over kwargs.items(), keep k if v is truthy, and call sorted().',
        testCode: `assert truthy_keys(dark_mode=True, beta=False, email="a@b.com", count=0) == ["dark_mode", "email"]
assert truthy_keys() == []`,
        explanation: 'kwargs is a regular dictionary inside the function.',
      },
    ],
    quiz: [
      {
        id: 'ma-q1',
        question: 'What data type does *args create inside a function?',
        options: ['list', 'tuple', 'dict', 'set'],
        correctIndex: 1,
        explanation: '*args collects extra positional arguments into a tuple.',
      },
      {
        id: 'ma-q2',
        question: 'What data type does **kwargs create inside a function?',
        options: ['list', 'tuple', 'dict', 'set'],
        correctIndex: 2,
        explanation: '**kwargs collects extra keyword arguments into a dictionary.',
      },
      {
        id: 'ma-q3',
        question: 'Which function signature has the correct parameter order?',
        options: [
          'def fn(**kwargs, *args):',
          'def fn(*args, a, **kwargs):',
          'def fn(**kwargs, a):',
          'def fn(*args, **kwargs, a):',
        ],
        correctIndex: 1,
        explanation: '**kwargs must always appear last in the parameter list.',
      },
    ],
  },
  {
    number: 18,
    slug: 'regular-expressions',
    title: 'Regular Expressions',
    level: 'Intermediate',
    topicCategory: 'Advanced Python',
    estimatedMinutes: 16,
    whatYouWillLearn: [
      'Using Python’s built-in re module for pattern matching',
      'Core regex tokens: \\d, \\w, \\s, +, *, ?, and character sets []',
      'Comparing re.search(), re.findall(), and re.sub()',
      'Writing raw strings r"..." to avoid backslash escaping issues',
    ],
    introduction:
      'Regular expressions (regex) let you describe text patterns—such as extracting dates, validating usernames, or replacing extra spaces—far more concisely than manual string slicing.',
    detailedExplanation: [
      'Always write regex patterns as raw Python strings prefixed with r (like r"\\d+") so Python passes backslashes directly to the regex engine instead of treating them as escape sequences.',
      're.search(pattern, text) finds the first match anywhere in text and returns a Match object (or None). re.findall(pattern, text) returns a list of every matching substring.',
      're.sub(pattern, replacement, text) replaces every match with a new string, making it ideal for sanitizing or reformatting text.',
    ],
    syntaxTitle: 'Regex Search, Findall, and Substitution',
    syntaxCode: `import re

text = "Order #402 shipped on 2026-12-17"
nums = re.findall(r"\\d+", text)
masked = re.sub(r"\\d", "*", text)
print(nums)
print(masked)`,
    syntaxNotes: [
      '\\d matches any digit (0-9); \\w matches word characters; \\s matches whitespace.',
      '+ means 1 or more; * means 0 or more; ? means 0 or 1.',
      'Use ^ and $ anchors with re.fullmatch() or re.match() when validating an entire string.',
    ],
    examples: [
      {
        title: 'Extracting Numbers and Words',
        description: 'Pull structured tokens out of unstructured sentences.',
        code: `import re

log = "CPU: 42%, Memory: 68%, Disk: 19%"
percentages = re.findall(r"\\d+%", log)
print("Readings:", percentages)`,
        expectedOutput: `Readings: ['42%', '68%', '19%']`,
        explanation: 'r"\\d+%" matches one or more digits immediately followed by a % sign.',
      },
      {
        title: 'Validating a Username Pattern',
        description: 'Check alphanumeric usernames of 3 to 12 characters.',
        code: `import re

pattern = r"^[a-zA-Z0-9_]{3,12}$"
for name in ["py_dev", "ab", "validUser99", "bad name!"]:
    ok = bool(re.match(pattern, name))
    print(f"{name}: {ok}")`,
        expectedOutput: `py_dev: True\nab: False\nvalidUser99: True\nbad name!: False`,
        explanation: '^ anchors the start and $ anchors the end so the entire string must match.',
      },
    ],
    editorStarterCode: `import re

message = "Contact support@learnpythonschool.org or help@example.org for info."
emails = re.findall(r"[\\w.+-]+@[\\w-]+\\.[\\w.-]+", message)
cleaned = re.sub(r"\\s+", " ", "Too   many    spaces")

print("Found emails:", emails)
print("Cleaned text:", cleaned)`,
    editorExpectedOutput: `Found emails: ['support@learnpythonschool.org', 'help@example.org']\nCleaned text: Too many spaces`,
    editorExplanation:
      're.findall extracts all matching email addresses, while re.sub collapses runs of whitespace into single spaces.',
    exercises: [
      {
        id: 'rx-ex-1',
        title: 'Extract All Hashtags',
        prompt:
          'Write a function extract_hashtags(post) using re.findall that returns a list of all hashtags starting with # followed by one or more word characters (e.g. "#python").',
        starterCode: `import re

def extract_hashtags(post):
    # Return list of hashtags like ['#python', '#coding']
    return []`,
        solutionCode: `import re

def extract_hashtags(post):
    return re.findall(r"#\\w+", post)`,
        hint: 'Use re.findall(r"#\\w+", post).',
        testCode: `assert extract_hashtags("Learning #python and #web_dev in #2026!") == ["#python", "#web_dev", "#2026"]
assert extract_hashtags("No tags here") == []`,
        explanation: 'r"#\\w+" matches # followed by letters, digits, or underscores.',
      },
      {
        id: 'rx-ex-2',
        title: 'Validate Simple Date Format',
        prompt:
          'Write a function is_valid_date(text) that returns True if text matches exactly YYYY-MM-DD (4 digits, hyphen, 2 digits, hyphen, 2 digits), and False otherwise.',
        starterCode: `import re

def is_valid_date(text):
    # Return True if text matches YYYY-MM-DD exactly
    return False`,
        solutionCode: `import re

def is_valid_date(text):
    return bool(re.fullmatch(r"\\d{4}-\\d{2}-\\d{2}", text))`,
        hint: 'Use re.fullmatch(r"\\d{4}-\\d{2}-\\d{2}", text).',
        testCode: `assert is_valid_date("2026-12-17") is True
assert is_valid_date("26-12-17") is False
assert is_valid_date("2026-12-170") is False`,
        explanation: 're.fullmatch ensures the entire string conforms to the 4-2-2 digit structure.',
      },
    ],
    quiz: [
      {
        id: 'rx-q1',
        question: 'Why are Python regex patterns usually written as raw strings like r"\\d+"?',
        options: [
          'Raw strings execute faster on GPUs',
          'Python treats backslashes literally instead of string escapes',
          'Raw strings are required for re.findall()',
          'It automatically compiles the regex globally',
        ],
        correctIndex: 1,
        explanation: 'Raw strings prevent Python from interpreting \\n, \\t, or \\d before re sees them.',
      },
      {
        id: 'rx-q2',
        question: 'Which re function replaces all matches of a pattern in a string?',
        options: ['re.replace()', 're.swap()', 're.sub()', 're.findall()'],
        correctIndex: 2,
        explanation: 're.sub(pattern, repl, string) substitutes matches with repl.',
      },
      {
        id: 'rx-q3',
        question: 'What does \\d+ match in a regular expression?',
        options: [
          'Zero or one digit',
          'Exactly two digits',
          'One or more consecutive digits',
          'Any non-digit character',
        ],
        correctIndex: 2,
        explanation: '\\d matches a digit and + requires one or more repetitions.',
      },
    ],
  },
  {
    number: 19,
    slug: 'exception-handling',
    title: 'Exception Handling',
    level: 'Intermediate',
    topicCategory: 'Conditions',
    estimatedMinutes: 14,
    whatYouWillLearn: [
      'Catching runtime errors gracefully with try / except',
      'Handling specific exception types like ValueError and ZeroDivisionError',
      'Using else and finally blocks for cleanup logic',
      'Raising custom validation errors with raise',
    ],
    introduction:
      'Even well-written programs encounter unexpected inputs—such as non-numeric user strings, missing dictionary keys, or division by zero. Exception handling lets your program recover gracefully instead of crashing.',
    detailedExplanation: [
      'Wrap risky operations inside a try block and follow with one or more except ExceptionType: blocks to catch specific failures.',
      'Avoid bare except: clauses because they hide real bugs. Always catch the exact exception type you expect, such as ValueError or ZeroDivisionError.',
      'An optional else block runs only if no exception occurred inside try, while a finally block always runs whether an exception was raised or not.',
    ],
    syntaxTitle: 'try / except / else / finally Pattern',
    syntaxCode: `def safe_divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        return "Cannot divide by zero"
    else:
        return result

print(safe_divide(10, 2))
print(safe_divide(10, 0))`,
    syntaxNotes: [
      'Catch specific exceptions (ValueError, KeyError, FileNotFoundError) rather than bare except:.',
      'Use raise ValueError("message") to reject invalid arguments explicitly.',
      'finally runs unconditionally—even if the try block returns early.',
    ],
    examples: [
      {
        title: 'Safe Integer Parsing',
        description: 'Convert user strings safely without crashing on bad text.',
        code: `def parse_int(text, default=0):
    try:
        return int(text)
    except ValueError:
        return default

print(parse_int("42"))
print(parse_int("abc", -1))`,
        expectedOutput: `42\n-1`,
        explanation: 'int("abc") raises ValueError, which is caught and converted to the fallback value.',
      },
      {
        title: 'Raising Validation Errors',
        description: 'Enforce valid inputs with raise.',
        code: `def set_age(age):
    if age < 0:
        raise ValueError("Age cannot be negative")
    return age

try:
    set_age(-5)
except ValueError as err:
    print("Caught error:", err)`,
        expectedOutput: `Caught error: Age cannot be negative`,
        explanation: 'raise creates a ValueError with an informative message for the caller to handle.',
      },
    ],
    editorStarterCode: `inputs = ["10", "0", "hello", "4"]

for raw in inputs:
    try:
        num = int(raw)
        print(f"100 / {num} = {100 / num}")
    except ValueError:
        print(f"Skipped non-integer: {raw!r}")
    except ZeroDivisionError:
        print("Cannot divide 100 by zero")`,
    editorExpectedOutput: `100 / 10 = 10.0\nCannot divide 100 by zero\nSkipped non-integer: 'hello'\n100 / 4 = 25.0`,
    editorExplanation:
      'Separate except handlers give distinct, helpful feedback for non-integers vs zero.',
    exercises: [
      {
        id: 'eh-ex-1',
        title: 'Safe Division Helper',
        prompt:
          'Write a function safe_ratio(a, b) that returns a / b, or returns None if b is 0 or if a or b cannot be divided (catch ZeroDivisionError and TypeError).',
        starterCode: `def safe_ratio(a, b):
    # Return a / b or None on ZeroDivisionError / TypeError
    pass`,
        solutionCode: `def safe_ratio(a, b):
    try:
        return a / b
    except (ZeroDivisionError, TypeError):
        return None`,
        hint: 'Use except (ZeroDivisionError, TypeError): inside a try block.',
        testCode: `assert safe_ratio(10, 2) == 5.0
assert safe_ratio(10, 0) is None
assert safe_ratio("10", 2) is None`,
        explanation: 'Tuple syntax catches multiple related exception types cleanly in one except clause.',
      },
      {
        id: 'eh-ex-2',
        title: 'Validate Positive Withdrawal',
        prompt:
          'Write a function withdraw(balance, amount) that raises ValueError if amount <= 0 or amount > balance, otherwise returns balance - amount.',
        starterCode: `def withdraw(balance, amount):
    # Raise ValueError for invalid amounts, else return new balance
    pass`,
        solutionCode: `def withdraw(balance, amount):
    if amount <= 0 or amount > balance:
        raise ValueError("Invalid withdrawal amount")
    return balance - amount`,
        hint: 'Check if amount <= 0 or amount > balance and use raise ValueError(...).',
        testCode: `assert withdraw(100, 40) == 60
for bad in [0, -10, 150]:
    raised = False
    try:
        withdraw(100, bad)
    except ValueError:
        raised = True
    assert raised, f"Expected ValueError for amount={bad}"`,
        explanation: 'Raising ValueError prevents invalid state transitions.',
      },
    ],
    quiz: [
      {
        id: 'eh-q1',
        question: 'When does a finally block execute?',
        options: [
          'Only when an exception is caught',
          'Only when no exception occurs',
          'Always, whether an exception occurred or not',
          'Only inside a class method',
        ],
        correctIndex: 2,
        explanation: 'finally is guaranteed to run after try/except finishes.',
      },
      {
        id: 'eh-q2',
        question: 'Which exception is raised by int("xyz")?',
        options: ['TypeError', 'ValueError', 'NameError', 'KeyError'],
        correctIndex: 1,
        explanation: 'int() receives the right type (str) but an invalid value ("xyz"), raising ValueError.',
      },
      {
        id: 'eh-q3',
        question: 'Which statement explicitly triggers an exception in Python?',
        options: ['throw', 'error', 'raise', 'trigger'],
        correctIndex: 2,
        explanation: 'Python uses the raise keyword to throw exceptions.',
      },
    ],
  },
];
