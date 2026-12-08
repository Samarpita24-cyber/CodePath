import { InterviewQuestion } from '../types';

export const INTERVIEWS_PART_1: InterviewQuestion[] = [
  // ================= 1. C PROGRAMMING (10) =================
  {
    id: 'iq-c-1',
    categoryId: 'c',
    difficulty: 'Beginner',
    question: 'What is the difference between = and == in C?',
    answer: '= is the assignment operator that stores a value into a variable, whereas == is the relational equality operator that compares two values and yields 1 (true) or 0 (false).',
    explanation: 'Writing if (x = 5) accidentally assigns 5 to x and always evaluates true because 5 is non-zero. Writing if (x == 5) properly checks whether x equals 5.',
    interviewTip: 'Mention enabling compiler warnings (-Wall) to catch accidental assignments inside conditions.'
  },
  {
    id: 'iq-c-2',
    categoryId: 'c',
    difficulty: 'Beginner',
    question: 'Explain the difference between ++i (pre-increment) and i++ (post-increment).',
    answer: '++i increments i first and then returns the incremented value, while i++ returns the current value first and increments i afterward.',
    explanation: 'If i = 5, int a = ++i sets both i and a to 6. In contrast, int b = i++ sets b to 5 and then updates i to 6.',
    interviewTip: 'Avoid modifying the same variable more than once in a single expression like i++ + ++i, which causes undefined behavior.'
  },
  {
    id: 'iq-c-3',
    categoryId: 'c',
    difficulty: 'Beginner',
    question: 'What is a pointer in C and why is it useful?',
    answer: 'A pointer is a variable that stores the memory address of another variable. It enables pass-by-reference, dynamic heap allocation, efficient array/string traversal, and linked data structures.',
    explanation: 'Rather than copying huge structures into functions, passing a pointer lets the function read or modify the original memory directly in O(1) cost.',
    interviewTip: 'Always state the difference between & (address-of) and * (dereference) cleanly.'
  },
  {
    id: 'iq-c-4',
    categoryId: 'c',
    difficulty: 'Intermediate',
    question: 'What is the difference between malloc() and calloc()?',
    answer: 'malloc(size) allocates a single uninitialized block of bytes on the heap (containing garbage data), while calloc(n, size) allocates memory for n elements and initializes every byte to zero.',
    explanation: 'Use malloc() when you will overwrite all bytes immediately; use calloc() when you want guaranteed zeroed memory (like counters or arrays). Both return NULL on failure and require free().',
    interviewTip: 'Always mention checking for NULL after allocation and freeing memory to avoid leaks.'
  },
  {
    id: 'iq-c-5',
    categoryId: 'c',
    difficulty: 'Intermediate',
    question: 'Differentiate between a structure (struct) and a union in C.',
    answer: 'A struct allocates separate memory for each member so all fields store values simultaneously; a union overlays all members in the same shared memory space, holding only one active field at a time.',
    explanation: 'sizeof(struct) is at least the sum of all member sizes (plus alignment padding), whereas sizeof(union) is at least the size of its single largest member.',
    interviewTip: 'Give a real use case for unions, such as variant packet headers in embedded or network protocols.'
  },
  {
    id: 'iq-c-6',
    categoryId: 'c',
    difficulty: 'Intermediate',
    question: 'What are the four storage classes in C?',
    answer: 'auto (default local stack lifetime), register (hint to store in CPU register), static (retains value across function calls or restricts linkage to current file), and extern (references a global variable defined in another translation unit).',
    explanation: 'Storage classes control three properties: scope (visibility), lifetime (duration in memory), and linkage (across files).',
    interviewTip: 'Highlight the dual role of static: persistent lifetime inside functions vs internal file-private linkage at global scope.'
  },
  {
    id: 'iq-c-7',
    categoryId: 'c',
    difficulty: 'Intermediate',
    question: 'Explain call by value vs call by reference in C.',
    answer: 'In call by value, a copy of the argument is passed so changes inside the function do not affect the caller. In call by reference (simulated via pointers in C), the variable’s address is passed so the function modifies the original variable.',
    explanation: 'A classic example is swap(int *a, int *b): without pointers, swapping parameters only swaps temporary copies.',
    interviewTip: 'Note that C technically passes everything by value—even pointers are passed as copies of addresses.'
  },
  {
    id: 'iq-c-8',
    categoryId: 'c',
    difficulty: 'Advanced',
    question: 'What is the difference between a NULL pointer, a wild pointer, and a dangling pointer?',
    answer: 'A NULL pointer intentionally points to nothing (safe to check). A wild pointer is uninitialized and points to random memory. A dangling pointer still holds the address of memory that was already freed or went out of scope.',
    explanation: 'Dereferencing wild or dangling pointers leads to crashes or subtle memory corruption. Setting pointers to NULL immediately after free(ptr) prevents dangling bugs.',
    interviewTip: 'Interviewers love seeing defensive hygiene: initialize pointers to NULL and nullify after free().'
  },
  {
    id: 'iq-c-9',
    categoryId: 'c',
    difficulty: 'Advanced',
    question: 'What is a memory leak and how do you prevent it in C?',
    answer: 'A memory leak occurs when heap memory allocated with malloc/calloc/realloc is no longer reachable by any pointer and is never released with free(), gradually exhausting RAM.',
    explanation: 'If a pointer is overwritten or leaves scope before free() is called, that heap block stays reserved until the process terminates.',
    interviewTip: 'Mention tools like Valgrind or AddressSanitizer (ASan) used to detect leaks during testing.'
  },
  {
    id: 'iq-c-10',
    categoryId: 'c',
    difficulty: 'Advanced',
    question: 'Explain the volatile keyword in C.',
    answer: 'volatile tells the compiler that a variable’s value can change unexpectedly outside the current code flow (e.g., hardware registers, interrupt service routines, or another thread), preventing unsafe register caching optimizations.',
    explanation: 'Without volatile, the compiler might read a hardware status flag once into a CPU register and loop forever without re-reading RAM.',
    interviewTip: 'Clarify that volatile prevents compiler optimization caching, not CPU thread-safety races (which need atomics/locks).'
  },

  // ================= 2. C++ PROGRAMMING (10) =================
  {
    id: 'iq-cpp-1',
    categoryId: 'cpp',
    difficulty: 'Beginner',
    question: 'What are the key differences between C and C++?',
    answer: 'C is a procedural language focused on functions and low-level control, while C++ is a multi-paradigm superset adding OOP (classes, inheritance, polymorphism), namespaces, references, function/operator overloading, exceptions, and STL.',
    explanation: 'C++ keeps C’s bare-metal speed while offering zero-cost abstractions to manage large complex codebases cleanly.',
    interviewTip: 'Keep your comparison structured around paradigm, type safety, memory utilities (new/delete & smart pointers), and STL.'
  },
  {
    id: 'iq-cpp-2',
    categoryId: 'cpp',
    difficulty: 'Beginner',
    question: 'How does a C++ reference differ from a pointer?',
    answer: 'A reference is an alias to an existing object that must be initialized upon declaration, cannot be null, and cannot be reseated to another object. A pointer stores an address, can be nullptr, supports pointer arithmetic, and can be reassigned.',
    explanation: 'References offer cleaner syntax and safety for pass-by-reference parameters, while pointers are used when optional (nullable) ownership or dynamic reseating is needed.',
    interviewTip: 'State clearly: prefer const references (const T&) for read-only object parameters to avoid copies.'
  },
  {
    id: 'iq-cpp-3',
    categoryId: 'cpp',
    difficulty: 'Beginner',
    question: 'What is a constructor initializer list and why is it preferred?',
    answer: 'An initializer list (e.g., Point(int x, int y) : x(x), y(y) {}) directly constructs member variables before the constructor body runs, avoiding default-construction followed by assignment.',
    explanation: 'It is strictly mandatory for initializing const members, reference members, and base classes without default constructors.',
    interviewTip: 'Mention that members initialize in the order they are declared in the class, not the order written in the list.'
  },
  {
    id: 'iq-cpp-4',
    categoryId: 'cpp',
    difficulty: 'Intermediate',
    question: 'Explain virtual functions and how dynamic dispatch works under the hood.',
    answer: 'A virtual function allows a derived class to override base behavior so calls through a base pointer/reference resolve at runtime. Most compilers implement this via a per-class vtable (table of function pointers) and a hidden vptr in each polymorphic object.',
    explanation: 'When ptr->draw() executes, the runtime follows the object’s vptr to its concrete class’s vtable and jumps to the right overridden function.',
    interviewTip: 'Mentioning vtable and vptr demonstrates strong systems-level C++ knowledge.'
  },
  {
    id: 'iq-cpp-5',
    categoryId: 'cpp',
    difficulty: 'Intermediate',
    question: 'Why must a base class destructor be virtual in polymorphic hierarchies?',
    answer: 'If you delete a Derived object via a Base* pointer and Base’s destructor is non-virtual, only ~Base() runs—skipping ~Derived() and causing undefined behavior and resource leaks.',
    explanation: 'Declaring virtual ~Base() = default ensures the runtime looks up and runs ~Derived() first, then ~Base().',
    interviewTip: 'This is one of the top-3 most frequently asked C++ interview questions—keep your explanation crisp.'
  },
  {
    id: 'iq-cpp-6',
    categoryId: 'cpp',
    difficulty: 'Intermediate',
    question: 'Differentiate between shallow copy and deep copy.',
    answer: 'A shallow copy duplicates only member values (so two objects share the exact same raw pointer address). A deep copy allocates independent memory and duplicates the underlying pointed-to data.',
    explanation: 'With shallow copies of raw pointers, destroying the first object frees memory the second object still uses, causing a double-free crash.',
    interviewTip: 'Tie this to the Rule of Three / Rule of Five (destructor, copy constructor, copy assignment, move operations).'
  },
  {
    id: 'iq-cpp-7',
    categoryId: 'cpp',
    difficulty: 'Intermediate',
    question: 'Compare std::vector, std::list, and std::deque in STL.',
    answer: 'std::vector uses contiguous memory with O(1) random access and amortized O(1) push_back. std::list is a doubly linked list with O(1) insert/delete anywhere given an iterator but O(n) lookup. std::deque supports O(1) push/pop at both front and back with fast indexed access.',
    explanation: 'Because of CPU cache locality, std::vector outperforms std::list in most real-world workloads even when occasional shifts happen.',
    interviewTip: 'Mention cache friendliness—interviewers love hearing why std::vector is the default container of choice.'
  },
  {
    id: 'iq-cpp-8',
    categoryId: 'cpp',
    difficulty: 'Advanced',
    question: 'What is RAII (Resource Acquisition Is Initialization) in C++?',
    answer: 'RAII ties resource lifetime (memory, file handles, mutex locks) to stack object lifetime: resources are acquired in the constructor and automatically released in the destructor when the object exits scope.',
    explanation: 'Even if an exception interrupts a function midway, stack unwinding invokes destructors automatically—preventing resource leaks.',
    interviewTip: 'Cite std::unique_ptr, std::lock_guard, and std::fstream as everyday examples of RAII.'
  },
  {
    id: 'iq-cpp-9',
    categoryId: 'cpp',
    difficulty: 'Advanced',
    question: 'Explain std::unique_ptr, std::shared_ptr, and std::weak_ptr.',
    answer: 'unique_ptr enforces exclusive single ownership with zero overhead. shared_ptr enables shared ownership via atomic reference counting. weak_ptr observes a shared_ptr-managed object without incrementing the reference count.',
    explanation: 'weak_ptr breaks circular reference cycles (e.g., parent <-> child) that would otherwise keep reference counts above zero forever.',
    interviewTip: 'Mention std::make_unique and std::make_shared as safer, cleaner ways to construct smart pointers.'
  },
  {
    id: 'iq-cpp-10',
    categoryId: 'cpp',
    difficulty: 'Advanced',
    question: 'What is move semantics (rvalue references &&) in modern C++?',
    answer: 'Move semantics allows transferring internal resources (like a vector’s heap buffer) from a temporary (rvalue) object to another object in O(1) pointer swap instead of performing an expensive deep copy.',
    explanation: 'Returning a large std::vector from a function moves its internal pointer cleanly rather than duplicating millions of elements.',
    interviewTip: 'Distinguish lvalues (named persistent objects) from rvalues (temporary values) and mention std::move().'
  },

  // ================= 3. JAVA (10) =================
  {
    id: 'iq-java-1',
    categoryId: 'java',
    difficulty: 'Beginner',
    question: 'Explain the relationship between JDK, JRE, and JVM.',
    answer: 'JVM executes compiled bytecode. JRE bundles the JVM plus core standard class libraries needed to run Java apps. JDK bundles the JRE plus developer tools like javac, debugger, and javadoc to build Java apps.',
    explanation: 'Think of nested Russian dolls: JDK ⊃ JRE ⊃ JVM.',
    interviewTip: 'Draw or describe the containment hierarchy clearly in one clean sentence.'
  },
  {
    id: 'iq-java-2',
    categoryId: 'java',
    difficulty: 'Beginner',
    question: 'Why is String immutable in Java?',
    answer: 'Immutability makes String safe for the String Constant Pool (memory sharing), thread-safe without synchronization, secure for class names/URLs/credentials, and ideal for caching hashCode() as HashMap keys.',
    explanation: 'Because a String’s characters can never change after creation, its hash code is calculated once and never corrupts a HashMap bucket.',
    interviewTip: 'Follow up by mentioning StringBuilder (fast, non-synchronized) vs StringBuffer (synchronized) for heavy string building.'
  },
  {
    id: 'iq-java-3',
    categoryId: 'java',
    difficulty: 'Beginner',
    question: 'What is the difference between == and .equals() in Java?',
    answer: '== compares primitive values or object reference addresses, while .equals() checks logical content equality when overridden by a class (like String or Integer).',
    explanation: 'Two distinct new String("Hi") objects return false for == because they occupy separate heap addresses, but true for .equals().',
    interviewTip: 'Always note that whenever you override equals(), you must also override hashCode() to uphold the contract.'
  },
  {
    id: 'iq-java-4',
    categoryId: 'java',
    difficulty: 'Intermediate',
    question: 'Compare Abstract Class vs Interface in Java.',
    answer: 'An abstract class can have instance fields, constructors, and concrete methods, and a class can extend only one. An interface defines a capability contract (with abstract, default, and static methods) and a class can implement multiple interfaces.',
    explanation: 'Use abstract classes for tightly related "is-a" hierarchies sharing state; use interfaces for pluggable "can-do" behaviors across unrelated classes.',
    interviewTip: 'Mention Java 8 default/static methods and Java 9 private interface methods to show up-to-date knowledge.'
  },
  {
    id: 'iq-java-5',
    categoryId: 'java',
    difficulty: 'Intermediate',
    question: 'What is the difference between Checked and Unchecked Exceptions?',
    answer: 'Checked exceptions (e.g., IOException, SQLException) are verified at compile time and must be caught or declared with throws. Unchecked exceptions extend RuntimeException (e.g., NullPointerException) and signal programming logic bugs at runtime.',
    explanation: 'Checked exceptions represent recoverable external issues (like missing files), whereas unchecked exceptions indicate preventable code errors.',
    interviewTip: 'Mention try-with-resources for cleanly closing streams without bloated finally blocks.'
  },
  {
    id: 'iq-java-6',
    categoryId: 'java',
    difficulty: 'Intermediate',
    question: 'How does HashMap work internally in Java?',
    answer: 'HashMap computes key.hashCode() to pick an array bucket index, storing entries as nodes. Collisions in the same bucket chain into a linked list—which converts into a balanced Red-Black Tree (Java 8+) once bucket size exceeds 8 for O(log n) worst-case lookup.',
    explanation: 'When load exceeds capacity × loadFactor (default 0.75), HashMap resizes (doubles capacity) and rehashes entries to maintain O(1) average operations.',
    interviewTip: 'Mentioning treeification (threshold 8) and the 0.75 load factor immediately sets your answer apart.'
  },
  {
    id: 'iq-java-7',
    categoryId: 'java',
    difficulty: 'Intermediate',
    question: 'Compare ArrayList and LinkedList in Java.',
    answer: 'ArrayList uses a resizable backing array giving O(1) random access and lower memory overhead, but O(n) mid-list insertions. LinkedList uses doubly linked nodes giving O(1) insert/remove at ends/iterators, but O(n) indexed access.',
    explanation: 'In practice, ArrayList is preferred for most list use cases; ArrayDeque is generally faster than LinkedList for queues and stacks.',
    interviewTip: 'State the Big-O complexities for get(i), add(end), and add(middle) confidently.'
  },
  {
    id: 'iq-java-8',
    categoryId: 'java',
    difficulty: 'Advanced',
    question: 'How does Java Garbage Collection work at a high level?',
    answer: 'The JVM automatically reclaims heap objects unreachable from GC Roots (active stack variables, static fields). Modern generational collectors (like G1 GC) divide the heap into Young (Eden + Survivor) and Old generations because most objects die young.',
    explanation: 'Minor GCs quickly clean short-lived Young objects; surviving long-lived objects are promoted to the Old generation.',
    interviewTip: 'Clarify that System.gc() is only a polite request—never a guarantee—and memory leaks can still happen via lingering references.'
  },
  {
    id: 'iq-java-9',
    categoryId: 'java',
    difficulty: 'Advanced',
    question: 'Explain the difference between HashMap, Hashtable, and ConcurrentHashMap.',
    answer: 'HashMap is unsynchronized and allows one null key. Hashtable is legacy and locks the entire map on every call. ConcurrentHashMap achieves high-throughput thread safety using fine-grained CAS and bucket-level locking without allowing null keys/values.',
    explanation: 'In multi-threaded Java apps, ConcurrentHashMap avoids the massive contention bottleneck of Hashtable.',
    interviewTip: 'Explain why ConcurrentHashMap disallows null values: ambiguity between a missing key and a key mapped to null under concurrency.'
  },
  {
    id: 'iq-java-10',
    categoryId: 'java',
    difficulty: 'Advanced',
    question: 'What are Java Streams and how do intermediate vs terminal operations differ?',
    answer: 'Streams (java.util.stream) enable functional pipelines (filter, map, reduce) over collections. Intermediate operations (filter, map) are lazy and return a new Stream; terminal operations (collect, count, forEach) trigger execution and produce a final result.',
    explanation: 'Laziness lets the stream fuse operations and short-circuit early (e.g., findFirst()) without processing the entire collection unnecessarily.',
    interviewTip: 'Note that a Stream can only be consumed once and does not mutate the original source collection.'
  },

  // ================= 4. PYTHON (10) =================
  {
    id: 'iq-py-1',
    categoryId: 'python',
    difficulty: 'Beginner',
    question: 'Differentiate between a List and a Tuple in Python.',
    answer: 'Lists ([]) are mutable, support appending/sorting, and cannot be dictionary keys. Tuples (()) are immutable, slightly more memory-efficient, and can be hashed as dictionary keys or set elements if their items are immutable.',
    explanation: 'Use lists for homogeneous collections that change; use tuples for fixed structured records like (latitude, longitude).',
    interviewTip: 'Remember to point out that a 1-element tuple needs a trailing comma: (42,).'
  },
  {
    id: 'iq-py-2',
    categoryId: 'python',
    difficulty: 'Beginner',
    question: 'What is the difference between is and == in Python?',
    answer: '== compares whether two objects hold equal values, whereas is checks object identity (whether both variables point to the exact same object in memory, i.e., id(a) == id(b)).',
    explanation: 'Two separate lists [1, 2] and [1, 2] are equal (== is True) but distinct objects (is is False). Always use is None / is not None for None checks.',
    interviewTip: 'Mention small integer interning (-5 to 256) in CPython so you never rely on is for number comparisons!'
  },
  {
    id: 'iq-py-3',
    categoryId: 'python',
    difficulty: 'Beginner',
    question: 'What are *args and **kwargs in Python functions?',
    answer: '*args collects arbitrary positional arguments into a tuple, and **kwargs collects arbitrary keyword arguments into a dictionary.',
    explanation: 'They let you write flexible wrapper functions, decorators, and subclass constructors that forward unknown parameters smoothly.',
    interviewTip: 'Clarify that the asterisks (* and **) carry the syntax meaning; args/kwargs are simply strong naming conventions.'
  },
  {
    id: 'iq-py-4',
    categoryId: 'python',
    difficulty: 'Intermediate',
    question: 'Explain shallow copy vs deep copy in Python.',
    answer: 'copy.copy() creates a new outer container referencing the same nested inner objects. copy.deepcopy() recursively duplicates both the outer container and all nested mutable objects inside it.',
    explanation: 'Mutating a nested list inside a shallow copy unintentionally modifies the original structure; deepcopy keeps them completely isolated.',
    interviewTip: 'Point out that list slicing (a[:]) and list.copy() perform shallow copies.'
  },
  {
    id: 'iq-py-5',
    categoryId: 'python',
    difficulty: 'Intermediate',
    question: 'How do Python generators and yield work?',
    answer: 'A generator function uses yield instead of return to produce items lazily one at a time, suspending its local state between next() calls without building the entire sequence in RAM.',
    explanation: 'Reading a 10 GB log file with a generator uses constant O(1) memory instead of crashing your machine by loading every line into a list.',
    interviewTip: 'Compare list comprehensions [x*2 for x in data] with generator expressions (x*2 for x in data).'
  },
  {
    id: 'iq-py-6',
    categoryId: 'python',
    difficulty: 'Intermediate',
    question: 'What is a Python decorator and when would you use one?',
    answer: 'A decorator is a higher-order function that wraps another function to extend or modify its behavior—applied cleanly with @decorator_name—without altering the original function’s body.',
    explanation: 'Common real-world uses include logging execution time, caching results (@lru_cache), authentication checks, and retrying failed requests.',
    interviewTip: 'Mention @functools.wraps(func) to preserve the wrapped function’s name and docstring.'
  },
  {
    id: 'iq-py-7',
    categoryId: 'python',
    difficulty: 'Intermediate',
    question: 'Why should you never use a mutable object like [] as a default function argument?',
    answer: 'Python evaluates default parameter expressions once when the function is defined—not on each call. So a default list [] gets shared and mutated across every subsequent call.',
    explanation: 'Instead, write def add(item, bucket=None): and assign bucket = [] inside the body when bucket is None.',
    interviewTip: 'This classic Python pitfall is a favorite technical interview question.'
  },
  {
    id: 'iq-py-8',
    categoryId: 'python',
    difficulty: 'Advanced',
    question: 'What is the GIL (Global Interpreter Lock) in CPython?',
    answer: 'The GIL is a mutex in standard CPython that allows only one native thread to execute Python bytecode at a time, simplifying memory management (reference counting) at the cost of CPU-bound multi-threading parallelism.',
    explanation: 'I/O-bound tasks (network calls, file I/O) still benefit from threading/asyncio because the GIL is released while waiting. CPU-bound tasks use multiprocessing or C extensions (NumPy) to utilize all cores.',
    interviewTip: 'Always distinguish CPU-bound (use multiprocessing) vs I/O-bound (use threading or asyncio).'
  },
  {
    id: 'iq-py-9',
    categoryId: 'python',
    difficulty: 'Advanced',
    question: 'How does Python manage memory and garbage collection?',
    answer: 'CPython primarily uses immediate reference counting (freeing objects as soon as reference count hits zero) combined with a cyclic garbage collector that periodically detects and cleans reference cycles.',
    explanation: 'Reference counting makes cleanup prompt and predictable, while the generational cyclic GC catches isolated cycles (A references B, B references A).',
    interviewTip: 'Mention weakref when discussing avoiding reference cycles in caches or observer patterns.'
  },
  {
    id: 'iq-py-10',
    categoryId: 'python',
    difficulty: 'Advanced',
    question: 'What is MRO (Method Resolution Order) in Python multiple inheritance?',
    answer: 'MRO is the deterministic linear order Python searches classes when looking up a method or attribute, computed via the C3 linearization algorithm and inspectable via ClassName.__mro__.',
    explanation: 'C3 linearization preserves subclass-before-parent ordering and left-to-right base ordering so super() calls each class in a diamond hierarchy cleanly once.',
    interviewTip: 'Mention calling ClassName.mro() to inspect inheritance lookup order during debugging.'
  },

  // ================= 5. OOPS (10) =================
  {
    id: 'iq-oops-1',
    categoryId: 'oops',
    difficulty: 'Beginner',
    question: 'What are the four core pillars of Object-Oriented Programming?',
    answer: 'Encapsulation (bundling & protecting data), Abstraction (exposing essential behavior while hiding complexity), Inheritance (reusing and extending classes), and Polymorphism (same interface, different implementations).',
    explanation: 'Together, these four principles reduce code duplication, isolate change, and make large software systems intuitive to model.',
    interviewTip: 'Pair each pillar with a concise 1-line real-world analogy (like an ATM for Encapsulation or car pedals for Abstraction).'
  },
  {
    id: 'iq-oops-2',
    categoryId: 'oops',
    difficulty: 'Beginner',
    question: 'How is Abstraction different from Encapsulation?',
    answer: 'Abstraction is a design-level concept hiding implementation complexity to show only essential features (WHAT an object does). Encapsulation is an implementation-level mechanism hiding internal state behind access modifiers (HOW data is protected).',
    explanation: 'For example, a Payment interface provides abstraction; making the cardNumber field private inside CreditCardPayment provides encapsulation.',
    interviewTip: 'Interviewers specifically listen for the contrast between "hiding complexity" (Abstraction) and "hiding/protecting data" (Encapsulation).'
  },
  {
    id: 'iq-oops-3',
    categoryId: 'oops',
    difficulty: 'Beginner',
    question: 'Compare Method Overloading and Method Overriding.',
    answer: 'Overloading defines multiple methods with the same name but different parameter lists within a class (compile-time polymorphism). Overriding redefines an inherited parent method with the exact same signature in a child class (runtime polymorphism).',
    explanation: 'Overloading offers convenient ways to call a similar operation; overriding lets subclasses customize behavior dynamically.',
    interviewTip: 'Emphasize compile-time binding (overloading) vs runtime dynamic dispatch (overriding).'
  },
  {
    id: 'iq-oops-4',
    categoryId: 'oops',
    difficulty: 'Intermediate',
    question: 'Explain Association, Aggregation, and Composition with examples.',
    answer: 'Association is a general "uses-a" link (Teacher–Student). Aggregation is a weak "has-a" whole-part link where parts survive independently (Department–Professor). Composition is a strong "owns-a" link where parts die with the whole (House–Rooms).',
    explanation: 'Knowing ownership strength helps you design cleaner object lifecycles and database foreign keys.',
    interviewTip: 'Give a crisp one-line example for each—life-cycle dependency is the exact distinction between Aggregation and Composition.'
  },
  {
    id: 'iq-oops-5',
    categoryId: 'oops',
    difficulty: 'Intermediate',
    question: 'Why do senior engineers often recommend "Composition over Inheritance"?',
    answer: 'Deep inheritance hierarchies create tight coupling where parent changes unexpectedly break children. Composition builds behavior by plugging modular helper objects together, making code flexible at runtime and easier to test.',
    explanation: 'Instead of creating FlyingSwimmingRobot inheriting from three classes, give a Robot interchangeable MovementStrategy components.',
    interviewTip: 'Use inheritance strictly for true "is-a" relationships and composition for "has-a" capabilities.'
  },
  {
    id: 'iq-oops-6',
    categoryId: 'oops',
    difficulty: 'Intermediate',
    question: 'What is the Diamond Problem in multiple inheritance?',
    answer: 'When Class D inherits from both Class B and Class C, and both B and C inherit from Class A, ambiguity arises over which copy of A’s members D should use.',
    explanation: 'C++ solves this via virtual inheritance, Java avoids it by disallowing multiple class inheritance (using interfaces), and Python resolves it cleanly via C3 MRO.',
    interviewTip: 'Comparing how C++, Java, and Python each handle the Diamond Problem impresses every panel.'
  },
  {
    id: 'iq-oops-7',
    categoryId: 'oops',
    difficulty: 'Intermediate',
    question: 'What is Cohesion vs Coupling in OOP software design?',
    answer: 'Cohesion measures how closely related the responsibilities inside a single class are (aim for HIGH cohesion). Coupling measures how strongly one class depends on the internals of another (aim for LOW coupling).',
    explanation: 'High cohesion + low coupling means you can update a module cleanly without triggering a domino effect of broken files.',
    interviewTip: 'Always state the golden mantra: "High Cohesion, Low Coupling."'
  },
  {
    id: 'iq-oops-8',
    categoryId: 'oops',
    difficulty: 'Advanced',
    question: 'Explain the SOLID design principles briefly.',
    answer: 'S: Single Responsibility (one reason to change). O: Open/Closed (open for extension, closed for modification). L: Liskov Substitution (subtypes must safely replace base types). I: Interface Segregation (small focused interfaces). D: Dependency Inversion (depend on abstractions, not concrete classes).',
    explanation: 'SOLID turns basic class syntax into resilient architecture that scales cleanly across growing engineering teams.',
    interviewTip: 'Be ready to illustrate at least one principle (like Open/Closed or Single Responsibility) with a concrete example.'
  },
  {
    id: 'iq-oops-9',
    categoryId: 'oops',
    difficulty: 'Advanced',
    question: 'What is the Singleton Design Pattern and what pitfalls should you watch for?',
    answer: 'Singleton guarantees a class has only one instance globally and provides a single access point (via a private constructor and static accessor). Common pitfalls include thread-safety races during lazy initialization and harder unit testing due to global state.',
    explanation: 'In Java/C++, use thread-safe initialization (like static holder/enum in Java or Meyer’s local static in C++11+) and prefer dependency injection where possible.',
    interviewTip: 'Mentioning testability trade-offs shows practical engineering maturity.'
  },
  {
    id: 'iq-oops-10',
    categoryId: 'oops',
    difficulty: 'Advanced',
    question: 'What is the Factory Pattern and why is it useful?',
    answer: 'The Factory Pattern encapsulates object creation logic behind a dedicated factory method/class, letting client code request objects via an interface without hardcoding concrete constructors (new ConcreteClass()).',
    explanation: 'Adding a new notification channel (e.g., WhatsAppNotifier) requires updating only the factory—leaving all caller code untouched.',
    interviewTip: 'Connect Factory Pattern directly to the Open/Closed and Dependency Inversion principles.'
  }
];
