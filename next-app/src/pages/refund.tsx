// Ported from the old static page refund.html (/refund). Markup, text and classes are unchanged.
// No React runtime is sent to the browser (unstable_runtimeJS: false): the page is plain HTML plus the site's own scripts, like the old site.
import Head from 'next/head';
import type { CSSProperties } from 'react';
import { Sprite, SkipLink } from '@/components/Chrome';

export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>{"Refunds and changes | Love biteee"}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content="What happens if something is not right, when you get a refund, and what a change costs." />
        <link rel="canonical" href="https://love-biteee.pages.dev/refund" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Love biteee" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content="Refunds and changes | Love biteee" />
        <meta property="og:description" content="How to report a problem with your diet plan, how long you have, and what a change costs." />
        <meta property="og:url" content="https://love-biteee.pages.dev/refund" />
        <meta property="og:image" content="https://love-biteee.pages.dev/og-logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Refunds and changes | Love biteee\",\"url\":\"https://love-biteee.pages.dev/refund\",\"description\":\"How to report a problem with your diet plan, how long you have, and what a change costs.\",\"inLanguage\":\"en-IN\",\"dateModified\":\"2026-12-09\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"Love biteee\",\"url\":\"https://love-biteee.pages.dev/\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://love-biteee.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Refunds and changes\",\"item\":\"https://love-biteee.pages.dev/refund\"}]}" }} />
      </Head>
<Sprite />
<SkipLink />
<header className="hd" id="hd"><div className="wrap hdin"><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><nav id="nav" aria-label="Main"><a href="index.html">Home</a><a href="how-it-works.html">How it Works</a><a href="plans.html">Diet Plans</a><a href="programs.html">Conditions</a><a href="why-us.html">About</a></nav><div className="lang" role="group" aria-label="Language"><button id="l-en" aria-pressed="true">EN</button><button id="l-ta" aria-pressed="false" lang="ta">தமிழ்</button></div><a className="btn s" href="create-plan.html"><svg aria-hidden="true"><use href="#user"></use></svg><span>Create my plan</span></a><button className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button></div></header>
<main id="top"><section className="ph "><div className="wrap"><h1>Refunds and changes</h1><p>What happens if something is not right, when you get a refund, and what a change costs.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><article className="art"><div className="wrap"><h2>In short</h2><p>Your plan is made for you and delivered as a digital file, so we do not refund for a change of mind or because you would have liked a different menu. If something is not right, report it and we change the plan for free. We do refund in full if we cannot deliver your plan, or if you are charged more than once.</p><h2>Free changes: 7 days</h2><p>If you have a problem with your plan, report it within 7 days of receiving it. You can do this from your account, under "Report a problem". Tell us what is wrong, for example a food you cannot eat or a portion that does not suit you. Our team (and a doctor, if you have a medical condition) changes the plan at no cost and sends you the updated version.</p><h2>Changes after 7 days: ₹99</h2><p>After the 7 days, every change or new plan costs ₹99, each time you ask, whenever you ask. You pay from your account and the change starts once the payment is received.</p><h2>When you get a full refund</h2><p>We refund the full amount you paid in these cases:</p><ul><li>We cannot prepare or deliver your plan, for example because our team decides it is not safe to build one from the details given.</li><li>Your plan has not been delivered 72 hours after payment.</li><li>You were charged more than once for the same plan, or a payment was taken but your order was not confirmed.</li><li>You paid ₹99 for a change and we cannot make that change.</li></ul><p>Refunds go back to the payment method you used, usually within 5 to 7 working days after we approve them. Your bank or UPI app may take a little longer to show it.</p><h2>How long plans take</h2><p>We never send a plan straight away. Every plan is reviewed first. Without a medical condition it takes 6 to 12 hours. With a medical condition or allergy it takes 24 to 48 hours, because a doctor and our team both review it.</p><h2>How to ask for a refund or change</h2><p>Sign in to your account and use "Report a problem", or write to us using the details on our <a href="contact.html">contact page</a> with your order reference. We reply within 2 working days.</p><p>Nothing in this policy limits any right you have under Indian consumer law.</p><p className="fine">Last updated 12 December 2026.</p></div></article></main>
<footer><div className="wrap fc"><div><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><p>Indian-food diet and nutrition plans, built around your food and your safety.</p></div><div><p className="fh">Programs</p><a href="programs/weight-loss.html">Weight loss</a><a href="programs/muscle-gain.html">Muscle gain</a><a href="programs/eat-better.html">Eat better</a><a href="programs/pcos.html">PCOS or PCOD</a><a href="programs/thyroid.html">Thyroid</a><a href="programs/diabetes.html">Diabetes</a></div><div><p className="fh">Company</p><a href="why-us.html">Why us</a><a href="how-it-works.html">How it works</a><a href="plans.html">Plans</a><a href="blog">Blog</a><a href="account.html">My account</a><a href="contact.html">Contact</a></div><div><p className="fh">Legal</p><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds and changes</a><a href="data-request.html">Data requests</a></div></div><div className="wrap fb"><p>Plans are general nutrition guidance, not medical advice. Nutrient values come from the ICMR-NIN Indian Food Composition Tables 2017 where available, and are estimates for prepared dishes. Health conditions, allergies, pregnancy and eating-disorder history need professional review.</p><span>© 2026 Love biteee</span></div></footer>
      <script src="/site.js?v=1" defer />
      <script src="/i18n-pages.js?v=15" defer />
      <script src="/notice.js?v=6" defer />
      <script src="/cta-bar.js?v=2" defer />
      <script src="/content.js?v=1" defer />
    </>
  );
}
