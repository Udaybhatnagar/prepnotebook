export class ProviderError extends Error {
  /**
   * @param {object} [o]
   * @param {number} [o.retryAfterMs] how long the provider asked us to wait (429/503), if it said
   * @param {string} [o.code] 'bad-json' when the provider itself rejected the model's JSON output
   */
  constructor(provider, message, { status = null, model = null, configured = true, retryAfterMs = null, code = null } = {}) {
    super(`${provider}: ${message}`);
    this.provider = provider;
    this.status = status;
    this.model = model;
    this.configured = configured;
    this.retryAfterMs = retryAfterMs;
    this.code = code;
  }
}

// Shown to the user. Never carries provider text or keys.
export class AIUnavailableError extends Error {
  constructor() {
    super('The AI is busy right now. Please try again in a minute.');
    this.status = 503;
    this.expose = true;
  }
}

/** Reads Retry-After / x-ratelimit-reset-* ("2", "1.5s", "7m12.3s", "450ms") into milliseconds. */
export function retryAfterMs(headers) {
  const raw = headers.get('retry-after') || headers.get('x-ratelimit-reset-tokens') || headers.get('x-ratelimit-reset-requests');
  if (!raw) return null;
  if (/^\d+(\.\d+)?$/.test(raw)) return Math.round(Number(raw) * 1000);
  let ms = 0;
  let matched = false;
  for (const [, n, unit] of raw.matchAll(/(\d+(?:\.\d+)?)(ms|h|m|s)/g)) {
    matched = true;
    ms += Number(n) * { ms: 1, s: 1000, m: 60_000, h: 3_600_000 }[unit];
  }
  return matched ? Math.round(ms) : null;
}
