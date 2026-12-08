import { InterviewQuestion } from '../types';

export const INTERVIEWS_PART_2: InterviewQuestion[] = [
  // ================= 6. DBMS & SQL (10) =================
  {
    id: 'iq-dbms-1',
    categoryId: 'dbms',
    difficulty: 'Beginner',
    question: 'What is the difference between a Primary Key, Unique Key, and Foreign Key?',
    answer: 'A Primary Key uniquely identifies every row and cannot be NULL (one per table). A Unique Key enforces uniqueness (allowing NULL depending on DBMS, multiple per table). A Foreign Key references a Primary/Unique Key in another table to enforce referential integrity.',
    explanation: 'Keys turn disconnected spreadsheets into reliable relational tables where orphan records cannot sneak in.',
    interviewTip: 'Mention that Primary Keys automatically create an index in virtually all relational databases.'
  },
  {
    id: 'iq-dbms-2',
    categoryId: 'dbms',
    difficulty: 'Beginner',
    question: 'Explain the different types of SQL JOINs.',
    answer: 'INNER JOIN returns matching rows in both tables. LEFT JOIN returns all left rows plus matches (or NULLs) from right. RIGHT JOIN does the mirror opposite. FULL OUTER JOIN returns all rows from both tables. CROSS JOIN produces the Cartesian product.',
    explanation: 'Visualizing two overlapping circles makes selecting the right JOIN effortless during live SQL coding rounds.',
    interviewTip: 'Know how to find unmatched rows: LEFT JOIN ... WHERE right_table.id IS NULL.'
  },
  {
    id: 'iq-dbms-3',
    categoryId: 'dbms',
    difficulty: 'Beginner',
    question: 'Differentiate between DELETE, TRUNCATE, and DROP in SQL.',
    answer: 'DELETE (DML) removes specific rows matching a WHERE clause and can be rolled back. TRUNCATE (DDL) quickly clears all rows while keeping the table schema. DROP (DDL) permanently deletes both the table’s data and its schema definition.',
    explanation: 'DELETE fires row-level triggers and logs every deletion; TRUNCATE deallocates entire data pages rapidly.',
    interviewTip: 'Categorizing them clearly as DML (DELETE) vs DDL (TRUNCATE, DROP) earns instant clarity points.'
  },
  {
    id: 'iq-dbms-4',
    categoryId: 'dbms',
    difficulty: 'Intermediate',
    question: 'What is the difference between WHERE and HAVING clauses in SQL?',
    answer: 'WHERE filters individual rows BEFORE grouping and cannot reference aggregate functions (SUM, COUNT). HAVING filters grouped results AFTER GROUP BY and is specifically designed for aggregate conditions.',
    explanation: 'Example: WHERE status = "Active" filters rows first, GROUP BY department buckets them, and HAVING COUNT(*) > 5 keeps large departments.',
    interviewTip: 'Knowing SQL’s logical execution order (FROM -> WHERE -> GROUP BY -> HAVING -> SELECT -> ORDER BY) answers many tricky queries.'
  },
  {
    id: 'iq-dbms-5',
    categoryId: 'dbms',
    difficulty: 'Intermediate',
    question: 'Explain ACID properties of a database transaction.',
    answer: 'Atomicity (all steps succeed or all roll back), Consistency (database moves from one valid state to another obeying all constraints), Isolation (concurrent transactions do not interfere destructively), and Durability (committed changes survive crashes).',
    explanation: 'During a bank transfer, Atomicity guarantees money is never debited from Account A without being credited to Account B.',
    interviewTip: 'Walk through a real bank-transfer scenario to prove you understand ACID beyond memorizing acronyms.'
  },
  {
    id: 'iq-dbms-6',
    categoryId: 'dbms',
    difficulty: 'Intermediate',
    question: 'What is Normalization and summarize 1NF, 2NF, 3NF, and BCNF?',
    answer: 'Normalization organizes tables to minimize redundancy and update/insert/delete anomalies. 1NF: atomic values, no repeating groups. 2NF: 1NF + no partial dependency on a composite key. 3NF: 2NF + no transitive dependency between non-key attributes. BCNF: every determinant must be a candidate key.',
    explanation: 'Separating StudentInfo and CourseEnrollment stops you from updating a course title in 200 duplicate rows.',
    interviewTip: 'Also mention when intentional Denormalization is chosen: read-heavy analytics workloads where join speed matters.'
  },
  {
    id: 'iq-dbms-7',
    categoryId: 'dbms',
    difficulty: 'Intermediate',
    question: 'How do database Indexes work and what is their trade-off?',
    answer: 'An index (usually a B+ Tree) acts like a book’s back-of-book index, accelerating SELECT lookups from O(n) full table scans to O(log n). The trade-off is extra storage space and slightly slower INSERT/UPDATE/DELETE writes because the index must also update.',
    explanation: 'Index columns frequently used in WHERE, JOIN, and ORDER BY clauses, but avoid blindly indexing every column.',
    interviewTip: 'Distinguish Clustered Index (controls physical row sort order, max 1 per table) vs Non-Clustered Index (separate pointer lookup).'
  },
  {
    id: 'iq-dbms-8',
    categoryId: 'dbms',
    difficulty: 'Intermediate',
    question: 'How do you find the second highest salary in SQL?',
    answer: 'Using a subquery: SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees); OR using window functions: SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees) t WHERE rnk = 2;',
    explanation: 'DENSE_RANK() handles duplicate top salaries gracefully and generalizes effortlessly to the Nth highest salary!',
    interviewTip: 'Always prefer DENSE_RANK() over simple LIMIT 1 OFFSET 1 because duplicates break plain OFFSET.'
  },
  {
    id: 'iq-dbms-9',
    categoryId: 'dbms',
    difficulty: 'Advanced',
    question: 'Explain SQL Transaction Isolation Levels and read phenomena.',
    answer: 'The four standard isolation levels are Read Uncommitted (allows dirty reads), Read Committed (prevents dirty reads), Repeatable Read (prevents non-repeatable reads), and Serializable (prevents phantom reads too).',
    explanation: 'Higher isolation gives stronger correctness at the cost of lower concurrency and more locking or retry overhead.',
    interviewTip: 'Know the 3 anomalies cleanly: Dirty Read (uncommitted data), Non-Repeatable Read (row changed between reads), Phantom Read (new rows appear).'
  },
  {
    id: 'iq-dbms-10',
    categoryId: 'dbms',
    difficulty: 'Advanced',
    question: 'When should you choose SQL (Relational) vs NoSQL databases?',
    answer: 'Choose SQL for structured schemas, complex multi-table joins, and strict ACID transactions (banking, ERP, inventory). Choose NoSQL (document, key-value, wide-column, graph) for flexible schemas, massive horizontal sharding, or specialized patterns like caching and social graphs.',
    explanation: 'Modern architectures often combine both—such as PostgreSQL for core transactional records and Redis for sub-millisecond session caching.',
    interviewTip: 'Avoid declaring one "better"—frame your answer around access patterns, consistency needs, and scaling shape.'
  },

  // ================= 7. OPERATING SYSTEM (10) =================
  {
    id: 'iq-os-1',
    categoryId: 'os',
    difficulty: 'Beginner',
    question: 'What is the difference between a Process and a Thread?',
    answer: 'A process is an independent running program with its own isolated virtual address space, file descriptors, and resources. A thread is a lightweight execution unit inside a process that shares heap/code/data memory with sibling threads while keeping its own stack and registers.',
    explanation: 'Switching between threads is much faster than switching processes because the memory address space does not change.',
    interviewTip: 'Highlight both the speed benefit of shared memory in threads and the isolation safety of separate processes.'
  },
  {
    id: 'iq-os-2',
    categoryId: 'os',
    difficulty: 'Beginner',
    question: 'What is Virtual Memory and why is it essential?',
    answer: 'Virtual Memory gives every process the illusion of a large, contiguous, private memory space by mapping virtual pages onto physical RAM frames and backing overflow onto disk (swap).',
    explanation: 'It lets you run programs larger than physical RAM and isolates processes so one crashing app cannot overwrite another app’s memory.',
    interviewTip: 'Mention MMU (Memory Management Unit), Page Tables, and TLB (Translation Lookaside Buffer) cache.'
  },
  {
    id: 'iq-os-3',
    categoryId: 'os',
    difficulty: 'Beginner',
    question: 'Explain common CPU Scheduling algorithms.',
    answer: 'FCFS (First-Come First-Served, simple but suffers convoy effect), SJF (Shortest Job First, optimal average wait time but risks starvation), Priority Scheduling, and Round Robin (fixed time quantum ensuring fair responsiveness for time-sharing systems).',
    explanation: 'Real OS schedulers use Multi-Level Feedback Queues to balance interactive responsiveness with background throughput.',
    interviewTip: 'Know the difference between Preemptive (OS can interrupt a running process) and Non-Preemptive scheduling.'
  },
  {
    id: 'iq-os-4',
    categoryId: 'os',
    difficulty: 'Intermediate',
    question: 'What is Deadlock and what are the four Coffman conditions required for it?',
    answer: 'Deadlock happens when two or more processes wait indefinitely for resources held by each other. All 4 Coffman conditions must hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.',
    explanation: 'Breaking any single condition—such as enforcing a strict global lock acquisition order to prevent Circular Wait—eliminates deadlock.',
    interviewTip: 'Mention prevention, avoidance (Banker’s Algorithm), detection/recovery, and lock ordering.'
  },
  {
    id: 'iq-os-5',
    categoryId: 'os',
    difficulty: 'Intermediate',
    question: 'Differentiate between Mutex and Semaphore.',
    answer: 'A Mutex is a binary locking mechanism with strict ownership—only the thread that locked it can unlock it. A Semaphore is a signaling counter (binary or counting) that controls access to N resource slots and can be signaled by any thread.',
    explanation: 'Use a mutex to protect a critical section (exclusive access); use a counting semaphore to limit concurrent connections to a pool of 5 database sockets.',
    interviewTip: 'Ownership (mutex) vs signaling/counting (semaphore) is the crispest way to distinguish them.'
  },
  {
    id: 'iq-os-6',
    categoryId: 'os',
    difficulty: 'Intermediate',
    question: 'Explain Paging vs Segmentation in memory management.',
    answer: 'Paging divides memory into fixed-size pages/frames, eliminating external fragmentation completely (leaving small internal fragmentation). Segmentation divides memory into variable-size logical units (code, stack, heap) matching programmer view, which can suffer external fragmentation.',
    explanation: 'Modern x86-64 operating systems rely primarily on multi-level paging for clean virtual memory protection.',
    interviewTip: 'Clearly contrast internal fragmentation (wasted space inside a fixed page) vs external fragmentation (scattered free gaps).'
  },
  {
    id: 'iq-os-7',
    categoryId: 'os',
    difficulty: 'Intermediate',
    question: 'What is Thrashing in an Operating System?',
    answer: 'Thrashing occurs when physical RAM is severely overcommitted and the OS spends almost all its time constantly swapping pages to and from disk (page faults) instead of executing useful CPU instructions.',
    explanation: 'CPU utilization paradoxically plummets while disk I/O spikes to 100%.',
    interviewTip: 'Explain how the Working Set model or lowering the degree of multiprogramming cures thrashing.'
  },
  {
    id: 'iq-os-8',
    categoryId: 'os',
    difficulty: 'Intermediate',
    question: 'What happens during a Context Switch?',
    answer: 'The OS kernel pauses the currently running process/thread, saves its CPU registers, program counter, and state into its PCB/TCB (Process/Thread Control Block), loads the next process’s saved state, and resumes execution.',
    explanation: 'Context switching enables multitasking, but excessive context switches waste CPU cycles and flush caches/TLBs.',
    interviewTip: 'Note that context switches require switching into kernel mode and represent pure overhead.'
  },
  {
    id: 'iq-os-9',
    categoryId: 'os',
    difficulty: 'Advanced',
    question: 'What is a Race Condition and how do you eliminate it?',
    answer: 'A race condition occurs when the correctness of concurrent code depends on the unpredictable timing/interleaving of multiple threads accessing shared mutable data (e.g., two threads executing count++ simultaneously).',
    explanation: 'count++ is actually three machine steps (read, increment, write), so overlapping threads can lose updates. Fix it using mutexes, atomic operations, or immutable data.',
    interviewTip: 'Walk through the read-modify-write interleaving example in 15 seconds—it proves deep intuition.'
  },
  {
    id: 'iq-os-10',
    categoryId: 'os',
    difficulty: 'Advanced',
    question: 'Compare User Mode vs Kernel Mode and explain System Calls.',
    answer: 'User Mode restricts direct hardware and privileged memory access so buggy applications cannot crash the OS. Kernel Mode has full hardware privileges. A System Call (like read(), fork(), socket()) is the controlled trap/gateway letting user programs request kernel services safely.',
    explanation: 'Dual-mode execution (CPU privilege rings) is the foundation of modern OS stability and security.',
    interviewTip: 'Give everyday examples of system calls: open(), read(), write(), exec(), and exit().'
  },

  // ================= 8. COMPUTER NETWORKS (10) =================
  {
    id: 'iq-cn-1',
    categoryId: 'cn',
    difficulty: 'Beginner',
    question: 'List the 7 layers of the OSI model and their main roles.',
    answer: '7. Application (HTTP/DNS), 6. Presentation (encryption/encoding), 5. Session (dialog management), 4. Transport (TCP/UDP end-to-end delivery), 3. Network (IP routing), 2. Data Link (MAC frames & switches), 1. Physical (cables/radio bits).',
    explanation: 'Layering decouples networking hardware from web apps—HTTP works identically over Wi-Fi, fiber, or 5G.',
    interviewTip: 'Also know how it maps to the 4-layer TCP/IP model used in practice (Application, Transport, Internet, Network Access).'
  },
  {
    id: 'iq-cn-2',
    categoryId: 'cn',
    difficulty: 'Beginner',
    question: 'Compare TCP and UDP.',
    answer: 'TCP is connection-oriented, reliable, ordered, and provides flow & congestion control (used for HTTP, email, file transfers). UDP is connectionless, lightweight, and best-effort without retransmission overhead (used for live video calls, DNS lookups, online gaming).',
    explanation: 'In a live video call, re-sending a dropped frame from 2 seconds ago causes stutter—so UDP’s low latency wins over TCP’s guaranteed delivery.',
    interviewTip: 'Match each protocol to concrete real-world applications to demonstrate practical judgment.'
  },
  {
    id: 'iq-cn-3',
    categoryId: 'cn',
    difficulty: 'Beginner',
    question: 'What happens when you type a URL into a browser and press Enter?',
    answer: '1) DNS resolves domain name to IP address. 2) Browser opens a TCP connection (3-way handshake) and performs TLS handshake for HTTPS. 3) Browser sends an HTTP GET request. 4) Server returns HTML/CSS/JS response. 5) Browser parses DOM/CSSOM and renders the page.',
    explanation: 'This single classic question tests your end-to-end understanding of DNS, TCP/IP, TLS, HTTP, and browser rendering.',
    interviewTip: 'Keep the flow chronological and mention browser/OS DNS caching as step 0 for bonus depth.'
  },
  {
    id: 'iq-cn-4',
    categoryId: 'cn',
    difficulty: 'Intermediate',
    question: 'Explain the TCP 3-Way Handshake.',
    answer: '1) Client sends SYN (synchronizing initial sequence number). 2) Server replies SYN-ACK (acknowledging client + sending its own sequence number). 3) Client replies ACK—now a full-duplex reliable connection is established.',
    explanation: 'The handshake confirms both sides can transmit and receive packets and agrees on starting sequence numbers.',
    interviewTip: 'Briefly note that closing a TCP connection uses a 4-way FIN/ACK teardown.'
  },
  {
    id: 'iq-cn-5',
    categoryId: 'cn',
    difficulty: 'Intermediate',
    question: 'How does HTTPS secure communication compared to plain HTTP?',
    answer: 'HTTPS runs HTTP over TLS (Transport Layer Security), providing encryption (confidentiality), integrity (tamper detection via MAC/AEAD), and authentication (verifying server identity via X.509 digital certificates signed by Certificate Authorities).',
    explanation: 'TLS uses asymmetric cryptography (RSA/ECDHE) during the handshake to agree on a fast symmetric session key (AES/ChaCha20) for actual data transfer.',
    interviewTip: 'Explaining the hybrid asymmetric handshake + symmetric bulk encryption is a gold-standard answer.'
  },
  {
    id: 'iq-cn-6',
    categoryId: 'cn',
    difficulty: 'Intermediate',
    question: 'What are the most important HTTP status code families?',
    answer: '1xx Informational, 2xx Success (200 OK, 201 Created, 204 No Content), 3xx Redirection (301 Permanent, 304 Not Modified), 4xx Client Error (400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 429 Too Many Requests), 5xx Server Error (500, 502, 503).',
    explanation: 'Accurate status codes let browsers, APIs, and CDNs cache, retry, or display errors intelligently.',
    interviewTip: 'Know 401 (Unauthenticated — who are you?) vs 403 (Forbidden — I know who you are, but you lack permission).'
  },
  {
    id: 'iq-cn-7',
    categoryId: 'cn',
    difficulty: 'Intermediate',
    question: 'Differentiate between IP address and MAC address.',
    answer: 'A MAC address (Layer 2, 48-bit) is a hardware identifier burned onto a network interface card used for hop-to-hop delivery within a local LAN. An IP address (Layer 3, IPv4 32-bit / IPv6 128-bit) is a logical address used for end-to-end routing across global networks.',
    explanation: 'As a packet travels across routers, its source/destination IP stays constant (ignoring NAT), while its Layer 2 MAC addresses update at every hop.',
    interviewTip: 'Mention ARP (Address Resolution Protocol), which maps an IP address to a local MAC address.'
  },
  {
    id: 'iq-cn-8',
    categoryId: 'cn',
    difficulty: 'Intermediate',
    question: 'How does DNS (Domain Name System) resolve a hostname?',
    answer: 'If not cached locally, your DNS recursive resolver queries a Root server (.), which points to a TLD server (.com), which points to the domain’s Authoritative Name Server—returning the final A (IPv4) or AAAA (IPv6) record.',
    explanation: 'DNS acts like the distributed phonebook of the internet, heavily cached via TTL (Time To Live) values for speed.',
    interviewTip: 'Name common DNS record types: A, AAAA, CNAME, MX, and TXT.'
  },
  {
    id: 'iq-cn-9',
    categoryId: 'cn',
    difficulty: 'Advanced',
    question: 'Explain Flow Control vs Congestion Control in TCP.',
    answer: 'Flow Control protects the RECEIVER from being overwhelmed using the receiver’s advertised window (rwnd). Congestion Control protects the NETWORK routers from packet loss collapse using a congestion window (cwnd) via Slow Start, Congestion Avoidance, and Fast Recovery.',
    explanation: 'TCP transmits at the minimum of both windows: min(rwnd, cwnd).',
    interviewTip: 'Remember: Flow = Receiver protection; Congestion = Network protection.'
  },
  {
    id: 'iq-cn-10',
    categoryId: 'cn',
    difficulty: 'Advanced',
    question: 'What is NAT (Network Address Translation) and Subnetting?',
    answer: 'Subnetting divides a larger IP network into smaller logical subnetworks using a CIDR mask (e.g., /24) to isolate broadcast domains and conserve addresses. NAT translates private LAN IP addresses (like 192.168.x.x) into a shared public IP address at the router.',
    explanation: 'Together, CIDR subnetting and NAT extended IPv4’s usable lifespan across billions of home and office devices.',
    interviewTip: 'Know the private IPv4 ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16).'
  },

  // ================= 9. DATA STRUCTURES & ALGORITHMS (10) =================
  {
    id: 'iq-dsa-1',
    categoryId: 'dsa',
    difficulty: 'Beginner',
    question: 'Compare Arrays and Linked Lists across time complexity and memory.',
    answer: 'Arrays offer O(1) random access and great CPU cache locality, but fixed sizing and O(n) mid-array insertions. Linked Lists offer dynamic growth and O(1) insert/delete given a node pointer, but O(n) lookup and extra pointer memory per node.',
    explanation: 'Use arrays/dynamic arrays when reads dominate; use linked lists (or doubly linked lists) in structures like LRU Caches where O(1) node eviction matters.',
    interviewTip: 'Mention dynamic array doubling gives amortized O(1) append.'
  },
  {
    id: 'iq-dsa-2',
    categoryId: 'dsa',
    difficulty: 'Beginner',
    question: 'Explain Stack vs Queue and real-world applications of each.',
    answer: 'A Stack is LIFO (Last-In First-Out) supporting O(1) push/pop—used in call stacks, undo/redo, and balanced-parentheses checking. A Queue is FIFO (First-In First-Out) supporting O(1) enqueue/dequeue—used in print spoolers, task schedulers, and BFS graph traversal.',
    explanation: 'Stacks explore deep paths first (DFS); queues explore level-by-level (BFS).',
    interviewTip: 'Be prepared to implement a Queue using two Stacks—a classic coding follow-up!'
  },
  {
    id: 'iq-dsa-3',
    categoryId: 'dsa',
    difficulty: 'Beginner',
    question: 'What is Big-O notation and how do common complexities rank?',
    answer: 'Big-O expresses the upper bound on how runtime or memory scales as input size N grows. From fastest to slowest: O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).',
    explanation: 'Big-O drops constant factors and lower-order terms so engineers can compare growth curves cleanly at scale.',
    interviewTip: 'Always state BOTH Time Complexity and Auxiliary Space Complexity after solving any coding problem.'
  },
  {
    id: 'iq-dsa-4',
    categoryId: 'dsa',
    difficulty: 'Intermediate',
    question: 'How does Binary Search work and what precondition does it require?',
    answer: 'Binary Search repeatedly compares the target with the middle element of a sorted/monotonic range, eliminating half the remaining search space every step in O(log n) time and O(1) iterative space.',
    explanation: 'To avoid integer overflow in C/C++/Java, compute mid = low + (high - low) / 2 instead of (low + high) / 2.',
    interviewTip: 'Mention that Binary Search applies not only to sorted arrays, but also to monotonic "search on answer" optimization problems.'
  },
  {
    id: 'iq-dsa-5',
    categoryId: 'dsa',
    difficulty: 'Intermediate',
    question: 'Compare Merge Sort and Quick Sort.',
    answer: 'Merge Sort guarantees O(n log n) in all cases and is stable, but needs O(n) extra space. Quick Sort runs in-place (O(log n) stack space) with O(n log n) average time and superb cache locality, though bad pivots can cause O(n²) worst case (prevented by randomized/median-of-three pivots).',
    explanation: 'Merge Sort is ideal for linked lists and external disk sorting; Quick Sort/IntroSort dominates in-memory array sorting.',
    interviewTip: 'Explain what "stability" in sorting means: equal elements keep their original relative order.'
  },
  {
    id: 'iq-dsa-6',
    categoryId: 'dsa',
    difficulty: 'Intermediate',
    question: 'Compare BFS (Breadth-First Search) and DFS (Depth-First Search).',
    answer: 'BFS explores level-by-level using a Queue and guarantees the shortest path in unweighted graphs. DFS plunges deeply along branches using a Stack/Recursion—great for cycle detection, topological sorting, and backtracking. Both run in O(V + E) time.',
    explanation: 'Always track a visited set on graphs to prevent infinite loops on cycles.',
    interviewTip: 'Specify when BFS beats DFS (shortest path in unweighted grids/graphs) and when DFS uses less memory (wide shallow vs narrow deep trees).'
  },
  {
    id: 'iq-dsa-7',
    categoryId: 'dsa',
    difficulty: 'Intermediate',
    question: 'How do Hash Tables handle collisions?',
    answer: 'Two main strategies: Separate Chaining (each bucket holds a linked list or tree of colliding entries) and Open Addressing (linear/quadratic probing or double hashing finds the next open array slot).',
    explanation: 'A strong hash function distributes keys evenly, keeping load factor low so insert/search/delete stay O(1) on average.',
    interviewTip: 'Mention worst-case O(n) lookup if all keys collide into one bucket, and how resizing keeps average cost O(1).'
  },
  {
    id: 'iq-dsa-8',
    categoryId: 'dsa',
    difficulty: 'Intermediate',
    question: 'What is a Binary Search Tree (BST) and its traversals?',
    answer: 'A BST maintains left subtree values < node < right subtree values, giving O(log n) search when balanced (O(n) if skewed). Traversals: Inorder (Left-Root-Right -> yields sorted order!), Preorder (Root-Left-Right), Postorder (Left-Right-Root).',
    explanation: 'Self-balancing trees like AVL and Red-Black Trees perform rotations to guarantee O(log n) height.',
    interviewTip: 'Remember the golden property: Inorder traversal of a valid BST always produces ascending sorted values.'
  },
  {
    id: 'iq-dsa-9',
    categoryId: 'dsa',
    difficulty: 'Advanced',
    question: 'What is Dynamic Programming (DP) and when does a problem fit DP?',
    answer: 'DP optimizes recursive problems by caching results of repeated subproblems. A problem fits DP when it exhibits two properties: Optimal Substructure and Overlapping Subproblems.',
    explanation: 'You can implement DP Top-Down (Recursion + Memoization) or Bottom-Up (Iterative Tabulation), often compressing space to O(1) or O(n).',
    interviewTip: 'Contrast DP with Divide & Conquer (like Merge Sort), where subproblems are independent and do NOT overlap.'
  },
  {
    id: 'iq-dsa-10',
    categoryId: 'dsa',
    difficulty: 'Advanced',
    question: 'How would you detect a cycle in a singly linked list in O(1) space?',
    answer: 'Use Floyd’s Tortoise and Hare (two-pointer) algorithm: advance slow by 1 step and fast by 2 steps. If fast reaches NULL, there is no cycle; if slow == fast, a cycle exists.',
    explanation: 'Because fast gains 1 node on slow every iteration inside a loop, they are mathematically guaranteed to collide in O(n) time without a hash set.',
    interviewTip: 'Bonus follow-up: to find the exact cycle start node, reset slow to head and advance both 1 step at a time until they meet.'
  },

  // ================= 10. HR INTERVIEW QUESTIONS (10) =================
  {
    id: 'iq-hr-1',
    categoryId: 'hr',
    difficulty: 'Beginner',
    question: 'Tell me about yourself.',
    answer: 'Deliver a concise 60–90 second Present-Past-Future pitch: your current degree/skills (MCA student focused on full-stack & core CS), key project achievements with real impact, and why you are excited about this exact role.',
    explanation: 'This opener sets the tone of the entire interview—avoid reciting your entire resume word-for-word or sharing unrelated childhood trivia.',
    interviewTip: 'End your pitch by naturally connecting your recent academic project to the company’s tech stack.'
  },
  {
    id: 'iq-hr-2',
    categoryId: 'hr',
    difficulty: 'Beginner',
    question: 'What are your greatest strengths and areas for improvement?',
    answer: 'Pair 1–2 genuine strengths backed by concrete project proof (e.g., structured debugging, rapid learning). For improvement, pick a real non-fatal skill you are actively strengthening—and explain the concrete habit you use to improve it.',
    explanation: 'Avoid cliché fake weaknesses like "I work too hard" or "I am a perfectionist"—recruiters spot them instantly.',
    interviewTip: 'Example real improvement: practicing concise technical presentations in peer mock sessions to communicate faster.'
  },
  {
    id: 'iq-hr-3',
    categoryId: 'hr',
    difficulty: 'Beginner',
    question: 'Why do you want to join our company?',
    answer: 'Connect three dots: a specific product, engineering initiative, or value of the company you genuinely researched; how your skills match their team’s goals; and how you want to grow and contribute over the coming years.',
    explanation: 'Tailored research immediately separates thoughtful candidates from mass-applicants.',
    interviewTip: 'Read the company’s engineering blog or recent product launch before every interview.'
  },
  {
    id: 'iq-hr-4',
    categoryId: 'hr',
    difficulty: 'Beginner',
    question: 'Walk me through your favorite academic or personal project.',
    answer: 'Summarize the problem you solved, the technology stack you chose and WHY, your personal contribution, one tough technical hurdle you overcame, and what you would improve next.',
    explanation: 'Interviewers care deeply about ownership and engineering trade-offs—not just a list of buzzwords.',
    interviewTip: 'Practice explaining your MCA project architecture clearly in under 2 minutes without jargon overload.'
  },
  {
    id: 'iq-hr-5',
    categoryId: 'hr',
    difficulty: 'Intermediate',
    question: 'Describe a time you faced a difficult bug or tight deadline. How did you handle it?',
    answer: 'Use the STAR method: Situation (context & deadline), Task (your responsibility), Action (reproducing systematically, prioritizing core scope, communicating clearly), and Result (delivered cleanly + lesson learned).',
    explanation: 'Behavioral questions test composure under pressure and structured execution.',
    interviewTip: 'Spend 60% of your answer on the Action step—use "I" to clarify your exact individual contribution.'
  },
  {
    id: 'iq-hr-6',
    categoryId: 'hr',
    difficulty: 'Intermediate',
    question: 'How do you handle disagreements or conflicts inside a project team?',
    answer: 'Listen first to understand the teammate’s perspective, shift focus from egos to shared project goals and objective data (benchmarks/pros-cons), propose a small prototype or compromise, and support the team’s final decision wholeheartedly.',
    explanation: 'Healthy engineering teams debate ideas respectfully without turning disagreements personal.',
    interviewTip: 'Share a real college group-project example where collaborative compromise produced a better solution.'
  },
  {
    id: 'iq-hr-7',
    categoryId: 'hr',
    difficulty: 'Intermediate',
    question: 'Where do you see yourself in the next 3 to 5 years?',
    answer: 'Express steady growth: mastering core software engineering craftsmanship in year 1–2, taking ownership of end-to-end features and mentoring juniors by year 3–5, and delivering reliable value to users.',
    explanation: 'Hiring managers look for ambition paired with realism and commitment to growing within the engineering craft.',
    interviewTip: 'Keep your goal aligned with the role’s natural career ladder rather than hinting you want to leave immediately.'
  },
  {
    id: 'iq-hr-8',
    categoryId: 'hr',
    difficulty: 'Intermediate',
    question: 'Tell me about a mistake or failure and what you learned from it.',
    answer: 'Pick an honest, manageable mistake (such as underestimating testing time or skipping edge-case validation), take full ownership without blaming teammates, explain how you fixed it promptly, and describe the checklist or habit you adopted afterward.',
    explanation: 'Accountability and a growth mindset are far more impressive than claiming you have never made a mistake.',
    interviewTip: 'Never blame professors, teammates, or tools—own the lesson cleanly.'
  },
  {
    id: 'iq-hr-9',
    categoryId: 'hr',
    difficulty: 'Advanced',
    question: 'Why should we hire you over other equally qualified candidates?',
    answer: 'Combine three concrete differentiators: strong computer science fundamentals across languages, proven initiative building complete working projects end-to-end, and a collaborative, fast-learning attitude ready to contribute quickly.',
    explanation: 'Focus on the value you bring to the team’s daily problems rather than comparing yourself negatively against others.',
    interviewTip: 'Anchor your answer to the top 2 skills listed in the job description.'
  },
  {
    id: 'iq-hr-10',
    categoryId: 'hr',
    difficulty: 'Advanced',
    question: 'Do you have any questions for us?',
    answer: 'ALWAYS say yes! Ask 2–3 thoughtful questions such as: "What does success look like in the first 90 days for this role?", "What engineering challenges is the team most excited to solve this year?", or "How does the team handle code reviews and mentorship?"',
    explanation: 'Smart questions show genuine curiosity, ownership, and help you evaluate whether the team is a great fit for you too.',
    interviewTip: 'Never answer "No, I have no questions"—keep 3 tailored questions written in your notebook.'
  }
];
