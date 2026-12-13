// Ported from the old static page data-request.html (/data-request). Markup, text and classes are unchanged.
// No React runtime is sent to the browser (unstable_runtimeJS: false): the page is plain HTML plus the site's own scripts, like the old site.
import Head from 'next/head';
import type { CSSProperties } from 'react';
import { Sprite, SkipLink } from '@/components/Chrome';

export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>{"Data requests: access or delete your data | Love biteee"}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content="Ask Love biteee for a copy of your data or to delete it." />
        <link rel="canonical" href="https://love-biteee.pages.dev/data-request" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Love biteee" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content="Data requests: access or delete your data | Love biteee" />
        <meta property="og:description" content="Ask Love biteee for a copy of your data or to delete it." />
        <meta property="og:url" content="https://love-biteee.pages.dev/data-request" />
        <meta property="og:image" content="https://love-biteee.pages.dev/og-logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Data requests: access or delete your data | Love biteee\",\"url\":\"https://love-biteee.pages.dev/data-request\",\"description\":\"Ask Love biteee for a copy of your data or to delete it.\",\"inLanguage\":\"en-IN\",\"dateModified\":\"2026-12-09\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"Love biteee\",\"url\":\"https://love-biteee.pages.dev/\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://love-biteee.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Data requests\",\"item\":\"https://love-biteee.pages.dev/data-request\"}]}" }} />
      </Head>
<Sprite />
<SkipLink />
<header className="hd" id="hd"><div className="wrap hdin"><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><nav id="nav" aria-label="Main"><a href="index.html">Home</a><a href="how-it-works.html">How it Works</a><a href="plans.html">Diet Plans</a><a href="programs.html">Conditions</a><a href="why-us.html">About</a></nav><div className="lang" role="group" aria-label="Language"><button id="l-en" aria-pressed="true">EN</button><button id="l-ta" aria-pressed="false" lang="ta">தமிழ்</button></div><a className="btn s" href="create-plan.html"><svg aria-hidden="true"><use href="#user"></use></svg><span>Create my plan</span></a><button className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button></div></header>
<main id="top"><section className="ph "><div className="wrap"><h1>Your data, your call</h1><p>Ask for a copy of your data, a correction or deletion. If you have an account, you can also delete it yourself from your account page.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><article className="art"><div className="wrap"><form className="drform" id="drform" noValidate><label>Email used for your plan<input type="email" name="email" required autoComplete="email" /></label><label>What do you need?<select name="kind"><option value="access">Get a copy of my data</option><option value="delete">Delete my data</option><option value="correct">Correct my data</option></select></label><label>Details (optional)<textarea name="details" rows={3} maxLength={1000} defaultValue={""} /></label><label className="chk"><input type="checkbox" name="ok" required /> I confirm this is my email and I understand it may take up to 30 days.</label><input type="text" name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" /><button className="btn" type="submit">Send request</button><p className="fine" id="drmsg" role="status"></p></form></div></article></main>
<footer><div className="wrap fc"><div><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><p>Indian-food diet and nutrition plans, built around your food and your safety.</p></div><div><p className="fh">Programs</p><a href="programs/weight-loss.html">Weight loss</a><a href="programs/muscle-gain.html">Muscle gain</a><a href="programs/eat-better.html">Eat better</a><a href="programs/pcos.html">PCOS or PCOD</a><a href="programs/thyroid.html">Thyroid</a><a href="programs/diabetes.html">Diabetes</a></div><div><p className="fh">Company</p><a href="why-us.html">Why us</a><a href="how-it-works.html">How it works</a><a href="plans.html">Plans</a><a href="blog">Blog</a><a href="account.html">My account</a><a href="contact.html">Contact</a></div><div><p className="fh">Legal</p><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds and changes</a><a href="data-request.html">Data requests</a></div></div><div className="wrap fb"><p>Plans are general nutrition guidance, not medical advice. Nutrient values come from the ICMR-NIN Indian Food Composition Tables 2017 where available, and are estimates for prepared dishes. Health conditions, allergies, pregnancy and eating-disorder history need professional review.</p><span>© 2026 Love biteee</span></div></footer>
      <script src="/site.js?v=1" defer />
      <script src="/i18n-pages.js?v=15" defer />
      <script src="/notice.js?v=6" defer />
      <script src="/turnstile.js?v=2" />
      <script src="/data-request.js?v=92" />
      <script src="/cta-bar.js?v=2" defer />
      <script src="/content.js?v=1" defer />
    </>
  );
}
