import { badField } from './admin-write.js';
import { playlist, search, video } from '../data/videos.js';

export const levels = ['Beginner', 'Intermediate', 'Advanced'];
const languages = ['js', 'python', 'sql', 'java', 'cpp', 'bash', 'text', 'css', 'dockerfile', 'hcl', 'jsx', 'nginx', 'yaml'];

export function string(value, field, max, required = false, trim = true) {
  if (value != null && typeof value !== 'string') throw badField(field, 'Enter text.');
  const text = trim ? (value ?? '').trim() : (value ?? '');
  if (required && !text.trim()) throw badField(field, 'This field is required.');
  if (text.length > max || text.includes('\0')) throw badField(field, `Enter valid text of up to ${max} characters.`);
  return text;
}

export function slug(value, field = 'slug') {
  const key = string(value, field, 100, true);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(key)) {
    throw badField(field, 'Use lowercase letters and numbers separated by dashes.');
  }
  return key;
}

export function list(value, field, max, read) {
  if (!Array.isArray(value) || value.length > max) throw badField(field, `Enter a list of up to ${max} items.`);
  return value.map((item, i) => read(item, `${field}.${i}`));
}

function youtubeLink(input, field) {
  const link = string(input, field, 1000, true);
  if (!/^(?:[a-z][a-z0-9+.-]*:\/\/|\/\/|(?:[\w-]+\.)*(?:youtube(?:-nocookie)?\.com|youtu\.be)(?:\/|$))/i.test(link)) {
    return search(link);
  }
  let url;
  try { url = new URL(/^https?:\/\//i.test(link) ? link : 'https://' + link.replace(/^\/\//, '')); } catch {
    throw badField(field, 'Enter a YouTube video, playlist or search.');
  }
  const host = url.hostname.toLowerCase().replace(/^(?:www|m|music)\./, '');
  if (['youtube.com', 'youtube-nocookie.com', 'youtu.be'].includes(host) &&
      !url.username && !url.password && !url.port && ['http:', 'https:'].includes(url.protocol)) {
    const parts = url.pathname.split('/').filter(Boolean);
    const playlistId = url.searchParams.get('list');
    const videoId = host === 'youtu.be' ? parts[0]
      : ['embed', 'shorts', 'live', 'v'].includes(parts[0]) ? parts[1] : url.searchParams.get('v');
    if (videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId)) return video(videoId);
    if (playlistId && /^[a-zA-Z0-9_-]{2,100}$/.test(playlistId)) return playlist(playlistId);
    const query = url.searchParams.get('search_query');
    if (parts[0] === 'results' && query?.trim()) return search(query.trim());
  }
  throw badField(field, 'Enter a YouTube video, playlist or search.');
}

export function videos(value, field = 'videos') {
  return list(value ?? [], field, 30, (item, key) => {
    const entry = youtubeLink(item?.url, key + '.url');
    return {
      ...entry,
      title: string(item?.title, key + '.title', 200, true),
      channel: string(item?.channel, key + '.channel', 120, true),
      note: string(item?.note, key + '.note', 500),
    };
  });
}

export function sectionFields(body) {
  const name = string(body.name, 'name', 100, true);
  const key = slug(body.slug ?? toSlug(name));
  const code = string(body.code, 'code', 2, true).toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) throw badField('code', 'Use two letters.');
  const bg = string(body.bg, 'bg', 7, true);
  if (!/^#[a-f0-9]{6}$/i.test(bg)) throw badField('bg', 'Use a six-digit hex colour.');
  return { name, slug: key, code, bg, sub: string(body.sub, 'sub', 200), description: string(body.description, 'description', 4000),
    videos: videos(body.videos) };
}

function toSlug(text) {
  return text.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function trackName(value, field = 'name') {
  const name = string(value, field, 80, true);
  if (name.toLowerCase() === 'all') throw badField(field, 'Choose a name other than All.');
  return name;
}

export function lessonFields(body, tracks) {
  const title = string(body.title, 'title', 160, true);
  const key = slug(body.slug ?? toSlug(title));
  const track = string(body.track, 'track', 80) || null;
  if (track && !tracks.includes(track)) throw badField('track', 'Choose a track in this section.');
  if (!levels.includes(body.level)) throw badField('level', 'Choose a valid lesson level.');
  if (!['draft', 'published'].includes(body.status)) throw badField('status', 'Choose Draft or Published.');
  const mins = Number(body.mins);
  if (!['number', 'string'].includes(typeof body.mins) || !Number.isInteger(mins) || mins < 1 || mins > 600) {
    throw badField('mins', 'Enter a whole number from 1 to 600.');
  }
  const c = body.content || {};
  const steps = list(c.steps ?? [], 'steps', 80, (step, key) => [
    string(Array.isArray(step) ? step[0] : step?.title, key + '.title', 200, true),
    string(Array.isArray(step) ? step[1] : step?.text, key + '.text', 5000, true),
  ]);
  const lang = string(c.lang, 'lang', 20);
  if (lang && !languages.includes(lang)) throw badField('lang', 'Choose a valid code language.');
  const lines = (field, max) => list(c[field] ?? [], field, 80, (item, key) => string(item, key, max, true));
  const oneLine = string(c.oneLine, 'oneLine', 500, true);
  const explain = lines('explain', 5000);
  if (!steps.length && !explain.length) throw badField('steps', 'Add at least one step or explanation paragraph.');
  const content = {
    oneLine, steps, explain, lang, why: string(c.why, 'why', 5000),
    analogy: string(c.analogy, 'analogy', 5000), hinglish: string(c.hinglish, 'hinglish', 5000),
    code: string(c.code, 'code', 30000, false, false), codeNote: string(c.codeNote, 'codeNote', 5000),
    say: string(c.say, 'say', 5000), points: lines('points', 1000), mistakes: lines('mistakes', 1000),
    videos: videos(c.videos),
  };
  return { title, slug: key, track, level: body.level, status: body.status, mins, summary: string(body.summary, 'summary', 2000), content };
}

export function questionFields(body, field = 'questions') {
  return {
    id: body?.id == null ? null : string(body.id, field + '.id', 160, true),
    question: string(body?.question, field + '.question', 1000, true),
    answer: string(body?.answer, field + '.answer', 8000, true),
  };
}
