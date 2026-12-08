import { JourneyNode } from '../types';

export const JOURNEY_NODES: JourneyNode[] = [
  // ================= BEGINNER LEVEL =================
  {
    id: 'j-beg-1',
    level: 'Beginner',
    order: 1,
    title: 'Programming Fundamentals',
    summary: 'How source code, compilers, interpreters, and program execution turn human ideas into working software.',
    duration: '12 min',
    concepts: ['Source Code & Syntax', 'Compilation vs Interpretation', 'Program Entry Points', 'Input & Output Streams'],
    explanation:
      'Every computer program is a precise recipe of step-by-step instructions. Compiled languages like C and C++ translate your entire recipe into native machine code before running, Java compiles into portable JVM bytecode, and Python interprets instructions cleanly line by line.',
    codePreview: `// Universal first milestone in C\n#include <stdio.h>\nint main(void) {\n    printf("Step 1: Thinking like a programmer!\\n");\n    return 0;\n}`,
    codeLanguage: 'C',
    recommendedLessonIds: ['c-intro', 'py-intro'],
    checkQuestion: {
      prompt: 'Which tool converts C source code into an executable machine-code binary?',
      options: ['Web browser', 'Compiler', 'Spreadsheet', 'Database engine'],
      correctIndex: 1,
      explanation: 'A compiler translates human-readable source code into machine instructions the CPU can run.'
    }
  },
  {
    id: 'j-beg-2',
    level: 'Beginner',
    order: 2,
    title: 'Variables',
    summary: 'Named memory containers, scope rules, immutability, and meaningful naming conventions.',
    duration: '10 min',
    concepts: ['Declaration & Initialization', 'Memory Allocation', 'Constants', 'Local vs Global Scope'],
    explanation:
      'Variables let your program remember values while running—like a student’s current score or remaining quiz attempts. Choose clear names (totalScore instead of x) and keep variables scoped tightly to where they are needed.',
    codePreview: `// Clean variable naming in Java\nint completedLessons = 5;\nfinal int TOTAL_LESSONS = 40;\ndouble progress = (completedLessons * 100.0) / TOTAL_LESSONS;`,
    codeLanguage: 'Java',
    recommendedLessonIds: ['c-variables', 'py-variables'],
    checkQuestion: {
      prompt: 'Why should constants (like MAX_RETRIES or PI) be declared with const or final?',
      options: [
        'To make the program slower',
        'To prevent accidental reassignment and express intent clearly',
        'To save disk space',
        'Because variables cannot store numbers'
      ],
      correctIndex: 1,
      explanation: 'Marking unchanging values const/final protects them from accidental bugs and documents intent.'
    }
  },
  {
    id: 'j-beg-3',
    level: 'Beginner',
    order: 3,
    title: 'Data Types',
    summary: 'Integers, floating-point numbers, characters, booleans, strings, and static vs dynamic typing.',
    duration: '12 min',
    concepts: ['Primitive vs Reference Types', 'Static vs Dynamic Typing', 'Type Casting', 'Precision & Overflow'],
    explanation:
      'Choosing the right data type ensures accuracy and efficiency. Whole numbers use integers, financial/scientific measurements use floating-point or decimal types, text uses strings, and yes/no flags use booleans.',
    codePreview: `# Dynamic typing in Python\ncount = 25          # int\naccuracy = 92.5     # float\nlabel = "Beginner"  # str\nis_passed = True    # bool`,
    codeLanguage: 'Python',
    recommendedLessonIds: ['java-datatypes', 'py-variables'],
    checkQuestion: {
      prompt: 'Which data type is best suited to represent whether a lesson has been completed?',
      options: ['float', 'boolean (bool)', 'char', 'array'],
      correctIndex: 1,
      explanation: 'A boolean stores exactly two states—true or false—matching completion status cleanly.'
    }
  },
  {
    id: 'j-beg-4',
    level: 'Beginner',
    order: 4,
    title: 'Operators',
    summary: 'Arithmetic, modulus, relational comparisons, logical short-circuiting, and operator precedence.',
    duration: '12 min',
    concepts: ['Arithmetic & Modulus (%)', 'Comparison Operators', 'Logical AND/OR/NOT', 'Precedence Rules'],
    explanation:
      'Operators transform raw variables into answers and decisions. Master integer division vs float division, remainder (%) for checking even/odd numbers, and logical operators to combine multiple rules safely.',
    codePreview: `// Checking eligibility with relational + logical operators\nbool hasPassed = (score >= 50) && (attendance >= 75);\nbool isEven = (number % 2 == 0);`,
    codeLanguage: 'C++',
    recommendedLessonIds: ['c-operators', 'py-operators'],
    checkQuestion: {
      prompt: 'What expression checks whether an integer n is an even number?',
      options: ['n / 2 == 0', 'n % 2 == 0', 'n * 2 == 0', 'n == 2'],
      correctIndex: 1,
      explanation: 'Even numbers divide cleanly by 2 with a remainder of 0 (n % 2 == 0).'
    }
  },
  {
    id: 'j-beg-5',
    level: 'Beginner',
    order: 5,
    title: 'Basic Logic',
    summary: 'Branching with if/else, switch statements, loops, and tracing flowcharts step by step.',
    duration: '15 min',
    concepts: ['if / else if / else', 'for & while Loops', 'break & continue', 'Dry-Running Flow'],
    explanation:
      'Control flow gives your code intelligence. Branching lets your program react differently to user input, while loops automate repetition cleanly without copy-pasting code.',
    codePreview: `# FizzBuzz logic combining loops and conditionals\nfor n in range(1, 16):\n    if n % 15 == 0: print("FizzBuzz")\n    elif n % 3 == 0: print("Fizz")\n    elif n % 5 == 0: print("Buzz")\n    else: print(n)`,
    codeLanguage: 'Python',
    recommendedLessonIds: ['c-conditionals', 'c-loops', 'java-control'],
    checkQuestion: {
      prompt: 'In FizzBuzz, why must you check (n % 15 == 0) BEFORE checking (n % 3 == 0)?',
      options: [
        'Because 15 is smaller than 3',
        'Because multiples of 15 are also divisible by 3, so checking % 3 first would skip FizzBuzz',
        'Because % 15 is faster',
        'Order does not matter'
      ],
      correctIndex: 1,
      explanation: 'In an if-elif chain, the first matching condition wins, so the most specific condition must come first.'
    }
  },

  // ================= INTERMEDIATE LEVEL =================
  {
    id: 'j-int-1',
    level: 'Intermediate',
    order: 6,
    title: 'Functions',
    summary: 'Modular decomposition, parameters, return values, recursion, and clean reusable design.',
    duration: '15 min',
    concepts: ['Parameters & Return Values', 'Call by Value vs Reference', 'Recursion & Base Cases', 'Single Responsibility'],
    explanation:
      'Functions turn tangled scripts into clean, testable building blocks. When you isolate a calculation like computeAverage() or isPrime(), you can debug it once and reuse it across your entire project.',
    codePreview: `// Clean recursive power function in C++\nint power(int base, int exp) {\n    if (exp == 0) return 1;\n    return base * power(base, exp - 1);\n}`,
    codeLanguage: 'C++',
    recommendedLessonIds: ['c-functions', 'py-functions'],
    checkQuestion: {
      prompt: 'What is the essential requirement to stop a recursive function from running forever?',
      options: ['A global variable', 'A reachable base case', 'A switch statement', 'A print statement'],
      correctIndex: 1,
      explanation: 'Every recursive function needs a base case that returns directly without making another recursive call.'
    }
  },
  {
    id: 'j-int-2',
    level: 'Intermediate',
    order: 7,
    title: 'Arrays and Collections',
    summary: 'Indexed arrays, resizable vectors/lists, unique sets, and O(1) key-value hash maps.',
    duration: '18 min',
    concepts: ['Contiguous Arrays', 'Dynamic Lists & Vectors', 'Hash Maps & Dictionaries', 'Sets for Uniqueness'],
    explanation:
      'Choosing the right container immediately boosts both readability and speed. Use arrays/lists for ordered sequences, sets to eliminate duplicates, and dictionaries/HashMaps for fast lookups by key.',
    codePreview: `// Frequency counter using Java HashMap\nMap<String, Integer> freq = new HashMap<>();\nfor (String word : words) {\n    freq.put(word, freq.getOrDefault(word, 0) + 1);\n}`,
    codeLanguage: 'Java',
    recommendedLessonIds: ['c-arrays', 'java-collections', 'py-lists-tuples', 'py-dicts-sets'],
    checkQuestion: {
      prompt: 'Which collection is ideal for looking up a student’s record instantly by roll number?',
      options: ['Stack', 'HashMap / Dictionary', 'Singly Linked List', 'Queue'],
      correctIndex: 1,
      explanation: 'Hash maps associate unique keys (roll numbers) with values in O(1) average lookup time.'
    }
  },
  {
    id: 'j-int-3',
    level: 'Intermediate',
    order: 8,
    title: 'OOP Concepts',
    summary: 'Modeling real-world systems with Encapsulation, Abstraction, Inheritance, and Polymorphism.',
    duration: '20 min',
    concepts: ['Classes & Objects', 'Encapsulation', 'Inheritance & Reuse', 'Runtime Polymorphism'],
    explanation:
      'Object-Oriented Programming structures software around cohesive objects rather than loose global functions. Its four pillars help large engineering teams build software that is easy to extend without breaking existing modules.',
    codePreview: `class Shape:\n    def area(self):\n        raise NotImplementedError\n\nclass Rectangle(Shape):\n    def __init__(self, w, h): self.w, self.h = w, h\n    def area(self): return self.w * self.h`,
    codeLanguage: 'Python',
    recommendedLessonIds: ['cpp-classes', 'cpp-inheritance', 'cpp-polymorphism', 'py-oop'],
    checkQuestion: {
      prompt: 'Which OOP pillar protects internal object data by requiring access through validated methods?',
      options: ['Encapsulation', 'Recursion', 'Compilation', 'Bitwise shifting'],
      correctIndex: 0,
      explanation: 'Encapsulation hides internal state behind a controlled public interface.'
    }
  },
  {
    id: 'j-int-4',
    level: 'Intermediate',
    order: 9,
    title: 'Exception Handling',
    summary: 'Anticipating invalid inputs, file failures, and runtime errors with structured try-catch-finally.',
    duration: '14 min',
    concepts: ['try / catch / finally', 'Checked vs Unchecked Errors', 'Custom Exceptions', 'Resource Cleanup (RAII / with)'],
    explanation:
      'Production applications never assume the outside world behaves perfectly—files go missing, networks drop, and users enter invalid text. Structured exception handling catches failures gracefully and releases open resources cleanly.',
    codePreview: `try {\n    int parsed = Integer.parseInt(userInput);\n    System.out.println("Valid number: " + parsed);\n} catch (NumberFormatException e) {\n    System.out.println("Please enter digits only.");\n}`,
    codeLanguage: 'Java',
    recommendedLessonIds: ['java-exceptions', 'py-files'],
    checkQuestion: {
      prompt: 'What is the primary goal of a finally block (or Python with manager)?',
      options: [
        'To ignore all bugs silently',
        'To guarantee cleanup of resources like open files or sockets',
        'To speed up loops',
        'To replace if statements'
      ],
      correctIndex: 1,
      explanation: 'Guaranteed cleanup prevents leaked file descriptors, locks, and database connections.'
    }
  },

  // ================= ADVANCED LEVEL =================
  {
    id: 'j-adv-1',
    level: 'Advanced',
    order: 10,
    title: 'Data Structures',
    summary: 'Linked lists, stacks, queues, trees, heaps, and graphs—understanding trade-offs in memory and speed.',
    duration: '22 min',
    concepts: ['Stacks (LIFO) & Queues (FIFO)', 'Linked Lists & Pointers', 'Binary Trees & BSTs', 'Graphs & Heaps'],
    explanation:
      'Data structures determine whether an application handles 10 million records smoothly or stalls out. Stacks power undo history and recursion, queues power task schedulers, trees organize sorted hierarchies, and graphs model networks and maps.',
    codePreview: `// Classic Binary Tree Node in C++\nstruct TreeNode {\n    int val;\n    TreeNode* left = nullptr;\n    TreeNode* right = nullptr;\n    TreeNode(int x) : val(x) {}\n};`,
    codeLanguage: 'C++',
    recommendedLessonIds: ['c-pointers', 'c-structures', 'cpp-stl'],
    checkQuestion: {
      prompt: 'Which data structure follows the Last-In, First-Out (LIFO) principle?',
      options: ['Queue', 'Stack', 'Hash Table', 'Binary Heap'],
      correctIndex: 1,
      explanation: 'A Stack pushes and pops elements from the same top end (Last-In, First-Out).'
    }
  },
  {
    id: 'j-adv-2',
    level: 'Advanced',
    order: 11,
    title: 'Algorithms',
    summary: 'Big-O complexity, binary search, merge/quick sort, recursion patterns, and dynamic programming.',
    duration: '25 min',
    concepts: ['Big-O Time & Space', 'Binary Search O(log n)', 'Divide & Conquer Sorting', 'Dynamic Programming'],
    explanation:
      'Algorithms are proven recipes for solving computational problems efficiently. Understanding Big-O notation lets you compare an O(n²) brute-force approach against an O(n log n) or O(n) solution before writing a single line.',
    codePreview: `# Iterative Binary Search - O(log n)\ndef binary_search(arr, target):\n    lo, hi = 0, len(arr) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if arr[mid] == target: return mid\n        elif arr[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1`,
    codeLanguage: 'Python',
    recommendedLessonIds: ['cpp-stl', 'py-functions'],
    checkQuestion: {
      prompt: 'What is the worst-case time complexity of Binary Search on a sorted array of N elements?',
      options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
      correctIndex: 1,
      explanation: 'Binary Search halves the search range every step, taking at most log2(N) comparisons.'
    }
  },
  {
    id: 'j-adv-3',
    level: 'Advanced',
    order: 12,
    title: 'Advanced OOP',
    summary: 'Interfaces, abstract contracts, SOLID principles, composition over inheritance, and concurrency.',
    duration: '20 min',
    concepts: ['Abstract Contracts & Interfaces', 'SOLID Design Principles', 'Composition vs Inheritance', 'Thread Safety'],
    explanation:
      'Intermediate OOP teaches syntax; Advanced OOP teaches maintainable architecture. Favoring composition over deep inheritance hierarchies and coding against clean interfaces keeps real-world systems flexible as requirements change.',
    codePreview: `// Coding to an interface in Java (Dependency Inversion)\ninterface Notifier { void notifyUser(String msg); }\nclass AlertService {\n    private final Notifier notifier;\n    AlertService(Notifier n) { this.notifier = n; }\n}`,
    codeLanguage: 'Java',
    recommendedLessonIds: ['java-interfaces', 'java-multithreading', 'cpp-abstraction'],
    checkQuestion: {
      prompt: 'What does the "S" in SOLID object-oriented design principles stand for?',
      options: [
        'Static Typing',
        'Single Responsibility Principle',
        'Sequential Execution',
        'Shared Memory'
      ],
      correctIndex: 1,
      explanation: 'Single Responsibility Principle states that a class should have one focused reason to change.'
    }
  },
  {
    id: 'j-adv-4',
    level: 'Advanced',
    order: 13,
    title: 'Problem-Solving Concepts',
    summary: 'Two pointers, sliding window, hashing trade-offs, edge-case testing, and structured interview thinking.',
    duration: '22 min',
    concepts: ['Two Pointers & Sliding Window', 'Space-Time Trade-offs', 'Edge-Case Verification', 'Explaining Complexity Clearly'],
    explanation:
      'Great engineers follow a calm problem-solving framework: clarify constraints, trace a small example by hand, identify a clean baseline solution, optimize with patterns like hash maps or two pointers, and verify edge cases (empty inputs, duplicates, negatives).',
    codePreview: `# Two-Sum in O(n) using a hash map\ndef two_sum(nums, target):\n    seen = {}\n    for i, val in enumerate(nums):\n        need = target - val\n        if need in seen:\n            return [seen[need], i]\n        seen[val] = i`,
    codeLanguage: 'Python',
    recommendedLessonIds: ['py-dicts-sets', 'java-collections'],
    checkQuestion: {
      prompt: 'How does storing visited values in a hash map improve the classic Two-Sum problem?',
      options: [
        'Reduces time complexity from O(n²) to O(n) average time',
        'Eliminates all memory usage',
        'Sorts the array in O(1)',
        'Avoids using loops'
      ],
      correctIndex: 0,
      explanation: 'Checking if (target - current) exists in a hash map takes O(1) average time, eliminating the nested loop.'
    }
  }
];
