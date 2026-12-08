// Hindi YouTube sources used across the site.
// type: 'playlist' | 'video' | 'search'. Playlists and videos can be embedded.

export const playlist = (id, title, channel, note = '') => ({
  type: 'playlist', id, title, channel, note,
  url: `https://www.youtube.com/playlist?list=${id}`,
});

export const video = (id, title, channel, note = '') => ({
  type: 'video', id, title, channel, note,
  url: `https://www.youtube.com/watch?v=${id}`,
});

export const search = (q) => ({
  type: 'search', title: `Search: ${q}`, channel: 'YouTube (Hindi)', note: '',
  url: 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q).replace(/%20/g, '+'),
});

export const V = {
  chaiJs: playlist('PLu71SKxNbfoBuX3f4EOACle2y-tRC5Q37', 'Chai aur Javascript', 'Chai aur Code (Hindi)'),
  harryJs: playlist('PLu0W_9lII9ajyk081To1Cbt2eI5913SsL', 'JavaScript Course in Hindi', 'CodeWithHarry (Hindi)'),
  chaiReact: video('FxgM9k1rg0Q', 'React JS Tutorial in Hindi (full course)', 'Chai aur Code (Hindi)'),
  chaiBackend: playlist('PLu71SKxNbfoBGh_8p_NS-ZAh6v7HhYqHW', 'Chai aur Javascript Backend', 'Chai aur Code (Hindi)', 'Node, Express, MongoDB — builds a full backend'),
  piyushNode: playlist('PLinedj3B30sDby4Al-i13hQJGQoRQDfPo', 'Node.js Bootcamp', 'Piyush Garg (Hindi)'),
  harryPython: playlist('PLu0W_9lII9agwh1XjRt242xIpHhPT2llg', '100 Days of Code — Python', 'CodeWithHarry (Hindi)'),
  krishPython: playlist('PLTDARY42LDV4qqiJd1Z1tShm3mp9-rP4v', 'Python in Hindi', 'Krish Naik Hindi'),
  krishStats: playlist('PLTDARY42LDV6YHSRo669_uDDGmUEmQnDJ', 'Statistics in Hindi', 'Krish Naik Hindi'),
  krishMl: playlist('PLTDARY42LDV7WGmlzZtY-w9pemyPrKNUZ', 'Machine Learning in Hindi', 'Krish Naik Hindi'),
  campusMl: playlist('PLKnIA16_Rmvbr7zKYQuBfsVkjoLcJgxHH', '100 Days of Machine Learning', 'CampusX (Hindi)'),
  campusDl: playlist('PLKnIA16_RmvYuZauWaPlRTC54KxSNLtNn', '100 Days of Deep Learning', 'CampusX (Hindi)'),
  genAiHindi: playlist('PLUhY5ME1VdItcTMnzYakPdYJWorU6IdKk', 'Complete Generative AI Course (LangChain, RAG)', 'Hindi tutorial series'),
  gsAi: playlist('PLxCzCOWd7aiHGhOHV-nwb0HR5US5GFKFI', 'Artificial Intelligence', 'Gate Smashers (Hindi)'),
  gsOs: playlist('PLxCzCOWd7aiGz9donHRrE9I3Mwn6XdP8p', 'Operating System', 'Gate Smashers (Hindi)'),
  gsDbms: playlist('PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y', 'DBMS (includes SQL)', 'Gate Smashers (Hindi)'),
  gsCn: playlist('PLxCzCOWd7aiGFBD2-2joCpWOLUrDLvVV_', 'Computer Networks', 'Gate Smashers (Hindi)'),
  babbar: playlist('PLDzeHZWIZsTryvtXdMr6rPh4IDexB5NIA', 'Complete C++ Placement DSA Course', 'CodeHelp – by Babbar (Hindi)', 'Lectures 42–43 cover OOPs'),
  krishGit: video('8KtY8ihZ8ME', 'Git and GitHub Tutorial in Hindi', 'Krish Naik Hindi'),
  twsJenkins: video('XaSdKR2fOU4', 'Jenkins in One Shot — CI/CD Pipelines', 'TrainWithShubham (Hindi)'),
  twsProject: video('Kbvch_swZWA', 'Live DevOps Project on Kubernetes with ArgoCD', 'TrainWithShubham (Hindi)'),
  twsMonitoring: video('DXZUunEeHqM', 'Prometheus & Grafana on Kubernetes', 'TrainWithShubham (Hindi)'),
};
