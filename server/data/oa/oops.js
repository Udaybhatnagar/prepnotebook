// OOPs OA question bank. Validate with: npm run oa:validate
// Language-neutral OOP concepts and design; Java-language specifics live in java.js.
// Output snippets use Java and were traced by hand against the JLS (Java 17/21).
export default [
  // ------------------------------------------------------------------ Test 1
  {
    number: 1, title: 'OOPs Basics', level: 'Beginner', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'oops-t1-q01', type: 'single',
        prompt: 'Which statement best describes the difference between a class and an object?',
        options: [
          'A class is a blueprint that defines fields and methods; an object is a real instance made from it with its own values',
          'An object is a blueprint; a class is a real instance created from it',
          'A class and an object are the same thing with two names',
          'A class holds only methods, and an object holds only data',
        ],
        correct: [0],
        explanation: 'The class is the design, like a car drawing. Each object is one actual car built from it, with its own colour and number plate stored in memory.',
        topicTag: 'Classes & objects', topicSlug: 'oops-class-object', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q02', type: 'single',
        prompt: 'Inside an instance method or constructor, what does the keyword this refer to?',
        options: [
          'The parent class of the current class',
          'The class itself, shared by all objects',
          'The current object on which the method was called',
          'The most recently created object of the class',
        ],
        correct: [2],
        explanation: 'this points to the object that is running the code right now. A common use is this.name = name, which separates the field from a parameter with the same name.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q03', type: 'single',
        prompt: 'Which description best matches encapsulation?',
        options: [
          'Creating a new class from an existing class',
          'Keeping data private and letting it change only through methods that check the rules',
          'Giving one method name many different behaviours',
          'Splitting a program into many small files',
        ],
        correct: [1],
        explanation: 'Encapsulation bundles data with the methods that work on it and blocks direct access. Like an ATM, you use buttons and the machine checks the rules; you never touch the cash box.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q04', type: 'single',
        prompt: 'You drive a car with a steering wheel and pedals without knowing how fuel injection works inside the engine. Which OOP idea does this show?',
        options: ['Inheritance', 'Polymorphism', 'Composition', 'Abstraction'],
        correct: [3],
        explanation: 'Abstraction shows only what you need (what the car does) and hides how it works inside. The driver uses a simple interface while the complex details stay hidden.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q05', type: 'single',
        prompt: 'What does inheritance mainly give you?',
        options: [
          'A child class reuses the fields and methods of a parent class and can add its own (an "is-a" link)',
          'A way to hide all fields of a class from other classes',
          'A way to create exactly one object of a class',
          'Faster programs because inherited methods skip the method call',
        ],
        correct: [0],
        explanation: 'Inheritance models an "is-a" relationship, like Bike is a Vehicle. The child gets the parent\'s code for free and can extend it with new behaviour.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q06', type: 'single',
        prompt: 'What does polymorphism mean in OOP?',
        options: [
          'A class can have many fields of different types',
          'A program can create many objects from one class',
          'The same method call behaves differently depending on the object or arguments',
          'A child class can have many parent classes',
        ],
        correct: [2],
        explanation: 'Polymorphism means "one name, many forms". For example, calling sound() on a Dog gives "Woof" and on a Cat gives "Meow", even through the same Animal type.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q07', type: 'single',
        prompt: 'What is the main job of a constructor?',
        options: [
          'To delete the object when it is no longer needed',
          'To give a new object a valid starting state as soon as it is created',
          'To return a value of the class type to the caller',
          'To copy the class into memory before the program starts',
        ],
        correct: [1],
        explanation: 'A constructor runs automatically when an object is created and sets its starting values. It has the same name as the class and no return type.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q08', type: 'single',
        prompt: 'A Teacher teaches many Students. Neither owns the other, and both exist on their own. What is this relationship called?',
        options: ['Composition', 'Inheritance', 'Association', 'Encapsulation'],
        correct: [2],
        explanation: 'Association is a general "uses" or "knows" link between independent objects. There is no ownership, so it is neither aggregation nor composition.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q09', type: 'single',
        prompt: 'In OOP design, what is an interface?',
        options: [
          'A class that stores shared data for all objects',
          'The screen a user sees in an application',
          'A class with only private methods',
          'A contract that lists methods a class promises to provide, without saying how',
        ],
        correct: [3],
        explanation: 'An interface defines what must be done, such as pay(amount). Each implementing class, like UpiPayment or CardPayment, decides how to do it.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q10', type: 'multi',
        prompt: 'Which of these are among the four pillars of OOP? (Select all that apply.)',
        options: ['Encapsulation', 'Recursion', 'Polymorphism', 'Abstraction'],
        correct: [0, 2, 3],
        explanation: 'The four pillars are encapsulation, abstraction, inheritance and polymorphism. Recursion is a general programming technique, not an OOP pillar.',
        topicTag: 'Classes & objects', topicSlug: 'oops-class-object', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q11', type: 'multi',
        prompt: 'Which of these are real benefits of object-oriented programming? (Select all that apply.)',
        options: [
          'Programs always run faster than procedural code',
          'Code reuse through inheritance and composition',
          'Safer data, because encapsulation controls how it changes',
          'Real-world things can be modelled naturally as objects',
        ],
        correct: [1, 2, 3],
        explanation: 'OOP helps with reuse, safety and modelling the problem clearly. It does not make code automatically faster; speed depends on the algorithm and the runtime.',
        topicTag: 'Classes & objects', topicSlug: 'oops-class-object', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q12', type: 'multi',
        prompt: 'Which pairs are true "is-a" relationships that suit inheritance? (Select all that apply.)',
        options: [
          'Dog and Animal',
          'Car and Engine',
          'SavingsAccount and Account',
          'Library and Book',
        ],
        correct: [0, 2],
        explanation: 'A Dog is an Animal and a SavingsAccount is an Account, so inheritance fits. A Car has an Engine and a Library has Books, which are "has-a" links better shown with composition or aggregation.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q13', type: 'output',
        prompt: 'What does this program print?',
        code: `class Counter {
  int count;
  void inc() { count++; }
}
public class Main {
  public static void main(String[] args) {
    Counter a = new Counter();
    Counter b = new Counter();
    a.inc(); a.inc(); b.inc();
    System.out.println(a.count + " " + b.count);
  }
}`,
        lang: 'java',
        options: ['3 3', '1 2', '2 1', '2 2'],
        correct: [2],
        explanation: 'count is an instance field, so each object has its own copy starting at 0. a is increased twice and b once, giving 2 and 1.',
        topicTag: 'Classes & objects', topicSlug: 'oops-class-object', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q14', type: 'output',
        prompt: 'What does this program print?',
        code: `class Animal { String sound() { return "..."; } }
class Dog extends Animal { String sound() { return "Woof"; } }
class Cat extends Animal { String sound() { return "Meow"; } }
public class Main {
  public static void main(String[] args) {
    Animal[] pets = { new Dog(), new Cat(), new Animal() };
    for (Animal p : pets) System.out.print(p.sound() + " ");
  }
}`,
        lang: 'java',
        options: ['... ... ...', 'Woof Meow ...', 'Woof Woof Woof', 'Compilation error: an Animal array cannot hold a Dog'],
        correct: [1],
        explanation: 'An Animal reference can point to any subclass object. At runtime each call runs the sound() of the actual object, so you get Woof, Meow and then the Animal default.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'easy',
      },
      {
        id: 'oops-t1-q15', type: 'output',
        prompt: 'What does this program print?',
        code: `class Vehicle {
  Vehicle() { System.out.print("Vehicle "); }
}
class Car extends Vehicle {
  Car() { System.out.print("Car "); }
}
public class Main {
  public static void main(String[] args) {
    new Car();
  }
}`,
        lang: 'java',
        options: ['Car Vehicle', 'Car', 'Vehicle', 'Vehicle Car'],
        correct: [3],
        explanation: 'Every child constructor first calls the parent constructor (an automatic super()). So the Vehicle part is built first, then the Car part.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 2
  {
    number: 2, title: 'Pillars in Practice', level: 'Beginner–Intermediate', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'oops-t2-q01', type: 'single',
        prompt: 'What is a copy constructor?',
        options: [
          'A constructor that creates a new object by copying the field values of another object of the same class',
          'A constructor that the compiler copies into every subclass',
          'A constructor that returns the same object every time',
          'A second constructor with exactly the same parameters as the first',
        ],
        correct: [0],
        explanation: 'A copy constructor takes an existing object, like Point(Point other), and builds a new one with the same values. C++ has it built in; in Java you write it yourself.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q02', type: 'single',
        prompt: 'Can a constructor be private, and why would you do that?',
        options: [
          'No, constructors must always be public',
          'Yes, but then the class can never be used at all',
          'Yes, to stop other classes from creating objects directly, as in a Singleton or a utility class',
          'Yes, but only in abstract classes',
        ],
        correct: [2],
        explanation: 'A private constructor means only the class itself can create objects. Singleton uses this to control the single instance, and utility classes use it to block object creation entirely.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q03', type: 'single',
        prompt: 'Which statement correctly separates encapsulation from abstraction?',
        options: [
          'Encapsulation hides complexity; abstraction hides data',
          'Encapsulation hides the data and controls who can change it; abstraction hides how something works and shows only what it does',
          'They are the same idea; both mean using private fields',
          'Encapsulation is only for interfaces; abstraction is only for classes',
        ],
        correct: [1],
        explanation: 'Encapsulation protects state, such as a private balance changed only through deposit(). Abstraction is a design-level idea: callers see pay(amount) and do not care how it is done.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q04', type: 'single',
        prompt: 'Which access level makes a member visible to its own class and its subclasses, but is meant to keep it away from unrelated outside code?',
        options: ['private', 'public', 'static', 'protected'],
        correct: [3],
        explanation: 'protected opens a member to subclasses so they can build on it. private allows only the class itself, and public allows everyone.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q05', type: 'single',
        prompt: 'Class C extends B, and class B extends A. What type of inheritance is this?',
        options: ['Multilevel', 'Multiple', 'Hierarchical', 'Hybrid'],
        correct: [0],
        explanation: 'A chain of parent to child to grandchild is multilevel inheritance. Multiple means one class with two parents; hierarchical means many children of one parent.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q06', type: 'single',
        prompt: 'Classes B and C both inherit from A and both override greet(). Class D inherits from both B and C. What goes wrong when you call greet() on a D object?',
        options: [
          'Nothing; A\'s version always runs',
          'It is unclear whether B\'s or C\'s greet() should run; this is the diamond problem',
          'D gets two separate objects, one of B and one of C',
          'greet() runs twice, once from B and once from C',
        ],
        correct: [1],
        explanation: 'With two parents offering different versions of the same method, the child has an ambiguous choice. Languages solve it differently: C++ uses virtual inheritance and explicit qualification, and Java allows multiple inheritance only of interfaces.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q07', type: 'single',
        prompt: 'A Department has Professors, but the professors still exist and can join another department if this one closes. What is this relationship?',
        options: ['Composition', 'Inheritance', 'Aggregation', 'Dependency inversion'],
        correct: [2],
        explanation: 'Aggregation is a weak "has-a": the parts can live without the whole. In composition, the parts would be destroyed together with the whole.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q08', type: 'single',
        prompt: 'Shape s = new Circle(); s.draw(); Circle overrides draw() from Shape. Which draw() runs, and why?',
        options: [
          'Shape\'s draw(), because the variable is declared as Shape',
          'Both versions run, Shape\'s first',
          'Neither; the code does not compile without a cast',
          'Circle\'s draw(), because overridden methods are chosen at runtime by the actual object',
        ],
        correct: [3],
        explanation: 'This is dynamic dispatch, or runtime polymorphism. The declared type decides which methods you may call, but the actual object decides which overridden version runs.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q09', type: 'single',
        prompt: 'A Scanner device must be both Printable and Faxable, two unrelated capabilities. How should Printable and Faxable be modelled?',
        options: [
          'As interfaces, because a class can implement many interfaces',
          'As abstract classes, because a class can extend many abstract classes',
          'As one big Device class that holds every possible method',
          'As private nested classes inside Scanner',
        ],
        correct: [0],
        explanation: 'Interfaces describe capabilities, and a class can implement as many as it needs. Most languages, like Java and C#, let a class extend only one class.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q10', type: 'multi',
        prompt: 'Which of these are real benefits of encapsulation? (Select all that apply.)',
        options: [
          'Invalid values can be rejected inside the methods that change the data',
          'Objects use less memory because private fields are smaller',
          'The internal storage can change without breaking code that uses the class',
          'Subclasses automatically get access to every private field',
        ],
        correct: [0, 2],
        explanation: 'Because all changes go through methods, rules like "balance can never be negative" always hold. Callers depend only on the methods, so the inside can change freely. Access level does not change memory use.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'easy',
      },
      {
        id: 'oops-t2-q11', type: 'multi',
        prompt: 'Which of these are best described as composition, where the part cannot exist without the whole? (Select all that apply.)',
        options: [
          'A House and its Rooms',
          'A Playlist and its Songs',
          'An Order and its OrderLines',
          'A Cricket team and its Players',
        ],
        correct: [0, 2],
        explanation: 'Rooms and order lines make no sense without their house or order, so their lifecycle is tied to the whole. Songs and players exist on their own, so those are aggregation.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q12', type: 'multi',
        prompt: 'Which statements about overloading and overriding are true? (Select all that apply.)',
        options: [
          'Overloading is resolved at compile time',
          'Overriding needs a parent–child (inheritance) relationship',
          'Overloaded methods must have exactly the same parameter list',
          'An overriding method can change the parameter list as long as the name matches',
        ],
        correct: [0, 1],
        explanation: 'Overloading uses the same name with different parameters, picked by the compiler. Overriding keeps the same signature in a subclass and is picked at runtime; changing the parameters would make it an overload instead.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q13', type: 'output',
        prompt: 'What does this program print?',
        code: `class Pizza {
  String size; int slices;
  Pizza() { this("Medium"); System.out.print("A "); }
  Pizza(String s) { this(s, 8); System.out.print("B "); }
  Pizza(String s, int n) { size = s; slices = n; System.out.print("C "); }
}
public class Main {
  public static void main(String[] args) {
    Pizza p = new Pizza();
    System.out.print(p.size + " " + p.slices);
  }
}`,
        lang: 'java',
        options: ['A B C Medium 8', 'C B A null 0', 'C B A Medium 8', 'A Medium 8'],
        correct: [2],
        explanation: 'this(...) must be the first line, so each constructor hands over to the next before printing. The two-argument constructor finishes first (C), then B, then A, and the fields hold Medium and 8.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q14', type: 'output',
        prompt: 'What does this program print?',
        code: `class Parent {
  String name = "Parent";
  String getName() { return name; }
}
class Child extends Parent {
  String name = "Child";
  String getName() { return name; }
}
public class Main {
  public static void main(String[] args) {
    Parent p = new Child();
    System.out.println(p.name + " " + p.getName());
  }
}`,
        lang: 'java',
        options: ['Child Child', 'Parent Child', 'Parent Parent', 'Child Parent'],
        correct: [1],
        explanation: 'Fields are not polymorphic: p.name uses the declared type Parent, so it reads Parent\'s field. Methods are overridden, so p.getName() runs Child\'s version, which reads Child\'s field.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t2-q15', type: 'output',
        prompt: 'What does this program print?',
        code: `class Account {
  private int balance;
  void deposit(int amt) { if (amt > 0) balance += amt; }
  void withdraw(int amt) { if (amt <= balance) balance -= amt; }
  int getBalance() { return balance; }
}
public class Main {
  public static void main(String[] args) {
    Account a = new Account();
    a.deposit(100); a.deposit(-50); a.withdraw(30); a.withdraw(200);
    System.out.println(a.getBalance());
  }
}`,
        lang: 'java',
        options: ['-180', '20', '-130', '70'],
        correct: [3],
        explanation: 'The methods guard the private balance. The deposit of -50 is ignored, 30 is withdrawn (100 - 30 = 70), and the 200 withdrawal is refused because it is more than the balance.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 3
  {
    number: 3, title: 'Intermediate OOPs and Design', level: 'Intermediate', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'oops-t3-q01', type: 'single',
        prompt: 'A calculateDiscount() method has a long if-else that grows every time a new customer type is added. Which SOLID principle does this break, and what is the usual fix?',
        options: [
          'Liskov substitution; make every customer type extend the same class',
          'Open/closed; put each discount rule in its own class behind a common interface, so new types are added without editing old code',
          'Interface segregation; split the method into smaller methods',
          'Single responsibility; move the if-else into a static utility class',
        ],
        correct: [1],
        explanation: 'Open/closed means open for extension, closed for modification. With a Discount interface and one class per rule, adding a customer type means adding a class, not editing a tested method.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q02', type: 'single',
        prompt: 'An OrderService creates its own database object with new MySqlOrderRepository() inside its code. Which principle does this break?',
        options: [
          'Dependency inversion: high-level code should depend on an abstraction, such as an OrderRepository interface, passed in from outside',
          'Single responsibility: OrderService should also manage the database connection',
          'Liskov substitution: MySqlOrderRepository cannot replace OrderService',
          'Encapsulation: the repository should be a public field',
        ],
        correct: [0],
        explanation: 'Hard-wiring a concrete class ties business logic to MySQL and makes testing hard. Depending on an interface and injecting it through the constructor lets you swap in another database or a fake for tests.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q03', type: 'single',
        prompt: 'In a UML class diagram, a line from Order to OrderLine has a filled (black) diamond at the Order end. What does it mean?',
        options: [
          'Order inherits from OrderLine',
          'Aggregation: OrderLines can live without the Order',
          'Order depends on OrderLine only inside one method',
          'Composition: Order owns its OrderLines, and they are destroyed with it',
        ],
        correct: [3],
        explanation: 'A filled diamond marks composition, a strong "has-a" with a shared lifecycle. A hollow diamond marks aggregation, where the parts can exist independently.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q04', type: 'single',
        prompt: 'A parent class has a method Animal create(). A Dog class extends Animal. Which return type may a child class use when it overrides create()?',
        options: [
          'Only Animal, exactly the same type',
          'Any type, because the return type is not part of overriding',
          'Dog, because an overriding method may return a subtype (a covariant return type)',
          'Object, because a wider return type is always allowed',
        ],
        correct: [2],
        explanation: 'An overriding method may narrow the return type to a subtype, because a Dog is still an Animal for any caller. Widening it to Object or changing it to an unrelated type would break callers that expect an Animal.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q05', type: 'single',
        prompt: 'Why do developers write PaymentMethod p = new UpiPayment(); instead of UpiPayment p = new UpiPayment(); when the rest of the code only calls p.pay()?',
        options: [
          'It makes the object use less memory',
          'It allows the object to be created without a constructor',
          'It is required, or the code will not compile',
          'The code depends only on the interface, so the implementation can be swapped later without changing the callers',
        ],
        correct: [3],
        explanation: '"Program to an interface, not an implementation." Code written against PaymentMethod keeps working when you switch to CardPayment or WalletPayment.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q06', type: 'single',
        prompt: 'NotificationFactory.create(type) returns an EmailNotification, SmsNotification or PushNotification depending on the type string, and callers only see the Notification interface. Which pattern is this?',
        options: ['Factory', 'Observer', 'Adapter', 'Decorator'],
        correct: [0],
        explanation: 'A Factory hides the decision of which concrete class to create. Callers ask for a Notification and never use new on the concrete classes themselves.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'easy',
      },
      {
        id: 'oops-t3-q07', type: 'single',
        prompt: 'A navigation app lets users switch between car, bike and walking route algorithms at runtime. Each algorithm implements a RouteFinder interface, and the Navigator holds one RouteFinder. Which pattern is this?',
        options: ['Singleton', 'Builder', 'Strategy', 'Facade'],
        correct: [2],
        explanation: 'Strategy puts each interchangeable algorithm in its own class behind one interface. The Navigator can swap the algorithm at runtime without changing its own code.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q08', type: 'single',
        prompt: 'A method receives null for an argument that callers must never pass. Which kind of exception is the better design choice here?',
        options: [
          'A checked exception, so every caller is forced to catch it',
          'An unchecked exception, because passing null is a programming bug the caller should fix, not recover from',
          'No exception; silently return a default value',
          'An Error, because the JVM should stop',
        ],
        correct: [1],
        explanation: 'Unchecked exceptions such as IllegalArgumentException signal bugs in the calling code. Forcing every caller to catch a mistake they should never make just adds noise.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q09', type: 'single',
        prompt: 'Why create a base PaymentException with subclasses such as CardDeclinedException and InsufficientBalanceException?',
        options: [
          'Callers can catch all payment errors with one catch, or handle a specific case separately',
          'It makes exceptions faster to throw',
          'It is the only way to attach a message to an exception',
          'Subclass exceptions do not need to be caught',
        ],
        correct: [0],
        explanation: 'An exception hierarchy uses inheritance: catching the parent covers every child. Callers that care about one case, like a declined card, can catch just that subclass.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q10', type: 'single',
        prompt: 'A generic method is declared as <T extends Number> double average(List<T> values). What does the bound extends Number give you?',
        options: [
          'T can be any type, including String',
          'T must be exactly Number, not a subclass',
          'The method can only be called with primitive int values',
          'T can only be Number or a subclass, so the method can call Number methods such as doubleValue() on each value',
        ],
        correct: [3],
        explanation: 'A bounded type parameter limits which types are allowed. Because every T is a Number, the compiler lets you use Number\'s methods, and a call with List<String> is rejected at compile time.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q11', type: 'single',
        prompt: 'Why were default methods (methods with a body) added to interfaces in Java 8?',
        options: [
          'To let interfaces store instance fields',
          'To add new methods to an existing interface without breaking every class that already implements it',
          'To allow interfaces to be instantiated with new',
          'To replace abstract classes completely',
        ],
        correct: [1],
        explanation: 'Before default methods, adding a method to a widely used interface broke all its implementers. A default body gives them working behaviour they can still override.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q12', type: 'single',
        prompt: 'In a low-level design interview you are asked to "design a parking lot". What should you do first?',
        options: [
          'Start writing the ParkingLot class immediately',
          'Pick design patterns to use before knowing the requirements',
          'Ask clarifying questions: vehicle types, number of floors, payment, and what is in scope',
          'Draw the database tables',
        ],
        correct: [2],
        explanation: 'Jumping into code before clarifying requirements is the most common LLD mistake. The answers decide which classes you need and how they relate.',
        topicTag: 'Low-level design', topicSlug: 'oops-lld', difficulty: 'easy',
      },
      {
        id: 'oops-t3-q13', type: 'multi',
        prompt: 'Which of these classes break the Single Responsibility Principle? (Select all that apply.)',
        options: [
          'An Invoice class that calculates totals, saves itself to the database and emails the customer',
          'A TaxCalculator class whose methods all calculate taxes',
          'A UserService that validates input, hashes passwords, writes SQL and renders HTML',
          'An EmailSender class that only sends emails',
        ],
        correct: [0, 2],
        explanation: 'A class should have one reason to change. Invoice and UserService would change for database, email or UI reasons, so they mix several jobs that belong in separate classes.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'easy',
      },
      {
        id: 'oops-t3-q14', type: 'multi',
        prompt: 'Which of these are creational design patterns? (Select all that apply.)',
        options: ['Singleton', 'Observer', 'Builder', 'Factory'],
        correct: [0, 2, 3],
        explanation: 'Creational patterns deal with how objects are created: Singleton, Factory, Builder and Prototype. Observer is behavioural, because it is about how objects talk to each other.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q15', type: 'multi',
        prompt: 'Which are good reasons to prefer composition over inheritance? (Select all that apply.)',
        options: [
          'Behaviour can be changed at runtime by swapping the object you hold',
          'The class is not tied to a parent\'s internal details, so parent changes break it less often',
          'You can reuse code without forcing a false "is-a" relationship',
          'It automatically gives the class access to the parent\'s protected members',
        ],
        correct: [0, 1, 2],
        explanation: 'Composition (has-a) is looser and more flexible: you can swap parts and avoid fragile parent classes. Access to protected members comes from inheritance, not composition.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q16', type: 'multi',
        prompt: 'Compared with a Box class that stores its value as Object, which are benefits of a generic Box<T>? (Select all that apply.)',
        options: [
          'Putting the wrong type in is caught at compile time',
          'No cast is needed when reading the value back',
          'The same Box class works for many types',
          'It removes the need for constructors',
        ],
        correct: [0, 1, 2],
        explanation: 'Generics give type safety and reuse together: Box<String> only accepts Strings, and get() already returns a String. Constructors are still written as usual.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'easy',
      },
      {
        id: 'oops-t3-q17', type: 'output',
        prompt: 'What does this program print?',
        code: `class Animal {}
class Dog extends Animal {}
public class Main {
  static String greet(Animal a) { return "animal"; }
  static String greet(Dog d) { return "dog"; }
  public static void main(String[] args) {
    Animal a = new Dog();
    Dog d = new Dog();
    System.out.println(greet(a) + " " + greet(d));
  }
}`,
        lang: 'java',
        options: ['dog dog', 'animal animal', 'Compilation error: ambiguous call', 'animal dog'],
        correct: [3],
        explanation: 'Overloading is decided at compile time using the declared type of the argument. a is declared as Animal, so greet(Animal) is picked even though the object is a Dog.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q18', type: 'output',
        prompt: 'What does this program print?',
        code: `class Logger {
  String format(String msg) { return "[LOG] " + msg; }
}
class TimeLogger extends Logger {
  String format(String msg) { return super.format("10:00 " + msg); }
}
public class Main {
  public static void main(String[] args) {
    Logger l = new TimeLogger();
    System.out.println(l.format("start"));
  }
}`,
        lang: 'java',
        options: ['[LOG] 10:00 start', '10:00 [LOG] start', '[LOG] start', '10:00 start'],
        correct: [0],
        explanation: 'The object is a TimeLogger, so its format() runs. It adds the time and then calls super.format(), which reuses the parent\'s code to add the [LOG] prefix.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'easy',
      },
      {
        id: 'oops-t3-q19', type: 'output',
        prompt: 'What does this program print?',
        code: `abstract class Report {
  final String build() { return header() + "|" + body(); }
  String header() { return "H"; }
  abstract String body();
}
class SalesReport extends Report {
  String header() { return "Sales"; }
  String body() { return "100"; }
}
public class Main {
  public static void main(String[] args) {
    System.out.println(new SalesReport().build());
  }
}`,
        lang: 'java',
        options: ['H|100', 'Compilation error: build() is final', 'Sales|100', 'H|Sales|100'],
        correct: [2],
        explanation: 'build() is final, so subclasses cannot change the steps, but the steps it calls are polymorphic. SalesReport overrides header() and implements body(), so build() returns Sales|100. This is the Template Method idea.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'oops-t3-q20', type: 'output',
        prompt: 'What does this program print?',
        code: `interface Camera { default String click() { return "Photo"; } }
interface Phone { default String click() { return "Call"; } }
class SmartPhone implements Camera, Phone {
  public String click() { return Camera.super.click() + "+" + Phone.super.click(); }
}
public class Main {
  public static void main(String[] args) {
    System.out.println(new SmartPhone().click());
  }
}`,
        lang: 'java',
        options: ['Photo', 'Photo+Call', 'Call', 'Compilation error: a class cannot implement two interfaces with the same default method'],
        correct: [1],
        explanation: 'Two default methods with the same signature form a small diamond, so the class must override click() to settle it. Inside, Camera.super.click() and Phone.super.click() call each parent version explicitly.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'hard',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 4
  {
    number: 4, title: 'Advanced OOPs and Design', level: 'Advanced', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'oops-t4-q01', type: 'single',
        prompt: 'A Worker interface has work() and eat(). RobotWorker must implement it, so it writes an empty eat() that does nothing. Which SOLID principle is violated?',
        options: [
          'Single responsibility',
          'Open/closed',
          'Interface segregation: no class should be forced to depend on methods it does not use',
          'Dependency inversion',
        ],
        correct: [2],
        explanation: 'A "fat" interface forces classes to fake methods they do not need. Splitting it into smaller interfaces, like Workable and Eatable, lets RobotWorker implement only Workable.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q02', type: 'single',
        prompt: 'Why is overusing Singleton often called an anti-pattern?',
        options: [
          'It hides global state and dependencies, which makes code tightly coupled and hard to unit test',
          'A Singleton always uses more memory than normal objects',
          'Singletons cannot have any methods',
          'Singletons can only be used in single-threaded programs',
        ],
        correct: [0],
        explanation: 'Any code can reach a Singleton directly, so the dependency does not show in constructors and is hard to replace with a fake in tests. It is fine for truly single resources like configuration, but not as a habit.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q03', type: 'single',
        prompt: 'A coffee shop needs drinks with any mix of milk, sugar and caramel. Subclasses like MilkSugarCoffee and MilkCaramelCoffee are multiplying fast. Which pattern adds these extras flexibly without a new subclass for every mix?',
        options: ['Singleton', 'Factory', 'Adapter', 'Decorator'],
        correct: [3],
        explanation: 'A Decorator wraps an object that has the same interface and adds behaviour, like extra cost. Wrappers can be stacked in any order, so you avoid an explosion of subclasses.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q04', type: 'single',
        prompt: 'Your app expects a PaymentGateway interface with pay(amount). A new third-party SDK only offers makeTransaction(amountInPaise, currency). Which pattern lets you use the SDK without changing your app or the SDK?',
        options: ['Adapter', 'Observer', 'Builder', 'Strategy'],
        correct: [0],
        explanation: 'An Adapter implements the interface your app expects and translates each call into the SDK\'s method. Neither side has to change.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q05', type: 'single',
        prompt: 'A User object has 2 required fields and 8 optional ones. The class now has many constructors with long parameter lists that are easy to mix up. Which pattern helps most?',
        options: [
          'Singleton',
          'Builder, which sets fields step by step with named methods and then calls build()',
          'Observer',
          'Adapter',
        ],
        correct: [1],
        explanation: 'Builder replaces "telescoping" constructors with readable calls like new User.Builder("a@b.com").name("Asha").city("Pune").build(). It can also check the object is valid before creating it.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q06', type: 'single',
        prompt: 'When a stock price changes, every registered dashboard and alert service must update automatically, and new listeners can be added without changing the stock class. Which pattern fits?',
        options: ['Decorator', 'Factory', 'Observer', 'Builder'],
        correct: [2],
        explanation: 'In Observer, the subject keeps a list of subscribers and notifies all of them when its state changes. It is the idea behind event listeners and pub/sub.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'easy',
      },
      {
        id: 'oops-t4-q07', type: 'single',
        prompt: 'In Java, Stack extends Vector is a famous example of bad inheritance. Why?',
        options: [
          'Vector is too slow to be a parent class',
          'Stack has no methods of its own',
          'Stack should have extended LinkedList instead',
          'Stack also inherits methods like add(index, item) and get(index) that let callers break last-in-first-out order; it should hold a list (composition) instead',
        ],
        correct: [3],
        explanation: 'A stack is not really a kind of vector, so inheriting its whole public API leaks operations that break the stack\'s rules. Composition exposes only push, pop and peek.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q08', type: 'single',
        prompt: 'In C++, what must you add to a base-class method so that calling it through a base-class pointer runs the derived class\'s version?',
        options: [
          'Declare it static',
          'Declare it virtual',
          'Declare it private',
          'Nothing; C++ always uses the derived version',
        ],
        correct: [1],
        explanation: 'C++ uses static binding by default. Marking the method virtual enables dynamic dispatch through the vtable, which is what Java does for every non-static, non-private, non-final method.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q09', type: 'single',
        prompt: 'Abstract class Employee has an abstract calculatePay(). FullTime and Contractor implement it, and Payroll loops over a List<Employee> calling calculatePay(). What must change in Payroll when you add an Intern class?',
        options: [
          'Nothing; Intern extends Employee and implements calculatePay(), and Payroll calls it through polymorphism',
          'Add an if (e instanceof Intern) branch in the loop',
          'Add a new overloaded calculatePay(Intern i) method in Payroll',
          'Make Payroll extend Intern',
        ],
        correct: [0],
        explanation: 'Runtime polymorphism lets Payroll work with any Employee without knowing the exact type. This also follows Open/closed: you add a class, and existing code stays untouched.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q10', type: 'single',
        prompt: 'In a parking lot design, the fee rules differ for bikes, cars and trucks, and management changes them often. What is the cleanest way to model pricing?',
        options: [
          'A long switch on vehicle type inside ParkingLot.unpark()',
          'Hard-code a price field in every Vehicle subclass',
          'A PricingStrategy interface with one class per rule, given to ParkingLot through its constructor',
          'Store the prices in a Singleton that every class reads and writes',
        ],
        correct: [2],
        explanation: 'Strategy keeps pricing separate from parking logic, so rules can change or be added without editing ParkingLot. Injecting it also makes testing easy.',
        topicTag: 'Low-level design', topicSlug: 'oops-lld', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q11', type: 'single',
        prompt: 'In your parking lot design, two cars arrive at the same moment and the system gives both of them the same free spot. What is the right fix?',
        options: [
          'Add more spots to the lot',
          'Make finding a free spot and marking it taken one atomic step, for example with a lock',
          'Check the spot again after the car has parked',
          'Give every car its own ParkingLot object',
        ],
        correct: [1],
        explanation: 'This is a race condition: both threads see the spot as free before either marks it. Doing the check and the update together under a lock, or with an atomic operation, means only one car gets it.',
        topicTag: 'Low-level design', topicSlug: 'oops-lld', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q12', type: 'single',
        prompt: 'A data-access class catches a low-level SQLException and throws new DataAccessException("Could not load user", e) instead. Why is this good design?',
        options: [
          'It makes the original error disappear, so logs stay clean',
          'It turns every error into a checked exception',
          'It is required because SQLException cannot be thrown from a method',
          'Upper layers do not depend on database details, and the original error is still kept as the cause for debugging',
        ],
        correct: [3],
        explanation: 'Exception translation keeps each layer\'s abstraction: the service layer handles DataAccessException and does not care that it was SQL. Passing e as the cause keeps the full stack trace.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q13', type: 'multi',
        prompt: 'For a lazy, thread-safe Singleton using double-checked locking, which statements are true? (Select all that apply.)',
        options: [
          'The instance field should be marked volatile',
          'The constructor should be private',
          'The null check happens twice: once before taking the lock and once inside it',
          'Every call to getInstance() must lock, even after the instance exists',
        ],
        correct: [0, 1, 2],
        explanation: 'The outer check skips the lock once the object exists, and the inner check stops two threads from both creating it. volatile makes sure other threads never see a half-built object.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q14', type: 'multi',
        prompt: 'Which of these designs break the Liskov Substitution Principle? (Select all that apply.)',
        options: [
          'Square extends Rectangle, and setting the width also changes the height',
          'A ReadOnlyList subclass of List throws an error from add()',
          'A Penguin subclass of Bird throws an error from fly()',
          'A Circle subclass of Shape returns its own area from area()',
        ],
        correct: [0, 1, 2],
        explanation: 'LSP says a child must work anywhere the parent is expected without surprises. Code that sets a width, adds to a list or makes a bird fly breaks with those children. Circle simply fulfils Shape\'s promise.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q15', type: 'multi',
        prompt: 'Which statements about coupling and cohesion are true? (Select all that apply.)',
        options: [
          'Good design aims for high cohesion and low coupling',
          'High cohesion means a class\'s methods all work toward one focused purpose',
          'Low coupling means classes share as many public fields as possible',
          'With tight coupling, a change in one class often forces changes in others',
        ],
        correct: [0, 1, 3],
        explanation: 'Cohesion is how focused a class is; coupling is how much classes depend on each other\'s details. Shared public fields increase coupling, not reduce it.',
        topicTag: 'Coupling & cohesion', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q16', type: 'multi',
        prompt: 'When is an abstract class a better fit than an interface? (Select all that apply.)',
        options: [
          'Closely related classes need to share fields and some common code',
          'Unrelated classes need to promise a capability, such as being comparable',
          'You need a constructor that sets up shared state for all subclasses',
          'A class must be usable as this type and several other types at the same time',
        ],
        correct: [0, 2],
        explanation: 'An abstract class is a partly built parent for a family of related classes, with state and constructors. Interfaces are better for capabilities shared by unrelated classes, because a class can implement many of them.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q17', type: 'output',
        prompt: 'What does this program print?',
        code: `class Base {
  Base() { show(); }
  void show() { System.out.println("Base"); }
}
class Derived extends Base {
  int value = 5;
  void show() { System.out.println("Derived " + value); }
}
public class Main {
  public static void main(String[] args) {
    new Derived();
  }
}`,
        lang: 'java',
        options: ['Base', 'Derived 5', 'Throws NullPointerException', 'Derived 0'],
        correct: [3],
        explanation: 'Base\'s constructor runs before Derived\'s field initialisers, but show() is still dispatched to Derived. At that moment value has its default 0. This is why constructors should not call overridable methods.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q18', type: 'output',
        prompt: 'What does this program print?',
        code: `class Parent {
  static { System.out.print("PS "); }
  Parent() { System.out.print("PC "); }
}
class Child extends Parent {
  static { System.out.print("CS "); }
  Child() { System.out.print("CC "); }
}
public class Main {
  public static void main(String[] args) {
    new Child(); new Child();
  }
}`,
        lang: 'java',
        options: ['PS PC CS CC PS PC CS CC', 'PS CS PC CC PC CC', 'CS PS CC PC CC PC', 'PS CS PC CC'],
        correct: [1],
        explanation: 'Before Child is first used, the parent class is initialised and then the child, so the static blocks print PS then CS, once only. Each new Child() then runs the parent constructor before the child constructor.',
        topicTag: 'Inheritance', topicSlug: 'oops-inheritance', difficulty: 'hard',
      },
      {
        id: 'oops-t4-q19', type: 'output',
        prompt: 'What does this program print?',
        code: `class AppException extends RuntimeException {
  AppException(String m) { super(m); }
}
class NotFoundException extends AppException {
  NotFoundException(String m) { super("Not found: " + m); }
}
public class Main {
  public static void main(String[] args) {
    try { throw new NotFoundException("user 7"); }
    catch (AppException e) { System.out.println("App: " + e.getMessage()); }
  }
}`,
        lang: 'java',
        options: ['App: user 7', 'An uncaught NotFoundException stack trace', 'App: Not found: user 7', 'Compilation error: the catch type must match exactly'],
        correct: [2],
        explanation: 'A catch for a parent exception also catches its subclasses, because a NotFoundException is an AppException. The message was built by the subclass constructor and passed up with super().',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t4-q20', type: 'output',
        prompt: 'What does this program print?',
        code: `public class Main {
  static <T extends Comparable<T>> T maxOf(T a, T b) {
    return a.compareTo(b) >= 0 ? a : b;
  }
  public static void main(String[] args) {
    System.out.println(maxOf(3, 9) + " " + maxOf("pear", "apple"));
  }
}`,
        lang: 'java',
        options: ['9 pear', '9 apple', '3 pear', 'Compilation error: T cannot be both Integer and String'],
        correct: [0],
        explanation: 'Each call infers its own T: Integer for the first and String for the second, and both are Comparable. 9 is larger than 3, and "pear" comes after "apple" alphabetically.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 5
  {
    number: 5, title: 'Full Mock OA (company style)', level: 'Full mock OA', durationMin: 40, passPercent: 60,
    questions: [
      {
        id: 'oops-t5-q01', type: 'single',
        prompt: 'How many objects are created by these lines? Car a = new Car(); Car b = a; Car c = new Car();',
        options: ['1', '3', '2', '0, because no constructor is shown'],
        correct: [2],
        explanation: 'Only new creates an object, and it appears twice. Car b = a just copies the reference, so a and b point to the same object.',
        topicTag: 'Classes & objects', topicSlug: 'oops-class-object', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q02', type: 'single',
        prompt: 'A Student class has a public int age field, and code elsewhere sets student.age = -5. Which change applies encapsulation correctly?',
        options: [
          'Make age static so all students share it',
          'Make age private and change it only through a method that rejects invalid values',
          'Move age into a parent class',
          'Add a comment asking people not to set negative ages',
        ],
        correct: [1],
        explanation: 'Making the field private removes direct access, and the method becomes the single place where the "age must be valid" rule is checked.',
        topicTag: 'Encapsulation', topicSlug: 'oops-encapsulation', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q03', type: 'single',
        prompt: 'What is an abstract method?',
        options: [
          'A method that is declared without a body, which every concrete subclass must implement',
          'A method that can only be called from static code',
          'A method that has a body but cannot be overridden',
          'A private method hidden from subclasses',
        ],
        correct: [0],
        explanation: 'An abstract method states what must be done but not how. A class with one is abstract, and each concrete subclass supplies the body.',
        topicTag: 'Abstraction', topicSlug: 'oops-abstraction', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q04', type: 'single',
        prompt: 'Which SOLID principle says "depend on abstractions, not on concrete classes"?',
        options: ['Single responsibility', 'Liskov substitution', 'Interface segregation', 'Dependency inversion'],
        correct: [3],
        explanation: 'Dependency inversion says both high-level and low-level code should depend on interfaces. Dependencies are then passed in, which makes swapping and testing easy.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q05', type: 'single',
        prompt: 'Which is the essential part of making a class a Singleton?',
        options: [
          'Making all of its methods static',
          'Declaring the class final',
          'A private constructor plus a static method that always returns the one shared instance',
          'Creating the object inside main()',
        ],
        correct: [2],
        explanation: 'The private constructor stops outside code from calling new, and the static access method hands out the single instance it controls.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q06', type: 'single',
        prompt: 'Why does this code fail to compile?',
        code: `class Person {
  String name;
  Person(String name) { this.name = name; }
}
class Student extends Person {
  int roll;
  Student(int roll) { this.roll = roll; }
}`,
        lang: 'java',
        options: [
          'roll must be declared final',
          'Student\'s constructor implicitly calls super(), but Person has no no-argument constructor',
          'A child class cannot add new fields',
          'Student must declare its own name field',
        ],
        correct: [1],
        explanation: 'If a constructor does not call super(...) or this(...) itself, the compiler inserts super(). Person only has Person(String), so Student must call super(someName) as its first line.',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q07', type: 'single',
        prompt: 'Many languages have an override marker (@Override in Java, override in C# and C++). What is its main benefit?',
        options: [
          'It makes the overriding method run faster',
          'It lets a method override a final method',
          'It turns an overload into an override automatically',
          'The compiler reports an error if the method does not actually override a parent method, catching typos in the name or parameters',
        ],
        correct: [3],
        explanation: 'Without the marker, a typo like tostring() or a wrong parameter type silently creates a new method, so the parent version keeps running. The marker turns that mistake into a compile error.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q08', type: 'single',
        prompt: 'In a UML class diagram, how is inheritance (generalisation) shown?',
        options: [
          'A solid line with a hollow triangle arrowhead pointing to the parent class',
          'A line with a filled diamond at the parent end',
          'A dashed line with an open arrow pointing to the child class',
          'A line with a hollow diamond at the child end',
        ],
        correct: [0],
        explanation: 'The hollow triangle points from child to parent and reads "is a". Diamonds are for aggregation and composition, and a dashed line with a hollow triangle shows implementing an interface.',
        topicTag: 'Relationships', topicSlug: 'oops-relationships', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q09', type: 'single',
        prompt: 'Square extends Rectangle breaks the Liskov Substitution Principle. Which redesign fixes it?',
        options: [
          'Make Square override setWidth() to also set the height',
          'Make Rectangle\'s setters final so Square cannot change them',
          'Stop Square extending Rectangle; let both implement a Shape interface with area(), and keep each shape\'s size fixed once created',
          'Add an isSquare flag to Rectangle and check it everywhere',
        ],
        correct: [2],
        explanation: 'The problem is the false "is-a" with mutable width and height. Making them siblings under Shape, ideally immutable, removes the broken promise instead of patching around it.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'hard',
      },
      {
        id: 'oops-t5-q10', type: 'single',
        prompt: 'A HomeTheater class offers one watchMovie() method that turns on the projector, sets the amplifier, dims the lights and starts the player. Which pattern is this?',
        options: ['Facade', 'Observer', 'Decorator', 'Prototype'],
        correct: [0],
        explanation: 'A Facade gives a simple front door to a complicated subsystem. Clients call one method instead of coordinating many classes themselves.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q11', type: 'single',
        prompt: 'What is the key difference between the Factory and Strategy patterns?',
        options: [
          'They are the same pattern with different names',
          'Factory is about which object to create; Strategy is about which algorithm an object uses, and it can be swapped at runtime',
          'Factory is behavioural and Strategy is creational',
          'Strategy can only be used with abstract classes',
        ],
        correct: [1],
        explanation: 'Factory is creational: it hides the choice of concrete class. Strategy is behavioural: it lets one object switch between interchangeable algorithms.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q12', type: 'single',
        prompt: 'In an elevator system design, which responsibility belongs to an ElevatorController (dispatcher) rather than to each Elevator?',
        options: [
          'Opening and closing its own doors',
          'Tracking its own current floor',
          'Deciding which elevator should answer a new floor request',
          'Moving up or down one floor',
        ],
        correct: [2],
        explanation: 'Each Elevator manages its own state and movement. Choosing between elevators needs a view of all of them, so that job belongs to a separate controller, which keeps both classes cohesive.',
        topicTag: 'Low-level design', topicSlug: 'oops-lld', difficulty: 'hard',
      },
      {
        id: 'oops-t5-q13', type: 'single',
        prompt: 'Why define a generic interface Repository<T, ID> with methods like save(T item) and findById(ID id)?',
        options: [
          'It lets the database run queries faster',
          'It means the classes no longer need to be tested',
          'It allows saving any object into any repository without checks',
          'One contract is reused for UserRepository, OrderRepository and others, while the compiler still checks each one\'s types',
        ],
        correct: [3],
        explanation: 'UserRepository implements Repository<User, Long>, so save() accepts only a User. You get reuse and type safety together, with no casts.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q14', type: 'single',
        prompt: 'Which situation is the best fit for a checked exception?',
        options: [
          'A file the user chose cannot be opened, and the caller can reasonably ask for another file',
          'A method is called with a negative array index because of a bug',
          'A null argument is passed where it is never allowed',
          'An object is cast to the wrong class',
        ],
        correct: [0],
        explanation: 'Checked exceptions suit expected, recoverable problems that the caller should plan for. The other cases are programming bugs, which are better signalled with unchecked exceptions.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q15', type: 'single',
        prompt: 'A Utils class holds 60 unrelated static methods for dates, emails, PDFs and tax rules. What is the main design problem?',
        options: [
          'Too much inheritance',
          'The class is too small',
          'It uses composition instead of inheritance',
          'Low cohesion: the class has no single focused purpose, so it changes for many unrelated reasons',
        ],
        correct: [3],
        explanation: 'A cohesive class groups things that belong together. Splitting it into DateUtils, EmailSender, PdfWriter and TaxCalculator gives each class one reason to change.',
        topicTag: 'Coupling & cohesion', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q16', type: 'multi',
        prompt: 'Which of these are structural design patterns? (Select all that apply.)',
        options: ['Adapter', 'Strategy', 'Decorator', 'Observer'],
        correct: [0, 2],
        explanation: 'Structural patterns are about how classes and objects are put together, such as Adapter, Decorator, Facade and Proxy. Strategy and Observer are behavioural.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q17', type: 'multi',
        prompt: 'From the requirement "a vehicle parks in a free spot and gets a ticket; on leaving, it unparks and pays", which are good candidates for classes? (Select all that apply.)',
        options: ['ParkingSpot', 'Ticket', 'unpark', 'Vehicle'],
        correct: [0, 1, 3],
        explanation: 'A common LLD approach is to turn nouns into classes and verbs into methods. unpark is an action, so it becomes a method, for example on ParkingLot.',
        topicTag: 'Low-level design', topicSlug: 'oops-lld', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q18', type: 'multi',
        prompt: 'A Machine interface has print(), scan(), fax() and staple(). A BasicPrinter can only print. Which changes follow the Interface Segregation Principle? (Select all that apply.)',
        options: [
          'Split it into smaller interfaces such as Printer, Scanner and Fax',
          'Let BasicPrinter implement only the Printer interface',
          'Make BasicPrinter throw an "unsupported" error from scan(), fax() and staple()',
          'Add more methods to Machine so it covers every possible device',
        ],
        correct: [0, 1],
        explanation: 'ISP prefers small, focused interfaces so classes implement only what they use. Throwing "unsupported" keeps the fat interface and also breaks Liskov substitution.',
        topicTag: 'SOLID', topicSlug: 'oops-solid', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q19', type: 'multi',
        prompt: 'Which are good practices when designing exceptions for an application? (Select all that apply.)',
        options: [
          'Create a base exception for the module, with specific subclasses for each failure',
          'Catch every exception and ignore it so the app never crashes',
          'Throw specific exceptions with clear messages that explain what went wrong',
          'Use exceptions for normal control flow, such as ending a loop',
        ],
        correct: [0, 2],
        explanation: 'A clear hierarchy and specific messages make errors easy to handle and debug. Swallowing exceptions hides bugs, and exceptions are slow and confusing as normal control flow.',
        topicTag: 'Exceptions & generics', topicSlug: 'oops-exceptions-generics', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q20', type: 'multi',
        prompt: 'In Java, which kinds of methods can NOT be overridden by a subclass? (Select all that apply.)',
        options: ['A static method', 'A private method', 'A final method', 'A public instance method'],
        correct: [0, 1, 2],
        explanation: 'Static methods are hidden, not overridden; private methods are not visible to the child; final methods are locked on purpose. Normal public instance methods can be overridden.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q21', type: 'output',
        prompt: 'What does this program print?',
        code: `class Engine { int hp; Engine(int hp) { this.hp = hp; } }
class Car {
  Engine engine;
  Car(Engine e) { engine = e; }
  Car(Car other) { engine = other.engine; }
}
public class Main {
  public static void main(String[] args) {
    Car a = new Car(new Engine(100));
    Car b = new Car(a);
    b.engine.hp = 150;
    System.out.println(a.engine.hp + " " + b.engine.hp);
  }
}`,
        lang: 'java',
        options: ['100 150', '100 100', 'Compilation error: Car has two constructors', '150 150'],
        correct: [3],
        explanation: 'The copy constructor copies only the reference to the Engine, which is a shallow copy. Both cars share one Engine, so changing it through b is also seen through a. A deep copy would do new Engine(other.engine.hp).',
        topicTag: 'Constructors', topicSlug: 'oops-constructors', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q22', type: 'output',
        prompt: 'What does this program print?',
        code: `class Shape {
  public double area() { return 0; }
}
class Square extends Shape {
  double side = 2;
  protected double area() { return side * side; }
}
public class Main {
  public static void main(String[] args) {
    Shape s = new Square();
    System.out.println(s.area());
  }
}`,
        lang: 'java',
        options: ['4.0', 'Compilation error: area() cannot have weaker access than in Shape', '0.0', '4'],
        correct: [1],
        explanation: 'An overriding method cannot reduce visibility, here from public to protected. Otherwise code that can call Shape.area() might be unable to call it on a Square, which breaks substitution.',
        topicTag: 'Polymorphism', topicSlug: 'oops-polymorphism', difficulty: 'hard',
      },
      {
        id: 'oops-t5-q23', type: 'output',
        prompt: 'What does this program print?',
        code: `interface Discount { double apply(double p); }
class Festive implements Discount { public double apply(double p) { return p * 0.8; } }
class Cart {
  private Discount d = p -> p;
  void setDiscount(Discount d) { this.d = d; }
  double total(double p) { return d.apply(p); }
}
public class Main {
  public static void main(String[] args) {
    Cart c = new Cart(); double a = c.total(100);
    c.setDiscount(new Festive());
    System.out.println(a + " " + c.total(100));
  }
}`,
        lang: 'java',
        options: ['80.0 80.0', '100.0 100.0', '100.0 80.0', '80.0 100.0'],
        correct: [2],
        explanation: 'This is the Strategy pattern. The first total uses the default no-discount strategy (p -> p) and is stored in a, then the strategy is swapped, so the second total uses Festive and gives 80.0.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'easy',
      },
      {
        id: 'oops-t5-q24', type: 'output',
        prompt: 'What does this program print? (imports omitted)',
        code: `interface Listener { void onEvent(String e); }
class Channel {
  private final List<Listener> subs = new ArrayList<>();
  void subscribe(Listener l) { subs.add(l); }
  void upload(String v) { for (Listener l : subs) l.onEvent(v); }
}
public class Main {
  public static void main(String[] args) {
    Channel ch = new Channel(); ch.upload("v1");
    ch.subscribe(e -> System.out.print("A:" + e + " "));
    ch.subscribe(e -> System.out.print("B:" + e + " "));
    ch.upload("v2");
  }
}`,
        lang: 'java',
        options: ['A:v2 B:v2', 'A:v1 B:v1 A:v2 B:v2', 'B:v2 A:v2', 'A:v1 A:v2 B:v2'],
        correct: [0],
        explanation: 'This is the Observer pattern. When v1 is uploaded there are no subscribers yet, so nothing prints. For v2, both listeners are notified in the order they subscribed.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
      {
        id: 'oops-t5-q25', type: 'output',
        prompt: 'What does this program print?',
        code: `interface Coffee { int cost(); }
class Basic implements Coffee { public int cost() { return 50; } }
class Milk implements Coffee {
  private final Coffee inner;
  Milk(Coffee c) { inner = c; }
  public int cost() { return inner.cost() + 20; }
}
public class Main {
  public static void main(String[] args) {
    Coffee c = new Milk(new Milk(new Basic()));
    System.out.println(c.cost());
  }
}`,
        lang: 'java',
        options: ['70', '90', '50', '110'],
        correct: [1],
        explanation: 'Each Milk is a Decorator: it wraps another Coffee and adds 20 to its cost. Two wrappers around the 50 base give 50 + 20 + 20 = 90.',
        topicTag: 'Design patterns', topicSlug: 'oops-design-patterns', difficulty: 'medium',
      },
    ],
  },
];
