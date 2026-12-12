import { json } from '@/lib/util';
import { sb } from '@/lib/sb';
import { reconcileOrder } from '@/lib/pipeline';
import type { Env } from '@/lib/env';
import { route, notAllowed } from '@/lib/route';
async function get(request: Request, env: Env): Promise<Response> {
  const id = new URL(request.url).searchParams.get('id') || '';
  if (!/^[0-9a-f-]{36}$/.test(id)) return json({ error: 'bad_id' }, 400);
  const db = sb(env); if (!db) return json({ error: 'offline' }, 503);
  let [o] = await db.select('orders', 'id=eq.' + id + '&select=id,status,tier,razorpay_order_id,amount_inr');
  if (o && o.status === 'draft') o.status = await reconcileOrder(env, db, o);
  return o ? json({ status: o.status, tier: o.tier }) : json({ error: 'not_found' }, 404);
}
export const GET = route(get);
