// Staff screen (/review) for admin, doctor and dietitian: same app layout as the customer account.
// The sidebar buttons keep the ids src/client/review.ts uses (tp, tc, tt, td, tr, tw, te).
import { ClientScripts } from '@/components/ClientScripts';

const I = {
  plans: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v4h4M10 12h6M10 16h6" /></svg>,
  changes: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 0114-5l2 2M20 4v5h-5M20 12a8 8 0 01-14 5l-2-2M4 20v-5h5" /></svg>,
  team: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.8-3.5 3.2-5 6.5-5s5.7 1.5 6.5 5M16 4.5a3.5 3.5 0 010 7M18 15c2 .6 3.2 2 3.7 5" /></svg>,
  shield: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></svg>,
  star: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" /></svg>,
  site: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.01M10 6.5h.01" /></svg>,
  bug: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8c-3 0-5 2-5 5s2 6 5 6 5-3 5-6-2-5-5-5zM9 8a3 3 0 016 0M3 13h4M17 13h4M5 7l3 2M19 7l-3 2M5 20l3-2M19 20l-3-2" /></svg>,
};

export default function Page() {
  return (
    <>
      <title>{"Review dashboard | Love biteee"}</title>
      <meta name="robots" content="noindex,nofollow" />
      <meta name="theme-color" content="#8B1A40" />
      <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
      <link rel="preload" href="/fonts/zalando-sans-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="stylesheet" href="/fonts.css" precedence="default" />
      <link rel="stylesheet" href="/app.css?v=2" precedence="default" />
      <div className="appshell">
        <div className="shell">
          <aside className="side">
            <a className="brand" href="/"><img src="/brand/logo-icon-color.svg" alt="" width="46" height="46" /><span><b>Love biteee</b><small>Staff</small></span></a>
            <nav className="snav" id="tabs" aria-label="Staff" hidden>
              <button id="tp" className="on" type="button">{I.plans}<span>New plans</span></button>
              <button id="tc" type="button">{I.changes}<span>Change requests</span></button>
              <button id="tt" type="button" hidden>{I.team}<span>Team</span></button>
              <button id="td" type="button" hidden>{I.shield}<span>Data requests</span></button>
              <button id="tr" type="button">{I.star}<span>Reviews</span></button>
              <button id="tw" type="button" hidden>{I.site}<span>Website</span></button>
              <button id="te" type="button" hidden>{I.bug}<span>Errors</span></button>
            </nav>
            <div className="sidefoot"><span id="who"></span><br /><button id="out" type="button" hidden>Sign out</button></div>
          </aside>
          <main id="top" className="main">
            <div className="topbar"><div><h1>Review dashboard</h1><p id="st">Sign in with your doctor or admin account.</p></div></div>
            <form id="lg" className="card">
              <h3>Staff sign in</h3>
              <label htmlFor="em">Email</label><input id="em" type="email" placeholder="Email" autoComplete="username" required />
              <label htmlFor="pw">Password</label><input id="pw" type="password" placeholder="Password" autoComplete="current-password" required />
              <div className="acts"><button>Sign in</button></div>
            </form>
            <div id="list"></div>
          </main>
        </div>
      </div>
      <ClientScripts names={["lb-auth", "mfa", "cms", "review"]} />
    </>
  );
}
