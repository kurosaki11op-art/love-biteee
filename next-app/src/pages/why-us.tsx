// Ported from the old static page why-us.html (/why-us). Markup, text and classes are unchanged.
// No React runtime is sent to the browser (unstable_runtimeJS: false): the page is plain HTML plus the site's own scripts, like the old site.
import Head from 'next/head';
import type { CSSProperties } from 'react';
import { Sprite, SkipLink } from '@/components/Chrome';

export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>{"Why Love biteee: Indian food, your habits, safety first"}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content="How Love biteee builds plans: calculated in code, Indian foods you choose, your region, and a doctor review for health conditions and allergies." />
        <link rel="canonical" href="https://love-biteee.pages.dev/why-us" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Love biteee" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content="Why Love biteee: Indian food, your habits, safety first" />
        <meta property="og:description" content="How Love biteee builds plans: calculated in code, Indian foods you choose, your region, and a doctor review for health conditions and allergies." />
        <meta property="og:url" content="https://love-biteee.pages.dev/why-us" />
        <meta property="og:image" content="https://love-biteee.pages.dev/og-logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Why Love biteee: Indian food, your habits, safety first\",\"url\":\"https://love-biteee.pages.dev/why-us\",\"description\":\"How Love biteee builds plans: calculated in code, Indian foods you choose, your region, and a doctor review for health conditions and allergies.\",\"inLanguage\":\"en-IN\",\"dateModified\":\"2026-12-09\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"Love biteee\",\"url\":\"https://love-biteee.pages.dev/\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://love-biteee.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Why us\",\"item\":\"https://love-biteee.pages.dev/why-us\"}]}" }} />
      </Head>
<Sprite />
<SkipLink />
<header className="hd" id="hd"><div className="wrap hdin"><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><nav id="nav" aria-label="Main"><a href="index.html">Home</a><a href="how-it-works.html">How it Works</a><a href="plans.html">Diet Plans</a><a href="programs.html">Conditions</a><a href="why-us.html">About</a></nav><div className="lang" role="group" aria-label="Language"><button id="l-en" aria-pressed="true">EN</button><button id="l-ta" aria-pressed="false" lang="ta">தமிழ்</button></div><a className="btn s" href="create-plan.html"><svg aria-hidden="true"><use href="#user"></use></svg><span>Create my plan</span></a><button className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button></div></header>
<main id="top"><section className="ph "><div className="wrap"><h1>A diet plan that fits your life, not the other way round</h1><p>Built from Indian food, your habits and your safety. Calculated in code, checked by people where it matters.</p><a className="btn" href="create-plan.html"><span>Create my plan</span></a></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><section className="sec"><div className="wrap "><figure className="pimg"><img style={{aspectRatio: "523/405", maxHeight: "420px"}} src="media/hero-ref.webp" alt="South Indian dosa and idli beside a North Indian roti and sabzi plate" width="523" height="405" loading="lazy" decoding="async" /></figure><h2><span>What matters to us</span></h2><div className="cards"><div className="card"><i>1</i><h3>Fits your pocket</h3><p>We lean on affordable protein like eggs, dal, soya and curd, and show the estimated cost of every day.</p></div><div className="card"><i>2</i><h3>Eats like home</h3><p>Idli, dosa, millets, sambar and poriyal. Choose from 81 Indian foods, and swap any item in your plan in one tap.</p></div><div className="card"><i>3</i><h3>Calculated, not guessed</h3><p>Your calories and protein come from a standard formula worked out in code from your body and goal. The AI only suggests dish names and tips, so the numbers are the same every time.</p></div><div className="card"><i>4</i><h3>Safe by design</h3><p>Health conditions, allergies, pregnancy and very high or low BMI are reviewed by a doctor and our team before your plan is sent. We never go below a calorie floor.</p></div><div className="card"><i>5</i><h3>Private by default</h3><p>Only anonymous details, such as food names, your goal and language, go to the AI model. Your name, phone and email stay with us.</p></div><div className="card"><i>6</i><h3>No calls, no renewals</h3><p>Pay once per plan. Nobody phones you, and nothing renews on its own.</p></div></div></div></section></main>
<footer><div className="wrap fc"><div><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><p>Indian-food diet and nutrition plans, built around your food and your safety.</p></div><div><p className="fh">Programs</p><a href="programs/weight-loss.html">Weight loss</a><a href="programs/muscle-gain.html">Muscle gain</a><a href="programs/eat-better.html">Eat better</a><a href="programs/pcos.html">PCOS or PCOD</a><a href="programs/thyroid.html">Thyroid</a><a href="programs/diabetes.html">Diabetes</a></div><div><p className="fh">Company</p><a href="why-us.html">Why us</a><a href="how-it-works.html">How it works</a><a href="plans.html">Plans</a><a href="blog">Blog</a><a href="account.html">My account</a><a href="contact.html">Contact</a></div><div><p className="fh">Legal</p><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds and changes</a><a href="data-request.html">Data requests</a></div></div><div className="wrap fb"><p>Plans are general nutrition guidance, not medical advice. Nutrient values come from the ICMR-NIN Indian Food Composition Tables 2017 where available, and are estimates for prepared dishes. Health conditions, allergies, pregnancy and eating-disorder history need professional review.</p><span>© 2026 Love biteee</span></div></footer>
      <script src="/site.js?v=1" defer />
      <script src="/i18n-pages.js?v=15" defer />
      <script src="/notice.js?v=6" defer />
      <script src="/cta-bar.js?v=2" defer />
      <script src="/content.js?v=1" defer />
    </>
  );
}
