import { V, search } from '../videos.js';

export default {
  slug: 'oops', name: 'OOPs', code: 'OO', bg: '#FCE7F3', fg: '#9D174D',
  sub: 'Classes, 4 pillars, SOLID, design patterns',
  description: 'Object-Oriented Programming is asked in almost every fresher and SDE interview. Learn the 4 pillars with real-life examples, then SOLID and the common design patterns. Code examples are in Java (the ideas are the same in C++, Python and JS).',
  tracks: null,
  videos: [V.babbar, search('OOPs in one shot Hindi'), search('SOLID principles in Hindi')],
  topics: [
    {
      slug: 'oops-class-object', level: 'Beginner', mins: 6, title: 'Class and object',
      summary: 'Blueprint vs real thing',
      oneLine: 'A class is a blueprint; an object is a real thing built from that blueprint, with its own data.',
      explain: ['A class groups data (fields/attributes) and behaviour (methods). Each object has its own copy of the fields. A constructor sets up a new object. this refers to the current object.'],
      analogy: 'A car design drawing is the class; every actual car on the road is an object with its own colour and number plate.',
      code: `class Car {
  String color; int speed;
  Car(String color) { this.color = color; this.speed = 0; }
  void accelerate(int by) { speed += by; }
}
Car a = new Car("red");
Car b = new Car("blue");
a.accelerate(20);   // only a changes`, lang: 'java',
      points: ['Class = no memory for fields until an object is made', 'Objects live on the heap (Java)', 'static members belong to the class, not to objects'],
      mistakes: [],
      qa: [
        ['What is OOP and why use it?', 'A way to model software as objects that hold data and behaviour together. It makes code reusable (inheritance), safer (encapsulation), flexible (polymorphism) and easier to reason about (abstraction).'],
        ['Class vs object?', 'A class is the template; an object is an instance of it created at runtime with its own state.'],
        ['What is a static member?', 'A field or method that belongs to the class itself and is shared by all objects, like a counter of how many objects were created.'],
      ],
    },
    {
      slug: 'oops-constructors', level: 'Beginner', mins: 7, title: 'Constructors, this, copy and destructors',
      summary: 'Creating and cleaning up objects',
      oneLine: 'A constructor is a special method that runs automatically when an object is created, to give it a valid starting state.',
      explain: ['Types: default (no args), parameterised, and copy constructor (C++). Constructors can be overloaded. In C++ a destructor runs when an object is destroyed; Java and JS use garbage collection instead.', 'Shallow copy copies field values (pointers still shared); deep copy also copies the objects they point to.'],
      analogy: 'A constructor is the “unboxing and setup” when you buy a new phone.',
      code: `class Student {
  String name; int[] marks;
  Student(String name) { this(name, new int[5]); }       // constructor chaining
  Student(String name, int[] marks) { this.name = name; this.marks = marks; }
}`, lang: 'java',
      points: ['Constructors have no return type', 'If you write any constructor, Java no longer gives a default one', 'Private constructor → Singleton or utility class'],
      mistakes: [],
      qa: [
        ['Can a constructor be private?', 'Yes. It prevents other classes from creating objects directly — used in Singleton and in utility classes with only static methods.'],
        ['Shallow vs deep copy?', 'Shallow copy copies references, so both objects share inner objects. Deep copy creates new inner objects too, so changes don’t affect each other.'],
      ],
    },
    {
      slug: 'oops-encapsulation', level: 'Beginner', mins: 6, title: 'Encapsulation',
      summary: 'Hide data, expose safe methods',
      oneLine: 'Encapsulation means keeping an object’s data private and allowing changes only through methods that check the rules.',
      explain: ['Use access modifiers: private (only this class), protected (class + subclasses), public (everyone). Getters/setters let you validate input — e.g. balance can never go negative.'],
      analogy: 'An ATM: you can’t open the cash box; you can only use the buttons, and the machine checks your PIN and balance.',
      code: `class BankAccount {
  private double balance;
  public void deposit(double amt) {
    if (amt <= 0) throw new IllegalArgumentException("Amount must be positive");
    balance += amt;
  }
  public double getBalance() { return balance; }
}`, lang: 'java',
      points: ['Protects invariants (rules that must always hold)', 'Lets you change internals without breaking users'],
      mistakes: ['Making every field public with trivial getters/setters — no real protection'],
      qa: [
        ['What is encapsulation?', 'Bundling data with the methods that work on it and restricting direct access to the data, so it can only change in valid ways.'],
        ['Encapsulation vs abstraction?', 'Encapsulation hides the data (how it’s stored, who can change it). Abstraction hides the complexity (what the object does vs how it does it).'],
      ],
    },
    {
      slug: 'oops-abstraction', level: 'Beginner', mins: 7, title: 'Abstraction: abstract classes and interfaces',
      summary: 'Show what, hide how',
      oneLine: 'Abstraction shows only the essential features and hides the implementation details.',
      explain: ['An abstract class can have both abstract (no body) and normal methods, plus fields and constructors; a class extends only one. An interface is a pure contract of methods (Java 8+ allows default methods); a class can implement many.'],
      analogy: 'You drive a car with a steering wheel and pedals; you don’t need to know how fuel injection works.',
      code: `interface Payment { void pay(double amount); }
class UpiPayment implements Payment {
  public void pay(double amount) { System.out.println("Paid via UPI: " + amount); }
}
abstract class Shape {
  abstract double area();
  void describe() { System.out.println("Area = " + area()); }
}`, lang: 'java',
      points: ['Program to an interface, not an implementation', 'You can’t instantiate an abstract class'],
      mistakes: [],
      qa: [
        ['Abstract class vs interface?', 'Abstract class: can have state, constructors and both abstract and concrete methods; single inheritance; use for closely related classes. Interface: a contract with no state; a class can implement many; use for capabilities (Comparable, Runnable).'],
        ['Real-life example of abstraction?', 'A payment gateway interface pay(amount) — the app doesn’t care whether it’s UPI, card or wallet.'],
      ],
    },
    {
      slug: 'oops-inheritance', level: 'Beginner', mins: 8, title: 'Inheritance',
      summary: 'Reuse code from a parent class',
      oneLine: 'Inheritance lets a child class reuse and extend the fields and methods of a parent class (“is-a” relationship).',
      explain: ['Types: single, multilevel, hierarchical, multiple (via interfaces in Java; directly in C++), hybrid. Java doesn’t allow multiple class inheritance to avoid the diamond problem. Prefer composition (“has-a”) when the relationship isn’t a true “is-a”.'],
      analogy: 'A child inherits the surname and house from parents but can add a new skill of their own.',
      code: `class Vehicle { void start() { System.out.println("Starting"); } }
class Bike extends Vehicle {
  void wheelie() { System.out.println("Wheelie!"); }
}
new Bike().start();   // inherited`, lang: 'java',
      points: ['super calls the parent constructor/method', 'Constructors are not inherited', 'Composition over inheritance for flexibility'],
      mistakes: ['Using inheritance just to reuse one method (Stack extends Vector is a famous bad example)'],
      qa: [
        ['Why doesn’t Java support multiple inheritance with classes?', 'The diamond problem: if two parents have the same method, the child wouldn’t know which to use. Java allows multiple interfaces instead, and resolves default-method conflicts explicitly.'],
        ['Inheritance vs composition?', 'Inheritance is “is-a” (Dog is an Animal). Composition is “has-a” (Car has an Engine). Composition is more flexible and is usually preferred.'],
      ],
    },
    {
      slug: 'oops-polymorphism', level: 'Intermediate', mins: 9, title: 'Polymorphism: overloading and overriding',
      summary: 'One name, many forms',
      oneLine: 'Polymorphism lets the same method name behave differently — decided at compile time (overloading) or at runtime (overriding).',
      explain: ['Overloading: same method name, different parameters, in the same class — compile-time. Overriding: a child gives its own version of a parent method with the same signature — runtime, via dynamic dispatch. A parent reference can hold a child object and call the child’s version.'],
      analogy: 'The word “run”: a person runs, a program runs, a tap runs — same word, different action depending on who does it.',
      code: `class Calc {
  int add(int a, int b) { return a + b; }
  double add(double a, double b) { return a + b; }   // overloading
}
class Animal { String sound() { return "..."; } }
class Cat extends Animal { @Override String sound() { return "Meow"; } }
Animal a = new Cat();
a.sound();   // "Meow" — runtime polymorphism`, lang: 'java',
      points: ['Overloading can’t differ by return type only', 'static/private/final methods can’t be overridden', 'Virtual functions in C++ enable overriding'],
      mistakes: [],
      qa: [
        ['Overloading vs overriding?', 'Overloading: same name, different parameter list, same class, resolved at compile time. Overriding: same signature in a subclass, resolved at runtime based on the actual object.'],
        ['What is dynamic method dispatch?', 'When a parent reference points to a child object, the JVM decides at runtime to call the child’s overridden method.'],
        ['Can we override a static method?', 'No. Static methods belong to the class; a static method with the same signature in a child hides the parent’s, it doesn’t override it.'],
      ],
    },
    {
      slug: 'oops-relationships', level: 'Intermediate', mins: 7, title: 'Association, aggregation and composition',
      summary: 'How objects relate',
      oneLine: 'Association is any link between objects; aggregation is a weak “has-a” (parts can live alone); composition is a strong “has-a” (parts die with the whole).',
      explain: ['Teacher–Student is association. Department–Professor is aggregation (professors exist without the department). House–Room is composition (rooms don’t exist without the house).'],
      analogy: 'A cricket team has players (aggregation — players can join another team). A human has a heart (composition).',
      code: null,
      points: ['Shown in UML class diagrams with diamonds (hollow = aggregation, filled = composition)'],
      mistakes: [],
      qa: [
        ['Aggregation vs composition?', 'Both are has-a. In aggregation the child can exist independently (Library and Books). In composition the child’s lifetime is tied to the parent (Order and OrderLines).'],
      ],
    },
    {
      slug: 'oops-solid', level: 'Intermediate', mins: 12, title: 'SOLID principles',
      summary: 'Five rules for clean, changeable classes',
      oneLine: 'SOLID is five design rules that keep classes small, easy to extend and easy to test.',
      explain: [
        'S — Single Responsibility: a class should have one reason to change. O — Open/Closed: open for extension, closed for modification (add new classes, don’t edit old ones). L — Liskov Substitution: a child should work anywhere its parent works.',
        'I — Interface Segregation: many small interfaces beat one fat interface. D — Dependency Inversion: depend on abstractions (interfaces), not concrete classes — inject dependencies.',
      ],
      analogy: 'A good kitchen: one chef per station (S), add a new dish without rebuilding the kitchen (O), any trained chef can cover a shift (L), separate menus for veg and non-veg (I), order by recipe not by a specific supplier (D).',
      code: `// Dependency Inversion
interface Notifier { void send(String msg); }
class EmailNotifier implements Notifier { public void send(String m) { /* email */ } }
class OrderService {
  private final Notifier notifier;
  OrderService(Notifier notifier) { this.notifier = notifier; }  // injected
  void place() { notifier.send("Order placed"); }
}`, lang: 'java',
      points: ['Classic L violation: Square extends Rectangle', 'Open/Closed is often done with strategy pattern', 'DI makes unit testing easy (pass a fake)'],
      mistakes: [],
      qa: [
        ['Explain SOLID with examples.', 'S: Invoice class shouldn’t also send emails. O: add a new PaymentMethod class instead of editing a big if-else. L: a subclass must not break the parent’s promises. I: split a huge Worker interface into Workable and Eatable. D: OrderService depends on a Notifier interface, not EmailService.'],
        ['What is Liskov Substitution with a classic violation?', 'Objects of a subclass must be usable wherever the parent is expected. Square extends Rectangle breaks it: setting width on a Square also changes height, surprising code that expects a Rectangle.'],
      ],
    },
    {
      slug: 'oops-design-patterns', level: 'Advanced', mins: 14, title: 'Design patterns: Singleton, Factory, Strategy, Observer',
      summary: 'Reusable solutions to common problems',
      oneLine: 'Design patterns are tried-and-tested templates for common design problems, grouped as creational, structural and behavioural.',
      explain: [
        'Singleton: only one instance (a config or logger). Factory: a method decides which class to create. Builder: create complex objects step by step. Strategy: swap algorithms at runtime (payment methods). Observer: subscribers get notified on changes (YouTube subscriptions). Adapter: make incompatible interfaces work together. Decorator: add behaviour without changing the class.',
      ],
      analogy: 'Patterns are like chess openings: well-known moves for common situations.',
      code: `// Thread-safe lazy Singleton (Java)
class Config {
  private static volatile Config instance;
  private Config() {}
  static Config get() {
    if (instance == null) {
      synchronized (Config.class) {
        if (instance == null) instance = new Config();
      }
    }
    return instance;
  }
}

// Strategy
interface Discount { double apply(double price); }
class Festive implements Discount { public double apply(double p) { return p * 0.8; } }
class Cart { Discount d; double total(double p) { return d.apply(p); } }`, lang: 'java',
      points: ['Creational: Singleton, Factory, Builder, Prototype', 'Structural: Adapter, Decorator, Facade, Proxy', 'Behavioural: Strategy, Observer, Command, State'],
      mistakes: ['Overusing Singleton — it is global state and makes testing hard'],
      qa: [
        ['Implement a thread-safe Singleton.', 'Private constructor, a private static volatile instance, and a getter using double-checked locking (or an enum / static holder class in Java).'],
        ['Factory vs Strategy?', 'Factory is creational — it decides which object to create. Strategy is behavioural — it lets you swap the algorithm an object uses at runtime.'],
        ['Real-life Observer example?', 'YouTube: when a channel uploads, all subscribers are notified. In code: event listeners, pub/sub, React state subscriptions.'],
      ],
    },
    {
      slug: 'oops-lld', level: 'Advanced', mins: 12, title: 'Low-level design: how to approach (parking lot)',
      summary: 'Turning requirements into classes',
      oneLine: 'LLD interviews ask you to design classes for a real system — clarify requirements, find entities, define relationships, then write key methods.',
      explain: ['Steps: 1) ask questions (types of vehicles? multiple floors? payment?), 2) list nouns → classes (ParkingLot, Floor, Spot, Vehicle, Ticket), 3) list verbs → methods (park, unpark, pay), 4) apply patterns (Strategy for pricing, Singleton for the lot, Factory for spots), 5) handle concurrency (two cars, one spot).'],
      analogy: 'Designing a building: first the rooms you need, then how they connect, then the details.',
      code: `enum SpotType { BIKE, CAR, TRUCK }
class Spot { int id; SpotType type; Vehicle vehicle; boolean isFree() { return vehicle == null; } }
class Ticket { String id; Spot spot; long entryTime; }
class ParkingLot {
  List<Floor> floors; PricingStrategy pricing;
  synchronized Ticket park(Vehicle v) { /* find free spot of matching type */ return null; }
  double unpark(Ticket t) { return pricing.price(t); }
}`, lang: 'java',
      points: ['Talk through trade-offs out loud', 'Keep classes small (SOLID)', 'Common LLD questions: parking lot, elevator, Splitwise, BookMyShow, Snake & Ladder'],
      mistakes: ['Jumping into code before clarifying requirements'],
      qa: [
        ['How do you approach a low-level design question?', 'Clarify requirements and scope, identify entities and their relationships, define interfaces and key methods, apply suitable patterns, discuss concurrency and edge cases, then write core code.'],
      ],
    },
    {
      slug: 'oops-exceptions-generics', level: 'Intermediate', mins: 8, title: 'Exception handling and generics',
      summary: 'Fail safely and write type-safe reusable code',
      oneLine: 'Exceptions separate error handling from normal flow; generics let one class or method work safely with many types.',
      explain: ['try/catch/finally; finally always runs (cleanup). Checked exceptions (Java) must be handled or declared; unchecked (RuntimeException) need not. Generics (List<String>) catch type errors at compile time and avoid casts.'],
      analogy: 'A fire exit plan: normal work continues, but if something goes wrong there is a clear path out.',
      code: `try {
  int x = Integer.parseInt(input);
} catch (NumberFormatException e) {
  System.out.println("Not a number");
} finally {
  System.out.println("Always runs");
}

class Box<T> { private T value; void set(T v) { value = v; } T get() { return value; } }`, lang: 'java',
      points: ['Throw specific exceptions', 'try-with-resources closes files automatically', 'Don’t swallow exceptions silently'],
      mistakes: [],
      qa: [
        ['Checked vs unchecked exceptions?', 'Checked exceptions are verified at compile time (IOException) and must be caught or declared. Unchecked ones (NullPointerException) extend RuntimeException and usually mean a programming bug.'],
        ['final vs finally vs finalize?', 'final: keyword for constants, non-overridable methods, non-inheritable classes. finally: block that always runs after try/catch. finalize: old, deprecated GC hook.'],
      ],
    },
  ],
};
