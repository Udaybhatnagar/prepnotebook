import { search } from '../videos.js';

export default {
  slug: 'system-design', name: 'System Design', code: 'SD', bg: '#E0E7FF', fg: '#3730A3',
  sub: 'Scaling, caching, databases, case studies',
  description: 'System design interviews check whether you can build something that works for millions of users. Learn the building blocks in plain language, then use them in the classic case studies.',
  tracks: null,
  videos: [search('system design in Hindi'), search('system design for beginners Hindi'), search('high level design interview Hindi')],
  topics: [
    {
      slug: 'sd-approach', level: 'Beginner', mins: 8, title: 'How to approach a system design interview',
      summary: 'A 6-step framework',
      oneLine: 'Clarify requirements, estimate scale, sketch the high-level design, then go deep on the hard parts and discuss trade-offs.',
      explain: ['1) Functional requirements (what it does). 2) Non-functional (scale, latency, availability, consistency). 3) Back-of-the-envelope numbers (users, QPS, storage). 4) API + data model. 5) High-level diagram: clients → load balancer → services → cache → database. 6) Deep dive into bottlenecks, failure handling and trade-offs.'],
      analogy: 'Planning a wedding: first know the guest count and budget, then book a venue, then worry about details like seating.',
      code: `Example estimate (URL shortener):
100M new URLs/month  → ~40 writes/sec
Read:write = 100:1   → ~4,000 reads/sec
Each record ~500 bytes × 100M × 12 months ≈ 600 GB/year`, lang: 'text',
      points: ['There is no single right answer — trade-offs matter', 'Drive the conversation; think out loud', 'Start simple, then scale'],
      mistakes: ['Jumping to Kafka and microservices before understanding requirements'],
      qa: [
        ['How do you start a system design interview?', 'Ask clarifying questions, write functional and non-functional requirements, estimate scale, then propose a simple high-level design before going deep.'],
        ['Functional vs non-functional requirements?', 'Functional: features (users can post a tweet). Non-functional: qualities (99.99% availability, p99 latency under 200 ms, handles 10k QPS).'],
      ],
    },
    {
      slug: 'sd-scaling', level: 'Beginner', mins: 7, title: 'Vertical vs horizontal scaling',
      summary: 'Bigger machine or more machines',
      oneLine: 'Vertical scaling buys a bigger server; horizontal scaling adds more servers behind a load balancer.',
      explain: ['Vertical is simple but has a hard limit and a single point of failure. Horizontal scales almost without limit and survives failures, but servers must be stateless and data must be shared or split.'],
      analogy: 'Vertical = replace your scooter with a truck. Horizontal = add more scooters to your delivery fleet.',
      code: null,
      points: ['Stateless app servers are easy to scale horizontally', 'Databases are the hardest part to scale', 'Auto-scaling adds servers when load grows'],
      mistakes: [],
      qa: [
        ['Vertical vs horizontal scaling?', 'Vertical: more CPU/RAM in one machine — easy, limited, single point of failure. Horizontal: more machines — needs a load balancer and stateless design, but scales and is fault-tolerant.'],
      ],
    },
    {
      slug: 'sd-load-balancer', level: 'Beginner', mins: 8, title: 'Load balancers',
      summary: 'Spreading traffic across servers',
      oneLine: 'A load balancer sits in front of servers and spreads incoming requests so no single server is overloaded.',
      explain: ['Algorithms: round robin, least connections, IP hash (sticky). L4 balancers route by IP/port (fast); L7 balancers see HTTP and can route by path or header. Health checks remove dead servers automatically.'],
      analogy: 'A toll plaza manager sending cars to whichever booth has the shortest queue.',
      code: null,
      points: ['Examples: Nginx, HAProxy, AWS ALB/NLB', 'The LB itself must be redundant', 'Sticky sessions hurt even distribution'],
      mistakes: [],
      qa: [
        ['What load balancing algorithms do you know?', 'Round robin, weighted round robin, least connections, least response time, and IP/consistent hashing for stickiness.'],
        ['L4 vs L7 load balancer?', 'L4 works on TCP/UDP (IP and port) — very fast, no content awareness. L7 understands HTTP — can route /api to one service and /images to another, terminate TLS, and add headers.'],
      ],
    },
    {
      slug: 'sd-caching', level: 'Beginner', mins: 10, title: 'Caching',
      summary: 'Why and where to cache',
      oneLine: 'A cache keeps frequently used data in fast memory so you don’t hit the slow database every time.',
      explain: ['Layers: browser, CDN, application (Redis/Memcached), database cache. Patterns: cache-aside (app reads cache, on miss reads DB and fills cache), write-through, write-back. Eviction: LRU, LFU, TTL. The hard part is invalidation — keeping the cache fresh.'],
      analogy: 'Keeping your most-used spices on the counter instead of walking to the store room every time.',
      code: `// cache-aside
async function getUser(id) {
  const hit = await redis.get("user:" + id);
  if (hit) return JSON.parse(hit);
  const user = await db.users.findById(id);
  await redis.set("user:" + id, JSON.stringify(user), "EX", 300);  // 5 min TTL
  return user;
}`, lang: 'js',
      points: ['Cache hit ratio is the key metric', 'Stampede: many misses at once — use locks or staggered TTLs', 'Only cache data that is read far more than written'],
      mistakes: ['Caching without a TTL or invalidation plan'],
      qa: [
        ['What caching strategies do you know?', 'Cache-aside (lazy loading), read-through, write-through (write cache and DB together), write-back (write cache, DB later), and write-around.'],
        ['How do you handle cache invalidation?', 'Use TTLs, delete/update the cache key when the DB changes, or use events from the DB (CDC). Accept short staleness where the product allows it.'],
        ['What is LRU?', 'Least Recently Used eviction — when the cache is full, remove the item not used for the longest time. Implemented with a hash map + doubly linked list.'],
      ],
    },
    {
      slug: 'sd-cdn', level: 'Beginner', mins: 6, title: 'CDN and DNS',
      summary: 'Serving content close to users',
      oneLine: 'DNS turns a domain name into an IP address; a CDN stores copies of static files in servers around the world close to users.',
      explain: ['When you type a URL: browser cache → OS → resolver → root → TLD → authoritative DNS. A CDN (Cloudflare, CloudFront, Akamai) serves images, JS, CSS and video from the nearest edge, cutting latency and load on your servers.'],
      analogy: 'DNS is the phone book. A CDN is opening local branches so customers don’t travel to the head office.',
      code: null,
      points: ['Push CDN vs pull CDN', 'Cache-Control headers decide how long edges keep files'],
      mistakes: [],
      qa: [
        ['What happens when you type a URL in the browser?', 'DNS lookup → TCP (and TLS) handshake → HTTP request → server/load balancer processes it → response → browser parses HTML, fetches CSS/JS/images (often from a CDN) and renders the page.'],
        ['Why use a CDN?', 'Lower latency for users far away, less load and bandwidth on origin servers, and better protection against traffic spikes and DDoS.'],
      ],
    },
    {
      slug: 'sd-databases', level: 'Intermediate', mins: 10, title: 'SQL vs NoSQL and choosing a database',
      summary: 'Relational, key-value, document, wide-column, graph',
      oneLine: 'Choose SQL for structured, related data that needs transactions; choose NoSQL for flexible schemas or massive scale with simple access patterns.',
      explain: ['SQL (Postgres, MySQL): ACID, joins, strong consistency. Key-value (Redis, DynamoDB): super fast lookups by key. Document (MongoDB): JSON-like flexible records. Wide-column (Cassandra): huge write volume, time-series. Graph (Neo4j): relationships like social networks.'],
      analogy: 'Different storage for different things: a filing cabinet (SQL), a locker with numbers (key-value), folders of forms (document).',
      code: null,
      points: ['Most systems use more than one store (polyglot persistence)', 'Pick based on access patterns, not hype'],
      mistakes: [],
      qa: [
        ['When would you choose NoSQL over SQL?', 'When the schema changes often, data is naturally document-shaped, you need huge horizontal write scale, and you don’t need complex joins or multi-row transactions.'],
        ['What does ACID mean?', 'Atomicity (all or nothing), Consistency (rules always hold), Isolation (concurrent transactions don’t interfere), Durability (committed data survives crashes).'],
      ],
    },
    {
      slug: 'sd-replication-sharding', level: 'Intermediate', mins: 12, title: 'Replication, sharding and consistent hashing',
      summary: 'Scaling the database',
      oneLine: 'Replication copies data for reads and safety; sharding splits data across machines; consistent hashing decides which machine holds which key with minimal reshuffling.',
      explain: [
        'Leader–follower replication: writes go to the leader, reads can go to followers (may be slightly stale). Sharding splits rows by a key (user_id) across databases.',
        'Simple hashing (key % N) moves almost every key when N changes. Consistent hashing puts servers and keys on a ring so adding a server moves only a small share of keys; virtual nodes balance the load.',
      ],
      analogy: 'Sharding = splitting students into sections A, B, C by roll number. Consistent hashing = adding a new section takes only a few students from neighbours instead of reshuffling everyone.',
      code: null,
      points: ['Read replicas scale reads, not writes', 'Hot shard problem: a celebrity user overloads one shard', 'Cross-shard joins and transactions are hard'],
      mistakes: [],
      qa: [
        ['What is sharding and its challenges?', 'Splitting data across databases by a shard key. Challenges: choosing a key that spreads load evenly, hot shards, cross-shard queries/transactions, and re-sharding later.'],
        ['What is consistent hashing?', 'A hashing scheme where nodes and keys are placed on a ring and each key goes to the next node clockwise. When a node joins or leaves, only nearby keys move.'],
      ],
    },
    {
      slug: 'sd-cap', level: 'Intermediate', mins: 9, title: 'CAP theorem and consistency models',
      summary: 'Trade-offs in distributed systems',
      oneLine: 'When the network splits (Partition), a distributed system must choose between Consistency (everyone sees the latest data) and Availability (every request gets an answer).',
      explain: ['Since partitions will happen, the real choice is CP or AP. Banking prefers CP; social feeds prefer AP with eventual consistency. Consistency levels range from strong to eventual; many systems let you tune per request.'],
      analogy: 'Two bank branches lose phone contact. Either stop withdrawals until they reconnect (consistent) or allow them and fix balances later (available).',
      code: null,
      points: ['Eventual consistency: replicas agree “soon”', 'PACELC: even without partitions, choose latency vs consistency'],
      mistakes: ['Saying “we pick CA” for a distributed system'],
      qa: [
        ['Explain the CAP theorem.', 'In a distributed system with a network partition you can have either consistency or availability, not both. Partition tolerance is a must, so you pick CP or AP based on the product.'],
        ['Give a real example of AP vs CP.', 'AP: Instagram likes count can be slightly off for a few seconds. CP: a payment ledger must reject writes rather than show wrong balances.'],
      ],
    },
    {
      slug: 'sd-queues', level: 'Intermediate', mins: 10, title: 'Message queues and async processing',
      summary: 'Kafka, RabbitMQ, SQS',
      oneLine: 'A message queue lets one service drop a job and move on, while workers process it later — smoothing spikes and decoupling services.',
      explain: ['Producers publish messages, consumers process them. Queues (RabbitMQ, SQS) deliver each message to one worker; Kafka is a durable log that many consumer groups can read and replay. Use for emails, video processing, order pipelines. Design consumers to be idempotent because messages can be delivered more than once.'],
      analogy: 'A restaurant order slip rail: waiters drop slips, cooks pick them up when ready.',
      code: null,
      points: ['At-least-once delivery → make handlers idempotent', 'Dead-letter queue for messages that keep failing', 'Pub/sub fans out one event to many services'],
      mistakes: [],
      qa: [
        ['Why use a message queue?', 'To decouple services, absorb traffic spikes, retry failed work, and run slow tasks in the background so user requests stay fast.'],
        ['Kafka vs RabbitMQ?', 'Kafka is a distributed, persistent log with very high throughput and replay — great for event streams. RabbitMQ is a traditional broker with flexible routing — great for task queues.'],
      ],
    },
    {
      slug: 'sd-rate-limiter', level: 'Intermediate', mins: 10, title: 'Rate limiting',
      summary: 'Token bucket, sliding window',
      oneLine: 'A rate limiter caps how many requests a user or IP can make in a time window, protecting your service from abuse and overload.',
      explain: ['Algorithms: fixed window counter (simple, bursty at edges), sliding window log/counter (smoother), token bucket (allows short bursts, refills at a steady rate), leaky bucket (constant output). Store counters in Redis so all servers share them; return HTTP 429 when limited.'],
      analogy: 'A token bucket is a jar that gets one coin per second; each request needs a coin; if the jar is empty, you wait.',
      code: null,
      points: ['Limit by user id, API key or IP', 'Send Retry-After headers'],
      mistakes: [],
      qa: [
        ['Design a rate limiter.', 'Choose an algorithm (token bucket), keep counters in Redis keyed by user, check-and-decrement atomically (Lua script or INCR with TTL) in middleware or an API gateway, and return 429 with Retry-After when the limit is hit.'],
      ],
    },
    {
      slug: 'sd-microservices', level: 'Advanced', mins: 10, title: 'Monolith vs microservices, API gateway',
      summary: 'When to split a system',
      oneLine: 'A monolith is one deployable app; microservices split it into small services that deploy and scale independently.',
      explain: ['Microservices help large teams move independently but add network calls, distributed failures, and data consistency problems. An API gateway is the single entry point that handles auth, rate limiting and routing. Use circuit breakers and retries with backoff between services.'],
      analogy: 'A monolith is a joint family in one house; microservices are separate flats in one society with a common gate (API gateway).',
      code: null,
      points: ['Start with a well-structured monolith', 'Each service owns its own database', 'Saga pattern for distributed transactions'],
      mistakes: ['Splitting into microservices too early with a small team'],
      qa: [
        ['Monolith vs microservices?', 'Monolith: simpler to build, test and deploy; harder to scale teams. Microservices: independent deploys and scaling; costs are complexity, network latency, and distributed data.'],
        ['What is a circuit breaker?', 'A wrapper around calls to another service that stops calling it for a while after repeated failures, so failures don’t cascade, then tries again gradually.'],
      ],
    },
    {
      slug: 'sd-url-shortener', level: 'Advanced', mins: 12, title: 'Case study: URL shortener',
      summary: 'The classic first design question',
      oneLine: 'Map a long URL to a short code, store it, and redirect fast when the short link is opened.',
      explain: ['APIs: POST /shorten → code; GET /:code → 301/302 redirect. Generate codes with base62 of a unique id (from a counter or ID service) to avoid collisions; 7 characters give 62⁷ ≈ 3.5 trillion codes. Store code → URL in a key-value store; cache hot codes in Redis; reads hugely outnumber writes. Add analytics asynchronously via a queue.'],
      analogy: 'A cloakroom token: hand over a big coat, get a small numbered token, return the token to get the coat back.',
      code: `base62 alphabet: 0-9 a-z A-Z
id 125 → "21" in base62
Redirect 301 = browser caches (less load), 302 = every hit reaches us (better analytics)`, lang: 'text',
      points: ['Custom aliases need a uniqueness check', 'Expiry with TTL', 'Shard by code'],
      mistakes: [],
      qa: [
        ['Design a URL shortener.', 'Requirements and scale, base62 code from a unique ID, key-value store for code → URL, Redis cache for hot links, 301/302 redirect, async analytics, and sharding by code for scale.'],
        ['301 vs 302 redirect?', '301 is permanent — browsers cache it, so fewer requests reach you. 302 is temporary — every click comes to your server, which is better for click analytics.'],
      ],
    },
    {
      slug: 'sd-chat-feed', level: 'Advanced', mins: 14, title: 'Case studies: chat app and news feed',
      summary: 'WebSockets, fan-out, timelines',
      oneLine: 'Chat needs real-time delivery over persistent connections; a news feed needs fast reads of posts from people you follow.',
      explain: [
        'Chat (WhatsApp): clients keep a WebSocket to a chat server; a presence service tracks who is online; messages are stored (Cassandra-like store) and pushed to the recipient’s server; offline users get push notifications; message status = sent/delivered/read.',
        'Feed (Instagram/Twitter): fan-out on write pushes a new post into each follower’s cached timeline (fast reads), but celebrities with millions of followers use fan-out on read (merge at read time). Most real systems mix both.',
      ],
      analogy: 'Fan-out on write = the postman drops a copy in every follower’s mailbox. Fan-out on read = followers walk to the celebrity’s notice board.',
      code: null,
      points: ['Polling vs long polling vs WebSockets vs SSE', 'Ordering per conversation, not globally', 'Hybrid fan-out for celebrities'],
      mistakes: [],
      qa: [
        ['How would you design WhatsApp messaging?', 'WebSocket connections to chat servers, a session/presence service mapping user → server, durable message storage, delivery acknowledgements for sent/delivered/read, push notifications for offline users, and end-to-end encryption.'],
        ['Fan-out on write vs fan-out on read?', 'Write: precompute each follower’s timeline when a post is made — fast reads, heavy writes. Read: build the timeline when it’s opened — cheap writes, slow reads. Use write for normal users and read for celebrities.'],
      ],
    },
  ],
};
