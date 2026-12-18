// Customer account (/account). Same sign-in, plan, progress and change features as before, in the app layout:
// sidebar (bottom bar on phones), Home, My diet plan, My account, Help. src/client/account.ts fills the views.
import { ClientScripts } from '@/components/ClientScripts';

const I = {
  home: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" /></svg>,
  plan: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16M8 14h3M8 17h6" /></svg>,
  acct: <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></svg>,
  help: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0116 0v2" /><rect x="3" y="14" width="4" height="6" rx="1.5" /><rect x="17" y="14" width="4" height="6" rx="1.5" /></svg>,
};

export default function Page() {
  return (
    <>
      <title>{"My account | Love biteee"}</title>
      <meta name="description" content="Your Love biteee plan, progress and changes." />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta name="theme-color" content="#8B1A40" />
      <link rel="icon" href="/favicon.ico?v=2" sizes="48x48" />
      <link rel="icon" href="/icon-32.png?v=2" type="image/png" sizes="32x32" />
      <link rel="apple-touch-icon" href="/icon-180.png?v=2" />
      <link rel="preload" href="/fonts/zalando-sans-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="stylesheet" href="/fonts.css" precedence="default" />
      <link rel="stylesheet" href="/app.css?v=7" precedence="default" />
      <div className="appshell">
        <div id="authpage" className="authpage" role="main">
          <div className="authbox">
            <a className="brand" href="/"><img src="/brand/logo-icon-color.svg" alt="" width="46" height="46" /><span><b>Love biteee</b><small>Love &amp; Health in Every Bite</small></span></a>
            <div id="setpw" className="acard" hidden>
              <h2 id="spt">Set your password</h2><p id="sps">Choose a password so you can sign in any time.</p>
              <form id="spf" noValidate>
                <label htmlFor="sp1">New password</label><input id="sp1" type="password" autoComplete="new-password" minLength={8} required />
                <label htmlFor="sp2">Repeat password</label><input id="sp2" type="password" autoComplete="new-password" minLength={8} required />
                <div className="err" id="sperr" role="alert"></div>
                <button className="btn" id="spb" type="submit"><span>Save password</span></button>
              </form>
            </div>
            <div id="auth" className="acard">
              <h1 style={{ fontSize: 26, marginBottom: 4 }}>My account</h1>
              <p id="hello" className="fine" style={{ margin: '0 0 12px' }}>Sign in to see your plan, track your progress and report a problem.</p>
              <div className="atabs" role="tablist"><button type="button" role="tab" aria-selected="true" id="t-in" className="on">Sign in</button><button type="button" role="tab" aria-selected="false" id="t-up">Create account</button></div>
              <form id="af" noValidate>
                <label htmlFor="ae">Email</label><input id="ae" type="email" autoComplete="username" required />
                <label htmlFor="ap">Password</label><input id="ap" type="password" autoComplete="current-password" minLength={8} required />
                <p className="fine" id="ahint" hidden>Use the same email you ordered with, so your plan appears here. At least 8 characters.</p>
                <p className="err" id="aerr" role="alert"></p>
                <button className="btn" id="asub" type="submit" style={{ width: '100%', marginTop: 10 }}><span>Sign in</span></button>
                <button className="linkbtn" id="afg" type="button">Forgot password?</button>
              </form>
            </div>
          </div>
        </div>

        <div id="dash" className="shell" hidden>
          <aside className="side">
            <a className="brand" href="/"><img src="/brand/logo-icon-color.svg" alt="" width="46" height="46" /><span><b>Love biteee</b><small>Nutrition · Wellness · Lifestyle</small></span></a>
            <nav className="snav" aria-label="My account">
              <button type="button" data-view="home" className="on">{I.home}<span>Home</span></button>
              <button type="button" data-view="plan">{I.plan}<span>My diet plan</span></button>
              <button type="button" data-view="acct">{I.acct}<span>My account</span></button>
              <button type="button" data-view="help">{I.help}<span>Help &amp; support</span></button>
            </nav>
            <div className="sidefoot"><span id="who"></span><br /><button className="linkbtn" id="out" type="button" style={{ color: '#fff', marginTop: 6 }}>Sign out</button></div>
          </aside>
          <main id="top" className="main">
            <div className="mobtop"><span id="who2" className="fine"></span><button id="out2" type="button">Sign out</button></div>
            <div id="v-home"></div>
            <div id="v-plan" hidden></div>
            <div id="v-acct" hidden></div>
            <div id="v-help" hidden>
              <div className="topbar"><div><h1>Help &amp; support</h1><p>We reply within 24 to 48 hours.</p></div></div>
              <div className="grid3">
                <div className="card"><h3>Contact us</h3><p className="fine">Questions about your plan or an order.</p><a className="btn o" href="/contact">Contact</a></div>
                <div className="card"><h3>Refunds and changes</h3><p className="fine">Free changes for 7 days. How refunds work.</p><a className="btn o" href="/refund">Refund and change policy</a></div>
                <div className="card"><h3>Your data</h3><p className="fine">Ask for a copy of your data or ask us to delete it.</p><a className="btn o" href="/data-request">Data requests</a></div>
              </div>
            </div>
            <div id="none" className="card" hidden><h2>No plan yet</h2><p>When you order a plan it appears here. Use the same email.</p><a className="btn" href="create-plan.html"><span>Start my plan</span></a></div>
          </main>
        </div>
      </div>
      <ClientScripts names={["notice", "lb-auth", "account", "content"]} />
    </>
  );
}
