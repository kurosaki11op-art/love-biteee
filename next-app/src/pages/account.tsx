// Ported from the old static page account.html (/account). Markup, text and classes are unchanged.
// No React runtime is sent to the browser (unstable_runtimeJS: false): the page is plain HTML plus the site's own scripts, like the old site.
import Head from 'next/head';
import type { CSSProperties } from 'react';
import { Sprite, SkipLink } from '@/components/Chrome';

export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>{"My account | Love biteee"}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content="Your Love biteee plan, progress and changes." />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
<Sprite />
<SkipLink />
<header className="hd" id="hd"><div className="wrap hdin"><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><nav id="nav" aria-label="Main"><a href="index.html">Home</a><a href="how-it-works.html">How it Works</a><a href="plans.html">Diet Plans</a><a href="programs.html">Conditions</a><a href="why-us.html">About</a></nav><div className="lang" role="group" aria-label="Language"><button id="l-en" aria-pressed="true">EN</button><button id="l-ta" aria-pressed="false" lang="ta">தமிழ்</button></div><a className="btn s" href="create-plan.html"><svg aria-hidden="true"><use href="#user"></use></svg><span>Create my plan</span></a><button className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button></div></header>
<main id="top"><section className="ph "><div className="wrap"><h1>My account</h1><p id="hello">Sign in to see your plan, track your progress and report a problem.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><section className="sec acct"><div className="wrap"><div id="setpw" className="acard" hidden><h2 id="spt">Set your password</h2><p id="sps">Choose a password so you can sign in any time.</p><form id="spf" noValidate><label htmlFor="sp1">New password</label><input id="sp1" type="password" autoComplete="new-password" minLength={8} required /><label htmlFor="sp2">Repeat password</label><input id="sp2" type="password" autoComplete="new-password" minLength={8} required /><div className="err" id="sperr" role="alert"></div><button className="btn" id="spb" type="submit"><span>Save password</span></button></form></div><div id="auth" className="acard"><div className="atabs" role="tablist"><button type="button" id="t-in" className="on">Sign in</button><button type="button" id="t-up">Create account</button></div><form id="af" noValidate><label htmlFor="ae">Email</label><input id="ae" type="email" autoComplete="username" required /><label htmlFor="ap">Password</label><input id="ap" type="password" autoComplete="current-password" minLength={8} required /><p className="fine" id="ahint" hidden>Use the same email you ordered with, so your plan appears here. At least 8 characters.</p><p className="err" id="aerr" role="alert"></p><button className="btn" id="asub" type="submit"><span>Sign in</span></button><button className="linkbtn" id="afg" type="button">Forgot password?</button></form></div><div id="dash" hidden><div className="arow"><span id="who"></span><button className="linkbtn" id="out" type="button">Sign out</button></div><div id="orders"></div><div id="none" className="acard" hidden><h2>No plan yet</h2><p>When you order a plan it appears here. Use the same email.</p><a className="btn" href="create-plan.html"><span>Start my plan</span></a></div></div></div></section></main>
<footer><div className="wrap fc"><div><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><p>Indian-food diet and nutrition plans, built around your food and your safety.</p></div><div><p className="fh">Programs</p><a href="programs/weight-loss.html">Weight loss</a><a href="programs/muscle-gain.html">Muscle gain</a><a href="programs/eat-better.html">Eat better</a><a href="programs/pcos.html">PCOS or PCOD</a><a href="programs/thyroid.html">Thyroid</a><a href="programs/diabetes.html">Diabetes</a></div><div><p className="fh">Company</p><a href="why-us.html">Why us</a><a href="how-it-works.html">How it works</a><a href="plans.html">Plans</a><a href="blog">Blog</a><a href="account.html">My account</a><a href="contact.html">Contact</a></div><div><p className="fh">Legal</p><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds and changes</a><a href="data-request.html">Data requests</a></div></div><div className="wrap fb"><p>Plans are general nutrition guidance, not medical advice. Nutrient values come from the ICMR-NIN Indian Food Composition Tables 2017 where available, and are estimates for prepared dishes. Health conditions, allergies, pregnancy and eating-disorder history need professional review.</p><span>© 2026 Love biteee</span></div></footer>
      <script src="/site.js?v=1" defer />
      <script src="/i18n-pages.js?v=15" defer />
      <script src="/notice.js?v=6" defer />
      <script src="/lb-auth.js?v=2" />
      <script src="/account.js?v=6" />
      <script src="/content.js?v=1" defer />
    </>
  );
}
