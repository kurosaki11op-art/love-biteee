// The AI only writes dish names and tips. Calories, protein, allergens and costs are computed in code.
import { fetchT, clean } from './util';
import type { Env } from './env';
import { buildSystemPrompt } from './agent/skills';
const provider = (env: Env) => (env.AI_PROVIDER === 'nvidia' ? 'nvidia' : 'groq');
export async function aiNames(env: Env, { days, goal, diet, lang }: { days: unknown[][]; goal?: string; diet?: string; lang?: string }): Promise<{ days: string[][]; tips: string[] } | null> {
  // AI_PROVIDER=nvidia switches to NVIDIA's hosted models. The default is Groq. Both speak the same chat format.
  const nv = env.AI_PROVIDER === 'nvidia';
  const key = nv ? env.NVIDIA_API_KEY : env.GROQ_API_KEY;
  if (!key) return null;
  const url = nv ? 'https://integrate.api.nvidia.com/v1/chat/completions' : 'https://api.groq.com/openai/v1/chat/completions';
  const model = nv ? (env.NVIDIA_MODEL || 'nvidia/nemotron-3.5-lightning-30b-a3b') : (env.GROQ_MODEL || 'openai/gpt-oss-120b');
  const language = lang === 'ta' ? 'Tamil' : 'English';
  const system = buildSystemPrompt(language);
  try {
    const r = await fetchT(url, {
      method: 'POST', headers: { authorization: 'Bearer ' + key, 'content-type': 'application/json' },
      body: JSON.stringify({ model, temperature: 0.4, max_tokens: 1800, ...(nv ? {} : { reasoning_effort: 'low' }), response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: JSON.stringify({ goal, diet, days }) }] }),
    }, Number(env.AI_TIMEOUT_MS) || 15000);
    if (!r.ok) { console.warn('ai: HTTP', r.status, provider(env), (await r.text().catch(() => '')).slice(0, 300)); return null; }
    const out = JSON.parse(((await r.json()) as { choices: { message: { content: string } }[] }).choices[0].message.content) as { days: unknown[]; tips?: unknown[] };
    const ok = Array.isArray(out.days) && out.days.length === days.length && out.days.every((d, i) => Array.isArray(d) && d.length === days[i].length && d.every(n => typeof n === 'string' && n.trim()));
    if (!ok) { console.warn('ai: reply did not match the plan shape', provider(env)); return null; }
    return { days: (out.days as unknown[][]).map(d => d.map(n => clean(n))), tips: Array.isArray(out.tips) ? out.tips.filter(t => typeof t === 'string').slice(0, 3).map(t => clean(t, 220)) : [] };
  } catch (e) { console.warn('ai: failed', provider(env), e instanceof Error ? e.message : ''); return null; }
}
