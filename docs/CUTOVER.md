# Cutover checklist (Next.js on Cloudflare)

Do not run any step without the owner's yes.

1. Run `supabase/RUN_IN_SQL_EDITOR_0006.sql` in Supabase. Then test CMS, blog posts, uploads, error log, reviews and dynamic price on the new build.
2. `cd next-app && npm install && npm test && npm run typecheck && npm run preview` (builds the browser scripts, then the Workers bundle).
3. Copy the secrets from the Pages project into the new Worker (`wrangler secret put` for each name in `src/lib/env.ts`). Use live Razorpay keys, a separate production Supabase project, set `SITE_URL`.
4. Deploy to a preview Worker first; repeat the old-vs-new checks against the preview URL (`scripts` in the scratchpad were ad hoc; port them into `tests/` first).
5. Point the domain at the Worker. Keep the Pages project for rollback until a week of clean error logs.
6. After go-live: Razorpay webhook URL, Supabase redirect URLs, sitemap submission.
