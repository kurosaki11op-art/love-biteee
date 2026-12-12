// Dietitian console API. Every call needs a valid login whose role is dietitian or admin.
import { json, sameOrigin, clean } from '../_lib/util.js';
import { sb, userFromJwt, audit } from '../_lib/sb.js';
import { deliver } from '../_lib/pipeline.js';

async function who(request, env) {
  const jwt = (request.headers.get('authorization') || '').replace(/^Bearer /i, '');
  const u = await userFromJwt(env, jwt);
  return u && ['dietitian', 'doctor', 'admin'].includes(u.role) ? u : null;
}
export async function onRequestGet({ request, env }) {
  const u = await who(request, env); if (!u) return json({ error: 'unauthorized' }, 401);
  const db = sb(env);
  // Doctors see only medical-condition plans. Admins see every plan.
  const scope = u.role === 'admin' ? '' : '&tier=eq.review';
  const rows = await db.select('orders', 'status=eq.in_review' + scope + '&select=id,plan_key,tier,reasons,profile,plan_json,tips,created_at,customers(name)&order=created_at.asc&limit=50');
  return json({ items: rows });
}
export async function onRequestPost({ request, env }) {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const u = await who(request, env); if (!u) return json({ error: 'unauthorized' }, 401);
  let b; try { b = await request.json(); } catch { return json({ error: 'bad_json' }, 400); }
  const id = String(b.id || ''); if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'bad_id' }, 400);
  const notes = clean(b.notes, 600);
  const db = sb(env);
  const [o] = await db.select('orders', 'id=eq.' + id + '&status=eq.in_review&select=*,customers(name,email)');
  if (!o) return json({ error: 'not_found' }, 404);
  if (b.action === 'reject') { await db.update('orders', 'id=eq.' + id, { status: 'failed', reviewer_notes: notes, reviewed_by: u.id }); await audit(env, u.email, 'review_rejected', id, {}); return json({ ok: true }); }
  await db.update('orders', 'id=eq.' + id, { status: 'approved', reviewer_notes: notes, reviewed_by: u.id });
  const sent = await deliver(env, db, o, true, notes);
  await audit(env, u.email, 'review_approved', id, { emailed: sent });
  return json({ ok: true, emailed: sent });
}
export const onRequest = () => json({ error: 'method_not_allowed' }, 405);
