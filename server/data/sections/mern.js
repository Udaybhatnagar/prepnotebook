import { V, search } from '../videos.js';

export default {
  slug: 'mern', name: 'MERN Stack', code: 'ME', bg: '#CFFAFE', fg: '#155E75',
  sub: 'MongoDB · Express · React · Node',
  description: 'Build full-stack apps with JavaScript everywhere: MongoDB stores data, Express and Node run the server, React draws the screen. Every topic below is written for interviews — simple words, a real-life example, code, and the questions you will be asked.',
  tracks: ['MongoDB', 'Express', 'React', 'Node.js'],
  videos: [V.chaiReact, V.chaiBackend, V.piyushNode, search('MongoDB tutorial in Hindi')],
  trackVideos: {
    MongoDB: [V.chaiBackend, search('MongoDB tutorial in Hindi')],
    Express: [V.chaiBackend, V.piyushNode],
    React: [V.chaiReact],
    'Node.js': [V.piyushNode, V.chaiBackend],
  },
  topics: [
    // ---------------- MongoDB ----------------
    {
      slug: 'mongodb-intro', track: 'MongoDB', level: 'Beginner', mins: 6, title: 'What is MongoDB and NoSQL',
      summary: 'Documents instead of tables, and when to choose Mongo',
      oneLine: 'MongoDB is a NoSQL database that stores data as JSON-like documents instead of rows in tables.',
      explain: [
        'In SQL you design tables with fixed columns first. In MongoDB each record is a document (like a JS object) inside a collection, and two documents in the same collection can have different fields.',
        'This makes it quick to start and easy to store nested data (a user with an array of addresses). The trade-off: joins are weaker and you must think about data shape up front for performance.',
      ],
      analogy: 'SQL is an Excel sheet with fixed columns. MongoDB is a folder of forms where each form can have a few extra boxes filled in.',
      code: `// One document in the "users" collection
{
  _id: ObjectId("665f..."),
  name: "Riya",
  skills: ["react", "node"],
  address: { city: "Pune", pin: "411001" }
}`, lang: 'js',
      points: ['Database → collections → documents', 'Stored as BSON (binary JSON) with extra types like ObjectId and Date', 'Every document gets a unique _id', 'Scales horizontally with sharding'],
      mistakes: ['Choosing Mongo for data that is highly relational (many joins) — SQL fits better'],
      qa: [
        ['SQL vs NoSQL — when would you pick MongoDB?', 'Pick MongoDB when the data shape changes often, records are naturally nested (a product with variants), and you read whole documents at once. Pick SQL when data is highly related (orders, payments, inventory) and you need strong joins and transactions everywhere.'],
        ['What is BSON?', 'Binary JSON — the format MongoDB uses on disk. It is faster to scan than text JSON and supports extra types like Date, ObjectId and binary data.'],
        ['What is ObjectId?', 'A 12-byte unique id MongoDB creates for _id. It contains a timestamp, so ids are roughly sorted by creation time.'],
      ],
    },
    {
      slug: 'mongodb-crud', track: 'MongoDB', level: 'Beginner', mins: 9, title: 'CRUD operations and query operators',
      summary: 'insertOne, find, updateOne, deleteOne, $gt, $in, $or',
      oneLine: 'CRUD = Create, Read, Update, Delete — the four things every app does with data.',
      explain: [
        'Create with insertOne/insertMany, read with find/findOne, update with updateOne/updateMany using operators like $set and $inc, and delete with deleteOne/deleteMany.',
        'Filters are objects. Operators start with $: $gt (greater than), $lt, $in (any of a list), $or, $and, $regex.',
      ],
      analogy: 'A notebook of contacts: add a page, read a page, edit a phone number, tear out a page.',
      code: `db.users.insertOne({ name: "Aman", age: 22 })
db.users.find({ age: { $gt: 18 } }, { name: 1 })   // projection: only name
db.users.updateOne({ name: "Aman" }, { $set: { age: 23 }, $inc: { logins: 1 } })
db.users.deleteMany({ active: false })
db.users.find({ city: { $in: ["Delhi", "Pune"] } }).sort({ age: -1 }).limit(10)`, lang: 'js',
      points: ['find returns a cursor — use limit/skip/sort on it', 'Projection chooses which fields to return', '$set changes fields; without it updateOne would fail (needs operators)', 'upsert: true inserts if nothing matched'],
      mistakes: ['Using skip for deep pagination — it gets slow; use a “last seen _id” cursor instead'],
      qa: [
        ['Difference between updateOne with $set and replaceOne?', '$set changes only the given fields and keeps the rest. replaceOne swaps the whole document (except _id) with the new one, so missing fields disappear.'],
        ['What is an upsert?', 'Update if a matching document exists, otherwise insert a new one. Set { upsert: true } in the update options.'],
        ['How do you paginate efficiently?', 'Avoid big skip values. Sort by _id and ask for documents with _id greater than the last one you showed, with a limit.'],
      ],
    },
    {
      slug: 'mongodb-schema-design', track: 'MongoDB', level: 'Intermediate', mins: 12, title: 'Schema design: embed vs reference',
      summary: 'The most asked MongoDB design question',
      oneLine: 'Embed data you read together; reference data that is large, shared, or grows without limit.',
      explain: [
        'Embedding puts child data inside the parent document (comments inside a post). One read returns everything — fast — but the document can grow too large (16 MB limit) and duplicate data is hard to update.',
        'Referencing stores an id pointing to another collection (an order stores userId). It avoids duplication but needs a second query or $lookup.',
      ],
      analogy: 'Embed = keeping your Aadhaar copy inside your passport folder because you always carry them together. Reference = writing “see drawer 3” because the file is huge and shared.',
      code: `// Embed: few addresses, always read with the user
{ name: "Riya", addresses: [{ city: "Pune" }, { city: "Goa" }] }

// Reference: unlimited orders, read separately
// orders collection
{ _id: 1, userId: ObjectId("665f..."), total: 499 }`, lang: 'js',
      points: ['One-to-few → embed', 'One-to-many (thousands) → reference', 'Many-to-many → reference with arrays of ids', 'Design for your most frequent query'],
      mistakes: ['Embedding an array that grows forever (logs, comments on a viral post)'],
      qa: [
        ['When do you embed vs reference?', 'Embed when the child data is small, bounded and always read with the parent. Reference when it is large, unbounded, shared between parents, or updated on its own.'],
        ['What is the document size limit?', '16 MB per document. Large files go in GridFS or object storage like S3.'],
        ['How do you join in MongoDB?', 'Use $lookup in an aggregation pipeline, or with Mongoose use populate(). Both run an extra lookup, so frequent joins are a sign SQL may fit better.'],
      ],
    },
    {
      slug: 'mongodb-indexes', track: 'MongoDB', level: 'Intermediate', mins: 10, title: 'Indexes and explain()',
      summary: 'Make slow queries fast',
      oneLine: 'An index is a sorted shortcut that lets MongoDB find documents without scanning the whole collection.',
      explain: [
        'Without an index MongoDB does a COLLSCAN — it checks every document. With an index on the queried field it does an IXSCAN and jumps straight to the matches.',
        'Compound indexes cover several fields; their order matters (equality fields first, then sort, then range — the ESR rule). Indexes speed up reads but slow down writes and use memory.',
      ],
      analogy: 'The index at the back of a textbook: you go straight to page 214 instead of reading the whole book.',
      code: `db.users.createIndex({ email: 1 }, { unique: true })
db.orders.createIndex({ userId: 1, createdAt: -1 })   // compound
db.orders.find({ userId: id }).sort({ createdAt: -1 }).explain("executionStats")`, lang: 'js',
      points: ['explain() shows COLLSCAN vs IXSCAN and docs examined', 'Unique index enforces no duplicates', 'TTL index auto-deletes old documents', 'Too many indexes slow down inserts'],
      mistakes: [],
      qa: [
        ['Why not index every field?', 'Each index must be updated on every insert/update and takes RAM. Index only the fields your common queries filter or sort on.'],
        ['What is a compound index and why does order matter?', 'An index on several fields. It is sorted by the first field, then the second, so it helps queries that use the leading fields. Follow Equality → Sort → Range.'],
        ['What is a covered query?', 'A query where every field it needs is in the index, so MongoDB never reads the documents themselves — very fast.'],
      ],
    },
    {
      slug: 'mongodb-aggregation', track: 'MongoDB', level: 'Intermediate', mins: 12, title: 'Aggregation pipeline',
      summary: '$match, $group, $lookup step by step',
      oneLine: 'The aggregation pipeline passes documents through stages, each one filtering or reshaping them — like GROUP BY in SQL.',
      explain: ['Common stages: $match (filter), $group (sum/count per key), $sort, $project (pick/rename fields), $lookup (join), $unwind (one document per array item), $limit.'],
      analogy: 'A factory line: raw items enter, one station filters, the next groups, the next packs — the final box is your result.',
      code: `db.orders.aggregate([
  { $match: { status: "paid" } },
  { $group: { _id: "$userId", total: { $sum: "$amount" }, count: { $sum: 1 } } },
  { $sort: { total: -1 } },
  { $limit: 5 }
])`, lang: 'js',
      points: ['Put $match early so later stages see fewer documents', '$lookup joins another collection', '$unwind turns an array into separate documents'],
      mistakes: ['Putting $match after $group when it could go first (much slower)'],
      qa: [
        ['Explain the aggregation pipeline with an example.', 'It is a list of stages. Example: top 5 customers — $match paid orders, $group by userId summing amount, $sort by total descending, $limit 5.'],
        ['What does $unwind do?', 'It creates one output document per element of an array field, so you can group or filter on array items.'],
      ],
    },
    {
      slug: 'mongoose', track: 'MongoDB', level: 'Intermediate', mins: 9, title: 'Mongoose models, validation and populate',
      summary: 'Schemas, hooks and references in Node apps',
      oneLine: 'Mongoose is an ODM: it adds schemas, validation and helpers on top of the MongoDB driver for Node.js.',
      explain: ['You define a Schema (field types, required, default), make a Model from it, and use the model to query. Middleware hooks like pre("save") run code before saving — for example to hash a password.'],
      analogy: 'MongoDB accepts any form; Mongoose is the receptionist who checks every form is filled correctly before filing it.',
      code: `const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  role: { type: String, enum: ["user", "admin"], default: "user" },
}, { timestamps: true });

userSchema.pre("save", async function () {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, 10);
});

const User = mongoose.model("User", userSchema);
const order = await Order.findById(id).populate("userId", "name email");`, lang: 'js',
      points: ['timestamps: true adds createdAt/updatedAt', 'populate() replaces an id with the referenced document', 'lean() returns plain objects — faster for read-only'],
      mistakes: ['Using arrow functions in hooks — you lose `this`'],
      qa: [
        ['What is the difference between MongoDB driver and Mongoose?', 'The driver just sends queries. Mongoose adds schemas, validation, defaults, middleware hooks and populate on top.'],
        ['What does populate do?', 'It looks up documents referenced by id in another collection and puts them in place of the id in the result.'],
      ],
    },
    {
      slug: 'mongodb-scaling', track: 'MongoDB', level: 'Advanced', mins: 10, title: 'Replication, sharding and transactions',
      summary: 'How MongoDB stays available and scales',
      oneLine: 'Replication keeps copies for safety; sharding splits data across machines for scale; transactions keep multi-document changes all-or-nothing.',
      explain: [
        'A replica set has one primary (takes writes) and secondaries (copies). If the primary dies, the others elect a new one automatically.',
        'Sharding splits a big collection across servers using a shard key. A good shard key spreads writes evenly. Multi-document ACID transactions exist since MongoDB 4.0 but cost performance, so design to need them rarely.',
      ],
      analogy: 'Replication = photocopies of an important file in three offices. Sharding = splitting a huge phone book A–M in one office, N–Z in another.',
      code: null,
      points: ['Replica set: automatic failover', 'Shard key choice is permanent-ish and critical', 'Read preference can send reads to secondaries'],
      mistakes: ['Using a monotonically increasing shard key like a timestamp — all writes hit one shard'],
      qa: [
        ['Replication vs sharding?', 'Replication copies the same data to several servers for availability. Sharding splits different data across servers for scale. Production clusters usually do both.'],
        ['Does MongoDB support transactions?', 'Yes, multi-document ACID transactions since 4.0 (and across shards since 4.2). They are slower, so prefer a schema where one document update is enough.'],
      ],
    },
    // ---------------- Express ----------------
    {
      slug: 'express-intro', track: 'Express', level: 'Beginner', mins: 7, title: 'Express basics and routing',
      summary: 'Routes, params, query strings and JSON responses',
      oneLine: 'Express is a small Node.js framework that maps URLs + HTTP methods to functions that send back a response.',
      explain: ['A route is method + path + handler. Path params (/users/:id) are in req.params, query strings (?page=2) in req.query, and JSON bodies in req.body after express.json() middleware.'],
      analogy: 'A receptionist: “GET /menu” → hand over the menu; “POST /orders” → take a new order.',
      code: `import express from "express";
const app = express();
app.use(express.json());

app.get("/users/:id", async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "Not found" });
  res.json(user);
});

app.post("/users", async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json(user);
});

app.listen(5000);`, lang: 'js',
      points: ['req.params, req.query, req.body', 'Send the right status code (200, 201, 400, 404, 500)', 'express.Router() groups related routes'],
      mistakes: ['Forgetting `return` after sending a response — then code tries to send twice'],
      qa: [
        ['req.params vs req.query vs req.body?', 'params come from the path (/users/42 → id 42), query from after ? (/users?page=2), body from the request payload (JSON sent in POST/PUT).'],
        ['What is express.Router?', 'A mini app for a group of routes (e.g. all /api/users routes) that you mount with app.use("/api/users", router). Keeps code organised.'],
      ],
    },
    {
      slug: 'express-middleware', track: 'Express', level: 'Beginner', mins: 9, title: 'Middleware',
      summary: 'The req → next() → res chain',
      oneLine: 'Middleware is a function that runs between the request arriving and the response going out, and can pass control on with next().',
      explain: ['Each middleware gets (req, res, next). It can read/change req, end the request by sending a response, or call next() to move on. Order matters — they run top to bottom. Used for logging, auth, parsing JSON, CORS, rate limiting.'],
      analogy: 'Airport security checkpoints: ID check → bag scan → boarding. Each can stop you or wave you to the next.',
      code: `function auth(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ error: "Login required" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}
app.get("/profile", auth, (req, res) => res.json(req.user));`, lang: 'js',
      points: ['Application-level (app.use), router-level, route-level', 'Error middleware has 4 args (err, req, res, next)', 'Order of app.use calls = order of execution'],
      mistakes: ['Not calling next() and not sending a response — the request hangs'],
      qa: [
        ['What is middleware in Express?', 'A function with (req, res, next) that runs before the route handler. It can modify the request, end the response, or call next() to continue. Examples: express.json(), cors(), an auth check.'],
        ['app.use vs app.get?', 'app.use runs for every method and every path that starts with the given path. app.get runs only for GET requests to that exact route.'],
      ],
    },
    {
      slug: 'express-errors-rest', track: 'Express', level: 'Intermediate', mins: 12, title: 'REST API design and error handling',
      summary: 'Resources, verbs, status codes, one error handler',
      oneLine: 'A REST API uses nouns for URLs, HTTP verbs for actions, and status codes to say what happened.',
      explain: [
        'GET /products (list), GET /products/7 (one), POST /products (create), PUT/PATCH /products/7 (update), DELETE /products/7. Keep URLs plural nouns, not verbs.',
        'Handle errors in one place: throw or call next(err) in routes, and an error middleware turns it into a clean JSON response.',
      ],
      analogy: 'A library counter: you ask for books (GET), donate one (POST), fix a torn page (PATCH), or remove one (DELETE).',
      code: `// async errors reach the handler (Express 5 does this automatically)
app.get("/products/:id", async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ error: "Product not found" });
    res.json(p);
  } catch (err) { next(err); }
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});`, lang: 'js',
      points: ['200 OK, 201 Created, 204 No Content', '400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict', '500 Internal Server Error', 'Version your API: /api/v1/...'],
      mistakes: ['Returning 200 with { error } inside — clients can’t detect failure'],
      qa: [
        ['PUT vs PATCH?', 'PUT replaces the whole resource with what you send. PATCH changes only the fields you send.'],
        ['401 vs 403?', '401 = we don’t know who you are (not logged in / bad token). 403 = we know you, but you’re not allowed.'],
        ['What makes an API RESTful?', 'Resources identified by URLs, standard HTTP methods, stateless requests (each request carries its own auth), and proper status codes.'],
      ],
    },
    {
      slug: 'express-auth-jwt', track: 'Express', level: 'Intermediate', mins: 14, title: 'Authentication with JWT and cookies',
      summary: 'Login, tokens, protected routes, password hashing',
      oneLine: 'After login the server gives a signed token (JWT); the client sends it with each request to prove who it is.',
      explain: [
        'Store passwords only as bcrypt hashes. On login compare the hash, then sign a JWT containing the user id with a secret and an expiry.',
        'Send it in an httpOnly cookie (safer from XSS) or the Authorization header. Use a short-lived access token plus a long-lived refresh token to get new access tokens.',
      ],
      analogy: 'A cinema wristband: you show ID once at the gate, then just flash the band to enter any hall until it expires.',
      code: `// login
const ok = await bcrypt.compare(req.body.password, user.passwordHash);
if (!ok) return res.status(401).json({ error: "Wrong email or password" });
const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET, { expiresIn: "15m" });
res.cookie("token", token, { httpOnly: true, secure: true, sameSite: "strict" });`, lang: 'js',
      points: ['JWT = header.payload.signature (base64)', 'Payload is readable — never put secrets in it', 'httpOnly cookie blocks JS from reading the token', 'Authentication = who you are; authorization = what you can do'],
      mistakes: ['Storing plain or MD5 passwords', 'Long-lived tokens with no way to revoke'],
      qa: [
        ['How does JWT authentication work?', 'User logs in, server verifies the password and signs a token with a secret. The client sends the token with every request; the server verifies the signature and reads the user id — no session lookup needed.'],
        ['Session vs JWT?', 'Sessions store login state on the server (easy to revoke, needs shared storage). JWTs are self-contained (stateless, scale easily) but are hard to revoke before expiry.'],
        ['Why hash passwords with bcrypt?', 'Hashing is one-way, and bcrypt is slow and salted on purpose, so leaked hashes are very hard to crack.'],
      ],
    },
    {
      slug: 'express-security', track: 'Express', level: 'Advanced', mins: 10, title: 'Security: CORS, helmet, rate limits, validation',
      summary: 'Lock down a public API',
      oneLine: 'Never trust input, allow only known origins, limit how often clients can call you, and set safe headers.',
      explain: ['CORS decides which websites may call your API from a browser. helmet sets security headers. Rate limiting stops brute force and abuse. Validate every body with a schema (Zod/Joi). Use parameterised queries to prevent injection.'],
      analogy: 'A bank branch: guards at the door (CORS), a rule of 3 withdrawals per hour (rate limit), and checking every form (validation).',
      code: `app.use(helmet());
app.use(cors({ origin: ["https://myapp.com"], credentials: true }));
app.use("/api/login", rateLimit({ windowMs: 15 * 60 * 1000, max: 10 }));

const Body = z.object({ email: z.string().email(), password: z.string().min(8) });
app.post("/api/login", (req, res) => {
  const parsed = Body.safeParse(req.body);
  if (!parsed.success) return res.status(400).json(parsed.error.flatten());
  // ...
});`, lang: 'js',
      points: ['CORS is enforced by browsers, not servers-to-servers', 'Keep secrets in environment variables', 'Update dependencies (npm audit)'],
      mistakes: ['cors({ origin: "*" }) with credentials on a private API'],
      qa: [
        ['What is CORS and why do we get CORS errors?', 'Browsers block a page from calling another origin unless that server replies with Access-Control-Allow-Origin for the page’s origin. The fix is on the server: allow the right origin.'],
        ['How do you prevent NoSQL / SQL injection?', 'Validate input types, never build queries by string concatenation, use parameterised queries or ODM methods, and strip operators like $ from user input.'],
      ],
    },
    // ---------------- React ----------------
    {
      slug: 'react-intro', track: 'React', level: 'Beginner', mins: 7, title: 'What is React, JSX and components',
      summary: 'Building UIs from small reusable pieces',
      oneLine: 'React is a JavaScript library for building user interfaces out of components — small functions that return what the screen should look like.',
      explain: [
        'You describe the UI for the current data, and React updates the real page when data changes. JSX lets you write HTML-like tags inside JS; it compiles to React.createElement calls.',
        'Components are reusable: a <Button> or <ProductCard> written once is used everywhere.',
      ],
      analogy: 'LEGO bricks: small pieces (components) snap together to build a big model (the app).',
      code: `function Greeting({ name }) {
  return <h1 className="title">Hello, {name}!</h1>;
}

export default function App() {
  return (
    <>
      <Greeting name="Riya" />
      <Greeting name="Aman" />
    </>
  );
}`, lang: 'jsx',
      points: ['Component names start with a capital letter', 'Use className not class; {} for JS expressions', 'Return one parent element (or a <>fragment</>)', 'Declarative: describe what, not how'],
      mistakes: ['Mutating the DOM directly instead of changing state'],
      qa: [
        ['What is JSX?', 'A syntax that looks like HTML inside JavaScript. Babel compiles it to React.createElement(...) calls that create objects describing the UI.'],
        ['Why use React?', 'Reusable components, a declarative style (describe UI for the current state), efficient updates, and a huge ecosystem.'],
        ['Library or framework?', 'React is a UI library — it handles the view. Routing, data fetching etc. come from other libraries or frameworks like Next.js.'],
      ],
    },
    {
      slug: 'react-props-state', track: 'React', level: 'Beginner', mins: 10, title: 'Props and state (useState)',
      summary: 'Data from parent vs data that changes',
      oneLine: 'Props are inputs passed from a parent (read-only); state is the component’s own data that changes over time and re-renders it.',
      explain: ['useState returns [value, setValue]. Calling the setter schedules a re-render with the new value. Never change state directly — always create a new object/array.'],
      analogy: 'Props = the order a waiter gives the chef. State = how many plates the chef has already cooked.',
      code: `function Counter({ step = 1 }) {       // step is a prop
  const [count, setCount] = useState(0); // count is state
  return (
    <button onClick={() => setCount(c => c + step)}>
      Clicked {count} times
    </button>
  );
}

// arrays/objects: make a copy
setTodos(prev => [...prev, newTodo]);
setUser(prev => ({ ...prev, city: "Pune" }));`, lang: 'jsx',
      points: ['Props flow down; events flow up via callback props', 'Use the function form setX(prev => ...) when the new value depends on the old', 'State updates are batched and async'],
      mistakes: ['todos.push(x); setTodos(todos) — same array reference, React may not re-render'],
      qa: [
        ['Props vs state?', 'Props are passed in by the parent and are read-only inside the child. State is owned by the component, can change with a setter, and changing it re-renders the component.'],
        ['Why is setState asynchronous?', 'React batches updates for performance, so the value doesn’t change immediately on the next line. Use the updater function if you need the latest value.'],
        ['What is lifting state up?', 'Moving shared state to the nearest common parent and passing it down as props so sibling components stay in sync.'],
      ],
    },
    {
      slug: 'react-lists-keys', track: 'React', level: 'Beginner', mins: 7, title: 'Lists, keys and conditional rendering',
      summary: 'Why keys matter',
      oneLine: 'Render lists with map() and give every item a stable, unique key so React can track which item is which.',
      explain: ['Keys help React’s diffing: when items are added, removed or reordered, React matches old and new items by key and updates only what changed. Use an id from your data — not the array index if the list can change order.'],
      analogy: 'Roll numbers in a class: even if students change seats, the teacher still knows who is who.',
      code: `{todos.length === 0 && <p>Nothing to do</p>}
<ul>
  {todos.map(t => (
    <li key={t.id} className={t.done ? "done" : ""}>{t.text}</li>
  ))}
</ul>
{isLoggedIn ? <Dashboard /> : <Login />}`, lang: 'jsx',
      points: ['&& for “show if”, ternary for “this or that”', 'Keys must be unique among siblings only', 'Index as key is OK only for static lists'],
      mistakes: ['Using Math.random() as a key — forces re-mount every render'],
      qa: [
        ['Why do lists need keys?', 'Keys let React match items between renders. Without stable keys React may reuse the wrong DOM nodes, causing bugs with input state and slower updates.'],
        ['Why is index as key bad?', 'If the list is reordered or an item is inserted at the top, indexes shift and React thinks every item changed — inputs can show the wrong values.'],
      ],
    },
    {
      slug: 'react-useeffect', track: 'React', level: 'Intermediate', mins: 12, title: 'useEffect and the component lifecycle',
      summary: 'Side effects, cleanup and dependencies',
      oneLine: 'useEffect lets your component do something after it shows up on screen — fetch data, start a timer, change the page title.',
      explain: [
        'The dependency array decides when it runs: no array → after every render; [] → once after the first render; [id] → first render and whenever id changes.',
        'Return a cleanup function to undo the effect (clear a timer, unsubscribe). React runs cleanup before the next effect and when the component unmounts.',
      ],
      analogy: 'Opening a shop: rendering is arranging shelves; the effect is switching on lights; cleanup is switching them off when you close.',
      code: `function Profile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    let ignore = false;
    fetch("/api/users/" + userId)
      .then(r => r.json())
      .then(data => { if (!ignore) setUser(data); });
    return () => { ignore = true; };   // cleanup
  }, [userId]);                         // re-run when userId changes

  return <h2>{user ? user.name : "Loading…"}</h2>;
}`, lang: 'jsx',
      points: ['Mount = first render, update = re-render, unmount = removed', 'StrictMode runs effects twice in development to catch missing cleanup', 'Don’t use effects for values you can calculate during render'],
      mistakes: ['setState in an effect with no dependency array → infinite loop', 'Missing dependencies → stale values'],
      qa: [
        ['What does the dependency array do?', 'It tells React when to re-run the effect: none = every render, [] = only after mount, [a, b] = when a or b changes.'],
        ['When does the cleanup run?', 'Before the effect runs again and when the component unmounts. Use it to clear timers, cancel requests, and remove listeners.'],
        ['Why does my effect run twice in development?', 'React StrictMode mounts, unmounts and re-mounts components in development to surface missing cleanup. It does not happen in production.'],
      ],
    },
    {
      slug: 'react-forms', track: 'React', level: 'Intermediate', mins: 8, title: 'Forms and controlled inputs',
      summary: 'One source of truth for form data',
      oneLine: 'A controlled input gets its value from React state and updates state on every change.',
      explain: ['Controlled: value={state} + onChange. React always knows the current value — easy validation. Uncontrolled: the DOM holds the value and you read it with a ref when needed — less code, fewer re-renders.'],
      analogy: 'Controlled = a teacher writing on the board what each student says. Uncontrolled = students write in their own notebooks and the teacher collects them at the end.',
      code: `function SignupForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const onChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const onSubmit = e => { e.preventDefault(); api.signup(form); };
  return (
    <form onSubmit={onSubmit}>
      <input name="email" value={form.email} onChange={onChange} />
      <input name="password" type="password" value={form.password} onChange={onChange} />
      <button>Sign up</button>
    </form>
  );
}`, lang: 'jsx',
      points: ['e.preventDefault() stops the page reload', 'One handler using the input name works for many fields', 'Libraries: React Hook Form, Formik'],
      mistakes: [],
      qa: [
        ['Controlled vs uncontrolled components?', 'Controlled inputs keep their value in React state (value + onChange). Uncontrolled inputs keep it in the DOM and you read it with a ref. Controlled is easier to validate; uncontrolled is simpler and re-renders less.'],
      ],
    },
    {
      slug: 'react-context-hooks', track: 'React', level: 'Intermediate', mins: 11, title: 'Context API, useRef and custom hooks',
      summary: 'Skip prop drilling and reuse logic',
      oneLine: 'Context shares a value with every component below a provider; custom hooks share logic between components.',
      explain: [
        'Prop drilling is passing props through many layers that don’t use them. Context fixes that for app-wide values like theme, user or language.',
        'useRef holds a value that survives re-renders without causing one — also used to access DOM nodes. A custom hook is a function starting with “use” that calls other hooks.',
      ],
      analogy: 'Context is a building’s announcement speaker: every floor hears it without passing notes floor by floor.',
      code: `const ThemeContext = createContext("light");
function App() {
  return <ThemeContext.Provider value="dark"><Page /></ThemeContext.Provider>;
}
function Button() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>OK</button>;
}

function useOnline() {            // custom hook
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true), off = () => setOnline(false);
    window.addEventListener("online", on); window.addEventListener("offline", off);
    return () => { window.removeEventListener("online", on); window.removeEventListener("offline", off); };
  }, []);
  return online;
}`, lang: 'jsx',
      points: ['Every consumer re-renders when the context value changes', 'Rules of hooks: call at top level, only in components/hooks', 'useRef: .current changes don’t re-render'],
      mistakes: ['Putting fast-changing state in one big context — the whole tree re-renders'],
      qa: [
        ['What is prop drilling and how do you avoid it?', 'Passing props through components that don’t need them just to reach a deep child. Avoid with Context, component composition, or a state library like Redux/Zustand.'],
        ['useRef vs useState?', 'Both persist across renders. Changing state re-renders the component; changing ref.current does not. Refs are for DOM nodes, timers, and previous values.'],
        ['What are the rules of hooks?', 'Call hooks only at the top level (not in loops/conditions) and only from React components or custom hooks, so React can keep them in the same order every render.'],
      ],
    },
    {
      slug: 'react-router-data', track: 'React', level: 'Intermediate', mins: 10, title: 'React Router and fetching data',
      summary: 'Pages, URL params, loading and error states',
      oneLine: 'React Router maps URLs to components so a single-page app can have many “pages” without full reloads.',
      explain: ['Define routes, link with <Link to>, read params with useParams, navigate in code with useNavigate. For data, always handle three states: loading, error, success. Libraries like TanStack Query add caching and retries.'],
      analogy: 'A mall directory: the URL is the shop number, the router walks you to the right shop without leaving the mall.',
      code: `<BrowserRouter>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/products/:id" element={<Product />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
</BrowserRouter>

function Product() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true });
  useEffect(() => {
    fetch("/api/products/" + id).then(r => r.json())
      .then(data => setState({ data }))
      .catch(error => setState({ error }));
  }, [id]);
  if (state.loading) return <Spinner />;
  if (state.error) return <p>Something went wrong</p>;
  return <h1>{state.data.name}</h1>;
}`, lang: 'jsx',
      points: ['SPA = one HTML page, JS swaps the views', 'Use <Link>, not <a>, to avoid full page reloads', 'Protected routes: redirect if not logged in'],
      mistakes: [],
      qa: [
        ['What is a single-page application?', 'An app that loads one HTML page and then changes the view with JavaScript as you navigate, instead of loading a new page from the server each time.'],
        ['How do you protect a route?', 'Wrap it in a component that checks auth; if the user isn’t logged in, render <Navigate to="/login" /> instead of the page.'],
      ],
    },
    {
      slug: 'react-performance', track: 'React', level: 'Advanced', mins: 12, title: 'Re-renders, memo, useMemo and useCallback',
      summary: 'When memoising actually helps',
      oneLine: 'A component re-renders when its state, its parent, or a context it uses changes; memoisation skips work when inputs didn’t change.',
      explain: [
        'React.memo(Component) skips re-rendering if props are shallow-equal. useMemo caches a calculated value; useCallback caches a function so its reference stays the same.',
        'They only help when something is actually slow or a memoised child depends on a stable reference. Measure with React DevTools Profiler first.',
      ],
      analogy: 'A student who already solved a sum writes the answer in the margin; next time the same sum comes, he just reads it.',
      code: `const ProductList = React.memo(function ProductList({ items, onSelect }) { /* ... */ });

function Shop({ products, query }) {
  const filtered = useMemo(
    () => products.filter(p => p.name.includes(query)),
    [products, query]
  );
  const onSelect = useCallback(id => console.log(id), []);
  return <ProductList items={filtered} onSelect={onSelect} />;
}`, lang: 'jsx',
      points: ['Re-render ≠ DOM update; React diffs first', 'Code splitting with React.lazy + Suspense', 'Virtualise long lists (react-window)'],
      mistakes: ['Wrapping everything in useMemo — it has its own cost'],
      qa: [
        ['useMemo vs useCallback?', 'useMemo remembers a computed value; useCallback remembers a function. useCallback(fn, deps) is the same as useMemo(() => fn, deps).'],
        ['When does a React component re-render?', 'When its state changes, its parent re-renders, or a context it reads changes. Props changing is a result of the parent re-rendering.'],
        ['What is React.memo?', 'A wrapper that skips re-rendering a component if its props are shallowly equal to last time.'],
      ],
    },
    {
      slug: 'react-virtual-dom', track: 'React', level: 'Advanced', mins: 9, title: 'Virtual DOM and reconciliation',
      summary: 'How React decides what to update',
      oneLine: 'React keeps a lightweight copy of the UI in memory, compares the new copy with the old one, and changes only the parts of the real DOM that differ.',
      explain: ['This comparison is reconciliation (diffing). React assumes elements of different types produce different trees, and uses keys to match list items — which makes diffing O(n) instead of very expensive. React Fiber splits this work into small units so the page stays responsive.'],
      analogy: 'Spot-the-difference: compare two pictures and repaint only the changed spots instead of the whole wall.',
      code: null,
      points: ['Virtual DOM = plain JS objects describing UI', 'Different element type → rebuild that subtree', 'Fiber enables interrupting and prioritising work (concurrent rendering)'],
      mistakes: [],
      qa: [
        ['What is the virtual DOM and why is it fast?', 'An in-memory tree of JS objects describing the UI. React builds a new one on each update, diffs it with the previous one, and applies only the minimal changes to the slow real DOM.'],
        ['What is reconciliation?', 'The process of comparing the new virtual tree with the old one to find what changed, using element types and keys as hints.'],
      ],
    },
    {
      slug: 'react-state-management', track: 'React', level: 'Advanced', mins: 12, title: 'State management with Redux Toolkit',
      summary: 'Store, slices, actions and async thunks',
      oneLine: 'Redux keeps global state in one store; components dispatch actions, and reducers return the new state.',
      explain: ['Redux Toolkit removes boilerplate: createSlice makes actions + reducer together and lets you “mutate” state safely using Immer. Use it when many distant components share and change the same data. For server data, TanStack Query is often better.'],
      analogy: 'A bank: you can’t change your balance directly; you fill a slip (action) and the cashier (reducer) updates the ledger (store).',
      code: `const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  reducers: {
    add: (state, action) => { state.items.push(action.payload); },
    remove: (state, action) => { state.items = state.items.filter(i => i.id !== action.payload); },
  },
});
export const { add, remove } = cartSlice.actions;
const store = configureStore({ reducer: { cart: cartSlice.reducer } });

// in a component
const items = useSelector(s => s.cart.items);
const dispatch = useDispatch();
dispatch(add(product));`, lang: 'js',
      points: ['Single source of truth', 'Reducers must be pure functions', 'Redux DevTools: time-travel debugging'],
      mistakes: ['Putting every bit of local form state into Redux'],
      qa: [
        ['Redux vs Context?', 'Context passes a value down the tree; it isn’t a state manager. Redux adds a store, predictable updates via reducers, middleware and DevTools — useful for large apps with lots of shared, changing state.'],
        ['What is a pure reducer?', 'Same input always gives same output, with no side effects (no API calls, no random, no mutating the input). This makes state changes predictable and testable.'],
      ],
    },
    // ---------------- Node.js ----------------
    {
      slug: 'node-intro', track: 'Node.js', level: 'Beginner', mins: 7, title: 'What is Node.js, modules and npm',
      summary: 'JavaScript outside the browser',
      oneLine: 'Node.js runs JavaScript on the server using Chrome’s V8 engine, with non-blocking I/O for handling many connections.',
      explain: [
        'Node adds what browsers don’t have: file system, network servers, processes. Code is split into modules — CommonJS (require/module.exports) or ES modules (import/export).',
        'npm installs packages listed in package.json. dependencies are needed to run; devDependencies only for development.',
      ],
      analogy: 'JavaScript was a fish living only in the browser pond; Node gave it legs to walk on the server.',
      code: `// math.js (ES module)
export const add = (a, b) => a + b;

// index.js
import { add } from "./math.js";
import fs from "node:fs/promises";
const text = await fs.readFile("notes.txt", "utf8");
console.log(add(2, 3), text.length);`, lang: 'js',
      points: ['package-lock.json pins exact versions', 'npm scripts: npm run dev', '^1.2.3 allows minor updates; ~1.2.3 only patches'],
      mistakes: [],
      qa: [
        ['Is Node.js single-threaded?', 'Your JavaScript runs on one main thread with an event loop. But Node uses a thread pool (libuv) for some I/O like file system and crypto, so the process as a whole uses multiple threads.'],
        ['CommonJS vs ES modules?', 'CommonJS uses require/module.exports and loads synchronously. ES modules use import/export, are the JS standard, load asynchronously and allow top-level await.'],
        ['dependencies vs devDependencies?', 'dependencies are needed at runtime (express). devDependencies are only for building/testing (nodemon, jest).'],
      ],
    },
    {
      slug: 'node-event-loop', track: 'Node.js', level: 'Intermediate', mins: 14, title: 'The event loop in depth',
      summary: 'Phases, microtasks, nextTick vs setImmediate',
      oneLine: 'The event loop lets single-threaded Node handle thousands of requests by never waiting — slow work is handed off and its callback runs when ready.',
      explain: [
        'Order of priority: synchronous code first, then process.nextTick callbacks, then promise microtasks, then the loop phases: timers (setTimeout) → I/O callbacks → poll → check (setImmediate) → close callbacks.',
        'If you block the main thread with a heavy loop, every user waits. Move CPU-heavy work to worker threads.',
      ],
      analogy: 'A single waiter taking orders: he doesn’t stand in the kitchen waiting for food; he takes more orders and serves dishes as the bell rings.',
      code: `console.log("1 sync");
setTimeout(() => console.log("5 timeout"), 0);
setImmediate(() => console.log("6 immediate"));
Promise.resolve().then(() => console.log("4 promise"));
process.nextTick(() => console.log("3 nextTick"));
console.log("2 sync");
// 1, 2, 3, 4, then 5/6 (timeout vs immediate order can vary in the main module)`, lang: 'js',
      points: ['Microtasks (promises) run before the next macrotask', 'nextTick runs even before promise callbacks', 'Inside an I/O callback, setImmediate always runs before setTimeout 0'],
      mistakes: ['Running a heavy for-loop or JSON.parse of huge data in a request handler'],
      qa: [
        ['Explain the Node.js event loop.', 'Node runs your JS on one thread. Async operations (I/O, timers) are handed to the OS/thread pool. When they finish, their callbacks are queued, and the event loop picks them up phase by phase. Microtasks (nextTick, promises) run between each step.'],
        ['process.nextTick vs setImmediate?', 'nextTick runs right after the current operation, before any I/O or timers. setImmediate runs in the check phase of the next loop iteration.'],
        ['How do you handle CPU-heavy work in Node?', 'Use worker_threads, a child process, or a separate service/queue so the main event loop isn’t blocked.'],
      ],
    },
    {
      slug: 'node-streams', track: 'Node.js', level: 'Intermediate', mins: 10, title: 'Streams, buffers and EventEmitter',
      summary: 'Handle big data piece by piece',
      oneLine: 'Streams process data in small chunks instead of loading it all into memory at once.',
      explain: ['Types: Readable, Writable, Duplex, Transform. pipe/pipeline connects them and handles backpressure (slows the source if the destination is slow). A Buffer is raw binary data. Many Node objects are EventEmitters — they emit named events you listen to with .on().'],
      analogy: 'Drinking from a pipe instead of filling a whole tank first.',
      code: `import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";
import { createGzip } from "node:zlib";

await pipeline(createReadStream("big.log"), createGzip(), createWriteStream("big.log.gz"));

import { EventEmitter } from "node:events";
const bus = new EventEmitter();
bus.on("order", o => console.log("new order", o.id));
bus.emit("order", { id: 7 });`, lang: 'js',
      points: ['Memory stays flat even for 10 GB files', 'Backpressure prevents memory blow-up', 'HTTP req and res are streams'],
      mistakes: [],
      qa: [
        ['What are streams and why use them?', 'Streams handle data chunk by chunk. They use little memory and start sending output before all input arrives — ideal for large files, video, and network data.'],
        ['What is backpressure?', 'When the writer is slower than the reader, the stream pauses reading until the writer catches up, so memory doesn’t fill up.'],
      ],
    },
    {
      slug: 'node-async-patterns', track: 'Node.js', level: 'Intermediate', mins: 9, title: 'Async patterns: callbacks, promises, async/await',
      summary: 'From callback hell to clean code',
      oneLine: 'Async code started with callbacks, improved with promises, and is written today with async/await.',
      explain: ['Callbacks nest deeply (“callback hell”) and errors are easy to miss. Promises chain with .then/.catch. async/await reads like normal code; wrap in try/catch. Run independent tasks together with Promise.all.'],
      analogy: 'Callback = “call me when it’s ready”. Promise = an order token. await = standing at the counter with your token until your number is called.',
      code: `// sequential (slow): 2 requests one after another
const user = await getUser(id);
const posts = await getPosts(id);

// parallel (fast): both at once
const [user2, posts2] = await Promise.all([getUser(id), getPosts(id)]);

// Promise.allSettled never rejects; Promise.race returns the first to finish`, lang: 'js',
      points: ['Promise states: pending, fulfilled, rejected', 'Promise.all fails fast if any rejects', 'Always handle rejections — unhandled ones crash Node'],
      mistakes: ['await inside a for-loop when calls are independent'],
      qa: [
        ['Promise.all vs Promise.allSettled?', 'Promise.all rejects as soon as one promise rejects. allSettled waits for all and gives you each result’s status.'],
        ['What is callback hell?', 'Deeply nested callbacks that are hard to read and handle errors in. Solved by promises and async/await.'],
      ],
    },
    {
      slug: 'node-scaling', track: 'Node.js', level: 'Advanced', mins: 10, title: 'Scaling Node: cluster, worker threads, PM2',
      summary: 'Use every CPU core',
      oneLine: 'One Node process uses one CPU core for JS; to use all cores run several processes (cluster/PM2) behind a load balancer.',
      explain: ['cluster forks one worker per core sharing the same port. worker_threads run CPU-heavy JS in parallel threads within a process. In production, PM2 or Kubernetes runs and restarts processes; keep the app stateless (sessions in Redis) so any instance can serve any request.'],
      analogy: 'One cashier can’t serve a stadium — open more counters and send people to whichever is free.',
      code: `// PM2: run one instance per CPU core
// pm2 start server.js -i max`, lang: 'bash',
      points: ['Horizontal scaling needs stateless servers', 'Cache hot data in Redis', 'Watch memory leaks with heap snapshots'],
      mistakes: ['Storing sessions in memory then running multiple instances'],
      qa: [
        ['How do you scale a Node.js application?', 'Run multiple processes (cluster/PM2) to use all cores, put a load balancer in front, keep servers stateless, cache with Redis, and move heavy jobs to queues/workers.'],
        ['cluster vs worker_threads?', 'cluster creates separate processes (separate memory) that share a server port — for handling more requests. worker_threads are threads inside one process that can share memory — for CPU-heavy computations.'],
      ],
    },
  ],
};
