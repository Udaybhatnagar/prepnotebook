// Tiny hand-written shape validators for AI JSON. Each validator returns a cleaned copy
// (trimmed strings, clamped numbers, capped arrays) or throws ShapeError.
export class ShapeError extends Error {}
const fail = (path, message) => { throw new ShapeError(`${path}: ${message}`); };

export const str = ({ max = 2000, optional = false, def = '' } = {}) => (v, p) => {
  if (v === undefined || v === null || v === '') {
    if (optional) return def;
    fail(p, 'missing text');
  }
  if (typeof v !== 'string' && typeof v !== 'number') fail(p, 'expected text');
  const s = String(v).replace(/\s+/g, ' ').trim();
  if (!s && !optional) fail(p, 'empty text');
  return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
};

export const num = ({ min = -Infinity, max = Infinity, decimals = null, optional = false, def = null } = {}) => (v, p) => {
  if ((v === undefined || v === null || v === '') && optional) return def;
  const n = typeof v === 'string' ? Number(v.replace(/\/.*$/, '').trim()) : v;
  if (typeof n !== 'number' || !Number.isFinite(n)) fail(p, 'expected a number');
  const clamped = Math.min(max, Math.max(min, n));
  if (decimals === null) return clamped;
  const f = 10 ** decimals;
  return Math.round(clamped * f) / f;
};

export const bool = () => (v, p) => {
  if (typeof v === 'boolean') return v;
  if (v === 'true' || v === 'false') return v === 'true';
  return fail(p, 'expected true/false');
};

export const oneOf = (values, { def } = {}) => (v, p) => {
  const s = String(v ?? '').toLowerCase().trim();
  const hit = values.find((x) => x === s);
  if (hit) return hit;
  if (def !== undefined) return def;
  return fail(p, `expected one of ${values.join(', ')}`);
};

export const arr = (item, { min = 0, max = 50 } = {}) => (v, p) => {
  if (v === undefined || v === null) v = [];
  if (!Array.isArray(v)) fail(p, 'expected a list');
  const out = [];
  for (let i = 0; i < v.length && out.length < max; i++) {
    // A single malformed item is dropped; the list fails only if too few good items remain.
    try { out.push(item(v[i], `${p}[${i}]`)); } catch (e) { if (!(e instanceof ShapeError)) throw e; }
  }
  if (out.length < min) fail(p, `expected at least ${min} items`);
  return out;
};

export const obj = (props) => (v, p) => {
  if (!v || typeof v !== 'object' || Array.isArray(v)) fail(p, 'expected an object');
  const out = {};
  for (const [key, check] of Object.entries(props)) out[key] = check(v[key], `${p}.${key}`);
  return out;
};

/** Wraps a shape into a function(value) → cleaned value. */
export const shape = (s) => (value) => s(value, '$');
