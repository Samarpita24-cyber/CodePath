import { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // ================= C PROGRAMMING (12 Questions) =================
  {
    id: 'qc-1',
    languageId: 'c',
    topic: 'Introduction & Basics',
    type: 'mcq',
    difficulty: 'Beginner',
    question: 'Which stage of C compilation expands #include and #define directives?',
    options: ['Linker', 'Preprocessor', 'Assembler', 'Loader'],
    correctIndex: 1,
    explanation: 'The C preprocessor runs before actual compilation to expand macros (#define) and include header files (#include).'
  },
  {
    id: 'qc-2',
    languageId: 'c',
    topic: 'Operators',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What is the output of the following C code snippet?',
    codeSnippet: `int a = 5;\nprintf("%d %d", a++, ++a);`,
    options: [
      'Always 5 7',
      'Always 6 6',
      'Undefined behavior due to modifying a variable twice without a sequence point',
      'Compilation error'
    ],
    correctIndex: 2,
    explanation: 'Modifying the same scalar variable multiple times inside function arguments without a sequence point causes undefined behavior in C.'
  },
  {
    id: 'qc-3',
    languageId: 'c',
    topic: 'Operators',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What will this C program print?',
    codeSnippet: `int x = 15, y = 4;\nprintf("%d %d", x / y, x % y);`,
    options: ['3 3', '3.75 3', '3 4', '4 3'],
    correctIndex: 0,
    explanation: 'Integer division 15 / 4 yields 3 (fractional part truncated), and remainder 15 % 4 is 3.'
  },
  {
    id: 'qc-4',
    languageId: 'c',
    topic: 'Conditional Statements',
    type: 'output',
    difficulty: 'Beginner',
    question: 'Predict the output of this switch block:',
    codeSnippet: `int k = 2;\nswitch (k) {\n  case 1: printf("A");\n  case 2: printf("B");\n  case 3: printf("C"); break;\n  default: printf("D");\n}`,
    options: ['B', 'BC', 'BCD', 'ABC'],
    correctIndex: 1,
    explanation: 'Execution enters case 2 ("B"), falls through to case 3 ("C") because case 2 has no break, then exits at break.'
  },
  {
    id: 'qc-5',
    languageId: 'c',
    topic: 'Loops',
    type: 'output',
    difficulty: 'Beginner',
    question: 'How many times does the following loop execute?',
    codeSnippet: `int i = 10;\ndo {\n  printf("%d ", i);\n  i++;\n} while (i < 10);`,
    options: ['0 times', '1 time', '10 times', 'Infinite times'],
    correctIndex: 1,
    explanation: 'A do-while loop checks its condition after executing the body, so it runs exactly once and prints 10.'
  },
  {
    id: 'qc-6',
    languageId: 'c',
    topic: 'Arrays',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is printed by the following array code?',
    codeSnippet: `int arr[5] = {10, 20};\nprintf("%d %d", arr[1], arr[3]);`,
    options: ['20 garbage', '20 0', '10 0', 'Compilation error'],
    correctIndex: 1,
    explanation: 'When an array is partially initialized in C, all remaining unspecified elements are automatically initialized to 0.'
  },
  {
    id: 'qc-7',
    languageId: 'c',
    topic: 'Pointers',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What does this pointer code output?',
    codeSnippet: `int val = 30;\nint *p = &val;\n*p += 15;\nprintf("%d", val);`,
    options: ['30', '15', '45', 'Memory address of val'],
    correctIndex: 2,
    explanation: 'p points to val, so dereferencing *p += 15 directly modifies val from 30 to 45.'
  },
  {
    id: 'qc-8',
    languageId: 'c',
    topic: 'Pointers',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Which standard library function allocates zero-initialized dynamic memory on the heap?',
    options: ['malloc()', 'calloc()', 'realloc()', 'free()'],
    correctIndex: 1,
    explanation: 'calloc(num, size) allocates contiguous heap memory and initializes every byte to 0, unlike malloc().'
  },
  {
    id: 'qc-9',
    languageId: 'c',
    topic: 'Functions',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is the output of this function using a static variable?',
    codeSnippet: `int counter() {\n  static int c = 0;\n  c++;\n  return c;\n}\n// In main:\nprintf("%d %d", counter(), counter());`,
    options: ['1 1', '0 1', '1 2', '2 2'],
    correctIndex: 2,
    explanation: 'A static local variable retains its value across function calls, incrementing from 1 to 2.'
  },
  {
    id: 'qc-10',
    languageId: 'c',
    topic: 'Structures',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'If a union holds a char (1 byte), an int (4 bytes), and a double (8 bytes), what is its minimum size?',
    options: ['13 bytes', '8 bytes', '4 bytes', '1 byte'],
    correctIndex: 1,
    explanation: 'All union members share the same memory location, so its size is at least the size of its largest member (8 bytes).'
  },
  {
    id: 'qc-11',
    languageId: 'c',
    topic: 'File Handling',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'Which function repositions a FILE stream pointer to a specific byte offset?',
    options: ['ftell()', 'fseek()', 'fgets()', 'fflush()'],
    correctIndex: 1,
    explanation: 'fseek(fp, offset, origin) moves the file position indicator to a desired byte location.'
  },
  {
    id: 'qc-12',
    languageId: 'c',
    topic: 'Strings & Arrays',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What does sizeof("CODE") evaluate to in C?',
    options: ['4', '5', '8', '3'],
    correctIndex: 1,
    explanation: 'String literals include the hidden null terminator \'\\0\', so "CODE" occupies 4 characters + 1 null byte = 5 bytes.'
  },

  // ================= C++ PROGRAMMING (12 Questions) =================
  {
    id: 'qcpp-1',
    languageId: 'cpp',
    topic: 'Classes & Objects',
    type: 'mcq',
    difficulty: 'Beginner',
    question: 'What is the key default difference between a struct and a class in C++?',
    options: [
      'Structs cannot have functions',
      'Struct members default to public; class members default to private',
      'Classes cannot be copied',
      'Structs cannot use inheritance'
    ],
    correctIndex: 1,
    explanation: 'In C++, structs and classes have identical capabilities except default access visibility (public vs private).'
  },
  {
    id: 'qcpp-2',
    languageId: 'cpp',
    topic: 'Constructors',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What is the output order of this C++ snippet?',
    codeSnippet: `struct Box {\n  Box() { cout << "C"; }\n  ~Box() { cout << "D"; }\n};\nint main() {\n  Box b;\n  cout << "M";\n}`,
    options: ['CMD', 'CDM', 'MCD', 'DCM'],
    correctIndex: 0,
    explanation: 'Box b is constructed ("C"), then "M" is printed, and when main() exits, b is destroyed ("D") -> CMD.'
  },
  {
    id: 'qcpp-3',
    languageId: 'cpp',
    topic: 'References & Pointers',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What does this reference example print?',
    codeSnippet: `int a = 12;\nint& ref = a;\nref = 25;\ncout << a;`,
    options: ['12', '25', '0', 'Address of a'],
    correctIndex: 1,
    explanation: 'A reference is an alias to an existing variable; assigning ref = 25 directly changes a to 25.'
  },
  {
    id: 'qcpp-4',
    languageId: 'cpp',
    topic: 'Inheritance',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What will be printed when creating a Child object?',
    codeSnippet: `class Base {\npublic:\n  Base() { cout << "B"; }\n};\nclass Child : public Base {\npublic:\n  Child() { cout << "C"; }\n};\n// main:\nChild obj;`,
    options: ['CB', 'BC', 'C', 'B'],
    correctIndex: 1,
    explanation: 'Base class constructors always run before Derived class constructors, printing "BC".'
  },
  {
    id: 'qcpp-5',
    languageId: 'cpp',
    topic: 'Polymorphism',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is the output of this code WITHOUT the virtual keyword?',
    codeSnippet: `class A { public: void show() { cout << "A"; } };\nclass B : public A { public: void show() { cout << "B"; } };\nA* ptr = new B();\nptr->show();`,
    options: ['B', 'A', 'AB', 'Compile error'],
    correctIndex: 1,
    explanation: 'Without virtual, C++ performs static binding based on the pointer type (A*), so A::show() runs.'
  },
  {
    id: 'qcpp-6',
    languageId: 'cpp',
    topic: 'Polymorphism',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Why should a polymorphic base class declare its destructor virtual?',
    options: [
      'To speed up object allocation',
      'So deleting a derived object through a base pointer invokes the derived destructor properly',
      'To disable inheritance',
      'To allow operator overloading'
    ],
    correctIndex: 1,
    explanation: 'Without a virtual destructor, deleting a Derived object via a Base* skips Derived’s destructor and leaks resources.'
  },
  {
    id: 'qcpp-7',
    languageId: 'cpp',
    topic: 'Abstraction',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'When does a C++ class become an abstract class?',
    options: [
      'When it has private fields',
      'When it contains at least one pure virtual function (= 0)',
      'When it uses templates',
      'When it has no constructor'
    ],
    correctIndex: 1,
    explanation: 'A single pure virtual function (= 0) marks the class abstract and prevents direct instantiation.'
  },
  {
    id: 'qcpp-8',
    languageId: 'cpp',
    topic: 'Function Overloading',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What does this overloaded call print?',
    codeSnippet: `int calc(int x) { return x * 2; }\nint calc(int x, int y) { return x + y; }\ncout << calc(4) << " " << calc(4, 5);`,
    options: ['8 9', '4 9', '8 20', 'Compile error'],
    correctIndex: 0,
    explanation: 'calc(4) calls the 1-argument overload (8) and calc(4, 5) calls the 2-argument overload (9).'
  },
  {
    id: 'qcpp-9',
    languageId: 'cpp',
    topic: 'Operator Overloading',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Which operator CANNOT be overloaded in C++?',
    options: ['operator+', 'operator==', 'operator?: (ternary)', 'operator[]'],
    correctIndex: 2,
    explanation: 'The ternary conditional operator ?:, dot ., scope ::, and sizeof cannot be overloaded.'
  },
  {
    id: 'qcpp-10',
    languageId: 'cpp',
    topic: 'STL Basics',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is the output of this STL vector snippet?',
    codeSnippet: `vector<int> v = {1, 2, 3};\nv.push_back(4);\nv.pop_back();\ncout << v.size() << " " << v.back();`,
    options: ['4 4', '3 3', '3 2', '2 3'],
    correctIndex: 1,
    explanation: 'push_back(4) gives {1,2,3,4}, pop_back() removes 4 leaving {1,2,3}, so size is 3 and back() is 3.'
  },
  {
    id: 'qcpp-11',
    languageId: 'cpp',
    topic: 'STL Basics',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'What is the underlying data structure typically used by std::map in C++?',
    options: ['Hash table', 'Red-Black Tree (self-balancing BST)', 'Doubly linked list', 'Min-heap'],
    correctIndex: 1,
    explanation: 'std::map uses a balanced binary search tree (Red-Black Tree) keeping keys sorted with O(log n) operations.'
  },
  {
    id: 'qcpp-12',
    languageId: 'cpp',
    topic: 'Encapsulation',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'Which C++ smart pointer enforces sole, exclusive ownership of a dynamically allocated object?',
    options: ['std::shared_ptr', 'std::unique_ptr', 'std::weak_ptr', 'raw pointer'],
    correctIndex: 1,
    explanation: 'std::unique_ptr cannot be copied (only moved), guaranteeing single ownership and zero-overhead RAII cleanup.'
  },

  // ================= JAVA PROGRAMMING (12 Questions) =================
  {
    id: 'qjava-1',
    languageId: 'java',
    topic: 'Introduction & JVM',
    type: 'mcq',
    difficulty: 'Beginner',
    question: 'Which component executes compiled Java bytecode (.class files)?',
    options: ['javac compiler', 'JVM (Java Virtual Machine)', 'Javadoc tool', 'JAR archiver'],
    correctIndex: 1,
    explanation: 'javac compiles source to bytecode, and the JVM interprets/JIT-compiles that bytecode for the host OS.'
  },
  {
    id: 'qjava-2',
    languageId: 'java',
    topic: 'Data Types & Strings',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What is the output of this Java expression?',
    codeSnippet: `System.out.println(10 + 20 + "Code" + 10 + 20);`,
    options: ['30Code30', '30Code1020', '1020Code1020', '1020Code30'],
    correctIndex: 1,
    explanation: 'Evaluation goes left-to-right: 10 + 20 is 30, then "30Code", after which + performs string concatenation -> "30Code1020".'
  },
  {
    id: 'qjava-3',
    languageId: 'java',
    topic: 'Strings',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What does this String comparison print?',
    codeSnippet: `String s1 = new String("Java");\nString s2 = new String("Java");\nSystem.out.println((s1 == s2) + " " + s1.equals(s2));`,
    options: ['true true', 'false true', 'true false', 'false false'],
    correctIndex: 1,
    explanation: '== compares object references (two distinct heap objects -> false), while .equals() compares text content (true).'
  },
  {
    id: 'qjava-4',
    languageId: 'java',
    topic: 'Control Statements',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What does this loop print?',
    codeSnippet: `int sum = 0;\nfor (int i = 1; i <= 5; i++) {\n  if (i == 3) continue;\n  sum += i;\n}\nSystem.out.println(sum);`,
    options: ['15', '12', '10', '3'],
    correctIndex: 1,
    explanation: 'The loop adds 1 + 2 + 4 + 5 (skipping 3 via continue), totaling 12.'
  },
  {
    id: 'qjava-5',
    languageId: 'java',
    topic: 'Constructors',
    type: 'mcq',
    difficulty: 'Beginner',
    question: 'When does Java NOT provide a default no-argument constructor automatically?',
    options: [
      'When the class is public',
      'When you explicitly define any constructor in the class',
      'When the class has private fields',
      'When the class implements an interface'
    ],
    correctIndex: 1,
    explanation: 'As soon as you write even one constructor (e.g., parameterized), the compiler stops auto-generating a default constructor.'
  },
  {
    id: 'qjava-6',
    languageId: 'java',
    topic: 'Inheritance',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Can a static method be overridden in Java?',
    options: [
      'Yes, using @Override',
      'No, declaring the same static method in a subclass is method hiding, not overriding',
      'Yes, only in abstract classes',
      'Only if marked final'
    ],
    correctIndex: 1,
    explanation: 'Static methods bind at compile time to the reference class; redefining them in a subclass hides rather than overrides them.'
  },
  {
    id: 'qjava-7',
    languageId: 'java',
    topic: 'Interfaces',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Since Java 8, what kinds of methods can an interface contain besides abstract methods?',
    options: [
      'Constructors',
      'default and static methods with bodies',
      'final instance fields',
      'protected methods'
    ],
    correctIndex: 1,
    explanation: 'Java 8 introduced default and static methods in interfaces so APIs can evolve without breaking existing implementations.'
  },
  {
    id: 'qjava-8',
    languageId: 'java',
    topic: 'Exception Handling',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is printed by this try-catch-finally block?',
    codeSnippet: `try {\n  int x = 5 / 0;\n  System.out.print("A");\n} catch (ArithmeticException e) {\n  System.out.print("B");\n} finally {\n  System.out.print("C");\n}`,
    options: ['AC', 'BC', 'B', 'ABC'],
    correctIndex: 1,
    explanation: '5 / 0 throws ArithmeticException before "A", catch prints "B", and finally always prints "C" -> BC.'
  },
  {
    id: 'qjava-9',
    languageId: 'java',
    topic: 'Collections',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Which Map implementation maintains keys in sorted ascending order?',
    options: ['HashMap', 'LinkedHashMap', 'TreeMap', 'Hashtable'],
    correctIndex: 2,
    explanation: 'TreeMap stores keys in a Red-Black Tree, automatically keeping entries sorted by natural key order or a Comparator.'
  },
  {
    id: 'qjava-10',
    languageId: 'java',
    topic: 'Collections',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is the output of this HashSet snippet?',
    codeSnippet: `Set<Integer> set = new HashSet<>();\nset.add(10);\nset.add(20);\nset.add(10);\nSystem.out.println(set.size());`,
    options: ['3', '2', '1', 'Throws DuplicateException'],
    correctIndex: 1,
    explanation: 'HashSet ignores duplicate elements, so adding 10 a second time leaves only {10, 20} (size 2).'
  },
  {
    id: 'qjava-11',
    languageId: 'java',
    topic: 'Multithreading',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'What happens if you call thread.run() directly instead of thread.start()?',
    options: [
      'A new OS thread starts faster',
      'run() executes synchronously on the current calling thread with no new thread created',
      'Throws IllegalThreadStateException',
      'The JVM ignores the call'
    ],
    correctIndex: 1,
    explanation: 'Calling run() directly treats it like an ordinary method call on the current thread; only start() spawns concurrency.'
  },
  {
    id: 'qjava-12',
    languageId: 'java',
    topic: 'Memory & Keywords',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'What is the difference between final, finally, and finalize in Java?',
    options: [
      'They are aliases for exception handling',
      'final is a modifier, finally is a try-catch cleanup block, finalize() was a legacy GC hook',
      'final closes files, finally locks threads, finalize exits main()',
      'All three are keywords in Java'
    ],
    correctIndex: 1,
    explanation: 'final restricts modification/inheritance, finally guarantees cleanup after try/catch, and finalize() is a deprecated Object method.'
  },

  // ================= PYTHON PROGRAMMING (12 Questions) =================
  {
    id: 'qpy-1',
    languageId: 'python',
    topic: 'Operators',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What does this Python expression output?',
    codeSnippet: `print(10 / 4, 10 // 4, 2 ** 3)`,
    options: ['2 2 6', '2.5 2 8', '2.5 2.5 8', '2 2 8'],
    correctIndex: 1,
    explanation: '10 / 4 is 2.5 (true division), 10 // 4 is 2 (floor division), and 2 ** 3 is 8 (exponentiation).'
  },
  {
    id: 'qpy-2',
    languageId: 'python',
    topic: 'Lists & Slicing',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What is printed by this slicing operation?',
    codeSnippet: `word = "CODEPATH"\nprint(word[0:4], word[::-1][:4])`,
    options: ['CODE HTAP', 'CODE PATH', 'COD HTAP', 'CODEP HTAP'],
    correctIndex: 0,
    explanation: 'word[0:4] is "CODE". word[::-1] reverses the string to "HTAPEDOC", and [:4] takes its first 4 characters "HTAP".'
  },
  {
    id: 'qpy-3',
    languageId: 'python',
    topic: 'Lists & Tuples',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is the output of this list reference snippet?',
    codeSnippet: `a = [1, 2, 3]\nb = a\nb.append(4)\nprint(len(a))`,
    options: ['3', '4', 'Error', 'None'],
    correctIndex: 1,
    explanation: 'b = a copies the reference to the exact same list object in memory, so mutating b also mutates a (length 4).'
  },
  {
    id: 'qpy-4',
    languageId: 'python',
    topic: 'Dictionaries & Sets',
    type: 'output',
    difficulty: 'Beginner',
    question: 'What does this code print?',
    codeSnippet: `nums = [1, 2, 2, 3, 3, 3]\nprint(len(set(nums)))`,
    options: ['6', '3', '4', '1'],
    correctIndex: 1,
    explanation: 'Converting the list to a set keeps only unique values {1, 2, 3}, whose length is 3.'
  },
  {
    id: 'qpy-5',
    languageId: 'python',
    topic: 'Dictionaries & Sets',
    type: 'output',
    difficulty: 'Beginner',
    question: 'Predict the output of this dictionary lookup:',
    codeSnippet: `grades = {"C": 88, "Python": 95}\nprint(grades.get("Java", "Pending"))`,
    options: ['None', 'KeyError', 'Pending', '0'],
    correctIndex: 2,
    explanation: '"Java" is not in grades, so .get() returns the specified default value "Pending".'
  },
  {
    id: 'qpy-6',
    languageId: 'python',
    topic: 'Loops & Comprehensions',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What list does this list comprehension produce?',
    codeSnippet: `res = [x * x for x in range(5) if x % 2 == 1]\nprint(res)`,
    options: ['[0, 1, 4, 9, 16]', '[1, 9]', '[1, 9, 25]', '[0, 4, 16]'],
    correctIndex: 1,
    explanation: 'Odd numbers in range(5) (0..4) are 1 and 3; squaring them yields [1, 9].'
  },
  {
    id: 'qpy-7',
    languageId: 'python',
    topic: 'Functions',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What is printed when this function runs twice?',
    codeSnippet: `def add_item(x, items=[]):\n  items.append(x)\n  return items\n\nprint(add_item(1))\nprint(add_item(2))`,
    options: ['[1] then [2]', '[1] then [1, 2]', '[1, 2] then [1, 2]', 'TypeError'],
    correctIndex: 1,
    explanation: 'Default mutable arguments are evaluated once at function definition time, so both calls share the same list!'
  },
  {
    id: 'qpy-8',
    languageId: 'python',
    topic: 'Functions',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Which statement best describes a Python generator function?',
    options: [
      'A function that generates random numbers only',
      'A function using yield to produce items lazily one at a time',
      'A function without parameters',
      'A class constructor'
    ],
    correctIndex: 1,
    explanation: 'Generators use yield to pause execution and emit values on demand, saving significant memory.'
  },
  {
    id: 'qpy-9',
    languageId: 'python',
    topic: 'OOP in Python',
    type: 'output',
    difficulty: 'Intermediate',
    question: 'What does this Python class print?',
    codeSnippet: `class Counter:\n  total = 0\n  def __init__(self):\n    Counter.total += 1\n\na = Counter()\nb = Counter()\nprint(Counter.total)`,
    options: ['0', '1', '2', 'AttributeError'],
    correctIndex: 2,
    explanation: 'total is a class attribute shared across instances; creating two objects increments Counter.total to 2.'
  },
  {
    id: 'qpy-10',
    languageId: 'python',
    topic: 'OOP in Python',
    type: 'mcq',
    difficulty: 'Advanced',
    question: 'What is the purpose of @staticmethod inside a Python class?',
    options: [
      'Automatically passes cls as first argument',
      'Defines a utility method inside a class namespace that receives neither self nor cls',
      'Makes the method private',
      'Prevents inheritance'
    ],
    correctIndex: 1,
    explanation: '@staticmethod binds a helper function to a class without injecting an implicit self or cls parameter.'
  },
  {
    id: 'qpy-11',
    languageId: 'python',
    topic: 'File Handling',
    type: 'mcq',
    difficulty: 'Beginner',
    question: 'Which method reads a file into a list where each element is one line of text?',
    options: ['file.read()', 'file.readline()', 'file.readlines()', 'file.split()'],
    correctIndex: 2,
    explanation: 'readlines() reads all remaining lines and returns them as a list of strings.'
  },
  {
    id: 'qpy-12',
    languageId: 'python',
    topic: 'Data Types',
    type: 'mcq',
    difficulty: 'Intermediate',
    question: 'Which of the following Python data types is IMMUTABLE?',
    options: ['list', 'dict', 'set', 'tuple'],
    correctIndex: 3,
    explanation: 'Tuples (along with int, float, str, frozenset) cannot be modified after creation.'
  }
];
