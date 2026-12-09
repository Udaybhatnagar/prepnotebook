// MERN Stack OA question bank. Validate with: npm run oa:validate
export default [
  // ------------------------------------------------------------------ Test 1
  {
    number: 1, title: 'MERN Basics', level: 'Beginner', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'mern-t1-q01', type: 'single',
        prompt: 'Which MongoDB method inserts several documents in one call?',
        options: ['insertAll()', 'addMany()', 'insertMany()', 'bulkAdd()'],
        correct: [2],
        explanation: 'insertMany() takes an array of documents and inserts them in one round trip. The other names are not MongoDB methods.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-crud', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q02', type: 'single',
        prompt: 'How does MongoDB store a single record?',
        options: [
          'As a row in a table with fixed columns',
          'As a document (BSON, like a JSON object) inside a collection',
          'As a plain text line in a log file',
          'As a key-value pair that lives only in memory',
        ],
        correct: [1],
        explanation: 'MongoDB is a document database: each record is a JSON-like document stored as BSON inside a collection. Documents in the same collection can have different fields.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q03', type: 'single',
        prompt: 'An Express route is defined as app.get("/users/:id", handler). For the request GET /users/42?page=2, where do you read the value 42?',
        options: ['req.query.id', 'req.body.id', 'req.headers.id', 'req.params.id'],
        correct: [3],
        explanation: 'Values from the URL path (the :id part) are in req.params. The query string (?page=2) is in req.query, and the JSON payload is in req.body.',
        topicTag: 'Express routing', topicSlug: 'express-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q04', type: 'single',
        prompt: 'An Express middleware function neither calls next() nor sends a response. What happens to the request?',
        options: [
          'Express automatically calls next() for you',
          'Express sends a 404 Not Found response',
          'The request hangs until the client times out',
          'Express throws an error and sends a 500 response',
        ],
        correct: [2],
        explanation: 'Express only moves on when you call next() or end the response. If you do neither, nothing else runs and the client waits until it times out.',
        topicTag: 'Express middleware', topicSlug: 'express-middleware', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q05', type: 'single',
        prompt: 'A POST /api/products request successfully creates a new product. Which status code is the best fit?',
        options: ['201 Created', '200 OK', '204 No Content', '202 Accepted'],
        correct: [0],
        explanation: '201 Created tells the client a new resource was made, and it usually comes with the new object in the body. 200 is for a general success, and 204 means there is no body.',
        topicTag: 'REST & errors', topicSlug: 'express-errors-rest', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q06', type: 'single',
        prompt: 'Why do you write className instead of class in JSX?',
        options: [
          'class only works in class components',
          'class is a reserved word in JavaScript, and JSX compiles to JavaScript',
          'className makes the styles load faster',
          'Browsers do not understand the class attribute',
        ],
        correct: [1],
        explanation: 'JSX is turned into JavaScript function calls, and class is a reserved JavaScript keyword. React uses the DOM property name className instead.',
        topicTag: 'React basics', topicSlug: 'react-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q07', type: 'single',
        prompt: 'Which statement about props in React is correct?',
        options: [
          'A child component can change its props directly to update the parent',
          'Props are private data that only the component itself can set',
          'Changing a prop inside the child immediately re-renders the parent',
          'Props are read-only inputs that a parent passes down to a child',
        ],
        correct: [3],
        explanation: 'Props flow down from parent to child and must be treated as read-only. To change data, the child calls a callback prop and the parent updates its own state.',
        topicTag: 'Props & state', topicSlug: 'react-props-state', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q08', type: 'single',
        prompt: 'You render a to-do list where items can be added, deleted and reordered. What should you use as the key for each item?',
        options: ['The array index', 'Math.random()', 'A stable unique id from the data, like todo.id', 'The item text'],
        correct: [2],
        explanation: 'A stable id lets React match each item between renders even when the order changes. Indexes shift when items move, random keys change every render, and text may not be unique.',
        topicTag: 'React basics', topicSlug: 'react-lists-keys', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q09', type: 'single',
        prompt: 'Which file records the exact installed version of every package so that every developer gets the same dependency tree?',
        options: ['package.json', 'package-lock.json', 'node_modules/.bin', '.npmrc'],
        correct: [1],
        explanation: 'package-lock.json pins the exact versions npm installed. package.json only lists allowed version ranges like ^1.2.3.',
        topicTag: 'Node basics', topicSlug: 'node-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q10', type: 'multi',
        prompt: 'Which of these are real MongoDB query operators? (Select all that apply.)',
        options: ['$gt', '$between', '$in', '$or'],
        correct: [0, 2, 3],
        explanation: '$gt means greater than, $in matches any value in a list, and $or combines conditions. MongoDB has no $between; you combine $gte and $lte instead.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-crud', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q11', type: 'multi',
        prompt: 'Which of these are rules of JSX? (Select all that apply.)',
        options: [
          'Custom component names must start with a capital letter',
          'A component must return a single parent element or a fragment',
          'You must write HTML attributes exactly as in HTML, for example onclick',
          'JavaScript expressions go inside curly braces { }',
        ],
        correct: [0, 1, 3],
        explanation: 'Capitalised names tell React it is a component, one root (or <>…</>) is required, and { } embeds JavaScript. Event attributes are camelCase in JSX, such as onClick, not onclick.',
        topicTag: 'React basics', topicSlug: 'react-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q12', type: 'multi',
        prompt: 'Which statements about Node.js are true? (Select all that apply.)',
        options: [
          'It runs JavaScript outside the browser using the V8 engine',
          'It is a web framework built on top of Express',
          'Your JavaScript runs on a single main thread with an event loop',
          'It cannot read or write files on disk',
        ],
        correct: [0, 2],
        explanation: 'Node is a runtime that uses V8 and runs your JS on one main thread with an event loop. Express is built on Node, not the other way round, and Node has the fs module for files.',
        topicTag: 'Node basics', topicSlug: 'node-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q13', type: 'output',
        prompt: 'What does this print?',
        code: `console.log('A');
setTimeout(() => console.log('B'), 0);
console.log('C');`,
        lang: 'javascript',
        options: ['A B C', 'A C B', 'B A C', 'C A B'],
        correct: [1],
        explanation: 'All synchronous code runs first, so A and C print. The setTimeout callback waits for the timers phase of the event loop, even with a 0 ms delay, so B prints last.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q14', type: 'output',
        prompt: 'This is the usual way to update an object in React state. What is logged to the console?',
        code: `const user = { name: 'Riya', city: 'Pune' };
const updated = { ...user, city: 'Goa' };
console.log(user.city, updated.city);`,
        lang: 'javascript',
        options: ['Goa Goa', 'Pune Pune', 'Pune Goa', 'Goa Pune'],
        correct: [2],
        explanation: 'The spread creates a new object and the later city: "Goa" overrides the copied value. The original user object is not changed, which is exactly why React can detect the update.',
        topicTag: 'Props & state', topicSlug: 'react-props-state', difficulty: 'easy',
      },
      {
        id: 'mern-t1-q15', type: 'output',
        prompt: 'A component uses this code to decide which to-do ids to show. What does it print?',
        code: `const todos = [
  { id: 1, done: true },
  { id: 2, done: false },
  { id: 3, done: false },
];
console.log(todos.filter(t => !t.done).map(t => t.id));`,
        lang: 'javascript',
        options: ['[ 1 ]', '[ false, false ]', '[ 1, 2, 3 ]', '[ 2, 3 ]'],
        correct: [3],
        explanation: 'filter keeps only the items where done is false (ids 2 and 3), and map then turns each kept item into its id.',
        topicTag: 'React basics', topicSlug: 'react-lists-keys', difficulty: 'easy',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 2
  {
    number: 2, title: 'Building Blocks', level: 'Beginner–Intermediate', durationMin: 20, passPercent: 60,
    questions: [
      {
        id: 'mern-t2-q01', type: 'single',
        prompt: 'A user document is { name: "Aman", age: 22, city: "Delhi" }. You run updateOne({ name: "Aman" }, { $set: { age: 23 } }). What does the document look like afterwards?',
        options: [
          '{ name: "Aman", age: 23, city: "Delhi" }',
          '{ age: 23 }',
          '{ name: "Aman", age: 23 }',
          'Nothing changes, because updateOne needs replaceOne for numbers',
        ],
        correct: [0],
        explanation: '$set changes only the fields you list and keeps every other field. Only replaceOne swaps out the whole document.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-crud', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q02', type: 'single',
        prompt: 'Every profile page shows a user together with their 2–3 saved addresses. Addresses are never shared between users. What is the best schema?',
        options: [
          'A separate addresses collection, one document per address with a userId',
          'Embed an addresses array inside the user document',
          'A separate database for addresses',
          'Store addresses as one long comma-separated string',
        ],
        correct: [1],
        explanation: 'The data is small, bounded, owned by one user and always read with the user, which is the classic case for embedding. One read returns everything.',
        topicTag: 'Schema design', topicSlug: 'mongodb-schema-design', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q03', type: 'single',
        prompt: 'What does passing { timestamps: true } to a Mongoose schema do?',
        options: [
          'Adds a TTL index that deletes documents after a day',
          'Stores the time each query took',
          'Adds createdAt and updatedAt fields that Mongoose fills in for you',
          'Converts every Date field to a Unix number',
        ],
        correct: [2],
        explanation: 'With timestamps: true, Mongoose adds createdAt and updatedAt to the schema and sets them on create and update.',
        topicTag: 'Mongoose', topicSlug: 'mongoose', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q04', type: 'single',
        prompt: 'What is express.Router() mainly used for?',
        options: [
          'Starting the HTTP server on a port',
          'Parsing JSON request bodies',
          'Sending requests to other APIs',
          'Grouping related routes into a mini app that you mount with app.use("/api/users", router)',
        ],
        correct: [3],
        explanation: 'A Router is a small, mountable set of routes and middleware. It keeps code organised, for example one router file per resource.',
        topicTag: 'Express routing', topicSlug: 'express-intro', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q05', type: 'single',
        prompt: 'You want to store a JWT in the browser so that malicious JavaScript injected by an XSS attack cannot read it. Where should it go?',
        options: ['localStorage', 'An httpOnly cookie', 'sessionStorage', 'A global JavaScript variable'],
        correct: [1],
        explanation: 'An httpOnly cookie is sent with requests automatically but cannot be read by page JavaScript. Anything in localStorage, sessionStorage or a variable can be read by injected scripts.',
        topicTag: 'Auth & security', topicSlug: 'express-auth-jwt', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q06', type: 'single',
        prompt: 'When does useEffect(() => { ... }, []) run its effect?',
        options: [
          'Once, after the component first renders (mounts)',
          'After every render',
          'Before the first render',
          'Only when the component unmounts',
        ],
        correct: [0],
        explanation: 'An empty dependency array means the effect has nothing to watch, so it runs once after mount. With no array at all it would run after every render.',
        topicTag: 'React hooks', topicSlug: 'react-useeffect', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q07', type: 'single',
        prompt: 'What makes an <input> a controlled component in React?',
        options: [
          'It has a ref attached with useRef',
          'It has a defaultValue attribute',
          'Its value comes from React state and an onChange handler updates that state',
          'It is wrapped in a <form> element',
        ],
        correct: [2],
        explanation: 'In a controlled input React state is the single source of truth: value={state} shows it and onChange writes every keystroke back to state.',
        topicTag: 'Props & state', topicSlug: 'react-forms', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q08', type: 'single',
        prompt: 'In a React Router app, why should you use <Link to="/about"> instead of <a href="/about"> for internal pages?',
        options: [
          '<a> tags are not allowed in JSX',
          '<Link> changes the URL and view without a full page reload, so app state is kept',
          '<Link> makes the page load from the server faster',
          '<Link> is needed for search engines to find the page',
        ],
        correct: [1],
        explanation: 'A plain <a> makes the browser request a new page and restart the app. <Link> updates the URL with the History API and lets the router swap the component.',
        topicTag: 'React Router', topicSlug: 'react-router-data', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q09', type: 'single',
        prompt: 'package.json lists "express": "^4.18.2". Which versions can npm install for it?',
        options: [
          'Only exactly 4.18.2',
          'Any 4.18.x patch release, but not 4.19.0',
          'Any version at all, including 5.0.0',
          'Any 4.x.y version that is 4.18.2 or newer, but not 5.0.0',
        ],
        correct: [3],
        explanation: 'The caret ^ allows minor and patch updates within the same major version. A tilde ~ would allow only patch updates.',
        topicTag: 'Node basics', topicSlug: 'node-intro', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q10', type: 'multi',
        prompt: 'Which of these status codes mean the client made a mistake (a 4xx client error)? (Select all that apply.)',
        options: ['400 Bad Request', '404 Not Found', '503 Service Unavailable', '403 Forbidden'],
        correct: [0, 1, 3],
        explanation: '4xx codes say the request itself was wrong or not allowed. 503 is a 5xx code, which means the server had the problem.',
        topicTag: 'REST & errors', topicSlug: 'express-errors-rest', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q11', type: 'multi',
        prompt: 'Which of these follow the rules of hooks? (Select all that apply.)',
        options: [
          'Calling useState inside an if block that checks a prop',
          'Calling useState at the top level of a function component',
          'Calling useEffect at the top level of a custom hook named useOnline',
          'Calling useContext inside a plain helper function that is neither a component nor a hook',
        ],
        correct: [1, 2],
        explanation: 'Hooks must be called at the top level of components or custom hooks, so React sees them in the same order every render. Conditional calls and calls from plain functions break that rule.',
        topicTag: 'React hooks', topicSlug: 'react-context-hooks', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q12', type: 'multi',
        prompt: 'What does Mongoose add on top of the plain MongoDB Node.js driver? (Select all that apply.)',
        options: [
          'Middleware hooks such as pre("save")',
          'Automatic sharding of collections',
          'Schemas with types, defaults and validation',
          'populate() to replace stored ids with the referenced documents',
        ],
        correct: [0, 2, 3],
        explanation: 'Mongoose is an ODM that adds schemas, validation, hooks and populate. Sharding is a feature of the MongoDB server cluster, not of Mongoose.',
        topicTag: 'Mongoose', topicSlug: 'mongoose', difficulty: 'easy',
      },
      {
        id: 'mern-t2-q13', type: 'output',
        prompt: 'What does this print in Node.js?',
        code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');`,
        lang: 'javascript',
        options: ['1 2 3 4', '1 4 2 3', '1 4 3 2', '1 3 4 2'],
        correct: [2],
        explanation: 'Synchronous logs 1 and 4 run first. Promise callbacks are microtasks and run as soon as the current code finishes, before the timer callback, so 3 comes before 2.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q14', type: 'output',
        prompt: 'What is logged to the console?',
        code: `async function load() {
  console.log('B');
  await null;
  console.log('D');
}
console.log('A');
load();
console.log('C');`,
        lang: 'javascript',
        options: ['A B C D', 'A B D C', 'A C B D', 'B D A C'],
        correct: [0],
        explanation: 'An async function runs synchronously until its first await, so B prints right after A. The await pauses load, C prints, and the rest of load (D) runs afterwards as a microtask.',
        topicTag: 'Async JS', topicSlug: 'node-async-patterns', difficulty: 'medium',
      },
      {
        id: 'mern-t2-q15', type: 'output',
        prompt: 'A developer updates a list like this before calling setItems(next). What does this print?',
        code: `const prev = ['milk', 'eggs'];
const next = prev;
next.push('bread');
console.log(prev === next, prev.length);`,
        lang: 'javascript',
        options: ['false 2', 'true 3', 'false 3', 'true 2'],
        correct: [1],
        explanation: 'next is the same array as prev, so push changes both and they are still equal. React compares state by reference, so it may skip the re-render; use [...prev, "bread"] instead.',
        topicTag: 'Props & state', topicSlug: 'react-props-state', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 3
  {
    number: 3, title: 'Intermediate MERN', level: 'Intermediate', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'mern-t3-q01', type: 'single',
        prompt: 'explain("executionStats") for a slow query shows a COLLSCAN stage. What does that tell you?',
        options: [
          'The query used a compound index',
          'The results came from the cache',
          'MongoDB checked every document because no suitable index was used',
          'The query was split across several shards',
        ],
        correct: [2],
        explanation: 'COLLSCAN means a full collection scan. Adding an index on the filtered fields would change it to an IXSCAN that jumps straight to matching documents.',
        topicTag: 'Indexes', topicSlug: 'mongodb-indexes', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q02', type: 'single',
        prompt: 'An order document has items: [{ sku: "A" }, { sku: "B" }, { sku: "C" }]. What does { $unwind: "$items" } output for this order?',
        options: [
          'One document with items sorted by sku',
          'Three documents, each with a single item in the items field',
          'One document with items turned into an object',
          'Three separate collections',
        ],
        correct: [1],
        explanation: '$unwind creates one output document per array element, copying the other fields. This lets you group or filter on individual items.',
        topicTag: 'Aggregation', topicSlug: 'mongodb-aggregation', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q03', type: 'single',
        prompt: 'Why is embedding every comment inside the post document a bad idea for a post that may go viral?',
        options: [
          'MongoDB cannot store arrays of objects',
          'Embedded data cannot be indexed',
          'Embedded comments are always read in random order',
          'The array grows without limit and the document can hit the 16 MB size limit',
        ],
        correct: [3],
        explanation: 'A single document is limited to 16 MB, and huge arrays also make every read and update slower. Unbounded data like comments should go in its own collection with a postId reference.',
        topicTag: 'Schema design', topicSlug: 'mongodb-schema-design', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q04', type: 'single',
        prompt: 'A Post schema has author: { type: ObjectId, ref: "User" }. What does Post.find().populate("author", "name") do?',
        options: [
          'Replaces each author id with the matching user document (only its name and _id), using an extra query',
          'Creates a new user for every post',
          'Joins the collections inside MongoDB with a permanent foreign key',
          'Copies the author name into the post document on disk',
        ],
        correct: [0],
        explanation: 'populate runs a second query on the users collection and swaps each id for the found document in the result. The second argument selects which fields to return; _id is included by default.',
        topicTag: 'Mongoose', topicSlug: 'mongoose', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q05', type: 'single',
        prompt: 'How does Express recognise a middleware function as an error handler?',
        options: [
          'Its name must start with "error"',
          'It has four parameters: (err, req, res, next)',
          'It must be registered with app.error()',
          'It must be the first middleware registered',
        ],
        correct: [1],
        explanation: 'Express checks the function’s number of parameters. A function with four arguments is treated as error-handling middleware and is called when next(err) is used.',
        topicTag: 'Express middleware', topicSlug: 'express-middleware', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q06', type: 'single',
        prompt: 'Which statement about the payload part of a JWT is true?',
        options: [
          'It is encrypted, so it is safe to store passwords in it',
          'It can only be read by the server that signed it',
          'It is only base64url-encoded, so anyone holding the token can read it; never put secrets in it',
          'It changes on every request automatically',
        ],
        correct: [2],
        explanation: 'A normal JWT is signed, not encrypted. The signature stops tampering, but the payload is readable by anyone who decodes it.',
        topicTag: 'Auth & security', topicSlug: 'express-auth-jwt', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q07', type: 'single',
        prompt: 'A user with role "user" is logged in with a valid token and calls DELETE /api/admin/users/5, which only admins may use. Which status code fits best?',
        options: ['401 Unauthorized', '404 Not Found', '400 Bad Request', '403 Forbidden'],
        correct: [3],
        explanation: '403 means the server knows who you are but you are not allowed to do this. 401 is for a missing or invalid login.',
        topicTag: 'REST & errors', topicSlug: 'express-errors-rest', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q08', type: 'single',
        prompt: 'When does React run the cleanup function returned from useEffect?',
        options: [
          'Before the effect runs again and when the component unmounts',
          'Only once, right after the first render',
          'Only when the page is refreshed',
          'Right after every state update, before rendering',
        ],
        correct: [0],
        explanation: 'React cleans up the old effect before running the new one (when dependencies change) and again on unmount. That is where you clear timers and remove listeners.',
        topicTag: 'React hooks', topicSlug: 'react-useeffect', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q09', type: 'single',
        prompt: 'You store a timer id with const timerRef = useRef(null) and later set timerRef.current = id. What happens?',
        options: [
          'The component re-renders with the new id',
          'React throws an error because refs are read-only',
          'The value is kept across renders but no re-render happens',
          'The value is lost on the next render',
        ],
        correct: [2],
        explanation: 'useRef gives a box that survives re-renders. Changing .current does not trigger a render, which makes it ideal for timer ids, DOM nodes and previous values.',
        topicTag: 'React hooks', topicSlug: 'react-context-hooks', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q10', type: 'single',
        prompt: 'In a Redux Toolkit createSlice reducer you write state.items.push(action.payload). Why is this allowed even though Redux state must not be mutated?',
        options: [
          'Redux Toolkit uses Immer, which turns these "mutations" into a new immutable state',
          'Redux deep-copies the whole store before every action',
          'Arrays in Redux are always copied automatically by JavaScript',
          'It is not allowed; it only works by accident',
        ],
        correct: [0],
        explanation: 'createSlice wraps reducers with Immer. You write simple mutating code on a draft, and Immer produces a new state object for you.',
        topicTag: 'Props & state', topicSlug: 'react-state-management', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q11', type: 'single',
        prompt: 'The route is <Route path="/products/:id" element={<Product />} />. How does Product read the id from the URL?',
        options: ['props.id', 'useParams()', 'useNavigate()', 'window.id'],
        correct: [1],
        explanation: 'useParams returns an object of the dynamic URL segments, so const { id } = useParams() gives the id. useNavigate is for changing the URL in code.',
        topicTag: 'React Router', topicSlug: 'react-router-data', difficulty: 'easy',
      },
      {
        id: 'mern-t3-q12', type: 'single',
        prompt: 'Which statement about ES modules in Node.js is true?',
        options: [
          'They use require() and module.exports',
          'They are loaded synchronously, exactly like CommonJS',
          'They are only supported in the browser',
          'They use import/export and allow top-level await',
        ],
        correct: [3],
        explanation: 'ES modules are the JavaScript standard: import/export syntax, asynchronous loading, and await at the top level. require/module.exports belong to CommonJS.',
        topicTag: 'Node basics', topicSlug: 'node-intro', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q13', type: 'multi',
        prompt: 'Which statements about MongoDB indexes are true? (Select all that apply.)',
        options: [
          'They speed up queries that filter or sort on the indexed fields',
          'They slow down writes, because each index must be updated too',
          'MongoDB automatically creates an index on every field',
          'A unique index rejects documents with duplicate values for that field',
        ],
        correct: [0, 1, 3],
        explanation: 'Indexes make reads fast but cost write time and memory. MongoDB only creates the _id index automatically; you add the others.',
        topicTag: 'Indexes', topicSlug: 'mongodb-indexes', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q14', type: 'multi',
        prompt: 'Which of these make a React function component re-render? (Select all that apply.)',
        options: [
          'Its own state changes through a setter',
          'Its parent component re-renders',
          'A ref it owns gets a new .current value',
          'A context value it reads with useContext changes',
        ],
        correct: [0, 1, 3],
        explanation: 'State changes, parent re-renders and context changes all trigger a render. Updating ref.current is invisible to React and does not cause one.',
        topicTag: 'React performance', topicSlug: 'react-performance', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q15', type: 'multi',
        prompt: 'Which of these are stream types in Node.js? (Select all that apply.)',
        options: ['Readable', 'Cached', 'Duplex', 'Transform'],
        correct: [0, 2, 3],
        explanation: 'Node has four stream types: Readable, Writable, Duplex and Transform. There is no Cached stream type.',
        topicTag: 'Streams', topicSlug: 'node-streams', difficulty: 'easy',
      },
      {
        id: 'mern-t3-q16', type: 'multi',
        prompt: 'Which are good practices for login with passwords and JWTs? (Select all that apply.)',
        options: [
          'Hash passwords with bcrypt before saving them',
          'Put the user’s password hash in the JWT payload so the server can re-check it',
          'Give access tokens a short expiry, such as 15 minutes',
          'Keep the JWT signing secret in an environment variable, not in code',
        ],
        correct: [0, 2, 3],
        explanation: 'bcrypt hashing, short-lived tokens and secrets in env variables are standard. The payload is readable by anyone, so it should only hold safe data like the user id.',
        topicTag: 'Auth & security', topicSlug: 'express-auth-jwt', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q17', type: 'output',
        prompt: 'What does this print in Node.js?',
        code: `Promise.resolve().then(() => console.log('promise'));
process.nextTick(() => console.log('tick'));
console.log('sync');`,
        lang: 'javascript',
        options: ['sync promise tick', 'tick promise sync', 'sync tick promise', 'promise tick sync'],
        correct: [2],
        explanation: 'Synchronous code runs first. Node then runs the process.nextTick queue before the promise microtask queue, so tick prints before promise.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q18', type: 'output',
        prompt: 'What is logged to the console?',
        code: `const { EventEmitter } = require('node:events');
const bus = new EventEmitter();
let n = 0;
bus.on('hit', () => { n += 1; });
bus.once('hit', () => { n += 10; });
bus.emit('hit');
bus.emit('hit');
console.log(n);`,
        lang: 'javascript',
        options: ['2', '12', '22', '11'],
        correct: [1],
        explanation: 'The on listener runs for both emits (+1 twice), while the once listener runs only on the first emit (+10). 1 + 10 + 1 = 12.',
        topicTag: 'Streams', topicSlug: 'node-streams', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q19', type: 'output',
        prompt: 'What does this print?',
        code: `Promise.all([
  Promise.resolve(1),
  Promise.reject(new Error('fail')),
  Promise.resolve(3),
])
  .then(values => console.log('ok', values))
  .catch(err => console.log('caught', err.message));`,
        lang: 'javascript',
        options: ['ok [ 1, 3 ]', 'ok [ 1, undefined, 3 ]', 'caught fail', 'ok [ 1, Error: fail, 3 ]'],
        correct: [2],
        explanation: 'Promise.all rejects as soon as any input promise rejects, so .then is skipped and .catch receives that error. Use Promise.allSettled if you want every result.',
        topicTag: 'Async JS', topicSlug: 'node-async-patterns', difficulty: 'medium',
      },
      {
        id: 'mern-t3-q20', type: 'output',
        prompt: 'This tiny model copies how React queues state updates during one click. What does it print?',
        code: `let state = 0;
const queue = [];
const setCount = update => queue.push(update);

const count = state; // value seen during this render
setCount(count + 1);
setCount(count + 1);
setCount(c => c + 1);

for (const u of queue) state = typeof u === 'function' ? u(state) : u;
console.log(state);`,
        lang: 'javascript',
        options: ['3', '1', '2', '0'],
        correct: [2],
        explanation: 'Both count + 1 calls use the old value 0, so they both set the state to 1. Only the updater form c => c + 1 reads the latest queued value, giving 2.',
        topicTag: 'Props & state', topicSlug: 'react-props-state', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 4
  {
    number: 4, title: 'Advanced MERN', level: 'Advanced', durationMin: 30, passPercent: 60,
    questions: [
      {
        id: 'mern-t4-q01', type: 'single',
        prompt: 'A frequent query is find({ status: "paid", amount: { $gt: 100 } }).sort({ createdAt: -1 }). Following the ESR (Equality, Sort, Range) rule, which compound index fits best?',
        options: [
          '{ amount: 1, status: 1, createdAt: -1 }',
          '{ createdAt: -1, amount: 1, status: 1 }',
          '{ status: 1, createdAt: -1, amount: 1 }',
          '{ status: 1, amount: 1 }',
        ],
        correct: [2],
        explanation: 'Put the equality field (status) first, then the sort field (createdAt), then the range field (amount). This lets MongoDB read matches already sorted without an in-memory sort.',
        topicTag: 'Indexes', topicSlug: 'mongodb-indexes', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q02', type: 'single',
        prompt: 'The orders collection has the index { userId: 1, createdAt: -1 }. Which query cannot use this index efficiently?',
        options: [
          'find({ userId: id })',
          'find({ createdAt: { $gte: lastWeek } })',
          'find({ userId: id }).sort({ createdAt: -1 })',
          'find({ userId: id, createdAt: { $gte: lastWeek } })',
        ],
        correct: [1],
        explanation: 'A compound index is sorted by its first field, so queries must use a prefix starting with userId. Filtering only on createdAt skips the prefix and cannot seek into the index.',
        topicTag: 'Indexes', topicSlug: 'mongodb-indexes', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q03', type: 'single',
        prompt: 'What does this pipeline return? db.orders.aggregate([{ $match: { status: "paid" } }, { $group: { _id: null, total: { $sum: "$amount" }, count: { $sum: 1 } } }])',
        options: [
          'One document per order with a total field added',
          'One document per status value',
          'An error, because _id cannot be null in $group',
          'A single document holding the sum of all paid amounts and the number of paid orders',
        ],
        correct: [3],
        explanation: 'Grouping by _id: null puts every matched document into one group. $sum: "$amount" adds the amounts and $sum: 1 counts the documents.',
        topicTag: 'Aggregation', topicSlug: 'mongodb-aggregation', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q04', type: 'single',
        prompt: 'You try to use a multi-document transaction against a single standalone mongod server in development. What happens?',
        options: [
          'It fails, because transactions need a replica set or sharded cluster',
          'It works the same as on a replica set',
          'It works, but without any rollback',
          'MongoDB silently runs each write as a separate transaction',
        ],
        correct: [0],
        explanation: 'Multi-document transactions rely on the replica set oplog, so they are only supported on replica sets and sharded clusters. For local development you can run a single-node replica set.',
        topicTag: 'Scaling', topicSlug: 'mongodb-scaling', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q05', type: 'single',
        prompt: 'A team shards a busy events collection on { createdAt: 1 } (a timestamp). What problem will they most likely see?',
        options: [
          'Queries by createdAt become impossible',
          'All new inserts go to the same shard, creating a hot spot',
          'Documents are randomly duplicated across shards',
          'The collection can no longer be indexed',
        ],
        correct: [1],
        explanation: 'A key that always increases sends every new document to the chunk with the highest values, which lives on one shard. A good shard key spreads writes evenly, for example a hashed key.',
        topicTag: 'Scaling', topicSlug: 'mongodb-scaling', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q06', type: 'single',
        prompt: 'Without starting a transaction, which MongoDB write is guaranteed to be atomic?',
        options: [
          'An updateMany that changes 1,000 documents',
          'An insertMany of 50 documents',
          'A single updateOne that changes several fields and pushes to an embedded array in one document',
          'Two updateOne calls sent one after another from the same request handler',
        ],
        correct: [2],
        explanation: 'MongoDB makes every write to a single document atomic, including changes to embedded fields and arrays. Writes spanning several documents need a transaction to be all-or-nothing, which is why good schemas keep related data in one document.',
        topicTag: 'Scaling', topicSlug: 'mongodb-scaling', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q07', type: 'single',
        prompt: 'Your API at api.shop.com only allows the origin https://shop.com in its CORS settings. A script calls the API with curl from a server. What happens?',
        options: [
          'The request reaches the API, because CORS is enforced by browsers, not by servers or tools like curl',
          'The request is blocked by the CORS middleware with a 403',
          'curl refuses to send the request',
          'The API returns a CORS error page',
        ],
        correct: [0],
        explanation: 'CORS is a browser rule about which pages may read responses from another origin. Non-browser clients ignore it, so you still need real authentication and rate limits.',
        topicTag: 'Auth & security', topicSlug: 'express-security', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q08', type: 'single',
        prompt: 'A login route runs User.findOne({ email: req.body.email, password: req.body.password }). An attacker sends { "email": "admin@x.com", "password": { "$ne": null } }. What is the best fix?',
        options: [
          'Add helmet() to the app',
          'Switch the response to 401 instead of 404',
          'Use HTTPS for the login route',
          'Validate that email and password are plain strings (e.g. with Zod) and compare a bcrypt hash instead of querying by password',
        ],
        correct: [3],
        explanation: 'The object { $ne: null } turns into a query operator and matches any password: NoSQL injection. Validating input types blocks the operator, and passwords should be checked with bcrypt.compare, never in the query.',
        topicTag: 'Auth & security', topicSlug: 'express-security', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q09', type: 'single',
        prompt: 'A child is wrapped in React.memo, but it still re-renders every time the parent renders. The parent passes onSelect={() => select(id)}. Why?',
        options: [
          'React.memo only works on class components',
          'A new arrow function is created on every parent render, so the props are not shallow-equal; useCallback fixes it',
          'React.memo compares props deeply, which is too slow, so it gives up',
          'Functions can never be passed as props to memoised components',
        ],
        correct: [1],
        explanation: 'React.memo compares props by reference. An inline function is a brand-new reference each render, so memo sees a change; wrapping it in useCallback keeps the same reference.',
        topicTag: 'React performance', topicSlug: 'react-performance', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q10', type: 'single',
        prompt: 'On re-render, a parent changes its JSX from <div><Counter /></div> to <section><Counter /></section>. What happens to Counter’s state?',
        options: [
          'It is kept, because Counter is the same component',
          'It is kept only if Counter is wrapped in React.memo',
          'It is reset, because a different element type makes React unmount the old subtree and mount a new one',
          'React throws an error about changing element types',
        ],
        correct: [2],
        explanation: 'During reconciliation, when an element’s type changes (div to section), React assumes a different tree and rebuilds everything below it. Counter is remounted, so its state starts fresh.',
        topicTag: 'React performance', topicSlug: 'react-virtual-dom', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q11', type: 'single',
        prompt: 'A list renders rows with key={index}, and each row has its own text input. You insert a new item at the top. What bug can appear?',
        options: [
          'Typed input values appear on the wrong rows, because every index shifted by one',
          'React refuses to render the new item',
          'The whole page reloads',
          'The new item is always rendered at the bottom',
        ],
        correct: [0],
        explanation: 'React matches rows by key. After the insert, key 0 now belongs to a different item, so React reuses the old row (and its input state) for the wrong data. Stable ids avoid this.',
        topicTag: 'React basics', topicSlug: 'react-lists-keys', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q12', type: 'single',
        prompt: 'An Express endpoint resizes large images in plain JavaScript, and while it runs every other request becomes slow. What is the best fix inside Node?',
        options: [
          'Wrap the resize code in an async function',
          'Use setTimeout(resize, 0)',
          'Increase the libuv thread pool size',
          'Move the CPU-heavy work to a worker thread (worker_threads)',
        ],
        correct: [3],
        explanation: 'CPU-bound JavaScript blocks the single main thread no matter how it is scheduled. worker_threads run it in parallel so the event loop stays free; async or setTimeout only delay the blocking.',
        topicTag: 'Scaling', topicSlug: 'node-scaling', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q13', type: 'multi',
        prompt: 'Which statements about the Node.js event loop are true? (Select all that apply.)',
        options: [
          'process.nextTick callbacks run before promise callbacks',
          'setTimeout(fn, 0) runs before any pending promise callbacks',
          'Inside an I/O callback, setImmediate runs before setTimeout(fn, 0)',
          'A long synchronous loop delays every other callback',
        ],
        correct: [0, 2, 3],
        explanation: 'nextTick beats promises, and after an I/O callback the check phase (setImmediate) comes before the next timers phase. Timers never run before microtasks, and blocking code holds up everything.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q14', type: 'multi',
        prompt: 'Which are good reasons to return a cleanup function from useEffect? (Select all that apply.)',
        options: [
          'To make the effect run only once',
          'To clear a setInterval started by the effect',
          'To remove a window event listener added by the effect',
          'To ignore a fetch response that arrives after the userId has already changed',
        ],
        correct: [1, 2, 3],
        explanation: 'Cleanup undoes what the effect started: timers, listeners and stale requests. How often an effect runs is controlled by the dependency array, not by cleanup.',
        topicTag: 'React hooks', topicSlug: 'react-useeffect', difficulty: 'medium',
      },
      {
        id: 'mern-t4-q15', type: 'multi',
        prompt: 'Which aggregation stages can use an index when they are placed at the very start of the pipeline? (Select all that apply.)',
        options: ['$match', '$unwind', '$sort', '$addFields'],
        correct: [0, 2],
        explanation: 'A leading $match or $sort can be answered from an index, just like find() and sort(). Stages that reshape documents, like $unwind and $addFields, work on documents already fetched.',
        topicTag: 'Aggregation', topicSlug: 'mongodb-aggregation', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q16', type: 'multi',
        prompt: 'Attackers are trying thousands of passwords against POST /api/login. Which measures directly slow down or stop this? (Select all that apply.)',
        options: [
          'Rate limiting the login route per IP, e.g. 10 tries per 15 minutes',
          'Restricting CORS to your own front-end origin',
          'Temporarily locking an account after many failed attempts',
          'Adding helmet() security headers',
        ],
        correct: [0, 2],
        explanation: 'Rate limits and lockouts cap how many guesses an attacker can make. CORS does not stop scripts outside a browser, and helmet sets response headers rather than limiting requests.',
        topicTag: 'Auth & security', topicSlug: 'express-security', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q17', type: 'output',
        prompt: 'What does this print in Node.js?',
        code: `console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve()
  .then(() => {
    console.log('3');
    process.nextTick(() => console.log('4'));
  })
  .then(() => console.log('5'));
process.nextTick(() => console.log('6'));
console.log('7');`,
        lang: 'javascript',
        options: ['1 7 3 6 4 5 2', '1 7 6 3 4 5 2', '1 7 6 3 5 4 2', '1 7 6 3 5 2 4'],
        correct: [2],
        explanation: 'Sync code prints 1 and 7, then the nextTick queue prints 6, then promise callbacks start: 3, then the chained 5. The nextTick queued inside a promise callback runs only after the promise queue is empty (4), and the timer (2) comes last.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q18', type: 'output',
        prompt: 'What does this CommonJS script print?',
        code: `const fs = require('node:fs');
fs.readFile(__filename, () => {
  setTimeout(() => console.log('timeout'), 0);
  setImmediate(() => console.log('immediate'));
  process.nextTick(() => console.log('tick'));
});`,
        lang: 'javascript',
        options: ['timeout immediate tick', 'tick timeout immediate', 'immediate tick timeout', 'tick immediate timeout'],
        correct: [3],
        explanation: 'nextTick runs as soon as the I/O callback finishes. The loop is in the poll phase, so the check phase (setImmediate) comes next, and the timer waits for the following loop iteration.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q19', type: 'output',
        prompt: 'What is logged to the console?',
        code: `async function load() {
  throw new Error('boom');
}
function run() {
  try {
    return load();
  } catch (e) {
    return Promise.resolve('sync catch');
  }
}
run().catch(e => console.log('async catch:', e.message));
console.log('done');`,
        lang: 'javascript',
        options: ['sync catch', 'done then async catch: boom', 'async catch: boom then done', 'An uncaught Error: boom crash'],
        correct: [1],
        explanation: 'An async function never throws synchronously; it returns a rejected promise, so the try/catch in run does nothing. done prints first, then the .catch handler runs as a microtask.',
        topicTag: 'Async JS', topicSlug: 'node-async-patterns', difficulty: 'hard',
      },
      {
        id: 'mern-t4-q20', type: 'output',
        prompt: 'What does this print?',
        code: `const text = 'héllo';
const buf = Buffer.from(text, 'utf8');
console.log(text.length, buf.length);`,
        lang: 'javascript',
        options: ['5 5', '6 6', '5 6', '6 5'],
        correct: [2],
        explanation: 'String length counts characters (5), but a Buffer counts bytes. In UTF-8 the letter é takes 2 bytes, so the buffer is 6 bytes long.',
        topicTag: 'Streams', topicSlug: 'node-streams', difficulty: 'medium',
      },
    ],
  },

  // ------------------------------------------------------------------ Test 5
  {
    number: 5, title: 'Full Mock OA (company style)', level: 'Full mock OA', durationMin: 40, passPercent: 60,
    questions: [
      {
        id: 'mern-t5-q01', type: 'single',
        prompt: 'What does { upsert: true } do in updateOne(filter, update, { upsert: true })?',
        options: [
          'Updates every matching document instead of just one',
          'Inserts a new document if no document matches the filter',
          'Returns the updated document instead of a result object',
          'Skips validation for the update',
        ],
        correct: [1],
        explanation: 'Upsert means update if a match exists, otherwise insert. It is handy for "create or update" logic like saving user settings.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-crud', difficulty: 'easy',
      },
      {
        id: 'mern-t5-q02', type: 'single',
        prompt: 'A feed uses find().sort({ _id: -1 }).skip(100000).limit(20) and gets slower on later pages. What is the usual fix?',
        options: [
          'Increase the limit to 100 so there are fewer pages',
          'Remove the sort so MongoDB returns documents faster',
          'Use range-based pagination: find({ _id: { $lt: lastSeenId } }).sort({ _id: -1 }).limit(20)',
          'Run skip() on the client instead of the server',
        ],
        correct: [2],
        explanation: 'skip still walks past every skipped document, so cost grows with the page number. Filtering from the last seen _id lets the index jump straight to the next page.',
        topicTag: 'MongoDB CRUD', topicSlug: 'mongodb-crud', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q03', type: 'single',
        prompt: 'Why do many e-commerce schemas copy the product name and price into each order document instead of only storing productId?',
        options: [
          'The order must show the price at the time of purchase, even if the product price changes later',
          'MongoDB cannot reference documents in another collection',
          'Copying data always uses less storage',
          'Indexes only work on embedded fields',
        ],
        correct: [0],
        explanation: 'An order is a historical record, so it should keep a snapshot of what was bought and for how much. It also lets you show the order in one read without a join.',
        topicTag: 'Schema design', topicSlug: 'mongodb-schema-design', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q04', type: 'single',
        prompt: 'You store one-time login codes and want MongoDB to delete each one 10 minutes after it is created. What should you use?',
        options: [
          'A unique index on the code field',
          'A cron job that runs deleteMany every second',
          'A capped collection',
          'A TTL index on a createdAt date field with expireAfterSeconds: 600',
        ],
        correct: [3],
        explanation: 'A TTL index makes MongoDB remove documents automatically once their date field is older than expireAfterSeconds. A background task does the deletes, typically within about a minute.',
        topicTag: 'Indexes', topicSlug: 'mongodb-indexes', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q05', type: 'single',
        prompt: 'A developer writes userSchema.pre("save", async () => { this.password = await hash(this.password); }) and it fails. Why?',
        options: [
          'pre("save") hooks cannot be async',
          'An arrow function does not get its own this, so this is not the document being saved',
          'Mongoose only supports post hooks',
          'Passwords must be hashed in the route, never in the model',
        ],
        correct: [1],
        explanation: 'Mongoose sets this to the document only for regular functions. Arrow functions take this from the surrounding scope, so use function () { ... } for hooks.',
        topicTag: 'Mongoose', topicSlug: 'mongoose', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q06', type: 'single',
        prompt: 'You pipe a fast file read stream into a slow network write stream. What does backpressure do?',
        options: [
          'Pauses reading while the writer’s buffer is full, so memory does not blow up',
          'Drops chunks the writer cannot handle',
          'Loads the whole file into memory first to be safe',
          'Speeds up the writer to match the reader',
        ],
        correct: [0],
        explanation: 'When write() reports the buffer is full, pipe/pipeline stops reading until the drain event fires. Memory stays flat even for very large files.',
        topicTag: 'Streams', topicSlug: 'node-streams', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q07', type: 'single',
        prompt: 'In Redux, which of these may a reducer do?',
        options: [
          'Call an API and store the response',
          'Use Math.random() to create a new id',
          'Return a new state computed only from the current state and the action',
          'Write the new state to localStorage',
        ],
        correct: [2],
        explanation: 'Reducers must be pure: the same state and action always give the same result, with no side effects. API calls, random values and storage belong in thunks, middleware or action creators.',
        topicTag: 'Props & state', topicSlug: 'react-state-management', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q08', type: 'single',
        prompt: 'A handler has if (!user) res.status(404).json({ error: "Not found" }); followed by res.json(user); with no return. What happens when the user is missing?',
        options: [
          'Express ignores the second call silently',
          'The client receives both JSON bodies',
          'Express automatically returns after the first response',
          'The second send throws "Cannot set headers after they are sent to the client"',
        ],
        correct: [3],
        explanation: 'Sending a response does not stop the function. Code keeps running into the second res.json, which tries to send again and throws; writing return res.status(404)... avoids it.',
        topicTag: 'Express routing', topicSlug: 'express-intro', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q09', type: 'single',
        prompt: 'In Express 4, an async route handler awaits a database call that rejects, and there is no try/catch or next(err). What happens?',
        options: [
          'Express catches it and calls the error-handling middleware automatically',
          'The rejection is not passed to Express, so the error middleware never runs and the request can hang',
          'Express retries the handler once',
          'Express sends a 404 response',
        ],
        correct: [1],
        explanation: 'Express 4 does not look at the promise returned by a handler, so the rejection becomes an unhandled rejection. Wrap with try/catch and call next(err), or use Express 5, which forwards rejected promises.',
        topicTag: 'REST & errors', topicSlug: 'express-errors-rest', difficulty: 'hard',
      },
      {
        id: 'mern-t5-q10', type: 'single',
        prompt: 'What is the main downside of stateless JWT auth compared with server-side sessions?',
        options: [
          'JWTs cannot hold a user id',
          'JWTs only work with MongoDB',
          'A JWT is hard to revoke before it expires, because the server keeps no record of it',
          'JWTs need a database lookup on every request',
        ],
        correct: [2],
        explanation: 'Sessions live on the server, so deleting one logs the user out at once. A JWT stays valid until expiry, which is why access tokens are short-lived and paired with refresh tokens.',
        topicTag: 'Auth & security', topicSlug: 'express-auth-jwt', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q11', type: 'single',
        prompt: 'A component has useEffect(() => { setCount(count + 1); }) with no dependency array. What happens?',
        options: [
          'It runs once after mount and stops',
          'It never runs, because the dependency array is missing',
          'React ignores state updates inside effects',
          'It causes an infinite loop: every render runs the effect, which updates state and causes another render',
        ],
        correct: [3],
        explanation: 'Without a dependency array the effect runs after every render. Setting state inside it triggers a new render, which runs the effect again, forever.',
        topicTag: 'React hooks', topicSlug: 'react-useeffect', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q12', type: 'single',
        prompt: 'With React Router, how do you usually protect a /dashboard route from logged-out users?',
        options: [
          'Wrap it in a component that renders <Navigate to="/login" /> when there is no user, otherwise the page',
          'Hide the <Link> to /dashboard in the navbar',
          'Set the route path to "*"',
          'Call window.location.reload() on the dashboard',
        ],
        correct: [0],
        explanation: 'A guard component checks auth and redirects with <Navigate>. Hiding the link is not enough, because users can still type the URL; the API must also check the token.',
        topicTag: 'React Router', topicSlug: 'react-router-data', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q13', type: 'single',
        prompt: 'The theme and logged-in user are passed through five layers of components that do not use them. Which React feature is designed to fix this?',
        options: ['useRef', 'Context with a Provider and useContext', 'React.memo', 'useReducer'],
        correct: [1],
        explanation: 'This is prop drilling. Context lets any component below a Provider read the value directly with useContext.',
        topicTag: 'React hooks', topicSlug: 'react-context-hooks', difficulty: 'easy',
      },
      {
        id: 'mern-t5-q14', type: 'single',
        prompt: 'Which statement correctly compares useMemo and useCallback?',
        options: [
          'useMemo caches a computed value; useCallback caches a function, and useCallback(fn, deps) equals useMemo(() => fn, deps)',
          'useMemo is for class components and useCallback is for function components',
          'useCallback runs the function and caches its result; useMemo caches the function itself',
          'Both re-run on every render; they only help in development',
        ],
        correct: [0],
        explanation: 'useMemo stores the result of a calculation, while useCallback stores the function reference itself. Both recompute only when a dependency changes.',
        topicTag: 'React performance', topicSlug: 'react-performance', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q15', type: 'single',
        prompt: 'You start an Express app with pm2 start server.js -i max. Users keep getting logged out at random. Sessions are stored in an in-memory object. Why?',
        options: [
          'PM2 clears memory every minute',
          'Each process has its own memory, so a request routed to another process cannot see the session; store sessions in a shared store like Redis',
          'In-memory sessions only work with HTTPS',
          'Cluster mode disables cookies',
        ],
        correct: [1],
        explanation: 'Cluster mode runs one separate process per CPU core, and processes do not share memory. Keep servers stateless and put sessions in Redis or use tokens.',
        topicTag: 'Scaling', topicSlug: 'node-scaling', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q16', type: 'multi',
        prompt: 'Each order has a single category field. You need total sales per category for 2024, highest first. Which stages do you need? (Select all that apply.)',
        options: ['$match', '$lookup', '$group', '$sort'],
        correct: [0, 2, 3],
        explanation: '$match keeps 2024 orders, $group sums amounts per category, and $sort orders by the total. No join is needed because the category is already in each order.',
        topicTag: 'Aggregation', topicSlug: 'mongodb-aggregation', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q17', type: 'multi',
        prompt: 'Which JSX snippets render <Spinner /> only while loading is true? (Select all that apply.)',
        options: [
          '{loading && <Spinner />}',
          '{loading || <Spinner />}',
          '{loading ? <Spinner /> : null}',
          '{if (loading) <Spinner />}',
        ],
        correct: [0, 2],
        explanation: '&& and the ternary are the standard conditional-rendering patterns. || would show the spinner when loading is false, and if statements are not allowed inside JSX braces.',
        topicTag: 'React basics', topicSlug: 'react-lists-keys', difficulty: 'easy',
      },
      {
        id: 'mern-t5-q18', type: 'multi',
        prompt: 'Which statements about CommonJS and ES modules in Node.js are true? (Select all that apply.)',
        options: [
          'require() and module.exports are CommonJS syntax',
          'ES modules allow await at the top level of a file',
          '__dirname is available by default inside an ES module',
          'Setting "type": "module" in package.json makes .js files load as ES modules',
        ],
        correct: [0, 1, 3],
        explanation: 'CommonJS uses require/module.exports, and ESM supports top-level await. __dirname is not defined in ESM; you use import.meta.dirname or import.meta.url instead.',
        topicTag: 'Node basics', topicSlug: 'node-intro', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q19', type: 'multi',
        prompt: 'Which statements about Express middleware order are true? (Select all that apply.)',
        options: [
          'Middleware runs in the order it is registered',
          'express.json() must be registered before routes that read req.body',
          'Error-handling middleware is usually registered after all routes',
          'app.use(cors()) registered after the routes still applies to those routes',
        ],
        correct: [0, 1, 2],
        explanation: 'Express walks the stack top to bottom, so parsers and CORS must come before routes and error handlers go last. A route that already sent a response never reaches middleware registered after it.',
        topicTag: 'Express middleware', topicSlug: 'express-middleware', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q20', type: 'multi',
        prompt: 'Which statements about a MongoDB replica set are true? (Select all that apply.)',
        options: [
          'One primary accepts the writes',
          'Each secondary holds a different part of the data',
          'If the primary fails, the members elect a new primary automatically',
          'Reads can be sent to secondaries with a read preference, but may be slightly stale',
        ],
        correct: [0, 2, 3],
        explanation: 'A replica set keeps full copies of the same data for availability, with automatic failover. Splitting data into parts across servers is sharding, not replication.',
        topicTag: 'Scaling', topicSlug: 'mongodb-scaling', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q21', type: 'output',
        prompt: 'What does this print?',
        code: `Promise.allSettled([
  Promise.resolve('user'),
  Promise.reject(new Error('posts down')),
]).then(results => console.log(results.map(r => r.status)));`,
        lang: 'javascript',
        options: [
          "[ 'fulfilled', 'rejected' ]",
          "[ 'resolved', 'rejected' ]",
          "[ 'user', 'posts down' ]",
          'Nothing; the rejection crashes the process',
        ],
        correct: [0],
        explanation: 'Promise.allSettled never rejects. It waits for every promise and gives an object per promise with status "fulfilled" or "rejected".',
        topicTag: 'Async JS', topicSlug: 'node-async-patterns', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q22', type: 'output',
        prompt: 'This plain JavaScript does the same job as a $group stage with $sum. What does it print?',
        code: `const orders = [
  { user: 'a', amount: 10 },
  { user: 'b', amount: 5 },
  { user: 'a', amount: 7 },
];
const totals = orders.reduce((acc, o) => {
  acc[o.user] = (acc[o.user] || 0) + o.amount;
  return acc;
}, {});
console.log(totals);`,
        lang: 'javascript',
        options: ['{ a: 7, b: 5 }', '{ a: 10, b: 5 }', '{ a: 17, b: 5 }', '{ total: 22 }'],
        correct: [2],
        explanation: 'reduce adds each amount to a running total per user key: a gets 10 + 7 = 17 and b gets 5. This is what { $group: { _id: "$user", total: { $sum: "$amount" } } } computes.',
        topicTag: 'Aggregation', topicSlug: 'mongodb-aggregation', difficulty: 'easy',
      },
      {
        id: 'mern-t5-q23', type: 'output',
        prompt: 'Express’s res.json() serialises data with JSON.stringify. What does this print?',
        code: `const user = { name: 'Riya', password: undefined, tags: ['admin', undefined] };
console.log(JSON.stringify(user));`,
        lang: 'javascript',
        options: [
          '{"name":"Riya","password":undefined,"tags":["admin",undefined]}',
          '{"name":"Riya","tags":["admin",null]}',
          '{"name":"Riya","password":null,"tags":["admin",null]}',
          '{"name":"Riya","tags":["admin"]}',
        ],
        correct: [1],
        explanation: 'JSON has no undefined. JSON.stringify drops object properties whose value is undefined and turns undefined array items into null to keep positions.',
        topicTag: 'Express routing', topicSlug: 'express-intro', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q24', type: 'output',
        prompt: 'What does this print?',
        code: `const wait = (ms, v) =>
  new Promise(resolve => setTimeout(() => { console.log(v); resolve(v); }, ms));

Promise.all([wait(30, 'A'), wait(10, 'B'), wait(20, 'C')])
  .then(results => console.log(results.join('')));`,
        lang: 'javascript',
        options: ['A B C then ABC', 'B C A then BCA', 'B C A then ABC', 'A B C then BCA'],
        correct: [2],
        explanation: 'All three timers start together, so they log in order of delay: B, C, A. Promise.all still returns results in the order of the input array, so the joined result is ABC.',
        topicTag: 'Async JS', topicSlug: 'node-async-patterns', difficulty: 'medium',
      },
      {
        id: 'mern-t5-q25', type: 'output',
        prompt: 'What does this print in Node.js 20+?',
        code: `setTimeout(() => {
  console.log('t1');
  Promise.resolve().then(() => console.log('p1'));
}, 0);
setTimeout(() => console.log('t2'), 0);`,
        lang: 'javascript',
        options: ['t1 t2 p1', 'p1 t1 t2', 't2 t1 p1', 't1 p1 t2'],
        correct: [3],
        explanation: 'Since Node 11, the microtask queue is drained after each timer callback, not only after the whole timers phase. So p1 runs right after t1 and before t2.',
        topicTag: 'Event loop', topicSlug: 'node-event-loop', difficulty: 'hard',
      },
    ],
  },
];
