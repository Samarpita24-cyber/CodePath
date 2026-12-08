import { Lesson } from '../types';

export const PYTHON_LESSONS: Lesson[] = [
  {
    id: 'py-intro',
    languageId: 'python',
    chapterNumber: 1,
    title: 'Introduction to Python',
    readTime: '6 min read',
    introduction:
      'Python is a high-level, interpreted, dynamically typed language loved for its English-like readability and vast ecosystem across web development, automation, and data science.',
    explanation:
      'Created by Guido van Rossum, Python eliminates curly braces and semicolons—relying on clean indentation to define code blocks. Because it is expressive and concise, students can translate algorithms from paper into working code in minutes.',
    syntax: `# Comments begin with #\nprint("Hello, Python!")`,
    codeExample: `academy = "CODEPATH"\nyear = 2026\nprint(f"Welcome to {academy} Python Track ({year})!")\nprint("Clean syntax lets you focus on problem solving.")`,
    expectedOutput: `Welcome to CODEPATH Python Track (2026)!\nClean syntax lets you focus on problem solving.`,
    importantPoints: [
      'Python uses consistent indentation (standard 4 spaces) instead of {} to group statements.',
      'f-strings (f"Hello {name}") provide the cleanest and fastest way to format text in modern Python.',
      'Python executes code via an interpreter (CPython compiles source to bytecode and runs it on the Python VM).',
      'PEP 8 is the official Python style guide recommending snake_case for variables and functions.'
    ],
    relatedQuestions: [
      {
        id: 'py-intro-q1',
        question: 'How does Python define code blocks inside loops and functions?',
        options: ['Curly braces {}', 'Indentation', 'begin and end keywords', 'Semicolons ;'],
        correctIndex: 1,
        explanation: 'Consistent whitespace indentation defines block structure in Python.'
      },
      {
        id: 'py-intro-q2',
        question: 'Which character starts a single-line comment in Python?',
        options: ['//', '/*', '#', '--'],
        correctIndex: 2,
        explanation: 'Python ignores everything from # to the end of the line.'
      }
    ]
  },
  {
    id: 'py-variables',
    languageId: 'python',
    chapterNumber: 2,
    title: 'Variables and Data Types',
    readTime: '7 min read',
    introduction:
      'Python variables are dynamically typed—you create a variable simply by assigning a value, and Python infers its type automatically at runtime.',
    explanation:
      'Think of a Python variable as a name tag attached to an object in memory. Core built-in types include int (arbitrary precision!), float, str (text), bool (True/False), and NoneType (None). You can inspect any value’s type using type().',
    syntax: `name = "Diya"        # str\nage = 22             # int\ncgpa = 8.9           # float\nis_ready = True      # bool`,
    codeExample: `student_name = "Diya"\ncompleted = 12\naverage = 91.5\nis_certified = True\n\nprint(student_name, "->", type(student_name).__name__)\nprint("Completed:", completed, "| Average:", average)\nprint("Certified:", is_certified)`,
    expectedOutput: `Diya -> str\nCompleted: 12 | Average: 91.5\nCertified: True`,
    importantPoints: [
      'Python integers have unlimited precision—they never overflow like 32-bit C ints.',
      'Boolean literals must be capitalized: True and False.',
      'Strings in Python are immutable—methods like .upper() return a new string.',
      'Use int(), float(), and str() for explicit type casting (e.g., int("42")).'
    ],
    relatedQuestions: [
      {
        id: 'py-var-q1',
        question: 'What does type(3.14) return in Python?',
        options: ["<class 'int'>", "<class 'double'>", "<class 'float'>", "<class 'decimal'>"],
        correctIndex: 2,
        explanation: 'All standard floating-point numbers in Python have type float.'
      },
      {
        id: 'py-var-q2',
        question: 'Which of the following is a valid boolean literal in Python?',
        options: ['true', 'TRUE', 'True', 'bool(1) only'],
        correctIndex: 2,
        explanation: 'Python is case-sensitive and writes boolean values as True and False.'
      }
    ]
  },
  {
    id: 'py-operators',
    languageId: 'python',
    chapterNumber: 3,
    title: 'Operators',
    readTime: '7 min read',
    introduction:
      'Python offers intuitive arithmetic, comparison, logical, membership (in), and identity (is) operators.',
    explanation:
      'Pay special attention to Python’s division operators: single slash / ALWAYS produces a float (7 / 2 == 3.5), while double slash // performs floor division (7 // 2 == 3). Exponentiation uses **, and logical operators read like plain English: and, or, not.',
    syntax: `power = 2 ** 5          # 32\nfloor_div = 17 // 5     # 3\nexists = "py" in "python" # True`,
    codeExample: `a, b = 15, 4\nprint("True division:", a / b)\nprint("Floor division:", a // b)\nprint("Remainder:", a % b)\nprint("Power 2^5:", 2 ** 5)\nprint("Is 'code' in 'codepath'?", "code" in "codepath")`,
    expectedOutput: `True division: 3.75\nFloor division: 3\nRemainder: 3\nPower 2^5: 32\nIs 'code' in 'codepath'? True`,
    importantPoints: [
      '/ performs floating-point division; // performs floor (integer-rounded down) division.',
      '== checks value equality, whereas is checks whether two variables point to the exact same object in memory.',
      'Membership operators (in, not in) work cleanly on strings, lists, tuples, sets, and dictionary keys.',
      'Python supports chained comparisons like 10 <= score <= 100.'
    ],
    relatedQuestions: [
      {
        id: 'py-op-q1',
        question: 'What is the output of 9 // 2 in Python?',
        options: ['4.5', '4', '5', '1'],
        correctIndex: 1,
        explanation: '// performs floor division, returning the largest integer less than or equal to 4.5, which is 4.'
      },
      {
        id: 'py-op-q2',
        question: 'What is the difference between == and is in Python?',
        options: [
          'They are identical',
          '== compares values; is compares object identity (memory address)',
          'is compares values; == compares types',
          'is works only on integers'
        ],
        correctIndex: 1,
        explanation: 'Use == to check whether two objects hold equal values, and is (e.g., x is None) to check identity.'
      }
    ]
  },
  {
    id: 'py-conditionals',
    languageId: 'python',
    chapterNumber: 4,
    title: 'Conditional Statements',
    readTime: '7 min read',
    introduction:
      'Python branches program flow cleanly using if, elif (short for else if), and else statements terminated with colons.',
    explanation:
      'Because Python values readability, conditions do not need surrounding parentheses. Any value can be tested for truthiness: empty lists [], empty strings "", 0, and None evaluate to False, while non-empty collections evaluate to True.',
    syntax: `if condition:\n    # action\nelif another_condition:\n    # alternate action\nelse:\n    # fallback`,
    codeExample: `score = 86\n\nif score >= 90:\n    tier = "Outstanding"\nelif score >= 75:\n    tier = "Distinction"\nelif score >= 50:\n    tier = "Pass"\nelse:\n    tier = "Retry"\n\nprint(f"Score {score} earns: {tier}")`,
    expectedOutput: `Score 86 earns: Distinction`,
    importantPoints: [
      'Python uses elif instead of else if.',
      'Inline conditional expression syntax: result = "Pass" if score >= 50 else "Fail".',
      'Python 3.10+ also provides structural pattern matching with match / case.',
      'Always end if, elif, and else header lines with a colon (:).'
    ],
    relatedQuestions: [
      {
        id: 'py-cond-q1',
        question: 'Which keyword is used in Python for an "else if" branch?',
        options: ['elseif', 'elif', 'else if', 'otherwise'],
        correctIndex: 1,
        explanation: 'Python shortens else if to the single keyword elif.'
      },
      {
        id: 'py-cond-q2',
        question: 'Which of the following values evaluates to False in a Python if condition?',
        options: ['[0]', '"False"', '[]', '-1'],
        correctIndex: 2,
        explanation: 'An empty list [] is falsy, whereas a non-empty list [0], non-empty string "False", and -1 are truthy.'
      }
    ]
  },
  {
    id: 'py-loops',
    languageId: 'python',
    chapterNumber: 5,
    title: 'Loops',
    readTime: '8 min read',
    introduction:
      'Python’s for and while loops make iterating over ranges, sequences, and conditions effortless and expressive.',
    explanation:
      'Unlike C’s index-heavy for loop, Python’s for loop iterates directly over items in any iterable (lists, strings, ranges). The range(start, stop, step) built-in generates numbers on demand without wasting memory, and enumerate() gives you both index and value together.',
    syntax: `for i in range(1, 6):\n    print(i)\n\nwhile condition:\n    # repeat`,
    codeExample: `languages = ["C", "C++", "Java", "Python"]\nfor idx, lang in enumerate(languages, start=1):\n    print(f"Book {idx}: {lang}")\n\ntotal = sum(n for n in range(1, 6))\nprint("Sum 1..5:", total)`,
    expectedOutput: `Book 1: C\nBook 2: C++\nBook 3: Java\nBook 4: Python\nSum 1..5: 15`,
    importantPoints: [
      'range(5) produces 0, 1, 2, 3, 4—the stop value is always exclusive.',
      'Use enumerate(iterable) whenever you need both the index and the element.',
      'Python supports an optional else clause on loops that executes only if the loop finished without hitting break.',
      'List comprehensions ([x * x for x in range(5)]) offer a fast, Pythonic alternative to simple append loops.'
    ],
    relatedQuestions: [
      {
        id: 'py-loop-q1',
        question: 'What sequence of numbers does range(2, 8, 2) generate?',
        options: ['2, 4, 6, 8', '2, 4, 6', '2, 3, 4, 5, 6, 7', '4, 6, 8'],
        correctIndex: 1,
        explanation: 'range(start, stop, step) starts at 2, steps by 2, and stops strictly before 8: 2, 4, 6.'
      },
      {
        id: 'py-loop-q2',
        question: 'When does a Python for-else block execute its else suite?',
        options: [
          'Only when break is triggered',
          'Only when the loop finishes normally without encountering break',
          'Always after every iteration',
          'Only when the list is empty'
        ],
        correctIndex: 1,
        explanation: 'The else clause of a loop runs if and only if no break statement terminated the loop early.'
      }
    ]
  },
  {
    id: 'py-lists-tuples',
    languageId: 'python',
    chapterNumber: 6,
    title: 'Lists and Tuples',
    readTime: '8 min read',
    introduction:
      'Lists and tuples are ordered sequence collections: lists are mutable (editable), while tuples are immutable (locked once created).',
    explanation:
      'Use a list ([10, 20, 30]) when your collection grows, shrinks, or sorts over time. Use a tuple ((28.6, 77.2)) for fixed coordinates, RGB colors, or returning multiple values safely from a function. Both support negative indexing (-1 for last element) and slicing ([start:end]).',
    syntax: `topics = ["Loops", "Functions"]  # List (mutable)\ncoords = (10, 20)                # Tuple (immutable)\nlast = topics[-1]`,
    codeExample: `marks = [80, 92, 75, 88]\nmarks.append(95)\nmarks.sort()\nprint("Sorted marks:", marks)\nprint("Top two:", marks[-2:])\n\npoint = (4, 9)\nx, y = point  # Tuple unpacking\nprint(f"Unpacked coordinates: x={x}, y={y}")`,
    expectedOutput: `Sorted marks: [75, 80, 88, 92, 95]\nTop two: [92, 95]\nUnpacked coordinates: x=4, y=9`,
    importantPoints: [
      'A single-element tuple requires a trailing comma: single = (42,)—without the comma it is just an int.',
      'Slicing list[start:stop:step] creates a shallow copy without mutating the original list.',
      'Tuples consume slightly less memory than lists and can serve as dictionary keys because they are hashable.',
      'list.sort() sorts in-place returning None; sorted(list) returns a brand new sorted list.'
    ],
    relatedQuestions: [
      {
        id: 'py-lt-q1',
        question: 'Which syntax correctly creates a one-element tuple in Python?',
        options: ['t = (5)', 't = [5]', 't = (5,)', 't = {5}'],
        correctIndex: 2,
        explanation: 'The trailing comma tells Python to create a tuple rather than parenthesized arithmetic.'
      },
      {
        id: 'py-lt-q2',
        question: 'What does nums[-1] access in a non-empty Python list?',
        options: ['The first element', 'The last element', 'Raises IndexError', 'Removes the last element'],
        correctIndex: 1,
        explanation: 'Negative indices count backward from the end of a sequence, so -1 is the last item.'
      }
    ]
  },
  {
    id: 'py-dicts-sets',
    languageId: 'python',
    chapterNumber: 7,
    title: 'Dictionaries and Sets',
    readTime: '8 min read',
    introduction:
      'Dictionaries map unique keys to values in O(1) average time, while sets store unordered collections of unique elements.',
    explanation:
      'Think of a dictionary like a real phonebook: look up a person’s name (key) to get their details (value) instantly. Think of a set like a mathematical Venn diagram—perfect for removing duplicates and computing unions, intersections, and differences.',
    syntax: `student = {"name": "Asha", "score": 94}\nunique_tags = {"python", "dsa", "sql"}`,
    codeExample: `scores = {"C": 85, "Java": 90, "Python": 96}\nscores["C++"] = 88\nprint("Python score:", scores.get("Python"))\n\ntrack_a = {"C", "Java", "SQL"}\ntrack_b = {"Python", "Java", "SQL"}\nprint("Common skills:", sorted(track_a & track_b))`,
    expectedOutput: `Python score: 96\nCommon skills: ['Java', 'SQL']`,
    importantPoints: [
      'Use dict.get(key, default) instead of dict[key] to avoid KeyError when a key might be missing.',
      'Empty curly braces {} create an empty dict; use set() to create an empty set.',
      'Since Python 3.7, dictionaries preserve key insertion order.',
      'Set operations: | (union), & (intersection), - (difference), and ^ (symmetric difference).'
    ],
    relatedQuestions: [
      {
        id: 'py-ds-q1',
        question: 'What type does empty_box = {} create in Python?',
        options: ['set', 'dict', 'tuple', 'list'],
        correctIndex: 1,
        explanation: '{} always constructs an empty dictionary; an empty set must be created with set().'
      },
      {
        id: 'py-ds-q2',
        question: 'Why is dict.get("key", 0) often safer than dict["key"]?',
        options: [
          'It sorts the dictionary',
          'It returns the fallback value instead of raising KeyError if the key is absent',
          'It deletes the key',
          'It converts keys to strings'
        ],
        correctIndex: 1,
        explanation: '.get() gracefully returns None or your custom default when a key is not present.'
      }
    ]
  },
  {
    id: 'py-functions',
    languageId: 'python',
    chapterNumber: 8,
    title: 'Functions',
    readTime: '8 min read',
    introduction:
      'Functions in Python are defined with def and support default parameters, keyword arguments, variable-length *args/**kwargs, and anonymous lambdas.',
    explanation:
      'Functions in Python are first-class citizens—you can assign them to variables, pass them as arguments, and return multiple values as a tuple. Always avoid using mutable objects (like []) as default parameter values!',
    syntax: `def greet(name, role="Student"):\n    return f"Hello {name} ({role})"`,
    codeExample: `def summarize_scores(*scores):\n    total = sum(scores)\n    avg = total / len(scores)\n    return total, avg\n\ntotal_pts, mean_pts = summarize_scores(82, 90, 94, 86)\nprint(f"Total: {total_pts} | Average: {mean_pts:.1f}")\n\nsquare = lambda x: x * x\nprint("Square of 7:", square(7))`,
    expectedOutput: `Total: 352 | Average: 88.0\nSquare of 7: 49`,
    importantPoints: [
      '*args collects extra positional arguments into a tuple; **kwargs collects keyword arguments into a dictionary.',
      'If a function has no return statement, it automatically returns None.',
      'Never write def add_item(item, bucket=[]):—use bucket=None and initialize inside the function.',
      'Lambda expressions (lambda x: x * 2) are compact single-expression functions useful in sort keys and map/filter.'
    ],
    relatedQuestions: [
      {
        id: 'py-fn-q1',
        question: 'What does a Python function return if it has no explicit return statement?',
        options: ['0', 'False', 'None', 'Empty string'],
        correctIndex: 2,
        explanation: 'Every Python function implicitly returns None when execution falls off the end.'
      },
      {
        id: 'py-fn-q2',
        question: 'What data type does *args receive inside a function definition?',
        options: ['list', 'dict', 'tuple', 'set'],
        correctIndex: 2,
        explanation: '*args packs variable positional arguments into a tuple, while **kwargs packs keyword arguments into a dict.'
      }
    ]
  },
  {
    id: 'py-oop',
    languageId: 'python',
    chapterNumber: 9,
    title: 'OOP in Python',
    readTime: '9 min read',
    introduction:
      'Python supports clean Object-Oriented Programming with classes, __init__ constructors, inheritance, polymorphism, and expressive magic (dunder) methods.',
    explanation:
      'Every instance method receives self as its first parameter, referring to the current object. Double-underscore ("dunder") methods like __init__ and __str__ let your classes integrate naturally with Python built-ins like print() and len().',
    syntax: `class Learner:\n    def __init__(self, name):\n        self.name = name\n    def __str__(self):\n        return f"Learner({self.name})"`,
    codeExample: `class Course:\n    def __init__(self, title, lessons):\n        self.title = title\n        self.lessons = lessons\n\n    def __str__(self):\n        return f"{self.title} ({self.lessons} chapters)"\n\nclass TrackCourse(Course):\n    def __init__(self, title, lessons, level):\n        super().__init__(title, lessons)\n        self.level = level\n\npy_book = TrackCourse("Python Handbook", 10, "Beginner")\nprint(py_book, "| Level:", py_book.level)`,
    expectedOutput: `Python Handbook (10 chapters) | Level: Beginner`,
    importantPoints: [
      'self is an explicit reference to the current object instance (similar to this in Java/C++).',
      '__init__ initializes object attributes; __str__ controls human-readable string output.',
      'Single underscore (_balance) signals protected convention; double underscore (__secret) triggers name mangling.',
      'Python supports multiple inheritance resolved cleanly via Method Resolution Order (MRO / C3 linearization).'
    ],
    relatedQuestions: [
      {
        id: 'py-oop-q1',
        question: 'What is the purpose of the __init__ method in a Python class?',
        options: [
          'Destroys an object',
          'Initializes a newly created object instance',
          'Makes a class abstract',
          'Imports external modules'
        ],
        correctIndex: 1,
        explanation: '__init__ acts as Python’s initializer method invoked right after an instance is allocated.'
      },
      {
        id: 'py-oop-q2',
        question: 'What does the self parameter represent inside a Python instance method?',
        options: [
          'The parent class',
          'The current object instance calling the method',
          'A global variable',
          'A static counter'
        ],
        correctIndex: 1,
        explanation: 'Python automatically passes the object instance as the first argument (self) to instance methods.'
      }
    ]
  },
  {
    id: 'py-files',
    languageId: 'python',
    chapterNumber: 10,
    title: 'File Handling',
    readTime: '8 min read',
    introduction:
      'Python makes reading and writing files effortless and safe using the built-in open() function paired with context managers (with).',
    explanation:
      'Using with open("notes.txt", "w") as f: automatically closes the file the moment the indented block exits—even if an exception occurs inside! You can read entire files with .read(), iterate line by line for huge files, or parse structured data with Python’s json and csv modules.',
    syntax: `with open("study.txt", "w", encoding="utf-8") as file:\n    file.write("Python File Handling!\\n")`,
    codeExample: `# Writing and reading cleanly with a context manager\nlines = ["1. Learn Fundamentals\\n", "2. Practice Daily\\n", "3. Ace Interviews\\n"]\n\nwith open("roadmap.txt", "w", encoding="utf-8") as f:\n    f.writelines(lines)\n\nwith open("roadmap.txt", "r", encoding="utf-8") as f:\n    for line in f:\n        print(line.strip())`,
    expectedOutput: `1. Learn Fundamentals\n2. Practice Daily\n3. Ace Interviews`,
    importantPoints: [
      'Always prefer with open(...) as f: over manual open()/close() so file handles never leak.',
      'Common modes: "r" (read), "w" (write/truncate), "a" (append), "x" (exclusive create), plus "b" for binary.',
      'Iterating directly (for line in f:) streams one line at a time—memory-efficient for gigabyte-sized logs.',
      'Specify encoding="utf-8" for consistent cross-platform text handling.'
    ],
    relatedQuestions: [
      {
        id: 'py-file-q1',
        question: 'Why is the with statement recommended when opening files in Python?',
        options: [
          'It encrypts the file automatically',
          'It automatically closes the file even if an exception occurs',
          'It doubles reading speed',
          'It prevents write permissions'
        ],
        correctIndex: 1,
        explanation: 'The with context manager guarantees file.__exit__() runs and closes the stream safely.'
      },
      {
        id: 'py-file-q2',
        question: 'Which open() mode creates a file or truncates an existing file to zero length before writing?',
        options: ['"r"', '"a"', '"w"', '"r+"'],
        correctIndex: 2,
        explanation: '"w" opens a file for writing and overwrites any previous content from scratch.'
      }
    ]
  }
];
