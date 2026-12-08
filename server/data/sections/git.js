import { V, search } from '../videos.js';

export default {
  slug: 'git', name: 'Git & Tools', code: 'GT', bg: '#FEF3C7', fg: '#92400E',
  sub: 'Git, GitHub, npm, testing',
  description: 'Every developer job expects you to use Git confidently and write basic tests. These are short, practical topics with the commands you will actually type.',
  tracks: null,
  videos: [V.krishGit, search('Git and GitHub in Hindi'), search('Jest testing tutorial Hindi')],
  topics: [
    {
      slug: 'git-basics', level: 'Beginner', mins: 8, title: 'Git basics: init, add, commit, push',
      summary: 'Working directory → staging → repository',
      oneLine: 'Git tracks snapshots of your project; you stage changes with add, save them with commit, and share them with push.',
      explain: ['Three areas: working directory (your files), staging area (what goes into the next commit), repository (history). Git is distributed — every clone has the full history. GitHub/GitLab host remote repositories.'],
      analogy: 'Staging is packing items into a box; commit is sealing and labelling the box; push is shipping it to the warehouse.',
      code: `git init
git status
git add src/app.js        # or: git add .
git commit -m "Add login form"
git remote add origin https://github.com/you/prep.git
git push -u origin main
git log --oneline --graph`, lang: 'bash',
      points: ['Write small commits with clear messages', '.gitignore keeps node_modules and .env out', 'git diff shows unstaged changes'],
      mistakes: ['Committing .env files with secrets'],
      qa: [
        ['Git vs GitHub?', 'Git is the version control tool that runs locally. GitHub is a website that hosts Git repositories and adds collaboration features like pull requests and issues.'],
        ['What is the staging area?', 'An intermediate area where you choose exactly which changes go into the next commit.'],
      ],
    },
    {
      slug: 'git-branching', level: 'Beginner', mins: 9, title: 'Branching, merging and pull requests',
      summary: 'Working on features safely',
      oneLine: 'A branch is a movable pointer to a line of commits; you build features on branches and merge them back through pull requests.',
      explain: ['Fast-forward merge just moves the pointer; a three-way merge creates a merge commit. Merge conflicts happen when both branches change the same lines — edit the file, keep the right code, add and commit. Pull requests let teammates review before merging.'],
      analogy: 'Branches are parallel drafts of an essay; merging combines the best parts into the final copy.',
      code: `git switch -c feature/dark-mode   # create + switch
# ...work, commit...
git switch main
git pull
git merge feature/dark-mode
git branch -d feature/dark-mode`, lang: 'bash',
      points: ['Keep branches short-lived', 'Pull before you push to reduce conflicts', 'Branch naming: feature/, fix/, chore/'],
      mistakes: [],
      qa: [
        ['How do you resolve a merge conflict?', 'Open the conflicted files, look at the <<<<<<< ======= >>>>>>> markers, edit to keep the correct code, remove the markers, then git add and commit (or continue the rebase).'],
        ['What is a pull request?', 'A request to merge one branch into another, where teammates review the changes, discuss, and run CI checks before merging.'],
      ],
    },
    {
      slug: 'git-rebase-reset', level: 'Intermediate', mins: 10, title: 'Rebase, reset, revert, stash and cherry-pick',
      summary: 'Rewriting and undoing history',
      oneLine: 'Merge keeps history as it happened; rebase replays your commits on top of another branch for a straight line; reset and revert undo changes in different ways.',
      explain: ['git rebase main moves your branch’s commits onto the latest main. Never rebase commits others already pulled. reset --soft (keep changes staged), --mixed (keep changes unstaged), --hard (throw changes away). revert creates a new commit that undoes an old one — safe on shared branches. stash saves unfinished work temporarily. cherry-pick copies one commit to another branch.'],
      analogy: 'revert is writing a correction note on the next page; reset is tearing pages out.',
      code: `git fetch && git rebase origin/main
git reset --soft HEAD~1     # undo last commit, keep changes
git revert a1b2c3d          # safe undo on shared branch
git stash && git stash pop
git cherry-pick 9f8e7d6
git reflog                  # find "lost" commits`, lang: 'bash',
      points: ['Golden rule: don’t rewrite public history', 'reflog can rescue almost anything'],
      mistakes: ['git push --force on a shared branch (use --force-with-lease if you must)'],
      qa: [
        ['Merge vs rebase?', 'Merge combines branches and keeps both histories with a merge commit. Rebase moves your commits on top of the other branch, giving a linear history but rewriting commit ids.'],
        ['reset vs revert?', 'reset moves the branch pointer back and can discard commits — for local, unshared work. revert adds a new commit that undoes a previous one — safe for shared branches.'],
        ['git fetch vs git pull?', 'fetch downloads new commits without changing your files. pull = fetch + merge (or rebase) into your current branch.'],
      ],
    },
    {
      slug: 'tools-npm', level: 'Beginner', mins: 6, title: 'npm, package.json and semantic versioning',
      summary: 'Managing dependencies',
      oneLine: 'package.json lists your project’s scripts and dependencies; the lock file pins exact versions so every install is identical.',
      explain: ['Semantic versioning MAJOR.MINOR.PATCH: breaking changes / new features / bug fixes. ^1.4.2 allows 1.x.x updates; ~1.4.2 allows only 1.4.x. npm ci installs exactly from the lock file (use it in CI). npx runs a package without installing it globally.'],
      analogy: 'The lock file is a precise shopping receipt so the next shopper buys exactly the same items.',
      code: `npm init -y
npm install express
npm install -D nodemon
npm run dev
npm outdated ; npm audit`, lang: 'bash',
      points: ['Commit package-lock.json', 'Never commit node_modules'],
      mistakes: [],
      qa: [
        ['What does ^ mean in a package version?', 'Allow updates that don’t change the major version: ^1.4.2 can install 1.9.0 but not 2.0.0.'],
        ['npm install vs npm ci?', 'npm install may update the lock file. npm ci deletes node_modules and installs exactly what the lock file says — faster and reproducible for CI.'],
      ],
    },
    {
      slug: 'tools-testing', level: 'Intermediate', mins: 9, title: 'Testing: unit, integration, end-to-end',
      summary: 'Jest, React Testing Library, Playwright',
      oneLine: 'Tests prove your code works and keep it working as you change it.',
      explain: ['Unit tests check one function in isolation (fast, many). Integration tests check parts working together (API + database). End-to-end tests drive the real app in a browser (slow, few). This is the testing pyramid. Mocks replace slow or external parts. TDD: write a failing test, make it pass, refactor.'],
      analogy: 'Checking each brick (unit), each wall (integration), and finally walking through the whole house (E2E).',
      code: `// sum.test.js (Jest)
import { sum } from "./sum.js";
test("adds two numbers", () => {
  expect(sum(2, 3)).toBe(5);
});`, lang: 'js',
      points: ['Test behaviour, not implementation details', 'Code coverage is a guide, not a goal'],
      mistakes: [],
      qa: [
        ['Unit vs integration vs E2E tests?', 'Unit tests check small pieces in isolation; integration tests check pieces working together; E2E tests check complete user flows through the real UI. Have many unit, fewer integration, and a few E2E tests.'],
        ['What is mocking?', 'Replacing a real dependency (API, database, timer) with a fake that you control, so tests are fast and predictable.'],
      ],
    },
    {
      slug: 'tools-web-basics', level: 'Beginner', mins: 7, title: 'HTML & CSS interview basics',
      summary: 'Box model, flexbox, positioning, semantic HTML',
      oneLine: 'Even backend roles get a few HTML/CSS questions: the box model, flexbox vs grid, positioning and semantic tags.',
      explain: ['Box model: content + padding + border + margin; box-sizing: border-box includes padding and border in the width. Flexbox lays out in one direction; Grid in two. position: relative, absolute (relative to nearest positioned parent), fixed, sticky. Semantic tags (header, nav, main, article) help accessibility and SEO. Specificity: inline > id > class > element.'],
      analogy: 'The box model is a framed photo: the photo (content), the mount (padding), the frame (border), and space on the wall (margin).',
      code: `.card { box-sizing: border-box; padding: 16px; border: 1px solid #ddd; }
.row  { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }`, lang: 'css',
      points: ['Responsive design with media queries and relative units', 'Accessibility: alt text, labels, keyboard focus'],
      mistakes: [],
      qa: [
        ['Flexbox vs Grid?', 'Flexbox handles layout in one dimension (a row or a column). Grid handles two dimensions (rows and columns together). Use flex for components, grid for page layouts.'],
        ['What is the CSS box model?', 'Every element is a box made of content, padding, border and margin. box-sizing decides whether width includes padding and border.'],
      ],
    },
  ],
};
