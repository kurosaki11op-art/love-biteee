import { json } from '../_lib/util.js';
import { sb } from '../_lib/sb.js';
export async function onRequestGet({ request, env }) {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'bad_id' }, 400);
  const db = sb(env); if (!db) return json({ error: 'offline' }, 503);
  const [o] = await db.select('orders', 'id=eq.' + id + '&select=status,tier');
  return o ? json({ status: o.status, tier: o.tier }) : json({ error: 'not_found' }, 404);
}
