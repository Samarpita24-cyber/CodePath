import { Lesson } from '../types';

export const C_LESSONS: Lesson[] = [
  {
    id: 'c-intro',
    languageId: 'c',
    chapterNumber: 1,
    title: 'Introduction to C',
    readTime: '6 min read',
    introduction:
      'C is a foundational procedural programming language developed by Dennis Ritchie in 1972 at Bell Labs. It powers operating systems, embedded microcontrollers, compilers, and high-performance libraries.',
    explanation:
      'Think of C as learning how the engine of a car actually works. C stays close to computer memory and hardware while still giving you structured building blocks like functions, loops, and data types. Every C program starts execution inside the main() function and ends by returning an integer status code to the operating system.',
    syntax: `#include <stdio.h>\n\nint main(void) {\n    // Program statements go here\n    return 0;\n}`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    printf("Welcome to CODEPATH C Academy!\\n");\n    printf("C runs fast and close to hardware.\\n");\n    return 0;\n}`,
    expectedOutput: `Welcome to CODEPATH C Academy!\nC runs fast and close to hardware.`,
    importantPoints: [
      '#include <stdio.h> tells the preprocessor to bring in standard input/output functions like printf() and scanf().',
      'Every statement in C must terminate with a semicolon (;).',
      'C is case-sensitive: main and Main are completely different identifiers.',
      'Returning 0 from main() signals that the program finished without errors.'
    ],
    relatedQuestions: [
      {
        id: 'c-intro-q1',
        question: 'Which function serves as the mandatory entry point of every standalone C program?',
        options: ['start()', 'main()', 'init()', 'run()'],
        correctIndex: 1,
        explanation: 'The C runtime always begins program execution at the main() function.'
      },
      {
        id: 'c-intro-q2',
        question: 'Which header file is required to use printf() in a C program?',
        options: ['<stdlib.h>', '<string.h>', '<stdio.h>', '<math.h>'],
        correctIndex: 2,
        explanation: '<stdio.h> stands for Standard Input Output and declares printf() and scanf().'
      }
    ]
  },
  {
    id: 'c-variables',
    languageId: 'c',
    chapterNumber: 2,
    title: 'Variables and Data Types',
    readTime: '7 min read',
    introduction:
      'Variables are named storage boxes in memory that hold data during program execution. Because C is statically typed, you must declare each variable’s data type before using it.',
    explanation:
      'Different kinds of values take different amounts of memory. Whole numbers use int, decimal numbers use float or double, and single characters use char. When printing variables with printf(), you match each type with a format specifier like %d, %.2f, or %c.',
    syntax: `data_type variable_name = initial_value;\n// Examples:\nint age = 21;\nfloat gpa = 8.75f;\nchar grade = 'A';`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    int semester = 3;\n    float percentage = 88.50f;\n    char grade = 'A';\n\n    printf("Semester: %d\\n", semester);\n    printf("Percentage: %.2f%%\\n", percentage);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}`,
    expectedOutput: `Semester: 3\nPercentage: 88.50%\nGrade: A`,
    importantPoints: [
      'Common primitive types: int (4 bytes typically), float (4 bytes), double (8 bytes), and char (1 byte).',
      'Use const before a type (e.g., const float PI = 3.14f;) to prevent accidental modification.',
      'Format specifiers must match variable types: %d for int, %f for float, %lf for double, %c for char.',
      'Uninitialized local variables contain garbage values from previous memory usage.'
    ],
    relatedQuestions: [
      {
        id: 'c-var-q1',
        question: 'Which format specifier is used to print a single character in printf()?',
        options: ['%s', '%d', '%c', '%ch'],
        correctIndex: 2,
        explanation: '%c formats a single char value, whereas %s prints a null-terminated string.'
      },
      {
        id: 'c-var-q2',
        question: 'What happens if you read an uninitialized local int variable in C?',
        options: [
          'It is automatically 0',
          'It holds an unpredictable garbage value',
          'The program prints NULL',
          'It defaults to -1'
        ],
        correctIndex: 1,
        explanation: 'Local (automatic) variables in C are not zero-initialized by default and contain leftover memory data.'
      }
    ]
  },
  {
    id: 'c-operators',
    languageId: 'c',
    chapterNumber: 3,
    title: 'Operators',
    readTime: '7 min read',
    introduction:
      'Operators are special symbols that tell the C compiler to perform arithmetic, comparison, logical, bitwise, or assignment computations on operands.',
    explanation:
      'Operators let your program calculate results and make decisions. Arithmetic operators (+, -, *, /, %) crunch numbers, relational operators (==, !=, <, >) compare values returning 1 (true) or 0 (false), and logical operators (&&, ||, !) combine conditions.',
    syntax: `int sum = a + b;        // Arithmetic\nint rem = a % b;        // Modulus (remainder)\nint isValid = (a > 0 && b < 10); // Logical AND\ncount++;                // Post-increment`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    int a = 17, b = 5;\n    printf("Integer Division: %d\\n", a / b);\n    printf("Remainder: %d\\n", a % b);\n    printf("Is a > b? %d\\n", a > b);\n\n    int x = 10;\n    printf("Post-increment: %d\\n", x++);\n    printf("After increment: %d\\n", x);\n    return 0;\n}`,
    expectedOutput: `Integer Division: 3\nRemainder: 2\nIs a > b? 1\nPost-increment: 10\nAfter increment: 11`,
    importantPoints: [
      'Dividing two integers truncates the decimal part (17 / 5 evaluates to 3).',
      'The modulus operator (%) works only on integer types, not float or double.',
      'Pre-increment (++x) increments before using the value; post-increment (x++) uses the value first.',
      'Always distinguish = (assignment) from == (equality comparison).'
    ],
    relatedQuestions: [
      {
        id: 'c-op-q1',
        question: 'What is the result of the expression 14 % 4 in C?',
        options: ['3', '2', '3.5', '0'],
        correctIndex: 1,
        explanation: '14 divided by 4 is 3 with a remainder of 2, so 14 % 4 equals 2.'
      },
      {
        id: 'c-op-q2',
        question: 'Which operator has higher precedence in C: multiplication (*) or addition (+)?',
        options: ['Addition (+)', 'Multiplication (*)', 'They are equal', 'Depends on parentheses only'],
        correctIndex: 1,
        explanation: 'Multiplication, division, and modulus have higher precedence than addition and subtraction.'
      }
    ]
  },
  {
    id: 'c-conditionals',
    languageId: 'c',
    chapterNumber: 4,
    title: 'Conditional Statements',
    readTime: '8 min read',
    introduction:
      'Conditional statements allow a C program to choose different paths of execution based on runtime expressions.',
    explanation:
      'In real programs, you rarely want to run the exact same instructions every time. Using if, else if, else, and switch, your code evaluates conditions and picks the right branch—such as assigning exam grades or handling menu choices.',
    syntax: `if (condition1) {\n    // runs when condition1 is non-zero\n} else if (condition2) {\n    // runs when condition2 is non-zero\n} else {\n    // fallback branch\n}`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    int marks = 82;\n\n    if (marks >= 90) {\n        printf("Grade: A+\\n");\n    } else if (marks >= 75) {\n        printf("Grade: A (Distinction)\\n");\n    } else if (marks >= 50) {\n        printf("Grade: B (Pass)\\n");\n    } else {\n        printf("Grade: Needs Improvement\\n");\n    }\n    return 0;\n}`,
    expectedOutput: `Grade: A (Distinction)`,
    importantPoints: [
      'In C, 0 represents false and any non-zero value represents true.',
      'Always include break statements in switch cases to avoid unintended fall-through.',
      'The ternary operator (condition ? valTrue : valFalse) offers a compact inline conditional.',
      'Use curly braces {} even for single-line if blocks to avoid subtle maintenance bugs.'
    ],
    relatedQuestions: [
      {
        id: 'c-cond-q1',
        question: 'What happens if you omit the break statement inside a switch case in C?',
        options: [
          'Compilation error',
          'Execution falls through into the next case',
          'The program exits immediately',
          'The default block runs automatically'
        ],
        correctIndex: 1,
        explanation: 'Without break, C continues executing subsequent case statements until it encounters a break or the end of the switch.'
      },
      {
        id: 'c-cond-q2',
        question: 'Which data types are permitted in a C switch expression?',
        options: [
          'float and double',
          'char and integer types',
          'Strings (char[])',
          'Any struct type'
        ],
        correctIndex: 1,
        explanation: 'A switch statement only evaluates integral types such as int, short, long, char, or enum.'
      }
    ]
  },
  {
    id: 'c-loops',
    languageId: 'c',
    chapterNumber: 5,
    title: 'Loops',
    readTime: '8 min read',
    introduction:
      'Loops repeat a block of code efficiently until a stopping condition is reached, eliminating repetitive manual statements.',
    explanation:
      'C provides three primary loops: for (ideal when you know the exact count), while (checks condition before entering), and do-while (executes at least once before checking the condition). You can fine-tune loop flow with break and continue.',
    syntax: `for (init; condition; update) {\n    // repeated code\n}\n\nwhile (condition) {\n    // repeated while true\n}`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum += i;\n        printf("Step %d -> Running Sum: %d\\n", i, sum);\n    }\n    printf("Final Sum: %d\\n", sum);\n    return 0;\n}`,
    expectedOutput: `Step 1 -> Running Sum: 1\nStep 2 -> Running Sum: 3\nStep 3 -> Running Sum: 6\nStep 4 -> Running Sum: 10\nStep 5 -> Running Sum: 15\nFinal Sum: 15`,
    importantPoints: [
      'A do-while loop is guaranteed to run its body at least once even if the condition is initially false.',
      'break immediately exits the innermost enclosing loop; continue skips to the next iteration.',
      'Always ensure loop variables progress toward the exit condition to prevent infinite loops.',
      'Nested loops are commonly used for 2D matrices, pattern printing, and sorting algorithms.'
    ],
    relatedQuestions: [
      {
        id: 'c-loop-q1',
        question: 'Which loop is guaranteed to execute its body at least once?',
        options: ['for loop', 'while loop', 'do-while loop', 'None of them'],
        correctIndex: 2,
        explanation: 'Because do-while checks its condition at the bottom of the loop, the body runs at least once.'
      },
      {
        id: 'c-loop-q2',
        question: 'What does the continue keyword do inside a for loop?',
        options: [
          'Terminates the entire program',
          'Exits the loop immediately',
          'Skips remaining statements in the current iteration and jumps to the update expression',
          'Restarts the loop from its initial value'
        ],
        correctIndex: 2,
        explanation: 'continue bypasses the rest of the loop body for the current turn and moves to the next iteration.'
      }
    ]
  },
  {
    id: 'c-arrays',
    languageId: 'c',
    chapterNumber: 6,
    title: 'Arrays',
    readTime: '8 min read',
    introduction:
      'An array stores a fixed-size sequential collection of elements of the same data type in contiguous memory locations.',
    explanation:
      'Instead of creating five separate variables like score1, score2, score3, score4, score5, an array groups them under a single name scores[5]. Elements are accessed by a zero-based index, meaning the first item sits at index 0 and the last at size - 1.',
    syntax: `data_type array_name[size] = {val0, val1, ...};\n// Access element:\nint first = array_name[0];`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {78, 85, 92, 88, 95};\n    int total = 0;\n\n    for (int i = 0; i < 5; i++) {\n        total += scores[i];\n    }\n\n    printf("Total Score: %d\\n", total);\n    printf("Average Score: %.1f\\n", total / 5.0);\n    return 0;\n}`,
    expectedOutput: `Total Score: 438\nAverage Score: 87.6`,
    importantPoints: [
      'Array indexing in C starts at 0 and ends at N - 1.',
      'C does NOT automatically check array bounds—accessing scores[10] causes undefined behavior.',
      'An array name decays to a pointer to its first element when passed to a function.',
      'Strings in C are simply char arrays terminated by a null character \'\\0\'.'
    ],
    relatedQuestions: [
      {
        id: 'c-arr-q1',
        question: 'For an array declared as int nums[6];, what is the valid index range?',
        options: ['1 to 6', '0 to 6', '0 to 5', '1 to 5'],
        correctIndex: 2,
        explanation: 'C arrays are zero-indexed, so 6 elements occupy indices 0, 1, 2, 3, 4, and 5.'
      },
      {
        id: 'c-arr-q2',
        question: 'How are elements of an array stored in RAM in C?',
        options: [
          'Random scattered blocks',
          'Contiguous memory locations',
          'Linked list nodes',
          'Hash buckets'
        ],
        correctIndex: 1,
        explanation: 'Arrays occupy a single contiguous block of memory, enabling O(1) index access.'
      }
    ]
  },
  {
    id: 'c-functions',
    languageId: 'c',
    chapterNumber: 7,
    title: 'Functions',
    readTime: '9 min read',
    introduction:
      'Functions break large programs into modular, reusable, and easily testable units that perform specific tasks.',
    explanation:
      'Think of a function as a specialized workshop tool: you hand it inputs (parameters), it performs a focused calculation, and optionally hands back a result (return value). Declaring a function prototype before main() lets the compiler verify argument types.',
    syntax: `return_type function_name(param_type param1, ...) {\n    // function body\n    return value;\n}`,
    codeExample: `#include <stdio.h>\n\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\nint main(void) {\n    int num = 5;\n    printf("Factorial of %d is %d\\n", num, factorial(num));\n    return 0;\n}`,
    expectedOutput: `Factorial of 5 is 120`,
    importantPoints: [
      'By default, C passes arguments by value—the function works on a copy of the caller’s variable.',
      'Use void as the return type when a function does not return any value.',
      'A function calling itself is called recursion; every recursive function needs a clear base case.',
      'Keep functions focused on one job to make debugging and code reuse effortless.'
    ],
    relatedQuestions: [
      {
        id: 'c-fn-q1',
        question: 'What is the default parameter passing mechanism in C?',
        options: ['Call by reference', 'Call by value', 'Call by name', 'Call by macro'],
        correctIndex: 1,
        explanation: 'C passes copies of argument values to functions. To modify caller data, pass pointers explicitly.'
      },
      {
        id: 'c-fn-q2',
        question: 'What happens if a recursive function lacks a base case?',
        options: [
          'It returns 0 automatically',
          'It executes once and stops',
          'It causes infinite recursion leading to stack overflow',
          'The compiler inserts a base case'
        ],
        correctIndex: 2,
        explanation: 'Without a base condition to stop recursion, stack frames accumulate until the call stack overflows.'
      }
    ]
  },
  {
    id: 'c-pointers',
    languageId: 'c',
    chapterNumber: 8,
    title: 'Pointers',
    readTime: '10 min read',
    introduction:
      'A pointer is a variable that stores the memory address of another variable rather than holding a direct data value.',
    explanation:
      'If a normal variable is a house containing furniture, a pointer is a sticky note with the street address of that house. Using the address-of operator (&) gets a variable’s address, and using the dereference operator (*) visits that address to read or modify the data directly.',
    syntax: `int value = 42;\nint *ptr = &value; // ptr stores address of value\n*ptr = 99;         // modifies value through ptr`,
    codeExample: `#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nint main(void) {\n    int x = 10, y = 25;\n    swap(&x, &y);\n    printf("After swap -> x: %d, y: %d\\n", x, y);\n    return 0;\n}`,
    expectedOutput: `After swap -> x: 25, y: 10`,
    importantPoints: [
      'Initialize unused pointers to NULL to avoid dangerous wild pointers.',
      'Pointers enable call-by-reference behavior, dynamic memory allocation (malloc/free), and linked data structures.',
      'Pointer arithmetic scales automatically by sizeof(type)—incrementing an int* advances by 4 bytes (on 32-bit int systems).',
      'Always free() dynamically allocated heap memory and set the pointer to NULL to prevent memory leaks and dangling pointers.'
    ],
    relatedQuestions: [
      {
        id: 'c-ptr-q1',
        question: 'Which operator retrieves the memory address of a variable in C?',
        options: ['*', '&', '->', '#'],
        correctIndex: 1,
        explanation: 'The unary & (address-of) operator yields the memory address of its operand.'
      },
      {
        id: 'c-ptr-q2',
        question: 'What is a dangling pointer?',
        options: [
          'A pointer initialized to NULL',
          'A pointer pointing to freed or out-of-scope memory',
          'A pointer to an array',
          'A constant pointer'
        ],
        correctIndex: 1,
        explanation: 'A dangling pointer still holds the address of memory that has already been deallocated.'
      }
    ]
  },
  {
    id: 'c-structures',
    languageId: 'c',
    chapterNumber: 9,
    title: 'Structures',
    readTime: '8 min read',
    introduction:
      'Structures (struct) let you bundle variables of different data types together into a single custom record type.',
    explanation:
      'Arrays require every element to share the exact same type, which doesn’t fit real-world entities like a Student (name string, roll number int, GPA float). A struct groups related attributes cleanly under one roof, accessed via the dot operator (.) or arrow operator (->) for pointers.',
    syntax: `struct Student {\n    int rollNo;\n    char name[40];\n    float gpa;\n};`,
    codeExample: `#include <stdio.h>\n#include <string.h>\n\nstruct Student {\n    int rollNo;\n    char name[40];\n    float gpa;\n};\n\nint main(void) {\n    struct Student s1 = {101, "Aarav Sharma", 9.1f};\n    printf("Roll: %d | Name: %s | GPA: %.1f\\n", s1.rollNo, s1.name, s1.gpa);\n    return 0;\n}`,
    expectedOutput: `Roll: 101 | Name: Aarav Sharma | GPA: 9.1`,
    importantPoints: [
      'Use typedef struct { ... } Student; to avoid repeating the struct keyword every time.',
      'Use the dot operator (s1.gpa) on a structure variable and the arrow operator (ptr->gpa) on a pointer to a structure.',
      'Unlike a union (which shares one memory block across members), a struct allocates separate memory for every member.',
      'Structure padding may add extra alignment bytes so sizeof(struct) can be larger than the sum of member sizes.'
    ],
    relatedQuestions: [
      {
        id: 'c-struct-q1',
        question: 'Which operator accesses a member through a pointer to a structure?',
        options: ['.', '::', '->', '&'],
        correctIndex: 2,
        explanation: 'The arrow operator (ptr->field) is shorthand for (*ptr).field.'
      },
      {
        id: 'c-struct-q2',
        question: 'How does a struct differ from a union in C?',
        options: [
          'A union cannot hold integers',
          'A struct allocates memory for all members; a union shares memory among members',
          'A struct is always smaller than a union',
          'There is no difference'
        ],
        correctIndex: 1,
        explanation: 'All struct members exist simultaneously in separate offsets, while union members overlay the same memory address.'
      }
    ]
  },
  {
    id: 'c-file-handling',
    languageId: 'c',
    chapterNumber: 10,
    title: 'File Handling',
    readTime: '9 min read',
    introduction:
      'File handling allows C programs to store data permanently on disk and read it back in future sessions using FILE pointers.',
    explanation:
      'Variables vanish as soon as a program ends. By opening a file stream with fopen(), writing with fprintf() or fputs(), reading with fgets() or fscanf(), and closing with fclose(), your program can build persistent logs, student records, and configuration files.',
    syntax: `FILE *fp = fopen("notes.txt", "w");\nif (fp != NULL) {\n    fprintf(fp, "Hello File!\\n");\n    fclose(fp);\n}`,
    codeExample: `#include <stdio.h>\n\nint main(void) {\n    FILE *fp = fopen("summary.txt", "w");\n    if (fp == NULL) {\n        printf("Could not open file.\\n");\n        return 1;\n    }\n    fprintf(fp, "Student: Priya | Score: 94\\n");\n    fclose(fp);\n    printf("Record saved to summary.txt successfully.\\n");\n    return 0;\n}`,
    expectedOutput: `Record saved to summary.txt successfully.`,
    importantPoints: [
      'Common file modes: "r" (read), "w" (write/overwrite), "a" (append), "r+" (read & update), and "rb"/"wb" for binary files.',
      'Always check if fopen() returned NULL before reading or writing.',
      'Always call fclose(fp) to flush buffered data to disk and release OS file descriptors.',
      'EOF (End Of File) is a macro constant returned when a read reaches the end of a stream.'
    ],
    relatedQuestions: [
      {
        id: 'c-file-q1',
        question: 'What does fopen() return if it fails to open a file?',
        options: ['0x1', 'EOF', 'NULL', '-1'],
        correctIndex: 2,
        explanation: 'fopen() returns a NULL pointer when the file cannot be opened (e.g., missing file in "r" mode).'
      },
      {
        id: 'c-file-q2',
        question: 'Which mode opens a text file for writing at the end without erasing existing content?',
        options: ['"w"', '"r"', '"a"', '"x"'],
        correctIndex: 2,
        explanation: '"a" (append mode) preserves existing content and writes new output at the end of the file.'
      }
    ]
  }
];
