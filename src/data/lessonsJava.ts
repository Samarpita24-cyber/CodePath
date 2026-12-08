import { Lesson } from '../types';

export const JAVA_LESSONS: Lesson[] = [
  {
    id: 'java-intro',
    languageId: 'java',
    chapterNumber: 1,
    title: 'Introduction to Java',
    readTime: '6 min read',
    introduction:
      'Java is a class-based, object-oriented, platform-independent language designed around the principle "Write Once, Run Anywhere" (WORA).',
    explanation:
      'When you compile a Java source file (.java), the compiler turns it into platform-neutral bytecode (.class). Any computer running a Java Virtual Machine (JVM) executes that bytecode smoothly—making Java a powerhouse for enterprise backends, Android apps, and cloud services.',
    syntax: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, Java!");\n    }\n}`,
    codeExample: `public class AcademyWelcome {\n    public static void main(String[] args) {\n        String student = "Rohan";\n        System.out.println("Welcome to Java, " + student + "!");\n        System.out.println("JVM makes Java portable across OS platforms.");\n    }\n}`,
    expectedOutput: `Welcome to Java, Rohan!\nJVM makes Java portable across OS platforms.`,
    importantPoints: [
      'JDK (Development Kit) includes JRE (Runtime Environment), which includes the JVM (Virtual Machine).',
      'A public class must reside in a file with the exact same name (AcademyWelcome.java).',
      'Java handles memory cleanup automatically via Garbage Collection.',
      'main() is declared static so the JVM can invoke it without instantiating an object first.'
    ],
    relatedQuestions: [
      {
        id: 'java-intro-q1',
        question: 'What makes Java platform-independent?',
        options: [
          'C preprocessor macros',
          'Compilation into bytecode executed by the JVM',
          'Direct machine code per file',
          'Absence of data types'
        ],
        correctIndex: 1,
        explanation: 'Java compiles to intermediate bytecode (.class) which any OS-specific JVM can execute.'
      },
      {
        id: 'java-intro-q2',
        question: 'Why is the main() method declared static in Java?',
        options: [
          'To make it private',
          'So the JVM can call it without creating an object of the class',
          'To disable garbage collection',
          'To allow multiple inheritance'
        ],
        correctIndex: 1,
        explanation: 'Static methods belong to the class itself, letting the JVM launch execution directly.'
      }
    ]
  },
  {
    id: 'java-datatypes',
    languageId: 'java',
    chapterNumber: 2,
    title: 'Data Types',
    readTime: '7 min read',
    introduction:
      'Java is strongly typed and divides all data into two crisp families: 8 primitive data types and reference (object) types.',
    explanation:
      'Primitives store raw values directly in stack memory (byte, short, int, long, float, double, char, boolean) with fixed sizes across every operating system. Reference types—like String, arrays, and custom classes—store references pointing to objects on the heap.',
    syntax: `int count = 42;\ndouble price = 199.99;\nboolean isEnrolled = true;\nString course = "MCA Java";`,
    codeExample: `public class DataTypesDemo {\n    public static void main(String[] args) {\n        int students = 60;\n        double avgScore = 86.4;\n        char section = 'A';\n        boolean active = true;\n\n        System.out.println("Section " + section + " | Students: " + students);\n        System.out.println("Average: " + avgScore + " | Active: " + active);\n    }\n}`,
    expectedOutput: `Section A | Students: 60\nAverage: 86.4 | Active: true`,
    importantPoints: [
      'Java has exactly 8 primitive types: byte, short, int, long, float, double, char, boolean.',
      'Unlike C, boolean in Java accepts only true or false—never 0 or 1.',
      'String is an immutable reference class in java.lang, not a primitive.',
      'Wrapper classes (Integer, Double, Boolean) wrap primitives as objects for use in Collections.'
    ],
    relatedQuestions: [
      {
        id: 'java-dt-q1',
        question: 'How many primitive data types exist in Java?',
        options: ['4', '6', '8', '10'],
        correctIndex: 2,
        explanation: 'Java defines 8 primitives: byte, short, int, long, float, double, char, and boolean.'
      },
      {
        id: 'java-dt-q2',
        question: 'Which of the following is NOT a primitive type in Java?',
        options: ['char', 'boolean', 'String', 'double'],
        correctIndex: 2,
        explanation: 'String is a class (reference type) in java.lang.String.'
      }
    ]
  },
  {
    id: 'java-control',
    languageId: 'java',
    chapterNumber: 3,
    title: 'Control Statements',
    readTime: '8 min read',
    introduction:
      'Control statements govern decision-making (if-else, switch) and iteration (for, enhanced for-each, while, do-while) in Java programs.',
    explanation:
      'Java’s control statements mirror C’s clean syntax while adding helpful upgrades like switching on String values and the enhanced for-each loop that walks through arrays and collections cleanly without manual index variables.',
    syntax: `for (String topic : topics) {\n    System.out.println(topic);\n}`,
    codeExample: `public class ControlDemo {\n    public static void main(String[] args) {\n        String[] levels = {"Beginner", "Intermediate", "Advanced"};\n        for (int i = 0; i < levels.length; i++) {\n            System.out.println((i + 1) + ". " + levels[i]);\n        }\n\n        int score = 92;\n        String status = (score >= 75) ? "Distinction" : "Pass";\n        System.out.println("Result: " + status);\n    }\n}`,
    expectedOutput: `1. Beginner\n2. Intermediate\n3. Advanced\nResult: Distinction`,
    importantPoints: [
      'Conditions inside if, while, and for MUST evaluate to a boolean expression in Java.',
      'Java switch supports byte, short, char, int, enums, and String.',
      'Enhanced for-each (for (Type item : collection)) prevents off-by-one indexing mistakes.',
      'Labeled break and continue statements can jump out of nested loops cleanly when needed.'
    ],
    relatedQuestions: [
      {
        id: 'java-ctrl-q1',
        question: 'Can a Java switch statement evaluate a String variable?',
        options: ['No, only int', 'Yes, since Java 7', 'Only in static methods', 'Only char arrays'],
        correctIndex: 1,
        explanation: 'Java supports String expressions in switch statements starting from Java 7.'
      },
      {
        id: 'java-ctrl-q2',
        question: 'What happens if you write if (1) { ... } in Java?',
        options: [
          'It runs the if block',
          'It skips the if block',
          'Compile-time type error because 1 is int, not boolean',
          'Runtime exception'
        ],
        correctIndex: 2,
        explanation: 'Java strictly requires a boolean expression in conditional statements.'
      }
    ]
  },
  {
    id: 'java-classes',
    languageId: 'java',
    chapterNumber: 4,
    title: 'Classes and Objects',
    readTime: '8 min read',
    introduction:
      'Everything in Java revolves around classes and objects—combining state (fields) and behavior (methods) into clean reusable components.',
    explanation:
      'Objects in Java are always created dynamically on the heap using the new keyword. The variable you declare holds a reference pointing to that object. Using this clarifies when you are referring to the current object’s fields.',
    syntax: `public class Course {\n    private String title;\n    public void setTitle(String title) { this.title = title; }\n}`,
    codeExample: `public class Course {\n    private String name;\n    private int credits;\n\n    public void setup(String name, int credits) {\n        this.name = name;\n        this.credits = credits;\n    }\n\n    public void printInfo() {\n        System.out.println(name + " (" + credits + " credits)");\n    }\n\n    public static void main(String[] args) {\n        Course c = new Course();\n        c.setup("Data Structures", 4);\n        c.printInfo();\n    }\n}`,
    expectedOutput: `Data Structures (4 credits)`,
    importantPoints: [
      'The new keyword allocates memory on the heap and invokes the class constructor.',
      'Instance fields automatically receive default values (0, false, or null); local variables do NOT.',
      'The this keyword refers to the current object instance.',
      'static fields and methods belong to the class rather than individual objects.'
    ],
    relatedQuestions: [
      {
        id: 'java-cls-q1',
        question: 'Where are Java objects allocated in memory?',
        options: ['Stack memory', 'Heap memory', 'CPU registers', 'Disk cache'],
        correctIndex: 1,
        explanation: 'All Java objects instantiated via new reside on the JVM Heap; local references live on the Stack.'
      },
      {
        id: 'java-cls-q2',
        question: 'What is the default value of an uninitialized String instance field in a Java class?',
        options: ['"" (empty string)', '"null"', 'null', 'Compilation error'],
        correctIndex: 2,
        explanation: 'Uninitialized reference-type fields default to null.'
      }
    ]
  },
  {
    id: 'java-constructors',
    languageId: 'java',
    chapterNumber: 5,
    title: 'Constructors',
    readTime: '7 min read',
    introduction:
      'Constructors initialize newly created Java objects and can be overloaded to support multiple ways of creating an instance.',
    explanation:
      'Whenever you call new Student("Ananya", 22), Java runs the matching constructor to populate fields immediately. You can chain constructors inside the same class using this(...) or call a parent constructor using super(...).',
    syntax: `public class User {\n    String name;\n    public User() { this("Guest"); }\n    public User(String name) { this.name = name; }\n}`,
    codeExample: `public class Student {\n    String name;\n    int semester;\n\n    public Student() {\n        this("New Learner", 1);\n    }\n\n    public Student(String name, int semester) {\n        this.name = name;\n        this.semester = semester;\n    }\n\n    public static void main(String[] args) {\n        Student s1 = new Student();\n        Student s2 = new Student("Kavya", 4);\n        System.out.println(s1.name + " - Sem " + s1.semester);\n        System.out.println(s2.name + " - Sem " + s2.semester);\n    }\n}`,
    expectedOutput: `New Learner - Sem 1\nKavya - Sem 4`,
    importantPoints: [
      'Java supplies a no-arg default constructor only if you define NO constructors at all.',
      'Constructor chaining with this(...) or super(...) must be the very first statement in the constructor.',
      'Constructors cannot be inherited, static, final, or abstract.',
      'Private constructors are used in design patterns such as Singleton.'
    ],
    relatedQuestions: [
      {
        id: 'java-con-q1',
        question: 'Where must a call to this() or super() appear inside a Java constructor?',
        options: ['At the end', 'Anywhere inside the body', 'As the very first statement', 'Only inside an if block'],
        correctIndex: 2,
        explanation: 'Java enforces that constructor chaining calls (this() or super()) appear on line 1 of the constructor.'
      },
      {
        id: 'java-con-q2',
        question: 'Can a Java class have multiple constructors with different parameter lists?',
        options: ['No', 'Yes, via constructor overloading', 'Only if the class is abstract', 'Maximum of two'],
        correctIndex: 1,
        explanation: 'Constructor overloading allows creating objects with varying combinations of initial arguments.'
      }
    ]
  },
  {
    id: 'java-inheritance',
    languageId: 'java',
    chapterNumber: 6,
    title: 'Inheritance',
    readTime: '8 min read',
    introduction:
      'Java uses the extends keyword so a subclass can inherit fields and methods from a single superclass and override behaviors cleanly.',
    explanation:
      'To avoid the complexity of the diamond problem, Java allows single inheritance for classes (every class extends one parent, ultimately descending from java.lang.Object). Use @Override when customizing an inherited method and super to invoke parent logic.',
    syntax: `class Parent { void greet() {} }\nclass Child extends Parent {\n    @Override\n    void greet() { super.greet(); }\n}`,
    codeExample: `class Mentor {\n    void teach() {\n        System.out.println("Explaining core programming fundamentals.");\n    }\n}\n\nclass JavaMentor extends Mentor {\n    @Override\n    void teach() {\n        super.teach();\n        System.out.println("Building real-world OOP demos in Java.");\n    }\n\n    public static void main(String[] args) {\n        Mentor m = new JavaMentor();\n        m.teach();\n    }\n}`,
    expectedOutput: `Explaining core programming fundamentals.\nBuilding real-world OOP demos in Java.`,
    importantPoints: [
      'Every Java class implicitly inherits from java.lang.Object (providing toString(), equals(), hashCode()).',
      'Java does NOT support multiple class inheritance (class C extends A, B is illegal); use interfaces instead.',
      'A final class (like String) cannot be subclassed, and a final method cannot be overridden.',
      'All non-static, non-private, non-final methods in Java are polymorphic by default.'
    ],
    relatedQuestions: [
      {
        id: 'java-inh-q1',
        question: 'Which class sits at the root of the Java class hierarchy?',
        options: ['System', 'Class', 'Object', 'Main'],
        correctIndex: 2,
        explanation: 'java.lang.Object is the direct or indirect superclass of every class in Java.'
      },
      {
        id: 'java-inh-q2',
        question: 'Which keyword prevents a Java class from being inherited?',
        options: ['static', 'final', 'private', 'const'],
        correctIndex: 1,
        explanation: 'Marking a class final prohibits other classes from extending it.'
      }
    ]
  },
  {
    id: 'java-interfaces',
    languageId: 'java',
    chapterNumber: 7,
    title: 'Interfaces',
    readTime: '8 min read',
    introduction:
      'An interface defines a pure contract of capabilities that unrelated classes can promise to implement using the implements keyword.',
    explanation:
      'While a class can extend only one parent class, it can implement multiple interfaces! Think of interfaces as skill badges—a Smartphone can implement Camera, MusicPlayer, and GPS simultaneously. Since Java 8, interfaces can also include default and static helper methods.',
    syntax: `interface Evaluatable {\n    int getScore();\n}\nclass Quiz implements Evaluatable {\n    public int getScore() { return 95; }\n}`,
    codeExample: `interface Printable {\n    void printSummary();\n}\n\nclass Certificate implements Printable {\n    private String holder;\n    Certificate(String holder) { this.holder = holder; }\n\n    @Override\n    public void printSummary() {\n        System.out.println("Certificate awarded to: " + holder);\n    }\n\n    public static void main(String[] args) {\n        Printable cert = new Certificate("Neha Verma");\n        cert.printSummary();\n    }\n}`,
    expectedOutput: `Certificate awarded to: Neha Verma`,
    importantPoints: [
      'All fields declared in an interface are implicitly public, static, and final (constants).',
      'A single class can implement multiple interfaces (class App implements Runnable, Serializable).',
      'Functional interfaces contain exactly one abstract method and power Java lambda expressions.',
      'Choose an abstract class for shared state/code; choose an interface for shared capabilities across unrelated types.'
    ],
    relatedQuestions: [
      {
        id: 'java-int-q1',
        question: 'How many interfaces can a single Java class implement?',
        options: ['Only one', 'Up to two', 'Multiple (any number)', 'None if it extends a class'],
        correctIndex: 2,
        explanation: 'Java supports multiple inheritance of type through implementing multiple interfaces.'
      },
      {
        id: 'java-int-q2',
        question: 'What is a Functional Interface in Java?',
        options: [
          'An interface with no methods',
          'An interface with exactly one abstract method',
          'An interface with only static methods',
          'An interface that cannot be implemented'
        ],
        correctIndex: 1,
        explanation: 'A functional interface has a single abstract method (SAM) and can be implemented via lambda expressions.'
      }
    ]
  },
  {
    id: 'java-exceptions',
    languageId: 'java',
    chapterNumber: 8,
    title: 'Exception Handling',
    readTime: '9 min read',
    introduction:
      'Exception handling gracefully catches runtime errors—like dividing by zero or missing files—so your application recovers instead of crashing.',
    explanation:
      'Wrap risky statements in a try block, catch specific failures in catch blocks, and place guaranteed cleanup logic in finally. Java distinguishes Checked Exceptions (checked at compile time, like IOException) from Unchecked Exceptions (RuntimeException subclasses like NullPointerException).',
    syntax: `try {\n    // risky code\n} catch (ArithmeticException e) {\n    // handle error\n} finally {\n    // always executes\n}`,
    codeExample: `public class SafeDivision {\n    public static void main(String[] args) {\n        try {\n            int result = 100 / 0;\n            System.out.println(result);\n        } catch (ArithmeticException e) {\n            System.out.println("Cannot divide by zero: " + e.getMessage());\n        } finally {\n            System.out.println("Calculation step finished cleanly.");\n        }\n    }\n}`,
    expectedOutput: `Cannot divide by zero: / by zero\nCalculation step finished cleanly.`,
    importantPoints: [
      'throw explicitly triggers an exception object; throws declares that a method may pass exceptions to its caller.',
      'The finally block runs whether an exception occurred or not—ideal for closing streams.',
      'Try-with-resources (try (Scanner sc = ...) {}) automatically closes AutoCloseable resources.',
      'Order multiple catch blocks from most specific subclass to most general superclass.'
    ],
    relatedQuestions: [
      {
        id: 'java-ex-q1',
        question: 'Which block always executes after try/catch regardless of whether an exception was thrown?',
        options: ['catch', 'throws', 'finally', 'default'],
        correctIndex: 2,
        explanation: 'The finally block guarantees cleanup execution after try and any matching catch block.'
      },
      {
        id: 'java-ex-q2',
        question: 'NullPointerException belongs to which category of Java exceptions?',
        options: ['Checked exception', 'Unchecked (Runtime) exception', 'Syntax error', 'Compile-time warning'],
        correctIndex: 1,
        explanation: 'NullPointerException extends RuntimeException, making it an unchecked exception.'
      }
    ]
  },
  {
    id: 'java-collections',
    languageId: 'java',
    chapterNumber: 9,
    title: 'Collections',
    readTime: '9 min read',
    introduction:
      'The Java Collections Framework offers ready-made dynamic data structures—List, Set, Queue, and Map—with uniform, generic APIs.',
    explanation:
      'Arrays have fixed sizes, which gets restrictive fast. Collections resize dynamically and let you pick the exact behavior you need: ArrayList for fast indexed lists, HashSet for unique items, and HashMap for instant key-value lookups.',
    syntax: `List<String> skills = new ArrayList<>();\nMap<String, Integer> scores = new HashMap<>();`,
    codeExample: `import java.util.*;\n\npublic class CollectionsDemo {\n    public static void main(String[] args) {\n        List<String> topics = new ArrayList<>();\n        topics.add("OOP");\n        topics.add("Collections");\n        topics.add("Streams");\n\n        Map<String, Integer> quizScores = new HashMap<>();\n        quizScores.put("Java", 95);\n        quizScores.put("Python", 90);\n\n        System.out.println("Topics: " + topics);\n        System.out.println("Java Score: " + quizScores.get("Java"));\n    }\n}`,
    expectedOutput: `Topics: [OOP, Collections, Streams]\nJava Score: 95`,
    importantPoints: [
      'List allows duplicates and preserves order (ArrayList, LinkedList); Set enforces uniqueness (HashSet, TreeSet).',
      'Map stores key-value pairs and does not extend Collection directly (HashMap, LinkedHashMap, TreeMap).',
      'Always program to interfaces (List<String> list = new ArrayList<>()) for easy swapping later.',
      'Collections hold objects only—use generics with wrapper types like List<Integer>, not List<int>.'
    ],
    relatedQuestions: [
      {
        id: 'java-col-q1',
        question: 'Which Java collection guarantees no duplicate elements?',
        options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'],
        correctIndex: 2,
        explanation: 'Set implementations such as HashSet automatically reject duplicate entries.'
      },
      {
        id: 'java-col-q2',
        question: 'What is the main advantage of ArrayList over LinkedList?',
        options: [
          'Faster O(1) random access by index',
          'Lower memory for insertion at index 0',
          'Prevents duplicates',
          'Thread safety by default'
        ],
        correctIndex: 0,
        explanation: 'ArrayList wraps a dynamic array, giving O(1) get(index) lookup.'
      }
    ]
  },
  {
    id: 'java-multithreading',
    languageId: 'java',
    chapterNumber: 10,
    title: 'Multithreading',
    readTime: '9 min read',
    introduction:
      'Multithreading allows a Java program to execute multiple lightweight tasks concurrently, maximizing multi-core CPU utilization and UI responsiveness.',
    explanation:
      'A thread is an independent execution path inside a process. You can create a thread by implementing Runnable (preferred because your class can still extend another class) or extending Thread, then calling start()—never run() directly—to launch a real concurrent thread.',
    syntax: `Runnable task = () -> System.out.println("Running in worker thread");\nThread worker = new Thread(task);\nworker.start();`,
    codeExample: `public class ThreadDemo {\n    public static void main(String[] args) throws InterruptedException {\n        Runnable downloadTask = () -> {\n            System.out.println("Worker thread: Preparing study notes...");\n        };\n\n        Thread t = new Thread(downloadTask);\n        t.start();\n        t.join();\n        System.out.println("Main thread: Notes are ready!");\n    }\n}`,
    expectedOutput: `Worker thread: Preparing study notes...\nMain thread: Notes are ready!`,
    importantPoints: [
      'Calling start() creates a new call stack and invokes run() concurrently; calling run() directly runs on the current thread.',
      'Use synchronized blocks/methods or java.util.concurrent classes to prevent race conditions on shared data.',
      'Thread lifecycle states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.',
      'In production Java, prefer ExecutorService thread pools over manually spawning raw threads.'
    ],
    relatedQuestions: [
      {
        id: 'java-thr-q1',
        question: 'Which method must be called to actually launch a new thread of execution in Java?',
        options: ['run()', 'start()', 'execute()', 'begin()'],
        correctIndex: 1,
        explanation: 'start() registers the thread with the JVM scheduler and invokes run() on a brand new thread stack.'
      },
      {
        id: 'java-thr-q2',
        question: 'Why is implementing Runnable generally preferred over extending Thread?',
        options: [
          'Runnable runs faster',
          'Java supports single class inheritance, so Runnable lets your class extend another parent',
          'Thread is deprecated',
          'Runnable avoids exceptions'
        ],
        correctIndex: 1,
        explanation: 'Implementing Runnable keeps your single class inheritance slot free and cleanly separates task logic from thread execution.'
      }
    ]
  }
];
