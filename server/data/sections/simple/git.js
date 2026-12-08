export default {
  'git-basics': {
    why: 'Every developer job assumes Git; basic workflow questions are common.',
    steps: [
      ['git init / clone', 'Start a repo or copy one.'],
      ['git add', 'Stage the changes you want to save.'],
      ['git commit -m', 'Save a snapshot with a message.'],
      ['git push / pull', 'Send to or get from the remote (GitHub).'],
      ['git status / log', 'See what changed and the history.'],
    ],
    hinglish: 'Git tumhare code ki photo (snapshot) leta rehta hai. add se chuno kya save karna hai, commit se save karo, push se GitHub pe bhejo.',
    say: '“Git is a distributed version control system that stores snapshots. Changes move from the working directory to the staging area with git add, into local history with git commit, and to a remote with git push; git pull fetches and merges others’ work.”',
  },
  'git-branching': {
    why: 'Team workflow questions always cover branches and PRs.',
    steps: [
      ['Branch', 'git switch -c feature/login — a separate line of work.'],
      ['Commit there', 'Main stays stable.'],
      ['Pull request', 'Push the branch and open a PR for review and CI checks.'],
      ['Merge', 'Combine into main; resolve conflicts if the same lines changed.'],
    ],
    hinglish: 'Naya feature alag branch pe banao, phir pull request se review karwao aur main mein merge karo. Same line dono jagah badli ho toh conflict khud solve karna padta hai.',
    say: '“A branch is a lightweight pointer to a commit, letting me develop features in isolation. I push the branch, open a pull request for review and CI, and merge into main — resolving conflicts manually when both sides changed the same lines.”',
  },
  'git-rebase-reset': {
    why: 'Merge vs rebase and reset vs revert are the classic Git interview questions.',
    steps: [
      ['merge', 'Joins histories with a merge commit — safe, keeps everything.'],
      ['rebase', 'Replays your commits on top of another branch — clean, linear history. Don’t rebase shared branches.'],
      ['reset', 'Moves the branch pointer back (soft/mixed/hard) — rewrites history.'],
      ['revert', 'Makes a new commit that undoes an old one — safe on shared branches.'],
      ['stash / cherry-pick', 'Park unfinished work; copy one commit to another branch.'],
    ],
    hinglish: 'Merge history waise hi rakhta hai, rebase use seedhi line bana deta hai. Shared branch pe galti undo karni ho toh revert, apni local branch pe reset.',
    say: '“Merge preserves history with a merge commit; rebase rewrites commits onto a new base for a linear history, so I avoid rebasing shared branches. reset moves the branch pointer and can discard work, while revert safely creates an inverse commit. stash saves work in progress and cherry-pick applies a single commit elsewhere.”',
  },
  'tools-npm': {
    why: 'Every JavaScript project uses npm; versioning questions are common.',
    steps: [
      ['package.json', 'Project name, scripts and dependencies.'],
      ['dependencies vs devDependencies', 'Needed at runtime vs only for building/testing.'],
      ['Semantic versioning', 'MAJOR.MINOR.PATCH — breaking, feature, fix.'],
      ['^ and ~', '^1.2.3 allows minor+patch updates; ~1.2.3 allows only patches.'],
      ['Lock file', 'package-lock.json pins exact versions; use npm ci in CI.'],
    ],
    hinglish: 'package.json project ki list hai — scripts aur packages. Version 1.2.3 mein pehla number bada badlaav, beech wala naya feature, aakhri bug fix.',
    say: '“package.json declares scripts and dependencies; devDependencies are build-time only. Semantic versioning is MAJOR.MINOR.PATCH, where caret allows minor updates and tilde only patches. The lock file pins exact resolved versions, and npm ci installs exactly those for reproducible builds.”',
  },
  'tools-testing': {
    why: 'Testing questions show you write reliable code.',
    steps: [
      ['Unit tests', 'One function or component in isolation (Jest, Vitest, pytest).'],
      ['Integration tests', 'Several parts together — API + database.'],
      ['End-to-end tests', 'The whole app like a real user (Playwright, Cypress).'],
      ['Test pyramid', 'Many unit, fewer integration, few E2E.'],
      ['Mocks', 'Replace slow or external parts (APIs, payments) in tests.'],
    ],
    hinglish: 'Unit test ek chhota hissa check karta hai, integration test kai hisse saath mein, aur E2E poora app user ki tarah. Unit tests sabse zyada likho.',
    say: '“I follow the testing pyramid: many fast unit tests, fewer integration tests for components working together, and a few end-to-end tests for critical user flows. I mock external dependencies, run tests in CI on every push, and use TDD where it helps design.”',
  },
  'tools-web-basics': {
    why: 'Even backend and full-stack roles get a few HTML/CSS questions.',
    steps: [
      ['Semantic HTML', 'header, nav, main, article, button — meaning + accessibility.'],
      ['Box model', 'content + padding + border + margin; box-sizing: border-box is easier.'],
      ['Flexbox vs Grid', 'Flex for one direction (a row of buttons); Grid for two (page layout).'],
      ['Position', 'static, relative, absolute, fixed, sticky.'],
      ['Responsive', 'Media queries, relative units, mobile-first.'],
    ],
    hinglish: 'Har element ek dabba hai (box model). Ek line mein cheezein lagani ho toh Flexbox, poora page layout ho toh Grid. Mobile ke liye media queries.',
    say: '“I use semantic HTML for accessibility and SEO, understand the box model with border-box sizing, use Flexbox for one-dimensional alignment and Grid for two-dimensional layouts, know the positioning schemes, and build responsive, mobile-first layouts with media queries and relative units.”',
  },
};
