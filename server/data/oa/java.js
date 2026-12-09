// Java OA question bank. Validate with: npm run oa:validate
// There are no Java lessons yet, so topicSlug is null except for questions about an OOP concept,
// which link to the matching OOPs lesson. Output snippets were traced by hand against the JLS (Java 17/21).
export default [
  // ------------------------------------------------------------------ Test 1
  {
    number: 1, title: 'Java Basics', level: 'Beginner', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'java-t1-q01', type: 'single',
        prompt: 'What does the javac compiler produce from a Main.java source file?',
        options: [
          'Native machine code for the current operating system',
          'A Main.class file that contains bytecode',
          'A Main.exe file that runs without a JVM',
          'A JAR file with the JVM packed inside',
        ],
        correct: [1],
        explanation: 'javac turns Java source into platform-independent bytecode stored in .class files. The JVM then runs that bytecode on any operating system.',
        topicTag: 'JVM basics', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q02', type: 'single',
        prompt: 'Which statement correctly describes the JDK, JRE and JVM?',
        options: [
          'The JVM contains the JDK, and the JDK contains the JRE',
          'They are three names for the same program',
          'The JDK contains the JRE plus tools like javac; the JRE contains the JVM plus the core libraries',
          'The JRE is only needed to compile code, and the JDK is only needed to run it',
        ],
        correct: [2],
        explanation: 'The JVM runs bytecode, the JRE adds the standard libraries needed to run programs, and the JDK adds development tools such as javac and jdb on top.',
        topicTag: 'JVM basics', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q03', type: 'single',
        prompt: 'What is the size of an int in Java?',
        options: ['32 bits on every platform', '16 bits on every platform', '64 bits on every platform', 'It depends on the operating system'],
        correct: [0],
        explanation: 'Java fixes the size of every primitive type: an int is always 32 bits, whatever the OS or CPU. This is part of what makes Java portable.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q04', type: 'single',
        prompt: 'A class has an instance field boolean active; that is never assigned. What is its value after the object is created?',
        options: ['true', 'null', 'Compilation error: the field must be assigned first', 'false'],
        correct: [3],
        explanation: 'Fields get default values: false for boolean, 0 for numbers and null for references. Only local variables must be assigned before use.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q05', type: 'single',
        prompt: 'String s = "java"; s.toUpperCase(); What is the value of s after these lines?',
        options: ['It becomes "JAVA"', 'It stays "java"', 'It becomes null', 'Compilation error: the result must be stored'],
        correct: [1],
        explanation: 'Strings are immutable, so toUpperCase() returns a new String and leaves s unchanged. The new "JAVA" string is simply thrown away because it is not stored.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q06', type: 'single',
        prompt: 'What does the == operator compare when both sides are String references?',
        options: [
          'Whether the two strings have the same characters',
          'Whether the two strings have the same length',
          'Whether both references point to the same object in memory',
          'Whether the two strings have the same hash code',
        ],
        correct: [2],
        explanation: 'For objects, == checks if two references point to the very same object. To compare the text inside two strings, use equals().',
        topicTag: 'Strings', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q07', type: 'single',
        prompt: 'Why can a Java class not extend two classes at the same time?',
        options: [
          'To avoid the ambiguity of the diamond problem; a class can still implement many interfaces',
          'Because the JVM can only load one parent class into memory',
          'Because inheritance is only allowed from abstract classes',
          'It can, by writing class C extends A, B',
        ],
        correct: [0],
        explanation: 'If two parents had the same method, the child would not know which one to use (the diamond problem). Java avoids this for classes but allows implementing several interfaces.',
        topicTag: 'OOP in Java', topicSlug: 'oops-inheritance', difficulty: 'easy',
      },
      {
        id: 'java-t1-q08', type: 'single',
        prompt: 'int[] arr = new int[4]; What happens when the code reads arr[4]?',
        options: [
          'It returns 0, the default value',
          'It returns the last element, arr[3]',
          'The compiler reports an error',
          'It throws ArrayIndexOutOfBoundsException at runtime',
        ],
        correct: [3],
        explanation: 'Valid indexes are 0 to length - 1, so 0 to 3 here. The JVM checks every array access at runtime and throws ArrayIndexOutOfBoundsException for index 4.',
        topicTag: 'Arrays', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q09', type: 'single',
        prompt: 'Which of these is a checked exception that the compiler forces you to catch or declare?',
        options: ['NullPointerException', 'IOException', 'ArithmeticException', 'ArrayIndexOutOfBoundsException'],
        correct: [1],
        explanation: 'IOException extends Exception but not RuntimeException, so it is checked. The other three extend RuntimeException, so they are unchecked.',
        topicTag: 'Exceptions', topicSlug: 'oops-exceptions-generics', difficulty: 'easy',
      },
      {
        id: 'java-t1-q10', type: 'multi',
        prompt: 'Which of these are primitive types in Java? (Select all that apply.)',
        options: ['int', 'String', 'char', 'Integer'],
        correct: [0, 2],
        explanation: 'int and char are primitives that hold a plain value. String and Integer are classes, so variables of those types hold references to objects.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q11', type: 'multi',
        prompt: 'Which statements about a static variable are true? (Select all that apply.)',
        options: [
          'It is shared by all objects of the class',
          'Each object gets its own separate copy',
          'It can be accessed using the class name, like Counter.count',
          'It can only be changed inside a constructor',
        ],
        correct: [0, 2],
        explanation: 'A static variable belongs to the class, so there is one copy shared by every object. You usually access it through the class name, and any method can change it unless it is also final.',
        topicTag: 'static & final', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q12', type: 'multi',
        prompt: 'Which of these collections keep only unique elements (no duplicates)? (Select all that apply.)',
        options: ['ArrayList', 'HashSet', 'LinkedList', 'TreeSet'],
        correct: [1, 3],
        explanation: 'HashSet and TreeSet implement Set, which never stores the same element twice. ArrayList and LinkedList are Lists, which allow duplicates.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q13', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int a = 7, b = 2;
double d = a / b;
System.out.println(d);`,
        lang: 'java',
        options: ['3.5', '3', '3.0', 'Compilation error'],
        correct: [2],
        explanation: 'a / b uses two ints, so integer division gives 3 first. Only then is 3 widened to the double 3.0. Write (double) a / b to get 3.5.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q14', type: 'output',
        prompt: 'Inside main, what do these two lines print?',
        code: `System.out.println(1 + 2 + "3");
System.out.println("1" + 2 + 3);`,
        lang: 'java',
        options: ['123 then 123', '33 then 15', '6 then 123', '33 then 123'],
        correct: [3],
        explanation: '+ works left to right. In the first line 1 + 2 is number addition (3), then "3" is joined to give "33". In the second line "1" + 2 is already a String, so 3 is also joined, giving "123".',
        topicTag: 'Output puzzles', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t1-q15', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int i = 5;
int a = i++;
int b = ++i;
System.out.println(a + " " + b + " " + i);`,
        lang: 'java',
        options: ['5 7 7', '6 7 7', '5 6 6', '6 6 7'],
        correct: [0],
        explanation: 'i++ returns the old value (5) and then makes i 6. ++i increases i first (to 7) and returns the new value, so b is 7 and i is 7.',
        topicTag: 'Output puzzles', topicSlug: null, difficulty: 'easy',
      },
    ],
  },
  // ------------------------------------------------------------------ Test 2
  {
    number: 2, title: 'Core Java Building Blocks', level: 'Beginner–Intermediate', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'java-t2-q01', type: 'single',
        prompt: 'What is the main difference between StringBuilder and StringBuffer?',
        options: [
          'StringBuilder is immutable, StringBuffer is mutable',
          'StringBuffer methods are synchronized (thread-safe); StringBuilder is not, so it is faster in a single thread',
          'StringBuffer can only hold digits',
          'StringBuilder stores text in the String pool, StringBuffer stores it on the stack',
        ],
        correct: [1],
        explanation: 'Both are mutable text buffers with almost the same methods. StringBuffer synchronizes its methods, which adds overhead, so StringBuilder is the usual choice when only one thread uses it.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t2-q02', type: 'single',
        prompt: 'What does the final keyword mean when it is placed on a class, like final class Money?',
        options: [
          'All fields of the class become constants',
          'No objects of the class can be created',
          'Its methods cannot be overloaded',
          'No other class can extend it',
        ],
        correct: [3],
        explanation: 'A final class cannot be subclassed. String and Integer are final for this reason. You can still create objects and overload methods.',
        topicTag: 'static & final', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t2-q03', type: 'single',
        prompt: 'What is autoboxing in Java?',
        options: [
          'The compiler automatically converting a primitive to its wrapper object, such as int to Integer',
          'Putting a group of objects into an array automatically',
          'The JVM moving an object from the stack to the heap',
          'Automatically casting a double to an int',
        ],
        correct: [0],
        explanation: 'Autoboxing lets you write list.add(5) on a List<Integer>; the compiler inserts Integer.valueOf(5). The reverse, Integer to int, is called unboxing.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t2-q04', type: 'single',
        prompt: 'Which operation is usually much faster on an ArrayList than on a LinkedList?',
        options: [
          'Adding an element at the front of the list',
          'Removing the first element',
          'Reading an element by index with get(i)',
          'Adding an element while iterating with a ListIterator',
        ],
        correct: [2],
        explanation: 'ArrayList is backed by an array, so get(i) jumps straight to the slot in O(1). LinkedList must walk node by node, which is O(n), but it is good at adding and removing at the ends.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t2-q05', type: 'single',
        prompt: 'When does a finally block run?',
        options: [
          'Only when an exception is thrown',
          'Only when no exception is thrown',
          'Only when the catch block rethrows the exception',
          'After the try (and any catch) finishes, whether or not an exception happened',
        ],
        correct: [3],
        explanation: 'finally runs in almost every case, which makes it the place for cleanup such as closing files. It is skipped only in rare cases like System.exit() or the JVM crashing.',
        topicTag: 'Exceptions', topicSlug: 'oops-exceptions-generics', difficulty: 'easy',
      },
      {
        id: 'java-t2-q06', type: 'single',
        prompt: 'Which of these is an example of method overloading?',
        options: [
          'A child class giving a new body to a method of its parent with the same signature',
          'Two methods in the same class named add, one taking (int, int) and one taking (double, double)',
          'Two methods with the same name and parameters but different return types',
          'A method that calls itself',
        ],
        correct: [1],
        explanation: 'Overloading means the same method name with different parameter lists, chosen at compile time. Changing only the return type is not allowed, and redefining a parent method is overriding.',
        topicTag: 'OOP in Java', topicSlug: 'oops-polymorphism', difficulty: 'easy',
      },
      {
        id: 'java-t2-q07', type: 'single',
        prompt: 'A method is declared with no access modifier at all (default access). Who can call it?',
        options: [
          'Only code inside the same class',
          'Any class in any package',
          'Only subclasses, even in other packages',
          'Only classes in the same package',
        ],
        correct: [3],
        explanation: 'Default (package-private) access means visible inside the same package only. protected also adds subclasses in other packages, and public opens it to everyone.',
        topicTag: 'OOP in Java', topicSlug: 'oops-encapsulation', difficulty: 'medium',
      },
      {
        id: 'java-t2-q08', type: 'single',
        prompt: 'What is a functional interface?',
        options: [
          'An interface with exactly one abstract method, so it can be the target of a lambda',
          'An interface that has no methods at all',
          'Any interface that contains a static method',
          'A class that implements several interfaces',
        ],
        correct: [0],
        explanation: 'A lambda provides the body of one abstract method, so the interface must have exactly one. It may still have default and static methods; Runnable and Comparator are examples.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t2-q09', type: 'single',
        prompt: 'Inside a method you write: Car c = new Car(); Where do the reference c and the Car object live?',
        options: [
          'Both live on the heap',
          'The reference c is on the thread\'s stack; the Car object is on the heap',
          'Both live on the stack',
          'The reference is on the heap; the object is on the stack',
        ],
        correct: [1],
        explanation: 'Local variables, including references, are stored in the method\'s stack frame. Objects created with new live on the heap, where the garbage collector manages them.',
        topicTag: 'Memory & GC', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t2-q10', type: 'multi',
        prompt: 'Which statements about interfaces in Java 8 and later are true? (Select all that apply.)',
        options: [
          'They can have default methods with a body',
          'They can have static methods',
          'Their fields are instance variables that each object stores separately',
          'A class can implement more than one interface',
        ],
        correct: [0, 1, 3],
        explanation: 'Since Java 8, interfaces can contain default and static methods, and a class may implement many interfaces. Fields in an interface are always public static final constants, not per-object state.',
        topicTag: 'OOP in Java', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'java-t2-q11', type: 'multi',
        prompt: 'Which of these are valid ways to create a new thread of execution? (Select all that apply.)',
        options: [
          'Extend Thread, override run(), and call start()',
          'Call the static method Thread.create(task)',
          'Implement Runnable and pass it to new Thread(...), then call start()',
          'Implement Serializable and call run()',
        ],
        correct: [0, 2],
        explanation: 'You either subclass Thread or give a Runnable to a Thread, and in both cases call start(). Thread.create does not exist, and Serializable has nothing to do with threads.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t2-q12', type: 'multi',
        prompt: 'Which statements about java.util.HashMap are true? (Select all that apply.)',
        options: [
          'It keeps keys in insertion order',
          'It allows one null key',
          'Its methods are synchronized',
          'It allows many null values',
        ],
        correct: [1, 3],
        explanation: 'HashMap accepts one null key and any number of null values. It does not keep any order (use LinkedHashMap for that) and is not synchronized.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t2-q13', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `String a = "hello";
String b = "hello";
String c = new String("hello");
System.out.println(a == b);
System.out.println(a == c);
System.out.println(a.equals(c));`,
        lang: 'java',
        options: ['true true true', 'false false true', 'true false true', 'true false false'],
        correct: [2],
        explanation: 'Both literals point to the same object in the String pool, so a == b is true. new String always creates a separate object, so a == c is false, but equals() compares the text and returns true.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t2-q14', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `char c = 'A';
c += 2;
System.out.println(c);
System.out.println('A' + 2);`,
        lang: 'java',
        options: ['C then 67', 'C then C', '67 then 67', 'Compilation error'],
        correct: [0],
        explanation: 'A compound assignment like c += 2 includes a hidden cast back to char, so c becomes \'C\'. In \'A\' + 2 the char is promoted to int (65), so the result is the number 67.',
        topicTag: 'Output puzzles', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t2-q15', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int day = 2;
switch (day) {
  case 1: System.out.print("Mon ");
  case 2: System.out.print("Tue ");
  case 3: System.out.print("Wed ");
    break;
  default: System.out.print("Other");
}`,
        lang: 'java',
        options: ['Tue', 'Tue Wed Other', 'Mon Tue Wed', 'Tue Wed'],
        correct: [3],
        explanation: 'Execution jumps to case 2 and, with no break, falls through into case 3. The break after case 3 stops it before default.',
        topicTag: 'Output puzzles', topicSlug: null, difficulty: 'easy',
      },
    ],
  },
  // ------------------------------------------------------------------ Test 3
  {
    number: 3, title: 'Intermediate Java', level: 'Intermediate', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'java-t3-q01', type: 'single',
        prompt: 'According to the equals/hashCode contract, if a.equals(b) is true, what must also be true?',
        options: [
          'a == b',
          'a.hashCode() == b.hashCode()',
          'a.toString().equals(b.toString())',
          'Nothing else; equals and hashCode are independent',
        ],
        correct: [1],
        explanation: 'Equal objects must return the same hash code, otherwise hash-based collections put them in different buckets and cannot find them. The reverse is not required: unequal objects may share a hash code.',
        topicTag: 'equals & hashCode', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q02', type: 'single',
        prompt: 'Employee overrides equals() to compare ids but does NOT override hashCode(). You add two different Employee objects with the same id to a HashSet. What most likely happens?',
        options: [
          'The set keeps only one of them',
          'add() throws an IllegalStateException',
          'The set most likely keeps both, because their default hash codes differ',
          'The code does not compile until hashCode() is added',
        ],
        correct: [2],
        explanation: 'HashSet first uses hashCode() to pick a bucket. The default hash codes of two different objects almost always differ, so equals() is never even called and both are stored.',
        topicTag: 'equals & hashCode', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q03', type: 'single',
        prompt: 'How does a HashMap decide which bucket a key goes into?',
        options: [
          'It takes the key\'s hashCode(), mixes in the high bits, and uses (capacity - 1) & hash as the index',
          'It sorts the keys and uses the key\'s position in the sorted order',
          'It always puts new keys in the next empty bucket',
          'It uses the key\'s memory address directly as the index',
        ],
        correct: [0],
        explanation: 'HashMap computes hash = h ^ (h >>> 16) from hashCode(), then index = (n - 1) & hash. Because the capacity is a power of two, this is a fast way to take the remainder.',
        topicTag: 'HashMap internals', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q04', type: 'single',
        prompt: 'A new HashMap<>() has a default capacity of 16 and a load factor of 0.75. When does it first resize?',
        options: [
          'When the 16th entry is added',
          'When any bucket holds more than one entry',
          'Never; it grows each bucket\'s list instead',
          'When the 13th entry is added, because the size goes above 16 × 0.75 = 12',
        ],
        correct: [3],
        explanation: 'The threshold is capacity × load factor = 12. When the size goes above 12, the table doubles to 32 buckets and the entries are redistributed.',
        topicTag: 'HashMap internals', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q05', type: 'single',
        prompt: 'You remove items from an ArrayList inside a for-each loop over that same list. What usually happens, and what is the fix?',
        options: [
          'It works fine; the loop skips removed items automatically',
          'It usually throws ConcurrentModificationException; use Iterator.remove() or list.removeIf(...)',
          'It causes a compilation error; for-each loops cannot contain remove()',
          'It throws ArrayIndexOutOfBoundsException; use a larger list',
        ],
        correct: [1],
        explanation: 'The for-each loop uses an iterator that notices the list changed behind its back and fails fast. Removing through the iterator itself, or using removeIf, is safe.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q06', type: 'single',
        prompt: 'What is the difference between Comparable and Comparator?',
        options: [
          'Comparable is for numbers only, Comparator is for strings',
          'Comparator must be implemented by the class being sorted',
          'Comparable defines one natural order inside the class (compareTo); a Comparator is a separate object (compare) so you can sort in many ways',
          'They are the same interface with two names',
        ],
        correct: [2],
        explanation: 'A class implements Comparable to give itself a default order, such as String sorting alphabetically. Comparators are passed in from outside, so one class can be sorted by name, by age and so on.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q07', type: 'single',
        prompt: 'What must be true of a resource declared in a try-with-resources statement, like try (BufferedReader br = ...)?',
        options: [
          'Its type must implement AutoCloseable; close() is then called automatically when the block ends',
          'It must be declared static',
          'It must be closed by hand in a finally block',
          'It must extend Exception',
        ],
        correct: [0],
        explanation: 'Any AutoCloseable (or Closeable) can be used. Java calls close() for you when the block exits, even after an exception, in reverse order of declaration.',
        topicTag: 'Exceptions', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'java-t3-q08', type: 'single',
        prompt: 'What does type erasure mean for Java generics?',
        options: [
          'Generic types are kept at runtime so the JVM can check every element',
          'Generic type arguments are checked by the compiler and then removed, so List<String> and List<Integer> are the same class at runtime',
          'Generics can only be used with primitive types',
          'The garbage collector erases unused generic classes',
        ],
        correct: [1],
        explanation: 'The compiler uses the type arguments for checks and inserts casts, then erases them from the bytecode. That is why you cannot write new T() or check obj instanceof List<String>.',
        topicTag: 'Generics', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q09', type: 'single',
        prompt: 'Which statement about intermediate stream operations like filter() and map() is true?',
        options: [
          'They run immediately on every element when they are called',
          'They change the original collection in place',
          'They can be reused on the same stream any number of times',
          'They are lazy: nothing runs until a terminal operation such as collect() is called',
        ],
        correct: [3],
        explanation: 'Intermediate operations only build a pipeline. Work starts when a terminal operation pulls elements through, which also allows short-circuiting.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q10', type: 'single',
        prompt: 'What happens if you call t.run() instead of t.start() on a Thread object?',
        options: [
          'run() executes in the current thread like a normal method call; no new thread is started',
          'A new thread starts, exactly like start()',
          'It throws IllegalThreadStateException',
          'The code does not compile',
        ],
        correct: [0],
        explanation: 'Only start() asks the JVM to create a new thread, which then calls run(). Calling run() directly is just an ordinary method call on the current thread.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t3-q11', type: 'single',
        prompt: 'A static method tries to read an instance field directly by its name (for example return count;). What happens?',
        options: [
          'It reads the field of the most recently created object',
          'It reads the default value 0',
          'Compilation error: a non-static field cannot be referenced from a static context',
          'It throws NullPointerException at runtime',
        ],
        correct: [2],
        explanation: 'A static method belongs to the class, not to an object, so there is no this to read the field from. It must use an object reference such as obj.count.',
        topicTag: 'static & final', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t3-q12', type: 'single',
        prompt: 'What is Optional<T> mainly meant for?',
        options: [
          'Making a field optional in the constructor',
          'Returning a value that may be missing, so the caller must handle the empty case instead of getting null',
          'Speeding up streams by skipping null checks',
          'Storing several values of type T',
        ],
        correct: [1],
        explanation: 'Optional is a container that holds a value or is empty. Returning it from a method makes "no result" explicit and pushes callers to use orElse, ifPresent or map instead of risking a NullPointerException.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q13', type: 'multi',
        prompt: 'Which of these are real benefits of String being immutable? (Select all that apply.)',
        options: [
          'Concatenating strings in a loop becomes faster',
          'The same literal can be safely shared from the String pool',
          'A string can be edited in place to save memory',
          'Its hash code can be computed once and cached',
        ],
        correct: [1, 3],
        explanation: 'Because nobody can change a String, one pooled copy can be shared safely and its hash code never changes, so it is cached. Concatenation in a loop is actually slow because each step creates a new String.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q14', type: 'multi',
        prompt: 'Which statements about throw and throws are correct? (Select all that apply.)',
        options: [
          'throw is used inside a method body to throw one exception object',
          'throws actually throws the exception at that point in the code',
          'throws is written in the method signature to declare exceptions the method may throw',
          'throw can list several exception classes separated by commas',
        ],
        correct: [0, 2],
        explanation: 'throw new X() throws one exception object at runtime. throws X, Y in the signature only declares what might escape the method, and it is the one that can list several types.',
        topicTag: 'Exceptions', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t3-q15', type: 'multi',
        prompt: 'Which of these are functional interfaces from the java.util.function package? (Select all that apply.)',
        options: ['Predicate<T>', 'Function<T, R>', 'ArrayList<T>', 'Supplier<T>'],
        correct: [0, 1, 3],
        explanation: 'Predicate tests a value, Function maps T to R and Supplier produces a value; each has one abstract method. ArrayList is a concrete collection class, not an interface.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t3-q16', type: 'multi',
        prompt: 'Which statements about the volatile keyword are true? (Select all that apply.)',
        options: [
          'A write to a volatile variable by one thread is visible to other threads that read it afterwards',
          'It makes count++ on that variable atomic',
          'It stops the compiler and CPU from reordering reads and writes around that variable in unsafe ways',
          'It works exactly like a synchronized block',
        ],
        correct: [0, 2],
        explanation: 'volatile guarantees visibility and ordering, so threads never read a stale cached value. It does not lock, so a read-modify-write like count++ can still lose updates.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q17', type: 'output',
        prompt: 'Inside main, with default JVM settings, what does this code print?',
        code: `Integer a = 127, b = 127;
Integer c = 128, d = 128;
System.out.println(a == b);
System.out.println(c == d);`,
        lang: 'java',
        options: ['true true', 'false false', 'false true', 'true false'],
        correct: [3],
        explanation: 'Autoboxing uses Integer.valueOf, which returns cached objects for -128 to 127, so a and b are the same object. 128 is outside the cache, so c and d are two different objects and == is false.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q18', type: 'output',
        prompt: 'What does this program print?',
        code: `public class Main {
  static int test() {
    try {
      return 1;
    } finally {
      System.out.print("F ");
    }
  }
  public static void main(String[] args) {
    System.out.println(test());
  }
}`,
        lang: 'java',
        options: ['1', '1 F', 'F 1', 'Compilation error'],
        correct: [2],
        explanation: 'The return value 1 is prepared, but finally runs before the method actually returns, printing "F ". Then println prints the returned 1.',
        topicTag: 'Exceptions', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q19', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int max = Integer.MAX_VALUE;
System.out.println(max + 1);
System.out.println((byte) 130);`,
        lang: 'java',
        options: ['2147483648 then 130', '-2147483648 then -126', 'Throws ArithmeticException', '-2147483648 then 126'],
        correct: [1],
        explanation: 'int arithmetic silently wraps around, so MAX_VALUE + 1 becomes MIN_VALUE. Casting 130 to byte keeps only the low 8 bits, which as a signed byte is 130 - 256 = -126.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t3-q20', type: 'output',
        prompt: 'Inside main (imports omitted), what does this code print?',
        code: `List<Integer> nums = List.of(1, 2, 3, 4, 5, 6);
int result = nums.stream()
    .filter(n -> n % 2 == 0)
    .map(n -> n * n)
    .reduce(0, Integer::sum);
System.out.println(result);`,
        lang: 'java',
        options: ['56', '12', '91', '21'],
        correct: [0],
        explanation: 'filter keeps 2, 4 and 6, map squares them to 4, 16 and 36, and reduce adds them starting from 0: 4 + 16 + 36 = 56.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'medium',
      },
    ],
  },
  // ------------------------------------------------------------------ Test 4
  {
    number: 4, title: 'Advanced Java', level: 'Advanced', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'java-t4-q01', type: 'single',
        prompt: 'In Java 8 and later, what does HashMap do when very many keys collide into the same bucket?',
        options: [
          'It throws an exception once a bucket has more than 8 keys',
          'The newest key overwrites the oldest one in that bucket',
          'Once the bucket has more than 8 entries (and the table has at least 64 buckets), it turns into a red-black tree, so lookups become O(log n)',
          'It switches the whole map to open addressing',
        ],
        correct: [2],
        explanation: 'Collisions are first stored as a linked list in the bucket. Past the treeify threshold of 8 the list becomes a balanced tree; if the table is still smaller than 64, HashMap resizes instead.',
        topicTag: 'HashMap internals', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q02', type: 'single',
        prompt: 'You put a key object into a HashMap, then change a field of that key that is used in its hashCode(). What happens when you call map.get(key) with the same object?',
        options: [
          'It most likely returns null, because the new hash code points to a different bucket',
          'It still finds the value, because it is the same object',
          'It throws ConcurrentModificationException',
          'HashMap updates the bucket automatically when the field changes',
        ],
        correct: [0],
        explanation: 'The entry is stored in the bucket chosen by the old hash code. After the change, get() looks in a different bucket and finds nothing. This is why map keys should be immutable.',
        topicTag: 'HashMap internals', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q03', type: 'single',
        prompt: 'Why is ConcurrentHashMap usually preferred over Collections.synchronizedMap(new HashMap<>()) when many threads use the map?',
        options: [
          'It allows null keys and null values, which the synchronized map does not',
          'It keeps keys sorted, which makes lookups faster',
          'It copies the whole map on every write, so readers never wait',
          'It locks only a small part (one bin) on writes and lets most reads run without a lock, so threads block each other far less',
        ],
        correct: [3],
        explanation: 'A synchronized map uses one lock for every operation, so threads queue up. ConcurrentHashMap uses CAS and per-bin locking, and it actually rejects null keys and values.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q04', type: 'single',
        prompt: 'You write a method that only reads numbers from a list and returns their sum. Which parameter type accepts both List<Integer> and List<Double>?',
        options: ['List<? extends Number>', 'List<Number>', 'List<? super Number>', 'List<Object>'],
        correct: [0],
        explanation: 'Generics are invariant, so List<Integer> is not a List<Number>. ? extends Number accepts lists of any subtype and lets you read elements as Number ("producer extends").',
        topicTag: 'Generics', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q05', type: 'single',
        prompt: 'A method parameter is declared as List<? super Integer> list. Which operation is allowed without a cast?',
        options: [
          'Integer x = list.get(0);',
          'list.add(10);',
          'Number n = list.get(0);',
          'list.add("ten");',
        ],
        correct: [1],
        explanation: 'The list could be a List<Integer>, List<Number> or List<Object>, and all of them accept an Integer, so add(10) is safe. Reading only gives Object, because the exact element type is unknown ("consumer super").',
        topicTag: 'Generics', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q06', type: 'single',
        prompt: 'Thread 1 holds lock A and waits for lock B, while Thread 2 holds lock B and waits for lock A. What is the standard way to prevent this?',
        options: [
          'Mark both lock objects as volatile',
          'Call Thread.sleep() before taking each lock',
          'Make every thread take the locks in the same fixed order',
          'Raise the priority of one of the threads',
        ],
        correct: [2],
        explanation: 'This is a deadlock caused by a circular wait. If every thread always takes A before B, the cycle cannot form. tryLock with a timeout is another common fix.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q07', type: 'single',
        prompt: 'Which rule applies to calling obj.wait() and obj.notify()?',
        options: [
          'They can be called from anywhere, like Thread.sleep()',
          'They must be called inside a static method',
          'They only work on Thread objects',
          'The calling thread must hold obj\'s monitor (be inside synchronized (obj)), otherwise IllegalMonitorStateException is thrown',
        ],
        correct: [3],
        explanation: 'wait and notify are tied to an object\'s monitor lock, so you must own that lock. wait() releases it while waiting and takes it back before returning.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q08', type: 'single',
        prompt: 'Why use an ExecutorService (a thread pool) instead of calling new Thread(task).start() for every task?',
        options: [
          'It reuses a limited number of threads, queues extra tasks and gives back Futures, avoiding the cost of creating many threads',
          'Tasks submitted to an executor can never throw exceptions',
          'It runs all tasks on the main thread, so no synchronization is needed',
          'It makes every task finish in the order it was submitted',
        ],
        correct: [0],
        explanation: 'Creating a thread is expensive and too many threads waste memory. A pool keeps a fixed set of worker threads busy and lets you get results through Future.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q09', type: 'single',
        prompt: 'When does an object become eligible for garbage collection?',
        options: [
          'As soon as System.gc() is called',
          'When the method that created it returns, in every case',
          'Immediately after one reference to it is set to null',
          'When no live thread can reach it through any chain of references from the GC roots',
        ],
        correct: [3],
        explanation: 'The GC only collects unreachable objects. Setting one reference to null does not help if another reference still points to it, and System.gc() is only a hint.',
        topicTag: 'Memory & GC', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q10', type: 'single',
        prompt: 'Since Java 7, where is the String pool (interned strings) stored?',
        options: ['In PermGen', 'In the main heap', 'On each thread\'s stack', 'In the CPU cache'],
        correct: [1],
        explanation: 'Java 7 moved the String pool out of the small, fixed-size PermGen into the heap, so unused interned strings can be garbage collected. PermGen itself was replaced by Metaspace in Java 8.',
        topicTag: 'Memory & GC', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q11', type: 'single',
        prompt: 'final List<String> list = new ArrayList<>(); followed by list.add("x"); What is true?',
        options: [
          'Compilation error: a final list cannot be changed',
          'It compiles, but add() throws UnsupportedOperationException',
          'It works: final only stops list from pointing to another object; the list itself can still change',
          'final makes the list thread-safe',
        ],
        correct: [2],
        explanation: 'final on a reference means you cannot reassign it. The object it points to is still mutable. For a list that cannot change, use List.of or Collections.unmodifiableList.',
        topicTag: 'static & final', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q12', type: 'single',
        prompt: 'What is the difference between opt.orElse(createDefault()) and opt.orElseGet(() -> createDefault())?',
        options: [
          'There is no difference in behaviour',
          'orElse calls createDefault() even when the Optional has a value; orElseGet calls it only when the Optional is empty',
          'orElseGet always calls createDefault(); orElse calls it only when empty',
          'orElse throws an exception when the Optional is empty',
        ],
        correct: [1],
        explanation: 'Arguments in Java are evaluated before the call, so orElse(createDefault()) always runs createDefault(). orElseGet takes a Supplier and only calls it when needed, which matters when the default is expensive.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q13', type: 'multi',
        prompt: 'Which rules must a correct equals() implementation follow? (Select all that apply.)',
        options: [
          'Reflexive: x.equals(x) is true',
          'x.equals(null) must throw NullPointerException',
          'Symmetric: if x.equals(y) is true, then y.equals(x) is true',
          'Any two objects with the same hashCode() must be equal',
        ],
        correct: [0, 2],
        explanation: 'equals must be reflexive, symmetric, transitive and consistent, and x.equals(null) must return false. Equal hash codes do not imply equality, because collisions are allowed.',
        topicTag: 'equals & hashCode', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q14', type: 'multi',
        prompt: 'Which of these are terminal stream operations? (Select all that apply.)',
        options: ['map()', 'collect()', 'sorted()', 'reduce()'],
        correct: [1, 3],
        explanation: 'collect and reduce produce a final result and start the pipeline running. map and sorted are intermediate operations that return another stream.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q15', type: 'multi',
        prompt: 'Which statements about synchronized are true? (Select all that apply.)',
        options: [
          'A synchronized instance method locks on this',
          'A static synchronized method locks on the Class object',
          'Two threads can run two different synchronized instance methods of the same object at the same time',
          'The lock is reentrant: a thread that holds it can call another synchronized method on the same object',
        ],
        correct: [0, 1, 3],
        explanation: 'Instance methods share the lock of this, so two of them on the same object cannot run together. Static ones lock the Class object, and Java monitors are reentrant, so a thread does not block on a lock it already holds.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t4-q16', type: 'multi',
        prompt: 'class Parent { void read() throws IOException {} } — which declarations of read() in a subclass of Parent compile as valid overrides? (Select all that apply.)',
        options: [
          'void read() throws Exception',
          'void read()',
          'void read() throws FileNotFoundException',
          'void read() throws IOException, SQLException',
        ],
        correct: [1, 2],
        explanation: 'An overriding method may throw fewer or narrower checked exceptions than the parent, never broader or new ones. FileNotFoundException is a subclass of IOException, but Exception is broader and SQLException is a new checked exception.',
        topicTag: 'Exceptions', topicSlug: 'oops-exceptions-generics', difficulty: 'hard',
      },
      {
        id: 'java-t4-q17', type: 'output',
        prompt: 'What does this program print?',
        code: `class A {
  static { System.out.print("S "); }
  { System.out.print("I "); }
  A() { System.out.print("C "); }
}
public class Main {
  public static void main(String[] args) {
    new A();
    new A();
  }
}`,
        lang: 'java',
        options: ['S I C S I C', 'I S C I C', 'S C I C I', 'S I C I C'],
        correct: [3],
        explanation: 'The static block runs once, when class A is first initialised. For each new object, the instance initializer block runs before the constructor body, so you get I C twice.',
        topicTag: 'static & final', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t4-q18', type: 'output',
        prompt: 'What does this program print?',
        code: `public class Main {
  static void print(Object o) { System.out.println("Object"); }
  static void print(String s) { System.out.println("String"); }
  public static void main(String[] args) {
    print(null);
  }
}`,
        lang: 'java',
        options: ['String', 'Object', 'Compilation error: ambiguous call', 'Throws NullPointerException'],
        correct: [0],
        explanation: 'null fits both methods, so the compiler picks the most specific one. String is a subclass of Object, so print(String) wins. It would be ambiguous only if the two types were unrelated, like String and Integer.',
        topicTag: 'Output puzzles', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'java-t4-q19', type: 'output',
        prompt: 'What does this program print?',
        code: `class Parent {
  static String who() { return "Parent-static"; }
  String name() { return "Parent"; }
}
class Child extends Parent {
  static String who() { return "Child-static"; }
  String name() { return "Child"; }
}
public class Main {
  public static void main(String[] args) {
    Parent p = new Child();
    System.out.println(p.who() + " " + p.name());
  }
}`,
        lang: 'java',
        options: ['Child-static Child', 'Parent-static Child', 'Parent-static Parent', 'Compilation error'],
        correct: [1],
        explanation: 'Static methods are hidden, not overridden, so p.who() is chosen by the declared type Parent at compile time. name() is an instance method, so it is overridden and the Child version runs.',
        topicTag: 'OOP in Java', topicSlug: 'oops-polymorphism', difficulty: 'hard',
      },
      {
        id: 'java-t4-q20', type: 'output',
        prompt: 'What does this program print?',
        code: `public class Main {
  static int f() {
    int x = 10;
    try { return x; }
    finally { x = 20; }
  }
  static int g() {
    try { return 1; }
    finally { return 2; }
  }
  public static void main(String[] args) {
    System.out.println(f() + " " + g());
  }
}`,
        lang: 'java',
        options: ['20 2', '10 1', '10 2', '20 1'],
        correct: [2],
        explanation: 'In f(), the value 10 is saved when return x runs; changing x in finally does not change that saved value. In g(), a return inside finally replaces the earlier return, so it gives 2.',
        topicTag: 'Exceptions', topicSlug: null, difficulty: 'hard',
      },
    ],
  },
  // ------------------------------------------------------------------ Test 5
  {
    number: 5, title: 'Full Mock OA (company style)', level: 'Full mock OA', durationMin: 40, passPercent: 60,
    questions: [
      {
        id: 'java-t5-q01', type: 'single',
        prompt: 'What makes Java "write once, run anywhere"?',
        options: [
          'Java source code is interpreted directly by every operating system',
          'The compiled bytecode runs on any machine that has a JVM for that platform',
          'javac produces a separate native binary for every operating system',
          'Java programs only use features that all CPUs share',
        ],
        correct: [1],
        explanation: 'The same .class files run unchanged on Windows, Linux or macOS. Each platform has its own JVM that understands the common bytecode format.',
        topicTag: 'JVM basics', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q02', type: 'single',
        prompt: 'Which of these declarations fails to compile?',
        options: ['int x = 10;', 'long n = 100;', 'double d = 5;', 'float f = 3.14;'],
        correct: [3],
        explanation: 'A decimal literal like 3.14 is a double, and turning a double into a float is a narrowing conversion that needs a cast or the f suffix (3.14f). The other lines are fine or use automatic widening.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q03', type: 'single',
        prompt: 'String[] names = new String[3]; What is stored in names[0] right after this line?',
        options: ['null', 'An empty string ""', 'The text "null"', 'Nothing; reading it is a compilation error'],
        correct: [0],
        explanation: 'A new array is filled with default values. For any object type, including String, the default is null, so calling names[0].length() would throw a NullPointerException.',
        topicTag: 'Arrays', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q04', type: 'single',
        prompt: 'What happens if you write a class without any constructor?',
        options: [
          'The class cannot be instantiated',
          'Compilation error: every class needs a constructor',
          'The compiler adds a default no-argument constructor',
          'Objects are created with all fields set to random values',
        ],
        correct: [2],
        explanation: 'If you declare no constructor, the compiler adds a public no-argument one that calls super(). As soon as you write any constructor yourself, this default one is no longer added.',
        topicTag: 'OOP in Java', topicSlug: 'oops-constructors', difficulty: 'easy',
      },
      {
        id: 'java-t5-q05', type: 'single',
        prompt: 'Which method checks if two strings have the same text while ignoring upper and lower case?',
        options: ['equalsIgnoreCase()', 'compareTo()', 'matches()', '=='],
        correct: [0],
        explanation: '"Java".equalsIgnoreCase("JAVA") returns true. compareTo is case-sensitive and returns a number, and == compares references.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q06', type: 'single',
        prompt: 'Which Map is the simplest base for an LRU (least recently used) cache?',
        options: [
          'TreeMap, because it keeps keys sorted',
          'HashMap, because it is the fastest',
          'Hashtable, because it is synchronized',
          'LinkedHashMap created with accessOrder = true, overriding removeEldestEntry()',
        ],
        correct: [3],
        explanation: 'With access order on, LinkedHashMap moves each entry to the end when it is read. removeEldestEntry can then drop the least recently used entry once the size limit is passed.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t5-q07', type: 'single',
        prompt: 'How does HashSet store its elements internally?',
        options: [
          'As keys in an internal HashMap, each mapped to the same dummy value',
          'In a sorted array',
          'In a red-black tree only',
          'In a plain linked list that is searched from the start',
        ],
        correct: [0],
        explanation: 'HashSet wraps a HashMap: add(e) is map.put(e, PRESENT). That is why it relies on hashCode() and equals() and allows one null element.',
        topicTag: 'HashMap internals', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q08', type: 'single',
        prompt: 'You want a custom InsufficientFundsException that callers are forced to catch or declare. What should it extend?',
        options: ['RuntimeException', 'Error', 'Exception', 'Throwable directly, never Exception'],
        correct: [2],
        explanation: 'Extending Exception (but not RuntimeException) makes it a checked exception, so the compiler forces callers to handle it. Extending RuntimeException would make it unchecked, and Error is for serious JVM problems.',
        topicTag: 'Exceptions', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'java-t5-q09', type: 'single',
        prompt: 'Why does List<Object> list = new ArrayList<String>(); not compile?',
        options: [
          'Because String is a final class',
          'Because generics are invariant: List<String> is not a subtype of List<Object>, even though String is an Object',
          'Because ArrayList cannot be assigned to a List variable',
          'It does compile',
        ],
        correct: [1],
        explanation: 'If it were allowed, you could add an Integer through the List<Object> reference into a list of Strings. Use List<? extends Object> or List<?> when you need a read-only view.',
        topicTag: 'Generics', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q10', type: 'single',
        prompt: 'Used as a Function<String, Integer>, which lambda means the same as the method reference String::length?',
        options: ['() -> length()', 's -> String.length(s)', 's -> s.length()', '(s, t) -> s.length()'],
        correct: [2],
        explanation: 'String::length refers to an instance method, so the first argument of the function becomes the object it is called on. That is exactly s -> s.length().',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q11', type: 'single',
        prompt: 'What is a key difference between Thread.sleep(1000) and obj.wait(1000)?',
        options: [
          'sleep() releases every lock the thread holds; wait() keeps them',
          'sleep() can only be called inside synchronized code',
          'There is no difference; wait() is the old name for sleep()',
          'sleep() pauses without releasing any lock; wait() releases obj\'s lock until it is notified or the time runs out',
        ],
        correct: [3],
        explanation: 'A sleeping thread keeps holding its locks, which can block others. wait() gives up the monitor of obj so another thread can enter and call notify().',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q12', type: 'single',
        prompt: 'A recursive method has no base case and keeps calling itself. How does the program most likely end?',
        options: [
          'With OutOfMemoryError: Java heap space',
          'It runs forever',
          'With StackOverflowError',
          'With NullPointerException',
        ],
        correct: [2],
        explanation: 'Every call adds a frame to the thread\'s stack, which has a limited size. When it fills up, the JVM throws StackOverflowError; heap errors come from creating too many objects.',
        topicTag: 'Memory & GC', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q13', type: 'single',
        prompt: 'A class overrides hashCode() to always return 42. What is the effect when its objects are used as HashMap keys?',
        options: [
          'It still works correctly, but every key lands in the same bucket, so lookups become much slower',
          'Compilation error: hashCode() must depend on fields',
          'HashMap rejects the keys with an exception',
          'Only the first key can be stored',
        ],
        correct: [0],
        explanation: 'A constant hash code does not break the contract, so get() and put() still give correct results using equals(). But all entries collide in one bucket, turning O(1) lookups into a list or tree search.',
        topicTag: 'equals & hashCode', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t5-q14', type: 'single',
        prompt: 'Which is a thread-safe and lazy way to write a Singleton in Java?',
        options: [
          'A public constructor and a public static field holding the instance',
          'A getInstance() that checks if (instance == null) with no synchronization',
          'Creating a new object every time getInstance() is called',
          'A private static nested Holder class that creates the instance; the JVM initialises it only on the first getInstance() call',
        ],
        correct: [3],
        explanation: 'Class initialisation in the JVM is lazy and thread-safe, so the holder idiom needs no locks. An unsynchronized null check can create two instances when two threads race.',
        topicTag: 'OOP in Java', topicSlug: 'oops-design-patterns', difficulty: 'hard',
      },
      {
        id: 'java-t5-q15', type: 'single',
        prompt: 'What does the JIT (Just-In-Time) compiler inside the JVM do?',
        options: [
          'It converts .java files into .class files',
          'It compiles frequently run (hot) bytecode into native machine code at runtime to make it faster',
          'It frees memory that is no longer used',
          'It checks the code for syntax errors before the program starts',
        ],
        correct: [1],
        explanation: 'The JVM starts by interpreting bytecode and profiles it. Methods that run often are compiled to native code by the JIT, which is why Java programs speed up after warming up.',
        topicTag: 'JVM basics', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q16', type: 'multi',
        prompt: 'Which Map implementations give a predictable iteration order? (Select all that apply.)',
        options: [
          'HashMap, always in insertion order',
          'TreeMap, sorted by key',
          'LinkedHashMap, in insertion order by default',
          'Hashtable, sorted by key',
        ],
        correct: [1, 2],
        explanation: 'TreeMap keeps keys sorted by their natural order or a Comparator, and LinkedHashMap keeps a linked list of entries in insertion order. HashMap and Hashtable make no promise about order.',
        topicTag: 'Collections', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q17', type: 'multi',
        prompt: 'Which statements about wrapper classes are true? (Select all that apply.)',
        options: [
          'Wrapper objects like Integer are immutable',
          'Unboxing a null Integer into an int throws NullPointerException',
          'An int and an Integer use the same amount of memory',
          'An ArrayList can hold Integer objects but not raw int values',
        ],
        correct: [0, 1, 3],
        explanation: 'Wrappers cannot change their value, and unboxing null has no int to produce, so it throws. Collections only hold objects, and an Integer object costs more memory than a 4-byte int.',
        topicTag: 'Data types', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q18', type: 'multi',
        prompt: 'Which statements about abstract classes are true? (Select all that apply.)',
        options: [
          'They can have constructors',
          'They must contain at least one abstract method',
          'They cannot be instantiated directly with new',
          'They can have instance fields',
        ],
        correct: [0, 2, 3],
        explanation: 'An abstract class can hold state and constructors that subclasses call through super(). It cannot be created with new, and it is allowed to have zero abstract methods.',
        topicTag: 'OOP in Java', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'java-t5-q19', type: 'multi',
        prompt: 'Many threads increase a shared counter. Which choices keep the count correct? (Select all that apply.)',
        options: [
          'A volatile int field updated with count++',
          'An AtomicInteger updated with incrementAndGet()',
          'A plain static int field updated with count++',
          'An int field updated only inside a synchronized method',
        ],
        correct: [1, 3],
        explanation: 'count++ is a read, add and write, so two threads can overwrite each other\'s update, even with volatile. AtomicInteger uses an atomic compare-and-set, and synchronized lets only one thread update at a time.',
        topicTag: 'Multithreading', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q20', type: 'multi',
        prompt: 'Which of these expressions evaluate to true? (Select all that apply.)',
        options: [
          '"java" == "java"',
          '"ja" + "va" == "java"',
          'new String("java") == "java"',
          'new String("java").intern() == "java"',
        ],
        correct: [0, 1, 3],
        explanation: 'Identical literals share one pooled object, and "ja" + "va" is a compile-time constant that is also pooled. new String creates a fresh object, but intern() returns the pooled copy.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t5-q21', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int x = 0;
if (x != 0 && 10 / x > 1) {
  System.out.println("A");
} else {
  System.out.println("B");
}`,
        lang: 'java',
        options: ['A', 'Throws ArithmeticException', 'B', 'Compilation error'],
        correct: [2],
        explanation: '&& is short-circuit: x != 0 is false, so 10 / x is never evaluated and no division by zero happens. With a single & both sides would run and it would throw.',
        topicTag: 'Output puzzles', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q22', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `int[] a = {1, 2, 3};
int[] b = a;
b[0] = 9;
System.out.println(a[0] + " " + (a == b));`,
        lang: 'java',
        options: ['1 false', '9 true', '1 true', '9 false'],
        correct: [1],
        explanation: 'Arrays are objects, so b = a copies the reference, not the elements. Both variables point to the same array, so the change is visible through a and a == b is true.',
        topicTag: 'Arrays', topicSlug: null, difficulty: 'easy',
      },
      {
        id: 'java-t5-q23', type: 'output',
        prompt: 'Inside main, what does this code print?',
        code: `String s = "Hi";
s.concat(" there");
StringBuilder sb = new StringBuilder("Hi");
sb.append(" there");
System.out.println(s + " | " + sb);`,
        lang: 'java',
        options: ['Hi | Hi there', 'Hi there | Hi there', 'Hi | Hi', 'Hi there | Hi'],
        correct: [0],
        explanation: 'concat returns a new String, which is ignored here, so s is still "Hi". StringBuilder is mutable, so append changes sb itself.',
        topicTag: 'Strings', topicSlug: null, difficulty: 'medium',
      },
      {
        id: 'java-t5-q24', type: 'output',
        prompt: 'Inside main (imports omitted), what does this code print?',
        code: `Stream.of("a", "b", "c")
    .filter(s -> { System.out.print("F" + s + " "); return true; })
    .map(s -> { System.out.print("M" + s + " "); return s; })
    .findFirst();`,
        lang: 'java',
        options: ['Fa Fb Fc Ma', 'Fa Fb Fc Ma Mb Mc', 'Nothing is printed', 'Fa Ma'],
        correct: [3],
        explanation: 'Streams process one element at a time through the whole pipeline. "a" passes filter and map, findFirst has its answer and short-circuits, so "b" and "c" are never touched.',
        topicTag: 'Java 8 & streams', topicSlug: null, difficulty: 'hard',
      },
      {
        id: 'java-t5-q25', type: 'output',
        prompt: 'What does this program print?',
        code: `public class Main {
  static void f(long x) { System.out.println("long"); }
  static void f(Integer x) { System.out.println("Integer"); }
  static void f(Object x) { System.out.println("Object"); }
  public static void main(String[] args) {
    f(5);
  }
}`,
        lang: 'java',
        options: ['Integer', 'long', 'Object', 'Compilation error: ambiguous call'],
        correct: [1],
        explanation: 'The compiler first looks for a match without boxing. Widening int to long works in that first phase, so f(long) is chosen before boxing to Integer or Object is even considered.',
        topicTag: 'Output puzzles', topicSlug: 'oops-polymorphism', difficulty: 'hard',
      },
    ],
  },
];
