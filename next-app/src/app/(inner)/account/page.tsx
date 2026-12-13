// Ported from the old static page account.html (/account). Markup, text and classes are unchanged.
import { Sprite, SkipLink } from '@/components/Chrome';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ClientScripts } from '@/components/ClientScripts';

export default function Page() {
  return (
    <>
      <title>{"My account | Love biteee"}</title>
      <meta name="description" content="Your Love biteee plan, progress and changes." />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta name="twitter:card" content="summary_large_image" />
<Sprite />
<SkipLink />
<Header />
<main id="top"><section className="ph "><div className="wrap"><h1>My account</h1><p id="hello">Sign in to see your plan, track your progress and report a problem.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><section className="sec acct"><div className="wrap"><div id="setpw" className="acard" hidden><h2 id="spt">Set your password</h2><p id="sps">Choose a password so you can sign in any time.</p><form id="spf" noValidate><label htmlFor="sp1">New password</label><input id="sp1" type="password" autoComplete="new-password" minLength={8} required /><label htmlFor="sp2">Repeat password</label><input id="sp2" type="password" autoComplete="new-password" minLength={8} required /><div className="err" id="sperr" role="alert"></div><button className="btn" id="spb" type="submit"><span>Save password</span></button></form></div><div id="auth" className="acard"><div className="atabs" role="tablist"><button type="button" id="t-in" className="on">Sign in</button><button type="button" id="t-up">Create account</button></div><form id="af" noValidate><label htmlFor="ae">Email</label><input id="ae" type="email" autoComplete="username" required /><label htmlFor="ap">Password</label><input id="ap" type="password" autoComplete="current-password" minLength={8} required /><p className="fine" id="ahint" hidden>Use the same email you ordered with, so your plan appears here. At least 8 characters.</p><p className="err" id="aerr" role="alert"></p><button className="btn" id="asub" type="submit"><span>Sign in</span></button><button className="linkbtn" id="afg" type="button">Forgot password?</button></form></div><div id="dash" hidden><div className="arow"><span id="who"></span><button className="linkbtn" id="out" type="button">Sign out</button></div><div id="orders"></div><div id="none" className="acard" hidden><h2>No plan yet</h2><p>When you order a plan it appears here. Use the same email.</p><a className="btn" href="create-plan.html"><span>Start my plan</span></a></div></div></div></section></main>
<Footer />
      <ClientScripts names={["site","i18n-pages","notice","lb-auth","account","content"]} />
    </>
  );
}
