// One entry point for all AI calls: generateJSON(). Tries providers in AI_PROVIDERS order.
// Logs only provider, status, latency and token counts — never prompts or resume text.
import { callGemini } from './gemini.js';
import { callGroq } from './groq.js';
import { mockResponse } from './mock.js';
import { AIUnavailableError, ProviderError } from './errors.js';
import { ShapeError } from './validate.js';

export { AIUnavailableError } from './errors.js';

const PROVIDERS = { gemini: callGemini, groq: callGroq };
const KEYS = { gemini: 'GEMINI_API_KEY', groq: 'GROQ_API_KEY' };
const TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS) || 20_000; // one attempt
const BUDGET_MS = Number(process.env.AI_TOTAL_BUDGET_MS) || 45_000; // the whole generateJSON call
const MAX_WAIT_MS = 15_000; // longest Retry-After we are willing to sit through (twice per model)
const isProd = process.env.NODE_ENV === 'production';

function providerList() {
  return (process.env.AI_PROVIDERS || 'gemini,groq').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
}

/** GEMINI_MODEL / GROQ_MODEL may list backups: "model-a,model-b" — tried in order. */
function modelList(provider) {
  return (process.env[`${provider.toUpperCase()}_MODEL`] || '').split(',').map((s) => s.trim()).filter(Boolean);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** 'mock' when AI_PROVIDERS=mock, or in development when no API key is set. */
export function aiMode() {
  const list = providerList();
  if (list.includes('mock')) return 'mock';
  if (!isProd && !process.env.GEMINI_API_KEY && !process.env.GROQ_API_KEY) return 'mock';
  return list.filter((p) => PROVIDERS[p]).join(',') || 'none';
}

function parseJson(text) {
  let s = String(text || '').trim().replace(/^```(?:json)?\s*/i, '').replace(/```\s*$/, '');
  const start = s.indexOf('{');
  const end = s.lastIndexOf('}');
  if (start < 0 || end < start) throw new SyntaxError('no JSON object');
  s = s.slice(start, end + 1);
  return JSON.parse(s);
}

function log(fields) {
  console.log('[ai] ' + Object.entries(fields).filter(([, v]) => v !== null && v !== undefined).map(([k, v]) => `${k}=${v}`).join(' '));
}

function explain(err) {
  if (err.status === 400 || err.status === 404) {
    console.error(`[ai] ${err.provider} rejected the request (HTTP ${err.status}). If this keeps happening, check that ${err.provider.toUpperCase()}_MODEL="${err.model}" is a current model ID in the provider's docs.`);
  } else if (err.status === 401 || err.status === 403) {
    console.error(`[ai] ${err.provider} rejected the API key (HTTP ${err.status}). Check ${err.provider.toUpperCase()}_API_KEY in server/.env.`);
  }
}

/**
 * Ask the configured AI for one JSON object.
 * @param {object} o
 * @param {string} o.task         short name for logs and mock mode ('profile', 'roast', …)
 * @param {string} o.system       system instructions
 * @param {string} o.user         user content (resume text goes inside <resume>…</resume>)
 * @param {string} o.schemaHint   the JSON shape to return, shown to the model
 * @param {function} [o.validate] returns a cleaned object or throws ShapeError
 * @param {object} [o.mockContext] data the mock provider uses to build a realistic answer
 */
export async function generateJSON({ task = 'task', system, user, schemaHint, maxTokens = 4096, temperature = 0.6, validate = (x) => x, mockContext = {} }) {
  if (aiMode() === 'mock') {
    const started = Date.now();
    await new Promise((r) => setTimeout(r, 500 + Math.random() * 700));
    const result = validate(mockResponse(task, mockContext));
    log({ task, provider: 'mock', status: 'ok', ms: Date.now() - started });
    return result;
  }

  const fullSystem = `${system}

Reply with ONE valid JSON object only — no markdown, no comments. Use exactly this shape:
${schemaHint}`;
  const deadline = Date.now() + BUDGET_MS;

  providers: for (const name of providerList()) {
    const call = PROVIDERS[name];
    if (!call) continue;
    const models = modelList(name);
    if (!process.env[KEYS[name]] || !models.length) { log({ task, provider: name, status: 'skipped-not-configured' }); continue; }

    for (const model of models) {
      let badJson = 0;
      let waits = 0;
      for (let attempt = 1; ; attempt++) {
        const left = deadline - Date.now();
        if (left < 2_000) { log({ task, status: 'out-of-time' }); break providers; }
        const started = Date.now();
        try {
          const r = await call({ model, system: fullSystem, user, maxTokens, temperature, signal: AbortSignal.timeout(Math.min(TIMEOUT_MS, left)) });
          const ms = Date.now() - started;
          let parsed;
          try {
            parsed = parseJson(r.text);
          } catch {
            log({ task, provider: name, model, status: 'invalid-json', attempt, ms, tokensIn: r.tokensIn, tokensOut: r.tokensOut });
            if (++badJson < 2) continue; // retry once, then the next model
            break;
          }
          try {
            const result = validate(parsed);
            log({ task, provider: name, model, status: 'ok', attempt, ms, tokensIn: r.tokensIn, tokensOut: r.tokensOut });
            return result;
          } catch (e) {
            if (!(e instanceof ShapeError)) throw e;
            log({ task, provider: name, model, status: 'bad-shape', attempt, ms, where: JSON.stringify(e.message.split(':')[0]) });
            if (++badJson < 2) continue;
            break;
          }
        } catch (err) {
          const ms = Date.now() - started;
          if (err instanceof ProviderError) {
            if (!err.configured) { log({ task, provider: name, status: 'skipped-not-configured' }); continue providers; }
            log({ task, provider: name, model, status: err.code || err.status, attempt, ms, retryAfterMs: err.retryAfterMs });
            if (err.code === 'bad-json') { if (++badJson < 2) continue; break; }
            if (err.status === 401 || err.status === 403) { explain(err); continue providers; } // bad key: other models won't help
            if (err.status === 429 || err.status >= 500) {
              // Busy or rate-limited: wait (at most twice) if the wait is short, otherwise try the next model.
              const wait = err.retryAfterMs ?? 1_500;
              if (waits < 2 && wait <= MAX_WAIT_MS && Date.now() + wait + 2_000 < deadline) { waits++; await sleep(wait + 250); continue; }
              break;
            }
            explain(err); // 400/404: usually a wrong or retired model ID
            break;
          }
          if (err?.name === 'TimeoutError' || err?.name === 'AbortError') log({ task, provider: name, model, status: 'timeout', attempt, ms });
          else log({ task, provider: name, model, status: 'network-error', attempt, ms });
          break; // next model
        }
      }
    }
  }
  throw new AIUnavailableError();
}
