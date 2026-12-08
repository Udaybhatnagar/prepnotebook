import { V, search } from '../videos.js';

export default {
  slug: 'javascript', name: 'JavaScript', code: 'JS', bg: '#FEF9C3', fg: '#854D0E',
  sub: 'Core JS, ES6+, async, browser',
  description: 'JavaScript is asked in every frontend and full-stack interview. These topics go from variables to the event loop, with the tricky output questions interviewers love.',
  tracks: null,
  videos: [V.chaiJs, V.harryJs, search('JavaScript interview questions in Hindi')],
  topics: [
    {
      slug: 'js-var-let-const', level: 'Beginner', mins: 7, title: 'var, let, const and data types',
      summary: 'Scope, re-assignment and the 8 types',
      oneLine: 'Use const by default, let when the value changes, and avoid var because it is function-scoped and hoisted in confusing ways.',
      explain: ['var is function-scoped and can be re-declared. let and const are block-scoped ({ }). const stops re-assignment, not mutation — a const array can still be pushed to.', 'Primitive types: string, number, bigint, boolean, undefined, null, symbol. Everything else is an object (arrays, functions, dates). Primitives are copied by value; objects by reference.'],
      analogy: 'const is a house address written in ink — you can’t change the address, but you can rearrange the furniture inside.',
      code: `const user = { name: "Riya" };
user.name = "Aman";   // OK — mutation
// user = {};         // TypeError — re-assignment

let a = { x: 1 };
let b = a;            // same object
b.x = 2;
console.log(a.x);     // 2
console.log(typeof null); // "object" (a famous old bug)`, lang: 'js',
      points: ['Block scope: let/const live only inside { }', 'typeof [] is "object"; use Array.isArray', '== converts types; === does not — prefer ==='],
      mistakes: ['Thinking const makes objects immutable (use Object.freeze)'],
      qa: [
        ['var vs let vs const?', 'var: function-scoped, hoisted with undefined, can be re-declared. let: block-scoped, can be re-assigned. const: block-scoped, cannot be re-assigned (but objects can still be changed).'],
        ['== vs ===?', '== converts types before comparing ("5" == 5 is true). === compares value and type with no conversion ("5" === 5 is false). Prefer ===.'],
        ['null vs undefined?', 'undefined means a variable exists but hasn’t been given a value. null is an intentional “no value” set by the programmer.'],
      ],
    },
    {
      slug: 'js-hoisting-tdz', level: 'Beginner', mins: 7, title: 'Hoisting and the temporal dead zone',
      summary: 'Why some code works before it is written',
      oneLine: 'Before running, JS moves declarations to the top of their scope — var becomes undefined, functions become fully usable, let/const exist but can’t be touched yet (TDZ).',
      explain: ['The temporal dead zone is the time between the start of the block and the let/const line. Accessing the variable there throws a ReferenceError. Function declarations are fully hoisted; function expressions follow their variable’s rules.'],
      analogy: 'A guest list is written before the party starts (hoisting), but guests on the let/const list can’t be spoken to until they actually arrive.',
      code: `console.log(a);  // undefined  (var hoisted)
var a = 5;

sayHi();          // works — function declaration hoisted
function sayHi() { console.log("hi"); }

console.log(b);   // ReferenceError — TDZ
let b = 10;`, lang: 'js',
      points: ['Only declarations are hoisted, not assignments', 'Class declarations are also in the TDZ'],
      mistakes: [],
      qa: [
        ['What is hoisting?', 'JS registers declarations before running code. var variables start as undefined, function declarations are fully available, and let/const/class are hoisted but stay in the temporal dead zone until their line runs.'],
        ['What is the temporal dead zone?', 'The period from entering a scope until a let/const variable is declared. Using the variable there throws a ReferenceError.'],
      ],
    },
    {
      slug: 'js-functions-scope', level: 'Beginner', mins: 8, title: 'Functions, arrow functions and scope chain',
      summary: 'Declarations, expressions, arrows, default params',
      oneLine: 'Functions are values in JS: you can store them, pass them, and return them. Arrow functions are a shorter form that don’t have their own this.',
      explain: ['Scope chain: when a variable isn’t found in the current function, JS looks in the outer function, then the next, up to global. Arrow functions take this and arguments from where they are written (lexical).', 'Higher-order functions take or return functions — map, filter, reduce are the classic examples.'],
      analogy: 'Looking for your keys: check your pocket, then your room, then the whole house — that’s the scope chain.',
      code: `const nums = [1, 2, 3, 4];
const evensDoubled = nums.filter(n => n % 2 === 0).map(n => n * 2);  // [4, 8]
const sum = nums.reduce((acc, n) => acc + n, 0);                     // 10

function greet(name = "guest", ...rest) { return "Hi " + name; }`, lang: 'js',
      points: ['Default and rest parameters', 'Arrow functions can’t be used with new', 'Pure function = same input, same output, no side effects'],
      mistakes: ['Using an arrow function as an object method and expecting this to be the object'],
      qa: [
        ['Arrow function vs normal function?', 'Arrows are shorter, have no own this/arguments (they use the outer ones), can’t be constructors, and are best for callbacks. Normal functions get this from how they are called.'],
        ['What is a higher-order function?', 'A function that takes another function as an argument or returns a function, like map, filter, setTimeout, or a function factory.'],
      ],
    },
    {
      slug: 'js-closures', level: 'Intermediate', mins: 10, title: 'Closures',
      summary: 'Functions that remember their surroundings',
      oneLine: 'A closure is a function that remembers the variables around it, even after the outer function has finished.',
      explain: ['Every function keeps a link to the scope it was created in. That is how you build private variables, counters, function factories, memoisation and once() helpers.'],
      analogy: 'A backpack: the inner function carries its variables wherever it goes.',
      code: `function counter() {
  let count = 0;               // private
  return () => ++count;
}
const next = counter();
next(); // 1
next(); // 2

// classic interview output
for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0);  // 3 3 3
for (let j = 0; j < 3; j++) setTimeout(() => console.log(j), 0);  // 0 1 2`, lang: 'js',
      points: ['let creates a new binding per loop iteration', 'Closures can keep memory alive — clean up big data'],
      mistakes: [],
      qa: [
        ['What is a closure? Give a use case.', 'A function bundled with the variables of the scope where it was created. Use cases: private state (counter), function factories, memoize, debounce/throttle.'],
        ['Why does the var loop print 3 3 3?', 'All callbacks close over the same var i, which is 3 by the time they run. With let, each iteration gets its own i, so it prints 0 1 2.'],
      ],
    },
    {
      slug: 'js-this-call-apply-bind', level: 'Intermediate', mins: 10, title: 'this, call, apply and bind',
      summary: 'Who is calling the function?',
      oneLine: 'this is decided by how a function is called, not where it is written (except arrow functions).',
      explain: ['obj.method() → this is obj. Plain call fn() → undefined in strict mode (window in sloppy mode). new Fn() → the new object. call/apply run a function with a chosen this (apply takes args as an array); bind returns a new function with this fixed.'],
      analogy: '“I” means whoever is speaking — the same sentence changes meaning depending on the speaker.',
      code: `const user = { name: "Riya", hi() { return "Hi " + this.name; } };
user.hi();                       // "Hi Riya"
const f = user.hi; f();          // this lost → error/undefined
const g = user.hi.bind(user); g(); // "Hi Riya"

function intro(city, age) { return this.name + " " + city + " " + age; }
intro.call(user, "Pune", 22);
intro.apply(user, ["Pune", 22]);`, lang: 'js',
      points: ['Arrow functions use this from the outer scope', 'Event handlers: this is the element (for normal functions)'],
      mistakes: [],
      qa: [
        ['call vs apply vs bind?', 'call(thisArg, a, b) runs now with args listed. apply(thisArg, [a, b]) runs now with args in an array. bind(thisArg) returns a new function to run later.'],
        ['How is this decided?', 'By the call site: method call → the object; new → new object; call/apply/bind → given value; plain call → undefined (strict). Arrow functions ignore all this and use the outer this.'],
      ],
    },
    {
      slug: 'js-prototypes-classes', level: 'Intermediate', mins: 10, title: 'Prototypes, inheritance and classes',
      summary: 'How objects share methods',
      oneLine: 'Every object has a hidden link to a prototype object; if a property isn’t found on the object, JS looks up the prototype chain.',
      explain: ['class syntax is sugar over prototypes: methods go on Class.prototype and are shared by all instances. extends sets up the chain; super calls the parent.'],
      analogy: 'If you don’t know a word, ask your parent; if they don’t know, ask your grandparent — that’s the prototype chain.',
      code: `class Animal {
  constructor(name) { this.name = name; }
  speak() { return this.name + " makes a sound"; }
}
class Dog extends Animal {
  speak() { return super.speak() + " — woof"; }
}
const d = new Dog("Tommy");
d.speak();
Object.getPrototypeOf(d) === Dog.prototype;  // true`, lang: 'js',
      points: ['Methods on the prototype save memory', 'Object.create(proto) makes an object with a given prototype', '#private fields in modern classes'],
      mistakes: [],
      qa: [
        ['What is prototypal inheritance?', 'Objects inherit directly from other objects through the prototype link. Property lookups walk up the chain until found or until null.'],
        ['__proto__ vs prototype?', 'prototype is a property on constructor functions/classes used for new instances. __proto__ (or Object.getPrototypeOf) is the actual link on each object to its prototype.'],
      ],
    },
    {
      slug: 'js-event-loop', level: 'Intermediate', mins: 12, title: 'Event loop, promises and async/await',
      summary: 'Call stack, microtasks and macrotasks',
      oneLine: 'JS runs one thing at a time; the event loop picks the next task when the call stack is empty — microtasks (promises) before macrotasks (setTimeout).',
      explain: ['Web APIs (timers, fetch) run outside the JS thread. When done, their callbacks go into queues. After each task, the engine empties the whole microtask queue, then takes one macrotask.', 'async functions always return a promise; await pauses only that function, not the whole program.'],
      analogy: 'A chef (call stack) cooks one dish at a time. Waiters put urgent notes (microtasks) on top of the regular order slips (macrotasks).',
      code: `console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
(async () => { console.log("D"); await null; console.log("E"); })();
console.log("F");
// A D F C E B`, lang: 'js',
      points: ['Microtasks: promise callbacks, queueMicrotask, MutationObserver', 'Macrotasks: setTimeout, setInterval, I/O, UI events', 'setTimeout(fn, 0) is “as soon as possible”, not immediate'],
      mistakes: ['Forgetting await → you get a pending promise'],
      qa: [
        ['Explain the event loop.', 'JS has one call stack. Async work is handled by the browser/Node; callbacks are queued. When the stack is empty, the loop runs all microtasks, then one macrotask, and repeats.'],
        ['Predict the output of setTimeout vs Promise.then.', 'Promise.then runs first because microtasks run before the next macrotask, even with setTimeout 0.'],
        ['What does async/await do?', 'async makes a function return a promise. await pauses that function until the promise settles and gives you its value, letting you write async code that reads top to bottom.'],
      ],
    },
    {
      slug: 'js-es6-features', level: 'Beginner', mins: 8, title: 'ES6+: destructuring, spread, rest, optional chaining',
      summary: 'Modern syntax you must know',
      oneLine: 'Modern JS adds shorter, safer syntax for unpacking values, copying objects and reading deep properties.',
      explain: ['Destructuring pulls values out of arrays/objects. Spread (...) copies/merges; rest (...) collects. Optional chaining (?.) stops at null/undefined; nullish coalescing (??) gives a default only for null/undefined (unlike || which also replaces 0 and "").'],
      analogy: 'Unpacking a suitcase: take out exactly the items you need, by name.',
      code: `const { name, address: { city } = {}, ...others } = user;
const [first, , third] = [10, 20, 30];
const merged = { ...defaults, ...options };    // shallow copy
const copy = [...arr, 4];
const pin = user?.address?.pin ?? "N/A";
const count = 0 || 5;   // 5
const count2 = 0 ?? 5;  // 0`, lang: 'js',
      points: ['Spread makes a shallow copy only', 'structuredClone(obj) for deep copy', 'Template literals, modules, Map/Set, classes are also ES6'],
      mistakes: ['Thinking {...obj} deep-copies nested objects'],
      qa: [
        ['Shallow copy vs deep copy?', 'A shallow copy copies only the top level; nested objects are still shared. A deep copy duplicates everything — use structuredClone or a library.'],
        ['|| vs ??', '|| falls back for any falsy value (0, "", false, null, undefined). ?? falls back only for null or undefined.'],
      ],
    },
    {
      slug: 'js-array-methods', level: 'Beginner', mins: 8, title: 'Array methods and polyfills',
      summary: 'map, filter, reduce, find, some, every — and writing your own',
      oneLine: 'Array methods replace manual loops with clear intent; interviewers often ask you to write a polyfill (your own version) of one.',
      explain: ['map transforms each item, filter keeps some, reduce combines into one value, find returns the first match, some/every return booleans. sort mutates and compares as strings by default — pass a comparator for numbers.'],
      analogy: 'A sorting line at a factory: map paints every box, filter throws out broken ones, reduce packs them into one crate.',
      code: `[10, 1, 5].sort();               // [1, 10, 5]  (string order!)
[10, 1, 5].sort((a, b) => a - b); // [1, 5, 10]

// polyfill for map
Array.prototype.myMap = function (cb) {
  const out = [];
  for (let i = 0; i < this.length; i++) out.push(cb(this[i], i, this));
  return out;
};`, lang: 'js',
      points: ['map/filter return new arrays; forEach returns undefined', 'flat, flatMap, includes, at, findLast are newer helpers', 'Mutating: push, pop, splice, sort, reverse'],
      mistakes: [],
      qa: [
        ['map vs forEach?', 'map returns a new array of transformed values; forEach just runs a function for each item and returns undefined.'],
        ['Write a polyfill for reduce.', 'Loop over the array keeping an accumulator; start from the initial value if given, else from the first element; call callback(acc, item, index, array) and return acc at the end.'],
      ],
    },
    {
      slug: 'js-debounce-throttle', level: 'Intermediate', mins: 9, title: 'Debounce and throttle',
      summary: 'Control how often a function runs',
      oneLine: 'Debounce waits until the user stops for X ms; throttle runs at most once every X ms.',
      explain: ['Debounce suits search boxes (call the API after typing stops). Throttle suits scroll/resize handlers (update at a steady rate). Both are built with closures and timers.'],
      analogy: 'Debounce: a lift waits until people stop entering before closing. Throttle: a metro leaves every 5 minutes no matter how many people come.',
      code: `function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

function throttle(fn, wait) {
  let last = 0;
  return (...args) => {
    const now = Date.now();
    if (now - last >= wait) { last = now; fn(...args); }
  };
}`, lang: 'js',
      points: ['Both rely on closures', 'Common in UI and API rate control'],
      mistakes: [],
      qa: [
        ['Debounce vs throttle with examples?', 'Debounce delays until activity stops — search suggestions. Throttle limits to once per interval — infinite scroll checks or window resize.'],
        ['Implement debounce.', 'Return a function that clears the previous timer and sets a new setTimeout for fn with the latest arguments.'],
      ],
    },
    {
      slug: 'js-dom-events', level: 'Intermediate', mins: 9, title: 'DOM, event bubbling and delegation',
      summary: 'Capturing, bubbling, stopPropagation',
      oneLine: 'Events travel down to the target (capturing) and then bubble back up; delegation uses one listener on a parent to handle many children.',
      explain: ['addEventListener(type, fn, { capture }) listens in either phase. event.target is the element clicked; event.currentTarget is the one with the listener. stopPropagation stops the travel; preventDefault stops the browser’s default action.'],
      analogy: 'A ripple in water: it hits the exact spot, then spreads outward to the edges.',
      code: `// one listener for all list items (even ones added later)
document.querySelector("#todo-list").addEventListener("click", (e) => {
  const item = e.target.closest("li");
  if (item) item.classList.toggle("done");
});`, lang: 'js',
      points: ['Delegation saves memory and works for dynamic elements', 'Not all events bubble (focus does not; focusin does)'],
      mistakes: [],
      qa: [
        ['What is event delegation?', 'Attaching one listener to a parent and using event.target to handle clicks on its children, instead of a listener on each child.'],
        ['preventDefault vs stopPropagation?', 'preventDefault stops the default browser behaviour (like following a link). stopPropagation stops the event from moving to other elements.'],
      ],
    },
    {
      slug: 'js-browser-storage', level: 'Intermediate', mins: 8, title: 'Storage, cookies and how the browser loads a page',
      summary: 'localStorage, sessionStorage, cookies, defer/async',
      oneLine: 'localStorage persists until cleared, sessionStorage until the tab closes, and cookies are sent to the server with every request.',
      explain: ['Cookies can be httpOnly (hidden from JS), Secure, SameSite — good for auth. Page load: HTML parsed into DOM, CSS into CSSOM, combined into the render tree, then layout and paint. <script defer> runs after parsing in order; async runs as soon as it downloads.'],
      analogy: 'localStorage is a locker you rent forever; sessionStorage is a locker for today’s visit; a cookie is a badge you show at every door.',
      code: `localStorage.setItem("theme", "dark");
const theme = localStorage.getItem("theme");
sessionStorage.setItem("step", "2");`, lang: 'js',
      points: ['Storage is per origin and about 5–10 MB', 'Never store secrets/JWT in localStorage if XSS is a risk'],
      mistakes: [],
      qa: [
        ['localStorage vs sessionStorage vs cookies?', 'localStorage: persists, ~5–10 MB, JS only. sessionStorage: per tab, cleared on close. Cookies: small (~4 KB), sent with every request, can be httpOnly for security.'],
        ['defer vs async?', 'Both download without blocking parsing. defer runs after HTML is parsed, in order. async runs as soon as it’s downloaded, in any order.'],
      ],
    },
    {
      slug: 'js-generators-modules', level: 'Advanced', mins: 9, title: 'Modules, generators, Map/Set and WeakMap',
      summary: 'Advanced language features',
      oneLine: 'ES modules organise code into files; generators can pause and resume; Map/Set are proper key-value and unique-value collections.',
      explain: ['Map keeps insertion order and allows any key type (objects too). Set stores unique values. WeakMap/WeakSet hold keys weakly so objects can be garbage-collected. Generators (function*) yield values one at a time — useful for lazy sequences.'],
      analogy: 'A generator is a Netflix series: you watch one episode, pause, and continue later from the same place.',
      code: `function* ids() { let i = 1; while (true) yield i++; }
const gen = ids();
gen.next().value; // 1
gen.next().value; // 2

const unique = [...new Set([1, 1, 2, 3])];  // [1, 2, 3]
const cache = new Map(); cache.set(userObj, data);`, lang: 'js',
      points: ['Named vs default exports', 'Dynamic import() loads code on demand', 'WeakMap for private data tied to objects'],
      mistakes: [],
      qa: [
        ['Map vs plain object?', 'Map allows any key type, keeps insertion order, has size, and is faster for frequent adds/removes. Objects have only string/symbol keys and a prototype.'],
        ['What is a generator?', 'A function declared with function* that can pause at yield and resume later, returning an iterator.'],
      ],
    },
    {
      slug: 'js-memory-security', level: 'Advanced', mins: 9, title: 'Garbage collection, memory leaks and XSS',
      summary: 'Performance and security essentials',
      oneLine: 'JS frees memory automatically for objects nothing points to; leaks happen when you keep references by mistake.',
      explain: ['Garbage collection uses mark-and-sweep: start from roots (globals, stack), mark everything reachable, delete the rest. Common leaks: forgotten timers, listeners never removed, growing global caches, detached DOM nodes. XSS is injecting script into your page — never put untrusted HTML into innerHTML.'],
      analogy: 'A cleaner throws away anything no one is holding on to — but if you keep holding old newspapers, the room fills up.',
      code: `// leak: interval never cleared
const id = setInterval(update, 1000);
// fix
clearInterval(id);

// XSS risk
el.innerHTML = userComment;   // dangerous
el.textContent = userComment; // safe`, lang: 'js',
      points: ['Use Chrome DevTools Memory tab for heap snapshots', 'CSP headers reduce XSS impact', 'Sanitise HTML with a library like DOMPurify'],
      mistakes: [],
      qa: [
        ['How does garbage collection work in JS?', 'Mark-and-sweep: the engine marks all objects reachable from roots and frees the unreachable ones.'],
        ['What are common memory leaks?', 'Uncleared intervals, event listeners not removed, closures holding big data, global variables, and detached DOM nodes still referenced.'],
      ],
    },
  ],
};
