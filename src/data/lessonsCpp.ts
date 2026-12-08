import { Lesson } from '../types';

export const CPP_LESSONS: Lesson[] = [
  {
    id: 'cpp-intro',
    languageId: 'cpp',
    chapterNumber: 1,
    title: 'Introduction to C++',
    readTime: '6 min read',
    introduction:
      'C++ was created by Bjarne Stroustrup as an extension of C that introduces Object-Oriented Programming (OOP), generic templates, and the Standard Template Library (STL).',
    explanation:
      'C++ gives you the best of both worlds: low-level speed for game engines, browsers, and competitive programming, plus high-level abstractions like classes and smart containers. For console input/output, C++ replaces printf/scanf with type-safe streams: std::cout and std::cin.',
    syntax: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, C++!" << endl;\n    return 0;\n}`,
    codeExample: `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string track = "C++ Mastery";\n    int chapters = 10;\n    cout << "Track: " << track << "\\n";\n    cout << "Total Chapters: " << chapters << endl;\n    return 0;\n}`,
    expectedOutput: `Track: C++ Mastery\nTotal Chapters: 10`,
    importantPoints: [
      'C++ is a multi-paradigm language supporting procedural, object-oriented, and generic programming.',
      '<< is the stream insertion operator (used with cout); >> is the stream extraction operator (used with cin).',
      'The std namespace houses standard library components such as cout, string, and vector.',
      'Prefer "\\n" over endl in performance-critical loops because endl forces a buffer flush every time.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-intro-q1',
        question: 'Which header file provides cout and cin in modern C++?',
        options: ['<stdio.h>', '<iostream>', '<stream>', '<conio.h>'],
        correctIndex: 1,
        explanation: '<iostream> defines the standard input/output stream objects std::cin and std::cout.'
      },
      {
        id: 'cpp-intro-q2',
        question: 'Which operator is used with cout to send output to the console?',
        options: ['>>', '<<', '->', '::'],
        correctIndex: 1,
        explanation: 'The insertion operator << pushes values into the std::cout output stream.'
      }
    ]
  },
  {
    id: 'cpp-classes',
    languageId: 'cpp',
    chapterNumber: 2,
    title: 'Classes and Objects',
    readTime: '8 min read',
    introduction:
      'A class is a blueprint defining data members (attributes) and member functions (behaviors), while an object is a concrete instance built from that blueprint.',
    explanation:
      'Imagine an architect’s floor plan for a house: that is a class. When builders construct three houses from that plan, each house is an object with its own paint color and address. Classes keep data and the functions that act on it neatly packaged together.',
    syntax: `class ClassName {\npublic:\n    int attribute;\n    void method() { /* ... */ }\n};`,
    codeExample: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Book {\npublic:\n    string title;\n    int pages;\n\n    void describe() {\n        cout << title << " (" << pages << " pages)" << endl;\n    }\n};\n\nint main() {\n    Book b1;\n    b1.title = "Modern C++ Guide";\n    b1.pages = 320;\n    b1.describe();\n    return 0;\n}`,
    expectedOutput: `Modern C++ Guide (320 pages)`,
    importantPoints: [
      'By default, members of a C++ class are private, whereas members of a struct are public.',
      'Do not forget the trailing semicolon (;) after the closing brace of a class definition.',
      'Each object gets its own copy of instance attributes, while member functions are shared in code memory.',
      'Access specifiers public, private, and protected control visibility across your codebase.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-cls-q1',
        question: 'What is the default access specifier for members inside a C++ class?',
        options: ['public', 'protected', 'private', 'internal'],
        correctIndex: 2,
        explanation: 'Class members default to private unless explicitly placed under public: or protected:.'
      },
      {
        id: 'cpp-cls-q2',
        question: 'What is the relationship between a class and an object?',
        options: [
          'They are identical synonyms',
          'A class is an instance of an object',
          'An object is a runtime instance created from a class blueprint',
          'Objects cannot have methods'
        ],
        correctIndex: 2,
        explanation: 'A class defines structure and behavior; an object is an allocated instance in memory.'
      }
    ]
  },
  {
    id: 'cpp-constructors',
    languageId: 'cpp',
    chapterNumber: 3,
    title: 'Constructors',
    readTime: '8 min read',
    introduction:
      'A constructor is a special member function that runs automatically whenever an object is created, guaranteeing valid initial state.',
    explanation:
      'Constructors always share the exact same name as their class and have no return type (not even void). C++ supports default constructors, parameterized constructors, and copy constructors—plus a companion destructor (~ClassName) that cleans up resources when an object leaves scope.',
    syntax: `class Student {\n    string name;\npublic:\n    Student(string n) : name(n) {} // Parameterized constructor\n    ~Student() {}                  // Destructor\n};`,
    codeExample: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Laptop {\n    string brand;\n    int ramGB;\npublic:\n    Laptop(string b, int r) : brand(b), ramGB(r) {\n        cout << "Created: " << brand << " with " << ramGB << "GB RAM\\n";\n    }\n    ~Laptop() {\n        cout << "Destroyed: " << brand << "\\n";\n    }\n};\n\nint main() {\n    Laptop devBox("ThinkPad", 16);\n    return 0;\n}`,
    expectedOutput: `Created: ThinkPad with 16GB RAM\nDestroyed: ThinkPad`,
    importantPoints: [
      'Constructors cannot have a return type and cannot be declared const or virtual.',
      'Member initializer lists (: brand(b), ramGB(r)) are faster and mandatory for const or reference members.',
      'If you write a parameterized constructor, C++ stops generating the implicit default constructor automatically.',
      'Destructors run automatically in reverse order of object construction (RAII principle).'
    ],
    relatedQuestions: [
      {
        id: 'cpp-con-q1',
        question: 'What is the return type of a constructor in C++?',
        options: ['void', 'int', 'Class reference', 'No return type at all'],
        correctIndex: 3,
        explanation: 'Constructors never specify any return type—not even void.'
      },
      {
        id: 'cpp-con-q2',
        question: 'Which symbol precedes a destructor name in C++?',
        options: ['!', '~', '#', '@'],
        correctIndex: 1,
        explanation: 'A destructor is named ~ClassName() and releases resources when the object is destroyed.'
      }
    ]
  },
  {
    id: 'cpp-inheritance',
    languageId: 'cpp',
    chapterNumber: 4,
    title: 'Inheritance',
    readTime: '9 min read',
    introduction:
      'Inheritance allows a new derived (child) class to reuse and extend attributes and methods from an existing base (parent) class.',
    explanation:
      'Inheritance models an "is-a" relationship: a Car is a Vehicle, and a SavingsAccount is a BankAccount. Instead of duplicating common fields like speed or balance, you place them in the base class and specialize behavior in derived classes.',
    syntax: `class Derived : public Base {\n    // inherits public and protected members of Base\n};`,
    codeExample: `#include <iostream>\n#include <string>\nusing namespace std;\n\nclass Employee {\nprotected:\n    string name;\npublic:\n    Employee(string n) : name(n) {}\n    void work() { cout << name << " is contributing to the team.\\n"; }\n};\n\nclass Developer : public Employee {\n    string language;\npublic:\n    Developer(string n, string lang) : Employee(n), language(lang) {}\n    void code() { cout << name << " writes " << language << " code.\\n"; }\n};\n\nint main() {\n    Developer dev("Meera", "C++");\n    dev.work();\n    dev.code();\n    return 0;\n}`,
    expectedOutput: `Meera is contributing to the team.\nMeera writes C++ code.`,
    importantPoints: [
      'C++ supports Single, Multilevel, Hierarchical, Multiple, and Hybrid inheritance.',
      'protected members are accessible inside the base class and its derived classes, but hidden from outside code.',
      'Base class constructors always execute before derived class constructors.',
      'Use virtual inheritance to solve the Diamond Problem in multiple inheritance.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-inh-q1',
        question: 'Which constructor runs first when creating a Derived class object?',
        options: [
          'Derived class constructor',
          'Base class constructor',
          'Both run simultaneously',
          'Only Derived runs'
        ],
        correctIndex: 1,
        explanation: 'The base sub-object must be initialized before the derived class can safely build on top of it.'
      },
      {
        id: 'cpp-inh-q2',
        question: 'How does C++ resolve the Diamond Problem in multiple inheritance?',
        options: ['Using static classes', 'Using virtual inheritance', 'Using inline functions', 'Using friend functions'],
        correctIndex: 1,
        explanation: 'Virtual inheritance ensures only a single shared copy of the common grandparent base class exists.'
      }
    ]
  },
  {
    id: 'cpp-polymorphism',
    languageId: 'cpp',
    chapterNumber: 5,
    title: 'Polymorphism',
    readTime: '9 min read',
    introduction:
      'Polymorphism means "many forms"—allowing the same interface or function call to behave differently depending on the object or types involved.',
    explanation:
      'C++ provides two kinds of polymorphism: Compile-time polymorphism (function/operator overloading and templates) and Runtime polymorphism (method overriding via virtual functions and base pointers). Runtime polymorphism lets you store different shapes in one list and call draw() on each without knowing its exact subclass.',
    syntax: `class Base {\npublic:\n    virtual void speak() { /* default */ }\n    virtual ~Base() = default;\n};\nclass Derived : public Base {\npublic:\n    void speak() override { /* specialized */ }\n};`,
    codeExample: `#include <iostream>\nusing namespace std;\n\nclass Shape {\npublic:\n    virtual void draw() { cout << "Drawing generic shape\\n"; }\n    virtual ~Shape() = default;\n};\n\nclass Circle : public Shape {\npublic:\n    void draw() override { cout << "Drawing a crisp Circle\\n"; }\n};\n\nint main() {\n    Shape* ptr = new Circle();\n    ptr->draw(); // Dynamic dispatch calls Circle::draw\n    delete ptr;\n    return 0;\n}`,
    expectedOutput: `Drawing a crisp Circle`,
    importantPoints: [
      'The virtual keyword enables dynamic dispatch through a vtable (virtual method table) at runtime.',
      'Always add a virtual destructor to any base class that has virtual methods.',
      'Use the override keyword in derived classes so the compiler catches signature typos.',
      'Without virtual, calling ptr->draw() on a Base* statically binds to Base::draw().'
    ],
    relatedQuestions: [
      {
        id: 'cpp-poly-q1',
        question: 'Which keyword enables runtime polymorphism in C++?',
        options: ['static', 'virtual', 'inline', 'friend'],
        correctIndex: 1,
        explanation: 'Declaring a base method virtual instructs C++ to resolve the call at runtime based on the actual object type.'
      },
      {
        id: 'cpp-poly-q2',
        question: 'Function overloading is an example of which type of polymorphism?',
        options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Dynamic polymorphism', 'Pointer polymorphism'],
        correctIndex: 1,
        explanation: 'The compiler chooses the matching overloaded function signature during compilation.'
      }
    ]
  },
  {
    id: 'cpp-encapsulation',
    languageId: 'cpp',
    chapterNumber: 6,
    title: 'Encapsulation',
    readTime: '7 min read',
    introduction:
      'Encapsulation bundles data and methods inside a class while restricting direct external access to sensitive internal state.',
    explanation:
      'Think of a bank ATM: you cannot reach inside and edit your account balance directly—you interact through controlled deposit() and withdraw() methods that validate every rule. In C++, we keep attributes private and expose safe public getters and setters.',
    syntax: `class Account {\nprivate:\n    double balance;\npublic:\n    double getBalance() const { return balance; }\n    void deposit(double amt) { if (amt > 0) balance += amt; }\n};`,
    codeExample: `#include <iostream>\nusing namespace std;\n\nclass BankAccount {\nprivate:\n    double balance = 0.0;\npublic:\n    void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n    bool withdraw(double amount) {\n        if (amount > 0 && amount <= balance) {\n            balance -= amount;\n            return true;\n        }\n        return false;\n    }\n    double getBalance() const { return balance; }\n};\n\nint main() {\n    BankAccount acc;\n    acc.deposit(1500);\n    acc.withdraw(400);\n    cout << "Current Balance: " << acc.getBalance() << endl;\n    return 0;\n}`,
    expectedOutput: `Current Balance: 1100`,
    importantPoints: [
      'Encapsulation protects invariants—like ensuring an account balance never goes negative.',
      'Marking getter methods const promises the compiler they will not alter object state.',
      'Hiding internal fields lets you refactor implementation details later without breaking callers.',
      'Combine encapsulation with meaningful validation inside setter/mutator methods.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-enc-q1',
        question: 'Which access specifier is primarily used to hide internal data in encapsulation?',
        options: ['public', 'private', 'global', 'extern'],
        correctIndex: 1,
        explanation: 'private restricts direct access to class internals from outside code.'
      },
      {
        id: 'cpp-enc-q2',
        question: 'Why should getter methods typically be marked const?',
        options: [
          'To make them static',
          'To guarantee they do not modify object state',
          'To allow overriding',
          'To allocate memory on the heap'
        ],
        correctIndex: 1,
        explanation: 'A const member function can be safely invoked on const objects and prevents accidental mutations.'
      }
    ]
  },
  {
    id: 'cpp-abstraction',
    languageId: 'cpp',
    chapterNumber: 7,
    title: 'Abstraction',
    readTime: '8 min read',
    introduction:
      'Abstraction exposes only the essential operations an object provides while hiding complex low-level implementation details.',
    explanation:
      'When you drive a car, you press the brake pedal—you don’t need to manage hydraulic fluid pressure manually. In C++, pure virtual functions (= 0) create abstract classes that define a clean contract every concrete subclass must fulfill.',
    syntax: `class PaymentGateway {\npublic:\n    virtual void pay(double amount) = 0; // Pure virtual\n    virtual ~PaymentGateway() = default;\n};`,
    codeExample: `#include <iostream>\nusing namespace std;\n\nclass Notification {\npublic:\n    virtual void send(const string& msg) = 0;\n    virtual ~Notification() = default;\n};\n\nclass EmailAlert : public Notification {\npublic:\n    void send(const string& msg) override {\n        cout << "Email sent: " << msg << endl;\n    }\n};\n\nint main() {\n    EmailAlert alert;\n    alert.send("Quiz completed!");\n    return 0;\n}`,
    expectedOutput: `Email sent: Quiz completed!`,
    importantPoints: [
      'A class with at least one pure virtual function (= 0) is an abstract class and cannot be instantiated directly.',
      'Any concrete derived class must override all inherited pure virtual functions.',
      'Abstraction focuses on WHAT an object does; encapsulation focuses on HOW data is protected.',
      'Header files (.h) separating declarations from definitions (.cpp) also provide module-level abstraction.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-abs-q1',
        question: 'How do you declare a pure virtual function in C++?',
        options: [
          'abstract void run();',
          'virtual void run() = 0;',
          'pure virtual void run();',
          'void run() = null;'
        ],
        correctIndex: 1,
        explanation: 'Appending = 0 to a virtual method declaration makes it pure virtual and turns the class abstract.'
      },
      {
        id: 'cpp-abs-q2',
        question: 'Can you directly create an object of an abstract class in C++?',
        options: ['Yes, with new', 'Yes, on the stack', 'No, only pointers or references to it', 'Yes, if it has a constructor'],
        correctIndex: 2,
        explanation: 'Abstract classes cannot be instantiated directly, though you can declare pointers/references of that base type.'
      }
    ]
  },
  {
    id: 'cpp-func-overload',
    languageId: 'cpp',
    chapterNumber: 8,
    title: 'Function Overloading',
    readTime: '7 min read',
    introduction:
      'Function overloading lets you define multiple functions with the exact same name as long as their parameter lists differ in count or data types.',
    explanation:
      'Instead of remembering separate names like addInt(), addDouble(), and addThreeInts(), you can simply write add() for each case. The C++ compiler inspects the arguments you pass at the call site and picks the exact match at compile time.',
    syntax: `int add(int a, int b);\ndouble add(double a, double b);\nint add(int a, int b, int c);`,
    codeExample: `#include <iostream>\nusing namespace std;\n\nint area(int side) {\n    return side * side;\n}\n\nint area(int length, int width) {\n    return length * width;\n}\n\nint main() {\n    cout << "Square area: " << area(5) << endl;\n    cout << "Rectangle area: " << area(5, 8) << endl;\n    return 0;\n}`,
    expectedOutput: `Square area: 25\nRectangle area: 40`,
    importantPoints: [
      'Overloaded functions must differ in number, type, or order of parameters.',
      'Differing ONLY by return type is NOT valid function overloading and causes a compiler error.',
      'Be cautious when combining default arguments with overloaded functions—ambiguous calls will fail to compile.',
      'Function overloading is resolved via name mangling during compilation.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-fo-q1',
        question: 'Can two overloaded functions differ ONLY by their return type in C++?',
        options: ['Yes', 'No, parameter lists must differ', 'Only for void functions', 'Only inside classes'],
        correctIndex: 1,
        explanation: 'Because callers can ignore return values, the compiler requires parameter lists to distinguish overloads.'
      },
      {
        id: 'cpp-fo-q2',
        question: 'When is an overloaded function call resolved?',
        options: ['At runtime', 'At compile time', 'During garbage collection', 'At OS startup'],
        correctIndex: 1,
        explanation: 'Function overloading is static (compile-time) polymorphism.'
      }
    ]
  },
  {
    id: 'cpp-op-overload',
    languageId: 'cpp',
    chapterNumber: 9,
    title: 'Operator Overloading',
    readTime: '9 min read',
    introduction:
      'Operator overloading lets user-defined classes give intuitive meaning to built-in C++ operators such as +, -, ==, and <<.',
    explanation:
      'If you build a ComplexNumber or Vector2D class, writing c1 + c2 is far cleaner than calling c1.add(c2). By defining an operator+ function, your custom objects feel as natural to work with as built-in numbers.',
    syntax: `ReturnType operator+(const ClassName& other) const {\n    // combine *this and other\n}`,
    codeExample: `#include <iostream>\nusing namespace std;\n\nclass Point {\npublic:\n    int x, y;\n    Point(int x, int y) : x(x), y(y) {}\n\n    Point operator+(const Point& other) const {\n        return Point(x + other.x, y + other.y);\n    }\n};\n\nint main() {\n    Point p1(3, 4), p2(2, 6);\n    Point p3 = p1 + p2;\n    cout << "Result: (" << p3.x << ", " << p3.y << ")" << endl;\n    return 0;\n}`,
    expectedOutput: `Result: (5, 10)`,
    importantPoints: [
      'Operators that CANNOT be overloaded: :: (scope), . (member access), .* , ?: (ternary), and sizeof.',
      'Operator overloading cannot change operator precedence or the number of operands (arity).',
      'Pass objects by const reference (const Point&) to avoid unnecessary copies.',
      'Overload << as a non-member (often friend) function to support cout << myObject.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-oo-q1',
        question: 'Which of the following operators CANNOT be overloaded in C++?',
        options: ['+', '==', '::', '[]'],
        correctIndex: 2,
        explanation: 'The scope resolution operator (::), dot (.), ternary (?:), and sizeof cannot be overloaded.'
      },
      {
        id: 'cpp-oo-q2',
        question: 'Does operator overloading allow changing the precedence of + over *?',
        options: ['Yes', 'No, precedence is fixed by C++ grammar', 'Only inside friend functions', 'Only for unary operators'],
        correctIndex: 1,
        explanation: 'Operator precedence and associativity remain strictly fixed by the C++ language rules.'
      }
    ]
  },
  {
    id: 'cpp-stl',
    languageId: 'cpp',
    chapterNumber: 10,
    title: 'STL Basics',
    readTime: '9 min read',
    introduction:
      'The Standard Template Library (STL) provides battle-tested generic containers, iterators, and algorithms ready to use out of the box.',
    explanation:
      'Instead of coding dynamic arrays, hash maps, or quicksort from scratch during interviews or projects, STL gives you std::vector, std::map, std::unordered_map, std::set, and std::sort—fast, type-safe, and cleanly interconnected through iterators.',
    syntax: `#include <vector>\n#include <algorithm>\n\nvector<int> nums = {4, 1, 3};\nsort(nums.begin(), nums.end());`,
    codeExample: `#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\n\nint main() {\n    vector<int> scores = {84, 96, 72, 91};\n    scores.push_back(88);\n    sort(scores.begin(), scores.end());\n\n    cout << "Sorted Scores: ";\n    for (int s : scores) {\n        cout << s << " ";\n    }\n    cout << endl;\n    return 0;\n}`,
    expectedOutput: `Sorted Scores: 72 84 88 91 96 `,
    importantPoints: [
      'Four pillars of STL: Containers (vector, map, set), Iterators, Algorithms (sort, find), and Functors.',
      'std::vector offers O(1) amortized push_back() and O(1) random access just like a resizable array.',
      'std::map stores keys sorted in O(log n) via Red-Black Tree; std::unordered_map uses hashing for O(1) average lookup.',
      'Range-based for loops (for (int x : vec)) make traversing STL containers clean and bug-free.'
    ],
    relatedQuestions: [
      {
        id: 'cpp-stl-q1',
        question: 'What is the average time complexity of lookup in std::unordered_map?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
        correctIndex: 2,
        explanation: 'unordered_map is backed by a hash table, yielding O(1) average lookup time.'
      },
      {
        id: 'cpp-stl-q2',
        question: 'Which STL container automatically keeps elements unique and sorted?',
        options: ['std::vector', 'std::set', 'std::stack', 'std::queue'],
        correctIndex: 1,
        explanation: 'std::set stores distinct elements in sorted order using a balanced binary search tree.'
      }
    ]
  }
];
