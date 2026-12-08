import aptitude from './aptitude.js';
import reasoning from './reasoning.js';
import english from './english.js';
import coding from './coding.js';

export const tcsPath = '/learn/tcs-prep';
export const hiringNotice = 'https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring';
export const campusTopicGuide = 'https://gita.edu.in/Admin/uploads/1773644271_TCS%20NQT%20Detailed%20Syllabus%202026.pdf';
export const candidatePattern = 'https://leetcode.com/discuss/post/6150085/';

function makeBank(groups) {
  return groups.flatMap(([key, topic, entries]) => entries.map(([prompt, answer, b, c, d, explanation, context], index) => {
    const options = [answer, b, c, d];
    const offset = (key.length + index) % options.length;
    return {
      id: `${key}-${index + 1}`, topic, prompt, options: [...options.slice(offset), ...options.slice(0, offset)],
      answer, explanation, context,
    };
  }));
}

export const tcsTracks = [
  { id: 'aptitude', title: 'Aptitude', icon: 'activity', label: 'Numerical Ability', description: 'Arithmetic, work and speed, number systems, data interpretation, and advanced quant.', items: makeBank(aptitude) },
  { id: 'reasoning', title: 'Reasoning', icon: 'list', label: 'Reasoning Ability', description: 'Series, arrangements, coding and decoding, syllogisms, and data sufficiency.', items: makeBank(reasoning) },
  { id: 'english', title: 'English', icon: 'message', label: 'Verbal Ability', description: 'Grammar, sentence completion, reading comprehension, and professional English.', items: makeBank(english) },
  { id: 'dsa', title: 'DSA', icon: 'code', label: 'Advanced Coding', description: 'Candidate-reported TCS NQT problems, free LeetCode links, and in-page exercises.', items: coding },
];

export const mcqCount = tcsTracks.slice(0, 3).reduce((count, track) => count + track.items.length, 0);
