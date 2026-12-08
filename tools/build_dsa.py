"""Builds server/data/dsa.json.

Problem titles and difficulties are looked up from LeetCode company-tag data
(/tmp/lc_info.json) so labels match LeetCode. Run: python3 tools/build_dsa.py
"""
import json, sys, urllib.parse

info = json.load(open('/tmp/lc_info.json'))

def yt_search(q):
    return {'type': 'search', 'title': f'Search: {q}', 'channel': 'YouTube (Hindi)',
            'url': 'https://www.youtube.com/results?search_query=' + urllib.parse.quote_plus(q)}

def playlist(pid, title, channel, note=''):
    return {'type': 'playlist', 'id': pid, 'title': title, 'channel': channel, 'note': note,
            'url': f'https://www.youtube.com/playlist?list={pid}'}

BABBAR = 'PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA'
APNA = 'PLfqMhTWNBTe137I_EPQd34TsgV6IO55pt'
AV = {
    'recursion': 'PL_z_8CaSLPWeT1ffjiImo0sYTcnLzo-wY',
    'backtracking': 'PL_z_8CaSLPWdbOTog8Jxk9XOjzUs3egMP',
    'dp': 'PL_z_8CaSLPWekqhdCPmFohncHwz8TY2Go',
    'bs': 'PL_z_8CaSLPWeYfhtuKHj-9MpYb6XQJ_f2',
    'heap': 'PL_z_8CaSLPWdtY9W22VjnPxG30CXNZpI9',
    'sw': 'PL_z_8CaSLPWeM8BDJmIYDaoQ5zuwyxnfj',
    'stack': 'PL_z_8CaSLPWdeOezg68SKkeLN4-T_jNHd',
}
COPS_GRAPH = 'PLLt4yMoVgczV8N1LTzA6eXoWlXU9MTQv7'

def babbar(note):
    return playlist(BABBAR, 'Complete C++ Placement DSA Course', 'CodeHelp – by Babbar (Hindi)', note)

def apna(note):
    return playlist(APNA, 'DSA Series in C++', 'Apna College (Hindi)', note)

def av(key, title):
    return playlist(AV[key], title, 'Aditya Verma (Hindi)')

# (slug, pattern). Titles/difficulty come from LeetCode data.
TOPICS = [
  {
    'slug': 'basics', 'name': 'Basics & Time Complexity',
    'intro': 'Before any data structure, learn how to measure code. Time complexity tells you how the number of steps grows when the input grows. Interviewers always ask “What is the time and space complexity?” after you solve a problem.',
    'analogy': 'Finding a friend’s name in a phone book: reading every page is O(n); opening the middle and halving each time is O(log n).',
    'points': ['O(1) constant < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)', 'Drop constants: O(2n) is just O(n)', 'Nested loops over the same input usually mean O(n²)', 'Space complexity counts extra memory you create, not the input'],
    'tips': ['Always state complexity before the interviewer asks', 'Start with brute force, then improve step by step', 'Roughly 10⁸ simple operations run in about 1 second'],
    'videos': [babbar('Start from Lecture 1 — basics, loops, time complexity'), apna('Start from the first videos on complexity')],
    'problems': [('running-sum-of-1d-array','Prefix sum'),('fizz-buzz','Loops & conditions'),('palindrome-number','Math'),('plus-one','Carry handling'),('add-digits','Math'),('richest-customer-wealth','2D loops'),('reverse-integer','Overflow handling'),('count-primes','Sieve of Eratosthenes'),('powx-n','Fast exponentiation')],
  },
  {
    'slug': 'arrays', 'name': 'Arrays',
    'intro': 'An array is a row of boxes kept side by side in memory, each with an index starting from 0. Reading any box is instant (O(1)), but inserting in the middle means shifting everything after it (O(n)).',
    'analogy': 'Seats in a cinema row: seat 7 is easy to find, but squeezing a new person in the middle makes everyone shift.',
    'points': ['Access by index: O(1); search unsorted: O(n)', 'Prefix sum answers any range-sum in O(1)', 'Kadane’s algorithm: extend the current subarray or restart', 'Sorting first often unlocks a two-pointer solution'],
    'tips': ['Ask: sorted? duplicates? negative numbers? empty array?', 'Try a hash map when you need “have I seen this before?”', 'In-place questions want O(1) extra space'],
    'videos': [babbar('Arrays lectures; Lecture 23 covers 2D arrays'), apna('Arrays section'), yt_search('Kadane algorithm in Hindi')],
    'problems': [('two-sum','Hash map'),('best-time-to-buy-and-sell-stock','Track minimum so far'),('contains-duplicate','Hash set'),('move-zeroes','Two pointers'),('majority-element','Boyer–Moore voting'),('remove-duplicates-from-sorted-array','Two pointers'),('merge-sorted-array','Fill from the end'),('3sum','Sort + two pointers'),('product-of-array-except-self','Prefix & suffix'),('maximum-subarray','Kadane’s algorithm'),('merge-intervals','Sort + merge'),('subarray-sum-equals-k','Prefix sum + hash map'),('sort-colors','Dutch national flag'),('rotate-array','Reverse trick'),('next-permutation','Find pivot, swap, reverse'),('set-matrix-zeroes','Markers in first row/col'),('spiral-matrix','Boundary walk'),('rotate-image','Transpose + reverse'),('first-missing-positive','Index marking'),('reverse-pairs','Merge sort counting')],
  },
  {
    'slug': 'strings', 'name': 'Strings',
    'intro': 'A string is an array of characters. Most string questions are array questions in disguise: count characters, compare from both ends, or slide a window over the text.',
    'analogy': 'A word written on beads: you can count each bead’s letter, read from both ends, or look at a few beads at a time.',
    'points': ['Strings are immutable in JS/Python/Java: building with += in a loop can be O(n²)', 'A 26-size count array is a fast way to compare anagrams', 'Palindrome checks: two pointers or expand around the center'],
    'tips': ['Clarify: case-sensitive? spaces? only lowercase letters?', 'Use a list/array builder, then join at the end'],
    'videos': [babbar('Char arrays & strings lectures'), apna('Strings section'), yt_search('string interview questions in Hindi')],
    'problems': [('reverse-string','Two pointers'),('valid-anagram','Count array'),('longest-common-prefix','Vertical scan'),('first-unique-character-in-a-string','Count array'),('is-subsequence','Two pointers'),('reverse-vowels-of-a-string','Two pointers'),('group-anagrams','Sorted key / count key'),('longest-palindromic-substring','Expand around center'),('string-to-integer-atoi','Careful parsing'),('reverse-words-in-a-string','Split & reverse'),('palindromic-substrings','Expand around center'),('count-and-say','Simulation'),('text-justification','Greedy packing'),('shortest-palindrome','KMP / prefix function')],
  },
  {
    'slug': 'hashing', 'name': 'Hashing',
    'intro': 'A hash map stores key → value pairs and finds any key in about O(1) time. It turns many O(n²) brute force answers into O(n).',
    'analogy': 'A library catalogue: instead of walking every shelf, you look up the book’s code and go straight to it.',
    'points': ['HashMap for counts / positions, HashSet for “seen before?”', 'Average O(1), worst case O(n) when many keys collide', 'Keys must be hashable (immutable) — use a tuple or string for pairs'],
    'tips': ['Say the trade-off: faster time, more memory', 'Frequency counting is the first idea to try'],
    'videos': [babbar('Hashmaps lecture'), yt_search('hashmap in Hindi DSA')],
    'problems': [('intersection-of-two-arrays','Hash set'),('happy-number','Cycle detection with set'),('isomorphic-strings','Two maps'),('ransom-note','Count map'),('longest-consecutive-sequence','Set + start of run'),('insert-delete-getrandom-o1','Map + array'),('find-all-duplicates-in-an-array','Index marking'),('continuous-subarray-sum','Prefix mod + map'),('lfu-cache','Map + frequency lists'),('substring-with-concatenation-of-all-words','Sliding window + map')],
  },
  {
    'slug': 'two-pointers', 'name': 'Two Pointers',
    'intro': 'Keep two indexes and move them toward each other (or in the same direction) based on a rule. It replaces a nested loop with one pass — O(n²) becomes O(n).',
    'analogy': 'Two people searching a sorted bookshelf from both ends and meeting in the middle.',
    'points': ['Opposite ends: sorted arrays, palindromes, pair sums', 'Same direction (slow/fast): remove duplicates, partition', 'Often needs the array to be sorted first'],
    'tips': ['Explain why moving a pointer never skips the answer'],
    'videos': [apna('Two pointer problems inside arrays section'), yt_search('two pointer technique in Hindi')],
    'problems': [('valid-palindrome','Opposite ends'),('squares-of-a-sorted-array','Opposite ends'),('remove-element','Slow/fast'),('two-sum-ii-input-array-is-sorted','Opposite ends'),('container-with-most-water','Move the shorter wall'),('3sum-closest','Sort + two pointers'),('4sum','Sort + two pointers'),('remove-duplicates-from-sorted-array-ii','Slow/fast'),('boats-to-save-people','Greedy pairs'),('trapping-rain-water','Left/right max')],
  },
  {
    'slug': 'sliding-window', 'name': 'Sliding Window',
    'intro': 'Look at a “window” of consecutive elements and slide it forward instead of recomputing from scratch. Fixed-size windows and variable-size windows (grow right, shrink left) cover most substring/subarray questions.',
    'analogy': 'Looking through a train window: as the train moves, one view leaves and one new view enters.',
    'points': ['Fixed window: add the new element, remove the old one', 'Variable window: expand right until invalid, then shrink left', 'Keywords: “subarray/substring”, “longest/shortest”, “at most K”'],
    'tips': ['Say what makes the window valid before coding'],
    'videos': [av('sw', 'Sliding Window playlist'), yt_search('sliding window in Hindi')],
    'problems': [('maximum-average-subarray-i','Fixed window'),('contains-duplicate-ii','Window set'),('minimum-difference-between-highest-and-lowest-of-k-scores','Sort + fixed window'),('longest-substring-without-repeating-characters','Variable window + set'),('longest-repeating-character-replacement','Window + max count'),('permutation-in-string','Fixed window counts'),('minimum-size-subarray-sum','Shrinking window'),('find-all-anagrams-in-a-string','Fixed window counts'),('max-consecutive-ones-iii','At most K zeros'),('fruit-into-baskets','At most 2 types'),('minimum-window-substring','Need/have counts'),('sliding-window-maximum','Monotonic deque'),('subarrays-with-k-different-integers','atMost(K) − atMost(K−1)')],
  },
  {
    'slug': 'binary-search', 'name': 'Binary Search',
    'intro': 'Cut the search space in half each step, so a million items need only about 20 checks — O(log n). It works on sorted data and also on “answers” that are monotonic (if X works, all bigger X work).',
    'analogy': 'Guessing a number between 1 and 100: say 50, then 25 or 75, and so on.',
    'points': ['mid = low + (high − low) / 2 avoids overflow', 'Know which half is sorted in rotated arrays', '“Binary search on answer”: minimise the max / maximise the min'],
    'tips': ['Be clear about the loop condition (low ≤ high or low < high)', 'Test with 1 and 2 elements to avoid infinite loops'],
    'videos': [av('bs', 'Binary Search playlist'), babbar('Lectures 12–14 cover binary search')],
    'problems': [('binary-search','Classic'),('search-insert-position','Lower bound'),('first-bad-version','First true'),('sqrtx','Search on answer'),('search-in-rotated-sorted-array','Find sorted half'),('find-first-and-last-position-of-element-in-sorted-array','Lower/upper bound'),('find-minimum-in-rotated-sorted-array','Compare with right'),('find-peak-element','Go uphill'),('koko-eating-bananas','Search on answer'),('search-a-2d-matrix','Flatten index'),('capacity-to-ship-packages-within-d-days','Search on answer'),('median-of-two-sorted-arrays','Partition search'),('split-array-largest-sum','Search on answer'),('find-k-th-smallest-pair-distance','Search on answer + two pointers')],
  },
  {
    'slug': 'recursion-backtracking', 'name': 'Recursion & Backtracking',
    'intro': 'Recursion: a function solves a small piece and calls itself for the rest, with a base case to stop. Backtracking: try a choice, go deeper, and undo the choice if it fails — used to generate all subsets, permutations and combinations.',
    'analogy': 'Solving a maze: walk down a path; if it’s a dead end, step back and try the next turn.',
    'points': ['Every recursion needs a base case and must move toward it', 'Backtracking template: choose → explore → un-choose', 'Subsets: 2ⁿ results; permutations: n! results'],
    'tips': ['Draw the recursion tree for small input before coding', 'Mention the call-stack space O(depth)'],
    'videos': [av('recursion', 'Recursion playlist'), av('backtracking', 'Backtracking playlist')],
    'problems': [('fibonacci-number','Base case + memo'),('power-of-three','Divide down'),('binary-watch','Try all combinations'),('subsets','Pick / not pick'),('subsets-ii','Skip duplicates'),('permutations','Swap / used[]'),('permutations-ii','Skip duplicates'),('combination-sum','Reuse allowed'),('combination-sum-ii','Each once, skip dupes'),('letter-combinations-of-a-phone-number','Build string'),('generate-parentheses','Open/close counts'),('word-search','Grid DFS + undo'),('palindrome-partitioning','Cut and check'),('k-th-symbol-in-grammar','Recursion on halves'),('n-queens','Row by row + checks'),('sudoku-solver','Try digits + undo'),('expression-add-operators','Track last operand')],
  },
  {
    'slug': 'linked-list', 'name': 'Linked List',
    'intro': 'A chain of nodes where each node stores a value and a pointer to the next node. Insert/delete at a known node is O(1), but reaching the k-th node is O(k).',
    'analogy': 'A treasure hunt: each clue tells you where the next clue is hidden.',
    'points': ['Dummy (sentinel) node removes head edge cases', 'Slow/fast pointers: middle, cycle detection (Floyd)', 'Reverse in place with prev, curr, next'],
    'tips': ['Draw boxes and arrows; update pointers in the right order', 'Check null before using .next'],
    'videos': [babbar('Lectures 44–51: linked list and its questions'), apna('Linked list section')],
    'problems': [('reverse-linked-list','prev/curr/next'),('merge-two-sorted-lists','Dummy node'),('linked-list-cycle','Floyd slow/fast'),('middle-of-the-linked-list','Slow/fast'),('palindrome-linked-list','Reverse second half'),('remove-duplicates-from-sorted-list','Skip equal'),('intersection-of-two-linked-lists','Switch heads'),('add-two-numbers','Carry'),('remove-nth-node-from-end-of-list','Gap of n'),('linked-list-cycle-ii','Floyd + reset'),('reorder-list','Middle + reverse + merge'),('copy-list-with-random-pointer','Map or interleave'),('rotate-list','Make a ring'),('sort-list','Merge sort'),('odd-even-linked-list','Two chains'),('lru-cache','Map + doubly linked list'),('reverse-nodes-in-k-group','Reverse in groups'),('merge-k-sorted-lists','Min-heap')],
  },
  {
    'slug': 'stack-queue', 'name': 'Stack & Queue',
    'intro': 'Stack = Last In First Out (undo button). Queue = First In First Out (ticket line). A monotonic stack keeps elements in increasing/decreasing order and answers “next greater/smaller element” in O(n).',
    'analogy': 'Stack: a pile of plates — you take the top one. Queue: people in a line — the first one is served first.',
    'points': ['Brackets matching → stack', '“Next greater / previous smaller” → monotonic stack', 'BFS uses a queue; deque supports both ends'],
    'tips': ['Store indexes in the stack when you need distances'],
    'videos': [av('stack', 'Stack playlist'), babbar('Lectures 60–61 cover queues')],
    'problems': [('valid-parentheses','Matching stack'),('implement-queue-using-stacks','Two stacks'),('implement-stack-using-queues','Queue rotation'),('next-greater-element-i','Monotonic stack'),('baseball-game','Stack simulation'),('min-stack','Stack of mins'),('evaluate-reverse-polish-notation','Operand stack'),('daily-temperatures','Monotonic stack'),('next-greater-element-ii','Circular monotonic stack'),('online-stock-span','Monotonic stack'),('decode-string','Two stacks'),('asteroid-collision','Stack simulation'),('sum-of-subarray-minimums','Previous/next smaller'),('design-circular-queue','Array + pointers'),('largest-rectangle-in-histogram','Monotonic stack'),('maximal-rectangle','Histogram per row'),('basic-calculator','Sign stack'),('longest-valid-parentheses','Index stack')],
  },
  {
    'slug': 'trees', 'name': 'Binary Trees',
    'intro': 'A tree is nodes connected like a family tree, starting from one root. In a binary tree each node has at most two children. Almost every tree problem is solved by DFS (recursion) or BFS (level by level with a queue).',
    'analogy': 'A company org chart: the CEO at the top, managers below, and teams under them.',
    'points': ['Traversals: preorder (root-left-right), inorder, postorder, level order', 'Height/diameter/path-sum: return info from children to parent', 'BFS with a queue for “level” and “right side view” questions'],
    'tips': ['Say whether you’re doing top-down or bottom-up recursion', 'Space is O(height) for recursion — O(n) for a skewed tree'],
    'videos': [babbar('Lecture 62 onward: binary trees + FAANG questions'), apna('Binary trees section')],
    'problems': [('maximum-depth-of-binary-tree','DFS'),('invert-binary-tree','Swap children'),('same-tree','Parallel DFS'),('symmetric-tree','Mirror DFS'),('diameter-of-binary-tree','Height from children'),('balanced-binary-tree','Height with -1 flag'),('binary-tree-inorder-traversal','Stack / recursion'),('subtree-of-another-tree','Same tree check'),('path-sum','Top-down sum'),('binary-tree-level-order-traversal','BFS'),('binary-tree-zigzag-level-order-traversal','BFS + flip'),('binary-tree-right-side-view','BFS last node'),('lowest-common-ancestor-of-a-binary-tree','Return found node'),('construct-binary-tree-from-preorder-and-inorder-traversal','Index map'),('path-sum-ii','Backtracking path'),('count-good-nodes-in-binary-tree','Carry max down'),('all-nodes-distance-k-in-binary-tree','Parent map + BFS'),('flatten-binary-tree-to-linked-list','Reverse preorder'),('maximum-width-of-binary-tree','BFS with indexes'),('binary-tree-maximum-path-sum','Gain from children'),('serialize-and-deserialize-binary-tree','Preorder with nulls'),('vertical-order-traversal-of-a-binary-tree','BFS + columns')],
  },
  {
    'slug': 'bst', 'name': 'Binary Search Trees',
    'intro': 'A BST keeps every left value smaller and every right value bigger than the node. So search, insert and delete take O(height) — O(log n) when balanced. An inorder traversal of a BST gives a sorted list.',
    'analogy': 'A guessing game where each answer says “go left (smaller)” or “go right (bigger)”.',
    'points': ['Inorder = sorted order (very useful!)', 'Validate with a (min, max) range, not just the parent', 'Delete: replace with inorder successor when node has two children'],
    'tips': ['Mention that an unbalanced BST can become O(n)'],
    'videos': [babbar('BST lectures after binary trees'), yt_search('binary search tree in Hindi')],
    'problems': [('search-in-a-binary-search-tree','Go left/right'),('convert-sorted-array-to-binary-search-tree','Middle as root'),('minimum-absolute-difference-in-bst','Inorder'),('two-sum-iv-input-is-a-bst','Inorder + two pointers'),('validate-binary-search-tree','Min/max range'),('kth-smallest-element-in-a-bst','Inorder count'),('insert-into-a-binary-search-tree','Walk to leaf'),('delete-node-in-a-bst','Successor swap'),('lowest-common-ancestor-of-a-binary-search-tree','Split point'),('binary-search-tree-iterator','Controlled inorder stack'),('construct-binary-search-tree-from-preorder-traversal','Upper bound recursion'),('recover-binary-search-tree','Find two wrong nodes'),('maximum-sum-bst-in-binary-tree','Bottom-up info')],
  },
  {
    'slug': 'heaps', 'name': 'Heaps / Priority Queue',
    'intro': 'A heap always gives you the smallest (min-heap) or largest (max-heap) item in O(1) and adds/removes in O(log n). Perfect for “top K”, “K-th largest” and “merge K sorted” questions.',
    'analogy': 'A hospital emergency room: the most serious patient is always treated next, not the one who came first.',
    'points': ['Top K largest → keep a min-heap of size K', 'Two heaps (max + min) give a running median', 'Building a heap from an array is O(n)'],
    'tips': ['Compare with sorting: O(n log K) vs O(n log n)'],
    'videos': [av('heap', 'Heap playlist'), babbar('Lecture 75 onward: heaps + interview questions')],
    'problems': [('kth-largest-element-in-a-stream','Min-heap of size K'),('last-stone-weight','Max-heap'),('relative-ranks','Max-heap / sort'),('kth-largest-element-in-an-array','Min-heap / quickselect'),('top-k-frequent-elements','Count + heap / buckets'),('k-closest-points-to-origin','Max-heap of size K'),('task-scheduler','Greedy + heap'),('sort-characters-by-frequency','Count + heap'),('reorganize-string','Greedy max-heap'),('find-k-pairs-with-smallest-sums','Heap of pairs'),('find-median-from-data-stream','Two heaps'),('ipo','Two heaps greedy'),('smallest-range-covering-elements-from-k-lists','Heap of K pointers')],
  },
  {
    'slug': 'graphs', 'name': 'Graphs',
    'intro': 'A graph is a set of points (nodes) joined by lines (edges) — cities and roads, people and friendships. Learn to store it (adjacency list), walk it (BFS/DFS), and the classic algorithms: topological sort, Dijkstra, union-find.',
    'analogy': 'A metro map: stations are nodes, tracks are edges; BFS finds the route with the fewest stops.',
    'points': ['BFS = shortest path in unweighted graphs', 'DFS = explore everything, detect cycles, connected components', 'Topological sort (Kahn’s BFS) for dependencies', 'Dijkstra for weighted shortest path (no negative weights)', 'Union-Find for “are these connected?”'],
    'tips': ['Grids are graphs: each cell has up to 4 neighbours', 'Always keep a visited set to avoid infinite loops'],
    'videos': [playlist(COPS_GRAPH, 'Graph Theory playlist', 'COPS IIT BHU (Hindi + English)'), babbar('Graph lectures near the end of the course')],
    'problems': [('find-if-path-exists-in-graph','BFS/DFS'),('find-the-town-judge','In/out degree'),('flood-fill','DFS on grid'),('find-center-of-star-graph','Degree check'),('number-of-islands','DFS on grid'),('clone-graph','DFS + map'),('rotting-oranges','Multi-source BFS'),('course-schedule','Topological sort'),('course-schedule-ii','Topological order'),('pacific-atlantic-water-flow','Reverse DFS from oceans'),('surrounded-regions','DFS from border'),('number-of-provinces','DFS / union-find'),('network-delay-time','Dijkstra'),('cheapest-flights-within-k-stops','Bellman-Ford / BFS'),('is-graph-bipartite','2-colouring'),('redundant-connection','Union-find'),('01-matrix','Multi-source BFS'),('path-with-minimum-effort','Dijkstra on grid'),('word-ladder','BFS on words'),('critical-connections-in-a-network','Tarjan bridges'),('swim-in-rising-water','Dijkstra / binary search')],
  },
  {
    'slug': 'greedy', 'name': 'Greedy',
    'intro': 'At every step take the choice that looks best right now, and never go back. It works only when a local best choice leads to the global best — so you must be able to explain why.',
    'analogy': 'Giving change with the fewest coins: always hand over the biggest coin that fits (works for ₹1, 2, 5, 10).',
    'points': ['Sort first (by end time, ratio, size…) is very common', 'Interval scheduling: pick the one that ends earliest', 'If greedy fails on a small example, think DP'],
    'tips': ['Give a one-line proof: “swapping to any other choice can’t do better”'],
    'videos': [babbar('Greedy lectures'), yt_search('greedy algorithm in Hindi')],
    'problems': [('assign-cookies','Sort both'),('lemonade-change','Count notes'),('maximum-units-on-a-truck','Sort by value'),('jump-game','Farthest reach'),('jump-game-ii','BFS levels'),('gas-station','Reset start'),('partition-labels','Last occurrence'),('non-overlapping-intervals','Earliest end'),('minimum-number-of-arrows-to-burst-balloons','Earliest end'),('hand-of-straights','Sorted counts'),('valid-parenthesis-string','Min/max open'),('candy','Two passes'),('minimum-number-of-taps-to-open-to-water-a-garden','Jump game on ranges')],
  },
  {
    'slug': 'dynamic-programming', 'name': 'Dynamic Programming',
    'intro': 'DP = recursion + remembering answers. If a problem breaks into overlapping sub-problems, store each answer once (memoization, top-down) or fill a table (tabulation, bottom-up). Most DP problems follow a few patterns: 0/1 knapsack, unbounded knapsack, LIS, LCS, grid paths, intervals.',
    'analogy': 'Writing 1+1+1+1 = 4 on paper, then asked for one more +1, you just say 5 — you remembered the old answer.',
    'points': ['Steps: define state → recurrence → base case → order of filling', 'Memoization first, then convert to a table, then optimise space', 'Patterns: knapsack, LIS, LCS, grid, partition, interval DP'],
    'tips': ['Say the state in words: “dp[i] = best answer using first i items”', 'Mention the brute force recursion first, then add memo'],
    'videos': [av('dp', 'Dynamic Programming playlist'), babbar('DP lectures near the end of the course')],
    'problems': [('climbing-stairs','Fibonacci DP'),('min-cost-climbing-stairs','1D DP'),('pascals-triangle','Build rows'),('n-th-tribonacci-number','1D DP'),('house-robber','Take / skip'),('house-robber-ii','Two passes'),('coin-change','Unbounded knapsack'),('coin-change-ii','Count ways'),('longest-increasing-subsequence','LIS'),('longest-common-subsequence','LCS table'),('unique-paths','Grid DP'),('minimum-path-sum','Grid DP'),('partition-equal-subset-sum','0/1 knapsack'),('word-break','Prefix DP'),('decode-ways','1D DP'),('target-sum','Subset sum'),('maximal-square','Grid DP'),('longest-palindromic-subsequence','LCS with reverse'),('edit-distance','LCS family'),('burst-balloons','Interval DP'),('regular-expression-matching','2D DP'),('distinct-subsequences','2D DP'),('best-time-to-buy-and-sell-stock-iv','State machine DP')],
  },
  {
    'slug': 'tries', 'name': 'Tries',
    'intro': 'A trie (prefix tree) stores words letter by letter so that all words starting with the same prefix share a path. Looking up a word or prefix takes O(length of word).',
    'analogy': 'Phone contacts search: typing “Ra” instantly shows Rahul, Ravi and Raj because they share the same start.',
    'points': ['Each node: children map + isEnd flag', 'Great for autocomplete and prefix search', 'Bitwise trie solves maximum XOR questions'],
    'tips': ['Mention memory cost: many nodes for many words'],
    'videos': [babbar('Tries lecture'), yt_search('trie data structure in Hindi')],
    'problems': [('implement-trie-prefix-tree','Basic trie'),('design-add-and-search-words-data-structure','Trie + DFS for .'),('replace-words','Shortest root'),('longest-word-in-dictionary','Trie + BFS/DFS'),('search-suggestions-system','Trie / sort + binary search'),('maximum-xor-of-two-numbers-in-an-array','Bitwise trie'),('word-search-ii','Trie + grid DFS'),('palindrome-pairs','Reverse trie'),('concatenated-words','Trie / DP')],
  },
  {
    'slug': 'bit-manipulation', 'name': 'Bit Manipulation',
    'intro': 'Work directly with the 0s and 1s of numbers. A few tricks (XOR, AND with n−1, shifts) solve some problems in O(1) extra space that would otherwise need a hash map.',
    'analogy': 'A row of light switches: each switch is a bit, and you can flip, check or count them quickly.',
    'points': ['x ^ x = 0 and x ^ 0 = x → find the single number', 'n & (n − 1) removes the lowest set bit', 'n & 1 tells odd/even; << and >> multiply/divide by 2'],
    'tips': ['Mention 32-bit limits and negative numbers in Java/C++'],
    'videos': [babbar('Bit manipulation lectures'), yt_search('bit manipulation in Hindi')],
    'problems': [('single-number','XOR'),('number-of-1-bits','n & (n−1)'),('counting-bits','DP on bits'),('missing-number','XOR / sum'),('reverse-bits','Shift and build'),('power-of-two','n & (n−1)'),('single-number-ii','Bit counts'),('sum-of-two-integers','XOR + carry'),('bitwise-and-of-numbers-range','Common prefix'),('single-number-iii','Split by lowest bit'),('minimum-flips-to-make-a-or-b-equal-to-c','Bit by bit'),('maximum-xor-with-an-element-from-array','Offline + trie')],
  },
]

EXTRA = {  # problems missing from the company data: (title, difficulty)
}

missing = []
order = {'Easy': 0, 'Medium': 1, 'Hard': 2}
out = []
seen = {}
for ti, t in enumerate(TOPICS):
    probs = []
    for i, (slug, pattern) in enumerate(t['problems']):
        if slug in seen:
            print('DUPLICATE', slug, 'in', t['slug'], 'and', seen[slug]); sys.exit(1)
        seen[slug] = t['slug']
        meta = info.get(slug) or ({'title': EXTRA[slug][0], 'difficulty': EXTRA[slug][1]} if slug in EXTRA else None)
        if not meta:
            missing.append(slug); continue
        probs.append({'slug': slug, 'title': meta['title'], 'difficulty': meta['difficulty'], 'pattern': pattern})
    probs.sort(key=lambda p: order[p['difficulty']])
    for i, p in enumerate(probs):
        p['sort'] = i
    item = {k: v for k, v in t.items() if k != 'problems'}
    item['sort'] = ti
    item['problems'] = probs
    out.append(item)

if missing:
    print('MISSING SLUGS:', missing); sys.exit(1)
json.dump(out, open('server/data/dsa.json', 'w'), ensure_ascii=False, indent=1)
total = sum(len(t['problems']) for t in out)
by = {}
for t in out:
    for p in t['problems']:
        by[p['difficulty']] = by.get(p['difficulty'], 0) + 1
print('topics', len(out), 'problems', total, by)
