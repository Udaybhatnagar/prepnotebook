// Canned-but-realistic answers so the whole Premium feature works with no API keys.
// Enabled by AI_PROVIDERS=mock, or automatically in development when no key is set.

const SKILL_WORDS = ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C', 'React', 'Redux', 'Next.js', 'Node.js', 'Express',
  'MongoDB', 'PostgreSQL', 'MySQL', 'SQL', 'Redis', 'Docker', 'Git', 'GitHub', 'HTML', 'CSS', 'Tailwind', 'REST APIs',
  'Socket.io', 'JWT', 'AWS', 'Django', 'Flask', 'Postman', 'Firebase', 'Jest', 'Linux'];

const lines = (text) => String(text || '').split(/\r?\n|•|●|▪|•/).map((l) => l.replace(/\s+/g, ' ').trim()).filter(Boolean);
const pickLines = (text, n) => {
  const good = lines(text).filter((l) => l.length >= 18 && l.length <= 160 && !/@|https?:|\+?\d{10}/.test(l));
  return good.slice(0, n);
};
const words = (s) => String(s || '').trim().split(/\s+/).filter(Boolean).length;

function profile({ text }) {
  const all = lines(text);
  const lower = String(text).toLowerCase();
  const skills = SKILL_WORDS.filter((s) => {
    const w = s.toLowerCase();
    if (w.length <= 2) return new RegExp(`(^|[^a-z+#])${w.replace(/[+]/g, '\\+')}([^a-z+#]|$)`).test(lower);
    return lower.includes(w);
  });
  const name = all.find((l) => /^[A-Za-z][A-Za-z .'-]{2,40}$/.test(l) && words(l) <= 4) || '';
  return {
    name,
    targetRoles: ['React / MERN developer'],
    skills: skills.length ? skills : ['JavaScript', 'React', 'Node.js'],
    projects: [
      { name: 'ShopKart', stack: ['React', 'Node.js', 'Express', 'MongoDB'], summary: 'An e-commerce website with cart and login.' },
      { name: 'Chat app', stack: ['Socket.io', 'MongoDB'], summary: 'A real-time chat application.' },
    ],
    experience: [{ company: 'Codeverse', role: 'Frontend intern', duration: '3 months', points: ['Responsible for working on frontend tasks.'] }],
    education: ['B.Tech CSE — 8.4 CGPA'],
  };
}

function plan({ profile: p, role }) {
  const project = p?.projects?.[0]?.name || 'your main project';
  const db = p?.projects?.[0]?.stack?.find((s) => /mongo|sql|postgres|firebase/i.test(s)) || 'your database';
  const exp = p?.experience?.[0]?.company;
  return {
    topics: [
      { title: 'Intro: tell me about yourself', kind: 'intro', source: 'Intro', question: 'Let’s start simple. Tell me about yourself in about a minute.', tip: 'Name, degree, the role you want, then your strongest project in one line.' },
      exp
        ? { title: `Your internship at ${exp}`, kind: 'experience', source: `your internship at ${exp}`, question: `What did you work on during your internship at ${exp}, and what did you ship?`, tip: 'Say one thing you built and what changed because of it.' }
        : { title: `${project}: overview`, kind: 'project', source: `your project '${project}'`, question: `Walk me through ${project}. What does it do and what was your part?`, tip: 'Problem → what you built → one result.' },
      { title: `${project}: ${db} choice`, kind: 'project', source: `your project '${project}'`, question: `You built ${project} with ${db}. Why did you choose it instead of another database?`, tip: 'Give one reason, one trade-off, and what you’d do differently.' },
      { title: `${project}: auth with JWT`, kind: 'project', source: `your project '${project}'`, question: `How does login work in ${project}? Walk me through what happens step by step.`, tip: 'Follow the request: form → API → token → protected routes.' },
      { title: 'React: state + useEffect', kind: 'concept', source: `${role} basics`, question: 'What is useEffect for, and what does its dependency array control?', tip: 'Explain with a small example like fetching data when an id changes.' },
      { title: 'Node.js event loop', kind: 'concept', source: `${role} basics`, question: 'Explain the Node.js event loop. Why can one thread handle many requests?', tip: 'Mention the call stack, callback queue, and microtasks vs timers.' },
      { title: 'DSA: one array question', kind: 'dsa', source: 'DSA', question: 'How would you find the second largest number in an array in one pass?', tip: 'Explain the idea first, then the edge cases (duplicates, size < 2).' },
      { title: 'HR: why this company?', kind: 'hr', source: 'HR', question: 'Why do you want to join us, and where do you see yourself in two years?', tip: 'Connect your projects to the work the company does.' },
    ],
  };
}

function turn({ answer, canFollowUp, topic }) {
  if (canFollowUp && words(answer) < 35 && topic?.kind !== 'hr') {
    return {
      action: 'followup',
      followup: 'Good start. Can you go one level deeper — what exactly happens, and what would break if you did it differently?',
      tip: 'Name the tool, say what it protects, and one thing you’d change.',
      bridge: '',
    };
  }
  return { action: 'next', followup: '', tip: '', bridge: words(answer) > 60 ? 'Thanks, that was clear.' : 'Okay, let’s move on.' };
}

function report({ qa, lessons }) {
  const per = qa.map((x) => {
    const w = x.skipped ? 0 : words(x.answer) + x.followups.reduce((n, f) => n + words(f.a), 0);
    const score = x.skipped ? 1 : Math.min(9, 4 + Math.round(w / 15));
    return {
      topicIndex: x.topicIndex,
      question: x.question,
      yourAnswerShort: x.skipped ? 'Skipped.' : String(x.answer).slice(0, 140),
      score,
      betterAnswer: 'I’d start with the goal, explain the choice I made and why, then add one trade-off and a result — for example “this cut page load by [40%] for [200+] users”.',
    };
  });
  const avg = per.length ? per.reduce((n, p) => n + p.score, 0) / per.length : 5;
  const pick = (re) => lessons.find((l) => re.test(l.title) || re.test(l.slug));
  const suggested = [pick(/event loop/i), pick(/array/i), pick(/useeffect|hooks/i), lessons[0]].filter(Boolean).map((l) => l.slug);
  return {
    score: Math.round(avg * 10) / 10,
    verdict: avg >= 7 ? 'Almost ready. Your projects shine.' : 'Good base. Add depth and numbers.',
    summary: 'You explain what you built clearly. Go deeper on the “why” — trade-offs, scaling and what you’d change.',
    breakdown: [
      { skill: 'Project explanation', score: Math.min(10, avg + 1.3) },
      { skill: 'Communication', score: Math.min(10, avg + 0.8) },
      { skill: 'Technical depth', score: Math.max(0, avg - 0.7) },
      { skill: 'Problem solving', score: Math.max(0, avg - 1.2) },
      { skill: 'Using numbers / impact', score: Math.max(0, avg - 2.7) },
    ],
    strengths: ['Clear, confident intro with the right project first', 'Explained the login flow step by step', 'Good real example for flexible product data'],
    improve: ['Node.js event loop — mixed up microtasks and timers', 'No numbers when talking about impact', 'DSA answer jumped to code before explaining the idea'],
    perQuestion: per,
    suggestedLessons: [...new Set(suggested)].slice(0, 3),
  };
}

function roast({ text, spice }) {
  const q = pickLines(text, 8);
  const quote = (i, fallback) => q[i] || fallback;
  const line = spice === 'honest'
    ? 'Your projects are solid, but the wording hides them. Add numbers so recruiters remember you.'
    : spice === 'extra'
      ? 'This resume has more “passionate team player” than actual results. Recruiters give you 7 seconds — right now they’re spending 6 of them yawning.'
      : 'Your resume says ‘hardworking team player’ and shows zero numbers. Recruiters spend about 7 seconds here — give them something to remember.';
  return {
    score: 58,
    headline: 'Good projects. Hidden under boring words.',
    oneLiner: line,
    issues: [
      { level: 'big', section: 'Projects', title: 'No numbers anywhere', quote: quote(0, 'Made an e-commerce website using MERN stack.'), why: 'Without users, speed or scale, recruiters can’t tell a tutorial project from a real one.' },
      { level: 'big', section: 'Summary', title: 'A summary that could be anyone’s', quote: quote(1, 'Hardworking team player passionate about technology.'), why: 'It says nothing about what you build or which role you want. Lead with your stack and one result.' },
      { level: 'big', section: 'Skills', title: 'Skills list is a word dump', quote: quote(2, 'HTML, CSS, C, C++, Java, Python, React, Node, MS Office, Teamwork'), why: 'Mixing tools with soft skills hides the 5 that matter for this role. Group them.' },
      { level: 'medium', section: 'Experience', title: 'Duties, not results', quote: quote(3, 'Responsible for working on frontend tasks.'), why: '“Responsible for” describes a job post. Say what you shipped and what changed.' },
      { level: 'medium', section: 'Layout', title: 'Two-column layout with icons', quote: 'Contact details inside a sidebar graphic', why: 'Many ATS tools read columns out of order and skip text inside images.' },
      { level: 'medium', section: 'Projects', title: 'The hard part is missing', quote: quote(4, 'Created a chat application.'), why: 'Interviewers ask about the tricky part — put it right there.' },
      { level: 'small', section: 'Education', title: 'CGPA hidden at the bottom', quote: quote(5, 'B.Tech CSE — 8.4 CGPA'), why: 'For freshers this is a strength. Move education above projects.' },
      { level: 'small', section: 'Other', title: 'Inconsistent tense', quote: quote(6, 'Develop and maintained the website'), why: 'Mixed tenses look careless. Use past tense for finished work.' },
    ],
    ats: [
      { check: 'Single column layout', pass: false },
      { check: 'Standard headings (Experience, Projects)', pass: true },
      { check: 'Contact info in plain text', pass: false },
    ],
    missingKeywords: ['REST APIs', 'Redux / Zustand', 'TypeScript', 'Jest', 'Docker', 'CI/CD', 'MongoDB indexing', 'Responsive design'],
  };
}

const AFTERS = {
  Projects: 'Built [project], a MERN app with cart, JWT login and test payments; used by [200+] users and cut page load by [40%] with lazy loading.',
  Summary: 'MERN developer and final-year CSE student. Built [project] used by [200+] users. Looking for a React / full-stack developer role.',
  Skills: 'Languages: JavaScript, Python · Frontend: React, HTML, CSS · Backend: Node.js, Express · Databases & tools: MongoDB, Git',
  Experience: 'Shipped [6] React features for the client dashboard, including a reusable table that replaced [3] older components.',
  Layout: 'One column. Name, email, phone, LinkedIn and GitHub as plain text at the top.',
  Education: 'Move “Education” above “Projects” and keep the CGPA on the first line.',
  Other: 'Use past tense for finished work: “Developed and maintained the website”.',
};

function fix({ roast: r }) {
  const fixes = r.issues.map((i) => ({
    section: i.section,
    title: { Projects: 'Show the result, not just the task', Experience: 'Turn duties into wins', Summary: 'Lead with your stack and one result', Skills: 'Group the skills that matter', Layout: 'Make it ATS-friendly', Education: 'Put your strength first', Other: 'Small polish' }[i.section] || i.title,
    before: i.quote,
    after: AFTERS[i.section] || AFTERS.Other,
    why: 'Starts with an action verb, names real features and leaves numbers for you to fill in truthfully.',
  }));
  return {
    scoreAfter: Math.min(95, r.score + 26),
    fixes,
    newSummary: 'MERN developer and final-year CSE student. Built an e-commerce app used by [200+] users and shipped React features during an internship. Looking for a React / full-stack developer role.',
    skillsGrouped: [
      { group: 'Languages', items: ['JavaScript', 'Python', 'C++'] },
      { group: 'Frontend', items: ['React', 'HTML', 'CSS'] },
      { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs'] },
      { group: 'Databases & tools', items: ['MongoDB', 'Git', 'Postman'] },
    ],
  };
}

function regen({ item }) {
  const base = item.after.replace(/\.$/, '');
  return { after: `Owned end to end: ${base[0].toLowerCase()}${base.slice(1)} over [3] months.`, why: 'A different angle: shows ownership and a time frame.' };
}

const HANDLERS = { profile, plan, turn, report, roast, fix, regen };

export function mockResponse(task, ctx) {
  const handler = HANDLERS[task];
  if (!handler) throw new Error(`No mock for task ${task}`);
  return handler(ctx);
}
