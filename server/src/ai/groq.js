// Groq's OpenAI-compatible chat completions endpoint in JSON mode. No SDK.
import { ProviderError, retryAfterMs } from './errors.js';

// Groq counts max_tokens against the per-minute token limit before it runs the request
// (8,000/min on the free tier), so a large budget can be refused even when idle.
const MAX_OUT = Number(process.env.GROQ_MAX_OUTPUT_TOKENS) || 4000;

export async function callGroq({ model, system, user, maxTokens, temperature, signal }) {
  const key = process.env.GROQ_API_KEY;
  if (!key || !model) throw new ProviderError('groq', 'not configured (GROQ_API_KEY / GROQ_MODEL)', { configured: false });

  const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }],
      response_format: { type: 'json_object' },
      temperature,
      max_tokens: Math.min(maxTokens, MAX_OUT),
    }),
  });
  if (!res.ok) {
    let code = null;
    if (res.status === 400) {
      // Groq validates JSON mode itself; a failure here means "the model wrote bad JSON", not "bad model ID".
      const body = await res.json().catch(() => null);
      if (body?.error?.code === 'json_validate_failed') code = 'bad-json';
    }
    throw new ProviderError('groq', `HTTP ${res.status}`, { status: res.status, model, code, retryAfterMs: retryAfterMs(res.headers) });
  }
  const data = await res.json();
  return {
    text: data.choices?.[0]?.message?.content || '',
    tokensIn: data.usage?.prompt_tokens ?? null,
    tokensOut: data.usage?.completion_tokens ?? null,
  };
}
