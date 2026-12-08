export const reports = {
  jan24: ['January 2024 campus assessment', 'https://www.geeksforgeeks.org/interview-experiences/tcs-interview-experience-on-campus-3/'],
  may24: ['May 2024 off-campus assessment', 'https://www.geeksforgeeks.org/interview-experiences/tcs-prime-interview-experience-2024-off-campus/'],
  aug24: ['July 2024 assessment', 'https://www.geeksforgeeks.org/interview-experiences/tcs-nqt-interview-experience-prime-august-2024/'],
  dec24: ['Priority 2025 campus assessment', 'https://leetcode.com/discuss/post/6150085/'],
  mar26: ['March 20, 2026 assessment', 'https://www.reddit.com/r/PlacementsPrep/comments/1ryrevq/had_my_tcs_nqt_today_march_20_sharing_the_2/'],
  jul07: ['July 7, 2026 assessment', 'https://leetcode.com/discuss/post/8382798/'],
  jul21: ['July 2026 priority-college assessment', 'https://www.reddit.com/r/TCS_India/comments/1v36woi/tcs_nqt_21st_july/'],
  jul25: ['July 25, 2026 campus assessment', 'https://www.reddit.com/r/PlacementsPrep/comments/1v73kmn/25th_july_2026_tcs_nqt_oncampus_coding_questions/'],
  prime26: ['2026 campus assessment, Prime candidate report', 'https://www.reddit.com/r/TCS_India/comments/1vios5p/tcs_nqt_prime_accpected_experience/'],
  spring26: ['Spring 2026 assessment, Jharkhand candidate report', 'https://www.reddit.com/r/TCS_India/comments/1tjxpig/tcs_nqt_2026_experience_2026_batch_jharkhand/'],
};

// Paraphrases and practice adaptations of candidate recollections.
export default [
  {
    id: 'lower-triangular', title: 'Convert a square matrix to lower triangular form', topic: 'Matrices', report: 'jan24',
    prompt: 'Given an n × n integer matrix, set each entry above the main diagonal to zero. Keep all other entries and print the resulting matrix.',
    example: 'Input: [[4, 7, 2], [8, 5, 9], [1, 6, 3]]\nOutput: [[4, 0, 0], [8, 5, 0], [1, 6, 3]]',
  },
  {
    id: 'text-matrix', title: 'Reshape a code word and transpose the matrix', topic: 'Matrices', report: 'jan24',
    prompt: 'For this practice version, read a word and two positive dimensions, r and c. If r × c equals its length, fill the matrix row by row and print its transpose, one new row per line. Otherwise print INVALID.',
    example: 'Input: ABCDEF, r = 2, c = 3\nOutput:\nAD\nBE\nCF',
    related: { slug: 'transpose-matrix', note: 'LeetCode supplies the matrix directly; this exercise also asks you to build it from a word.' },
  },
  {
    id: 'over-one-third', title: 'Find all values occurring more than one-third of the time', topic: 'Arrays', report: 'may24',
    match: 'majority-element-ii',
  },
  {
    id: 'sort-567', title: 'Sort an array containing only 5s, 6s and 7s in place', topic: 'Arrays', report: 'may24',
    prompt: 'Reorder the array in ascending order in one pass with constant extra space. Do not call a library sort.',
    example: 'Input: [7, 5, 6, 5, 7, 6]\nOutput: [5, 5, 6, 6, 7, 7]',
    related: { slug: 'sort-colors', note: 'The linked version uses 0, 1 and 2. The same three-way partition works.' },
  },
  {
    id: 'split-parity-digits', title: 'Print the even and odd digits of an integer separately', topic: 'Number logic', report: 'aug24',
    prompt: 'For this practice version, read a nonnegative integer as a string. Preserve the original order within each group and print the even digits first, then the odd digits. Print a dash for an empty group.',
    example: 'Input: 502817\nOutput:\n028\n517',
  },
  {
    id: 'armstrong-check', title: 'Check whether an integer is an Armstrong number', topic: 'Number logic', report: 'aug24',
    prompt: 'For a nonnegative integer with d decimal digits, raise each digit to the power d and add the results. Print YES if the sum equals the original number and NO otherwise. Count zero as a one-digit number.',
    example: 'Input: 370\nOutput: YES\nReason: 3³ + 7³ + 0³ = 370.',
  },
  {
    id: 'subarray-sum', title: 'Count contiguous subarrays with a given sum', topic: 'Arrays', report: 'dec24',
    prompt: 'The report mentions a subarray-sum problem without full rules. In this practice version, count the nonempty contiguous spans with sum k. The array may include negative numbers.',
    example: 'Input: [4, -1, 3, 0], k = 3\nOutput: 3',
    related: { slug: 'subarray-sum-equals-k', note: 'Practise a running sum and a frequency map of earlier prefix sums.' },
  },
  {
    id: 'parking-fee', title: 'Calculate a parking fee using hourly price bands', topic: 'Number logic', report: 'mar26',
    prompt: 'Given a whole number of parked hours, charge ₹200 per hour for the first two hours, ₹100 per hour for hours three and four, and ₹50 per hour thereafter. Print the total charge.',
    example: 'Input: 6 hours\nOutput: 700',
  },
  {
    id: 'balloon-capacity', title: 'Fit the maximum number of passengers under a weight limit', topic: 'Greedy', report: 'mar26',
    prompt: 'You may choose any subset of passengers. Given positive weights and a total weight limit, print the largest number that can ride together without exceeding the limit.',
    example: 'Input: weights = [75, 110, 60, 95, 55], limit = 240\nOutput: 3',
  },
{
    id: 'roman-large', title: 'Convert an integer to Roman numerals with large place-value groups', topic: 'Number logic', report: 'jul07',
    prompt: 'The report recalls values extending into lakhs and crores. For this practice version, split an integer from 1 to 999,999,999 into crore, lakh, thousand and remainder groups. Convert each nonzero group to standard Roman numerals and append Cr, L or K to the applicable groups. Separate groups with one space.',
    example: 'Input: 20,304,014\nOutput: II Cr III L IV K XIV',
    related: { slug: 'integer-to-roman', note: 'Practise standard Roman conversion first, then apply the grouping rules shown here.' },
  },
  {
    id: 'rank-array', title: 'Replace each array value with its rank', topic: 'Arrays', report: 'jul07',
    match: 'rank-transform-of-an-array',
  },
  {
    id: 'matrix-trace', title: 'Find the trace of a square matrix', topic: 'Matrices', report: 'jul21',
    prompt: 'Read an n × n matrix and print the sum of the main diagonal from top left to bottom right.',
    example: 'Input: [[3, 7, 2], [4, 1, 6], [9, 8, 5]]\nOutput: 9',
    related: { slug: 'matrix-diagonal-sum', note: 'The linked exercise sums both diagonals, while trace uses only the main diagonal.' },
  },
  {
    id: 'merge-sort-evens', title: 'Interleave two arrays and sort only the even values', topic: 'Arrays', report: 'jul21',
    prompt: 'Alternate between the two arrays, starting with the first, and append leftovers in order. Sort the even values in ascending order, placing them back only in positions that originally held an even value. Keep every odd value in its position.',
    example: 'Input: [8, 3, 2], [7, 4, 6, 1]\nOutput: [2, 7, 3, 4, 6, 8, 1]',
    related: { slug: 'shuffle-the-array', note: 'The linked exercise practises the interleaving step with equal-sized halves.' },
  },
  {
    id: 'multiply-extremes', title: 'Sort four integers and sum the products of opposite pairs', topic: 'Arrays', report: 'jul25',
    prompt: 'Sort the four integers from largest to smallest. Multiply the first by the last and the second by the third. Return the sum of the two products.',
    example: 'Input: [5, 2, 7, 3]\nOutput: 29',
  },
  {
    id: 'right-neighbor-removal', title: 'Remove smaller left neighbors in simultaneous rounds', topic: 'Arrays', report: 'jul25',
    prompt: 'For this adaptation, in each round remove every value smaller than its immediate right neighbor. Compare using the array as it stood at the start of the round. Return the number of rounds that remove at least one value.',
    example: 'Input: [1, 4, 2, 5]\nOutput: 2\nAfter round 1: [4, 5]. After round 2: [5].',
    related: { slug: 'steps-to-make-array-non-decreasing', note: 'LeetCode compares against the left neighbor. Use the right-neighbor rule for this practice version.' },
  },
  {
    id: 'kth-largest-bst', title: 'Find the k-th largest value in a binary search tree', topic: 'Trees', report: 'prime26',
    prompt: 'Given a binary search tree with distinct keys and a valid one-based rank k, return the k-th value in descending order.',
    example: 'Input: level order [6, 3, 8, 1, 4, 7, 10], k = 3\nOutput: 7',
    related: { slug: 'kth-smallest-element-in-a-bst', note: 'The linked exercise asks for the smallest rank; reverse the traversal for largest.' },
  },
  {
    id: 'first-missing-positive', title: 'Find the smallest missing positive integer', topic: 'Arrays', report: 'prime26',
    match: 'first-missing-positive',
  },
  {
    id: 'highest-frequency', title: 'Find the integer with the highest frequency', topic: 'Arrays', report: 'spring26',
    prompt: 'The report recalls a highest-frequency problem without a full specification. In this practice version, return the most frequent integer from a nonempty array, breaking ties in favor of the smaller integer.',
    example: 'Input: [7, 2, 7, 4, 2, 3]\nOutput: 2',
    related: { slug: 'top-k-frequent-elements', note: 'Use the linked exercise for frequency counting; its top-k output does not use this tie-breaking rule.' },
  },
  {
    id: 'minimum-grid-cost', title: 'Find the minimum cost to reach the opposite corner of a grid', topic: 'Dynamic programming', report: 'spring26',
    prompt: 'The report recalls a minimum-cost path problem. In this practice version, move only right or down from the top-left cell to the bottom-right, and include the costs of both endpoints.',
    example: 'Input: [[2, 8, 3], [1, 4, 2]]\nOutput: 9',
    related: { slug: 'minimum-path-sum', note: 'This grid exercise practises the path-cost dynamic programming pattern recalled by the candidate.' },
  },
];
