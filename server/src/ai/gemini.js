// Google Gemini REST API (generateContent) with a JSON response. No SDK.
import { ProviderError, retryAfterMs } from './errors.js';

export async function callGemini({ model, system, user, maxTokens, signal }) {
  const key = process.env.GEMINI_API_KEY;
  if (!key || !model) throw new ProviderError('gemini', 'not configured (GEMINI_API_KEY / GEMINI_MODEL)', { configured: false });

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
    // Newer Gemini models reject temperature/top_p, so sampling is left at the model default.
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: 'user', parts: [{ text: user }] }],
      generationConfig: { responseMimeType: 'application/json', maxOutputTokens: maxTokens },
    }),
  });
  if (!res.ok) {
    throw new ProviderError('gemini', `HTTP ${res.status}`, { status: res.status, model, retryAfterMs: retryAfterMs(res.headers) });
  }
  const data = await res.json();
  const text = (data.candidates?.[0]?.content?.parts || []).map((p) => (p.thought ? '' : p.text || '')).join('');
  return {
    text,
    tokensIn: data.usageMetadata?.promptTokenCount ?? null,
    tokensOut: data.usageMetadata?.candidatesTokenCount ?? null,
  };
}
