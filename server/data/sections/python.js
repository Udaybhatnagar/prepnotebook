import { V, search } from '../videos.js';

export default {
  slug: 'python', name: 'Python', code: 'Py', bg: '#DBEAFE', fg: '#1E40AF',
  sub: 'Basics to decorators, generators and async',
  description: 'Python is asked for backend, data and ML roles. Start with data types and mutability, then the interview favourites: decorators, generators, the GIL and memory.',
  tracks: null,
  videos: [V.harryPython, V.krishPython, search('Python interview questions in Hindi')],
  topics: [
    {
      slug: 'py-basics-types', level: 'Beginner', mins: 7, title: 'Variables, data types and mutability',
      summary: 'What can change and what cannot',
      oneLine: 'In Python, variables are names pointing to objects; some objects can change (mutable) and some can’t (immutable).',
      explain: ['Immutable: int, float, str, tuple, frozenset, bool. Mutable: list, dict, set, most objects. Python is dynamically typed (types belong to values, not variables) and strongly typed (no silent "5" + 5).'],
      analogy: 'A name tag stuck on a box: re-assigning moves the tag to a different box; mutating changes what is inside the box.',
      code: `a = [1, 2]
b = a          # same list
b.append(3)
print(a)       # [1, 2, 3]

s = "hi"
t = s
t += "!"       # new string object
print(s)       # "hi"
print(a is b)  # True  (same object)
print([1] == [1], [1] is [1])  # True False`, lang: 'python',
      points: ['== compares value, is compares identity', 'Only immutable types can be dict keys', 'Everything in Python is an object'],
      mistakes: [],
      qa: [
        ['Mutable vs immutable types?', 'Mutable objects (list, dict, set) can be changed in place. Immutable ones (int, str, tuple) can’t — any change creates a new object.'],
        ['is vs ==?', '== checks if values are equal; is checks if both names point to the very same object.'],
        ['Is Python dynamically or statically typed?', 'Dynamically typed (types checked at runtime, a variable can hold any type) and strongly typed (it won’t silently mix types like "5" + 5).'],
      ],
    },
    {
      slug: 'py-collections', level: 'Beginner', mins: 9, title: 'List, tuple, set, dict and comprehensions',
      summary: 'Choosing the right collection',
      oneLine: 'List = ordered and changeable, tuple = ordered and fixed, set = unique items, dict = key → value.',
      explain: ['Lookups: list `in` is O(n); set and dict `in` are O(1) on average. Comprehensions build collections in one readable line.'],
      analogy: 'List = shopping list, tuple = your date of birth (never changes), set = unique stamps in a collection, dict = a phone book.',
      code: `squares = [x * x for x in range(6) if x % 2 == 0]   # [0, 4, 16]
counts = {}
for w in "a b a c".split():
    counts[w] = counts.get(w, 0) + 1                    # {'a': 2, 'b': 1, 'c': 1}
unique = {x % 3 for x in range(10)}                     # {0, 1, 2}
inverted = {v: k for k, v in {"a": 1, "b": 2}.items()}

from collections import Counter, defaultdict, deque
Counter("banana").most_common(1)   # [('a', 3)]`, lang: 'python',
      points: ['Tuples are faster and hashable', 'dict keeps insertion order (3.7+)', 'deque for O(1) pops from both ends'],
      mistakes: ['list.pop(0) in a loop — O(n) each time; use deque'],
      qa: [
        ['List vs tuple?', 'Lists are mutable and use more memory; tuples are immutable, slightly faster, and can be dict keys. Use tuples for fixed records.'],
        ['How is dict lookup O(1)?', 'Dicts are hash tables: the key’s hash decides which slot to check, so finding a key doesn’t depend on the number of items (on average).'],
      ],
    },
    {
      slug: 'py-functions-args', level: 'Beginner', mins: 8, title: 'Functions, *args, **kwargs and lambda',
      summary: 'Flexible function signatures',
      oneLine: '*args collects extra positional arguments into a tuple; **kwargs collects extra keyword arguments into a dict.',
      explain: ['Default arguments are evaluated once when the function is defined — so a mutable default like [] is shared between calls (classic bug). lambda creates small anonymous functions for sort keys and map/filter.'],
      analogy: '*args is a bag for any number of items; **kwargs is a bag of labelled items.',
      code: `def order(item, *extras, **options):
    print(item, extras, options)

order("pizza", "coke", "fries", size="L", spicy=True)
# pizza ('coke', 'fries') {'size': 'L', 'spicy': True}

def add(x, items=None):          # fix for mutable default
    items = [] if items is None else items
    items.append(x)
    return items

people.sort(key=lambda p: p["age"])`, lang: 'python',
      points: ['Positional → *args → keyword-only → **kwargs', 'Python passes object references (“call by sharing”)'],
      mistakes: ['def f(x, items=[]) — the list keeps growing across calls'],
      qa: [
        ['What are *args and **kwargs?', '*args collects extra positional arguments as a tuple; **kwargs collects extra keyword arguments as a dict. They let a function accept a flexible number of arguments.'],
        ['Why is a mutable default argument dangerous?', 'Defaults are created once when the function is defined, so every call shares the same list/dict. Use None and create a new one inside.'],
        ['Is Python pass-by-value or pass-by-reference?', 'Neither exactly — it passes references to objects. Mutating a passed list changes it for the caller; re-assigning the parameter does not.'],
      ],
    },
    {
      slug: 'py-oop', level: 'Intermediate', mins: 10, title: 'OOP in Python: classes, dunder methods, @property',
      summary: '__init__, __str__, inheritance, MRO',
      oneLine: 'Python classes use __init__ to set up objects and “dunder” (double underscore) methods to plug into built-in behaviour like printing, comparing and adding.',
      explain: ['self is the current object. @classmethod gets the class (cls), @staticmethod gets neither. @property makes a method look like an attribute with validation. With multiple inheritance, Python follows the MRO (method resolution order, C3 linearisation).'],
      analogy: 'Dunder methods are the sockets that let your custom object plug into Python’s built-in features.',
      code: `class Money:
    def __init__(self, amount):
        self.amount = amount
    def __add__(self, other):
        return Money(self.amount + other.amount)
    def __repr__(self):
        return f"Money({self.amount})"
    @property
    def rupees(self):
        return f"₹{self.amount}"

print(Money(10) + Money(5))   # Money(15)`, lang: 'python',
      points: ['__str__ for users, __repr__ for developers', '_name is “internal” by convention; __name triggers name mangling', 'super() follows the MRO'],
      mistakes: [],
      qa: [
        ['classmethod vs staticmethod?', 'A classmethod receives the class as cls and is often used for alternate constructors. A staticmethod receives nothing — it’s just a function grouped inside the class.'],
        ['What is MRO?', 'Method Resolution Order — the order Python searches parent classes for a method in multiple inheritance. See it with ClassName.__mro__.'],
      ],
    },
    {
      slug: 'py-decorators', level: 'Intermediate', mins: 10, title: 'Decorators',
      summary: 'Wrap a function to add behaviour',
      oneLine: 'A decorator is a function that takes a function and returns a new function with extra behaviour — without changing the original code.',
      explain: ['@timer above a function is the same as func = timer(func). Used for logging, timing, caching (functools.lru_cache), auth checks in Flask/Django. Use functools.wraps to keep the original name and docstring.'],
      analogy: 'Gift wrapping: the gift stays the same, but now it has wrapping paper and a card.',
      code: `import time, functools

def timer(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        print(f"{func.__name__} took {time.perf_counter() - start:.3f}s")
        return result
    return wrapper

@timer
def slow_sum(n):
    return sum(range(n))

@functools.lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)`, lang: 'python',
      points: ['Decorators rely on closures', 'Decorators with arguments need one more level of nesting'],
      mistakes: [],
      qa: [
        ['What is a decorator? Write one.', 'A callable that takes a function and returns a wrapped version adding behaviour — e.g. a timer decorator that measures execution time using an inner wrapper(*args, **kwargs).'],
        ['Why use functools.wraps?', 'It copies the original function’s name, docstring and metadata onto the wrapper, so debugging and introspection still work.'],
      ],
    },
    {
      slug: 'py-generators', level: 'Intermediate', mins: 9, title: 'Iterators and generators',
      summary: 'yield and lazy evaluation',
      oneLine: 'A generator produces values one at a time with yield, using very little memory, instead of building a whole list.',
      explain: ['An iterator has __iter__ and __next__. Generator functions (with yield) create iterators automatically and remember where they paused. Generator expressions use ( ) instead of [ ].'],
      analogy: 'A tap gives water as you need it; a list is a full tank you must store first.',
      code: `def read_lines(path):
    with open(path) as f:
        for line in f:
            yield line.strip()

total = sum(len(l) for l in read_lines("big.txt"))   # constant memory

nums = (x * x for x in range(10**9))   # no huge list created
next(nums)  # 0`, lang: 'python',
      points: ['A generator can be consumed only once', 'yield from delegates to another iterable'],
      mistakes: [],
      qa: [
        ['Generator vs list?', 'A list stores all items in memory at once. A generator computes items on demand, so it’s memory-efficient for large or infinite sequences, but can be iterated only once.'],
        ['yield vs return?', 'return ends the function and gives back one value. yield gives back a value and pauses, so the function can resume from that point next time.'],
      ],
    },
    {
      slug: 'py-exceptions-files', level: 'Beginner', mins: 7, title: 'Exceptions, files and context managers',
      summary: 'try/except/else/finally and with',
      oneLine: 'Handle errors with try/except, and use with blocks so files and connections are always closed.',
      explain: ['else runs if no exception; finally always runs. A context manager defines __enter__ and __exit__ — with guarantees cleanup even if an error happens.'],
      analogy: '`with` is a hotel room that locks itself when you leave, even if you leave in a hurry.',
      code: `try:
    value = int(input())
except ValueError:
    print("Not a number")
else:
    print("Got", value)
finally:
    print("Done")

with open("data.txt", "w") as f:
    f.write("hello")   # file closed automatically`, lang: 'python',
      points: ['Catch specific exceptions, not bare except', 'raise ... from err keeps the original cause'],
      mistakes: [],
      qa: [
        ['What is a context manager?', 'An object with __enter__ and __exit__ used with the with statement to set up and reliably clean up resources (files, locks, DB connections).'],
      ],
    },
    {
      slug: 'py-gil-concurrency', level: 'Advanced', mins: 11, title: 'GIL, threading, multiprocessing and asyncio',
      summary: 'Concurrency in Python',
      oneLine: 'The GIL lets only one thread run Python bytecode at a time, so threads help with waiting (I/O) but not with CPU-heavy work — use processes for that.',
      explain: ['threading: good for I/O-bound tasks (network calls). multiprocessing: separate processes, each with its own GIL — true parallel CPU work. asyncio: one thread, an event loop and async/await — great for thousands of network connections. (Python 3.13 adds an experimental free-threaded build without the GIL.)'],
      analogy: 'The GIL is a single microphone in a meeting: many people (threads) can be in the room, but only one speaks at a time.',
      code: `import asyncio, aiohttp

async def fetch(session, url):
    async with session.get(url) as r:
        return await r.text()

async def main(urls):
    async with aiohttp.ClientSession() as s:
        return await asyncio.gather(*(fetch(s, u) for u in urls))`, lang: 'python',
      points: ['I/O-bound → threads or asyncio', 'CPU-bound → multiprocessing', 'concurrent.futures gives a simple pool API'],
      mistakes: [],
      qa: [
        ['What is the GIL?', 'The Global Interpreter Lock in CPython allows only one thread to execute Python bytecode at a time. It simplifies memory management but limits multi-core CPU parallelism with threads.'],
        ['Threading vs multiprocessing vs asyncio?', 'Threading for I/O waits, multiprocessing for CPU-heavy parallel work, asyncio for very many concurrent I/O tasks on a single thread.'],
      ],
    },
    {
      slug: 'py-memory', level: 'Advanced', mins: 8, title: 'Memory management and shallow vs deep copy',
      summary: 'Reference counting and garbage collection',
      oneLine: 'Python frees an object when its reference count reaches zero, and a cycle detector cleans up objects that point to each other.',
      explain: ['copy.copy makes a shallow copy (new outer container, same inner objects); copy.deepcopy copies everything recursively. Small integers and some strings are cached (interned), which is why `is` sometimes surprises people.'],
      analogy: 'A shallow copy photocopies a folder’s index page but the papers inside are shared; a deep copy photocopies every paper.',
      code: `import copy
a = [[1, 2], [3]]
b = copy.copy(a)
c = copy.deepcopy(a)
a[0].append(99)
print(b[0], c[0])   # [1, 2, 99] [1, 2]`, lang: 'python',
      points: ['sys.getrefcount shows reference counts', '__slots__ reduces per-object memory'],
      mistakes: [],
      qa: [
        ['How does Python manage memory?', 'Private heap managed by the interpreter, reference counting to free objects immediately, plus a generational garbage collector to clean reference cycles.'],
        ['Shallow vs deep copy?', 'Shallow copy duplicates only the outer object; nested objects are shared. Deep copy recursively duplicates all nested objects.'],
      ],
    },
    {
      slug: 'py-modules-env', level: 'Beginner', mins: 6, title: 'Modules, packages, pip and virtual environments',
      summary: 'Organising and isolating projects',
      oneLine: 'A module is a .py file, a package is a folder of modules, and a virtual environment keeps each project’s packages separate.',
      explain: ['if __name__ == "__main__": runs code only when the file is executed directly, not when imported. venv creates an isolated environment; requirements.txt lists dependencies.'],
      analogy: 'A virtual environment is a separate toolbox for each project so tools don’t get mixed up.',
      code: `python -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate
pip install requests
pip freeze > requirements.txt`, lang: 'bash',
      points: ['__init__.py marks a regular package', 'Absolute imports are clearer than relative ones'],
      mistakes: [],
      qa: [
        ['What does if __name__ == "__main__" do?', 'It checks whether the file is run directly. Code inside it runs only then, not when the file is imported as a module.'],
        ['Why use virtual environments?', 'To give each project its own versions of packages so they don’t conflict with other projects or the system Python.'],
      ],
    },
  ],
};
