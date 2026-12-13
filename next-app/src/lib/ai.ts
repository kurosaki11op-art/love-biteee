// The AI only writes dish names and tips. Calories, protein, allergens and costs are computed in code.
import { fetchT, clean } from './util';
import type { Env } from './env';
import { buildSystemPrompt } from './agent/skills';
export async function aiNames(env: Env, { days, goal, diet, lang }: { days: unknown[][]; goal?: string; diet?: string; lang?: string }): Promise<{ days: string[][]; tips: string[] } | null> {
  if (!env.GROQ_API_KEY) return null;
  const language = lang === 'ta' ? 'Tamil' : 'English';
  const system = buildSystemPrompt(language);
  try {
    const r = await fetchT('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST', headers: { authorization: 'Bearer ' + env.GROQ_API_KEY, 'content-type': 'application/json' },
      body: JSON.stringify({ model: env.GROQ_MODEL || 'openai/gpt-oss-120b', temperature: 0.4, max_tokens: 2500, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: system }, { role: 'user', content: JSON.stringify({ goal, diet, days }) }] }),
    }, 15000);
    if (!r.ok) return null;
    const out = JSON.parse(((await r.json()) as { choices: { message: { content: string } }[] }).choices[0].message.content) as { days: unknown[]; tips?: unknown[] };
    const ok = Array.isArray(out.days) && out.days.length === days.length && out.days.every((d, i) => Array.isArray(d) && d.length === days[i].length && d.every(n => typeof n === 'string' && n.trim()));
    if (!ok) return null;
    return { days: (out.days as unknown[][]).map(d => d.map(n => clean(n))), tips: Array.isArray(out.tips) ? out.tips.filter(t => typeof t === 'string').slice(0, 3).map(t => clean(t, 220)) : [] };
  } catch { return null; }
}
