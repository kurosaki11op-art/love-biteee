// Ported from the old static page programs.html (/programs). Markup, text and classes are unchanged.
// No React runtime is sent to the browser (unstable_runtimeJS: false): the page is plain HTML plus the site's own scripts, like the old site.
import Head from 'next/head';
import type { CSSProperties } from 'react';
import { Sprite, SkipLink } from '@/components/Chrome';

export const config: { maxDuration?: number; unstable_runtimeJS: boolean } = { unstable_runtimeJS: false };

export default function Page() {
  return (
    <>
      <Head>
        <title>{"Diet programs: weight loss, muscle gain, PCOS, thyroid, diabetes | Love biteee"}</title>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta name="description" content="Indian-food diet programs for weight loss, muscle gain, eating better, PCOS or PCOD, thyroid and diabetes, with the research behind each and a sample day." />
        <link rel="canonical" href="https://love-biteee.pages.dev/programs" />
        <meta name="robots" content="index,follow,max-image-preview:large" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Love biteee" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:title" content="Diet programs: weight loss, muscle gain, PCOS, thyroid, diabetes | Love biteee" />
        <meta property="og:description" content="Indian-food diet programs for weight loss, muscle gain, eating better, PCOS or PCOD, thyroid and diabetes, with the research behind each and a sample day." />
        <meta property="og:url" content="https://love-biteee.pages.dev/programs" />
        <meta property="og:image" content="https://love-biteee.pages.dev/og-logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Diet programs: weight loss, muscle gain, PCOS, thyroid, diabetes | Love biteee\",\"url\":\"https://love-biteee.pages.dev/programs\",\"description\":\"Indian-food diet programs for weight loss, muscle gain, eating better, PCOS or PCOD, thyroid and diabetes, with the research behind each and a sample day.\",\"inLanguage\":\"en-IN\",\"dateModified\":\"2026-12-09\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"Love biteee\",\"url\":\"https://love-biteee.pages.dev/\"}}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://love-biteee.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Programs\",\"item\":\"https://love-biteee.pages.dev/programs\"}]}" }} />
      </Head>
<Sprite />
<SkipLink />
<header className="hd" id="hd"><div className="wrap hdin"><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><nav id="nav" aria-label="Main"><a href="index.html">Home</a><a href="how-it-works.html">How it Works</a><a href="plans.html">Diet Plans</a><a href="programs.html">Conditions</a><a href="why-us.html">About</a></nav><div className="lang" role="group" aria-label="Language"><button id="l-en" aria-pressed="true">EN</button><button id="l-ta" aria-pressed="false" lang="ta">தமிழ்</button></div><a className="btn s" href="create-plan.html"><svg aria-hidden="true"><use href="#user"></use></svg><span>Create my plan</span></a><button className="burger" id="burger" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span></button></div></header>
<main id="top"><section className="ph "><div className="wrap"><h1>Eating well, one goal at a time</h1><p>Six programs, each with the research behind it, a sample Indian day, the foods to favour and your questions answered.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><section className="sec"><div className="wrap"><ul className="pcards"><li><a href="programs/weight-loss.html" style={({"--c": "#E0553A"} as CSSProperties)}><img src="media/food3.webp" alt="Sprout and pomegranate salad bowl" width="900" height="502" loading="lazy" decoding="async" /><b>Weight loss</b><span>Lose weight without giving up idli, dosa or rice.</span></a></li><li><a href="programs/muscle-gain.html" style={({"--c": "#F2A33A"} as CSSProperties)}><img src="media/food8.webp" alt="Egg curry with roti" width="640" height="953" loading="lazy" decoding="async" /><b>Muscle gain</b><span>Build muscle on dal, eggs and curd, not expensive powders.</span></a></li><li><a href="programs/eat-better.html" style={({"--c": "#2F9E6E"} as CSSProperties)}><img src="media/food2.webp" alt="Thali with dal, greens, millet, chapati and curd" width="900" height="502" loading="lazy" decoding="async" /><b>Eat better</b><span>Eat well every day, the way your kitchen already does.</span></a></li><li><a href="programs/pcos.html" style={({"--c": "#E98A9A"} as CSSProperties)}><img src="media/food7.webp" alt="Ragi porridge with banana and nuts" width="640" height="953" loading="lazy" decoding="async" /><b>PCOS or PCOD</b><span>A calmer way to eat with PCOS, checked by a dietitian.</span></a></li><li><a href="programs/thyroid.html" style={({"--c": "#7FB8E6"} as CSSProperties)}><img src="media/food1.webp" alt="Idli with sambar and chutney" width="900" height="502" loading="lazy" decoding="async" /><b>Thyroid</b><span>Eat well with a thyroid condition, without the food myths.</span></a></li><li><a href="programs/diabetes.html" style={({"--c": "#A8E0CC"} as CSSProperties)}><img src="media/food9.webp" alt="Sprout and lentil salad with lemon" width="640" height="953" loading="lazy" decoding="async" /><b>Diabetes</b><span>Eat Indian food with diabetes, with fewer refined carbs.</span></a></li></ul></div></section></main>
<footer><div className="wrap fc"><div><a className="brand lbimg" href="index.html" aria-label="Love biteee home"><img src="brand/lb-logo.webp?v=2" alt="Love biteee. Love & Health in Every Bite." width="1200" height="293" decoding="async" /></a><p>Indian-food diet and nutrition plans, built around your food and your safety.</p></div><div><p className="fh">Programs</p><a href="programs/weight-loss.html">Weight loss</a><a href="programs/muscle-gain.html">Muscle gain</a><a href="programs/eat-better.html">Eat better</a><a href="programs/pcos.html">PCOS or PCOD</a><a href="programs/thyroid.html">Thyroid</a><a href="programs/diabetes.html">Diabetes</a></div><div><p className="fh">Company</p><a href="why-us.html">Why us</a><a href="how-it-works.html">How it works</a><a href="plans.html">Plans</a><a href="blog">Blog</a><a href="account.html">My account</a></div><div><p className="fh">Legal</p><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms</a><a href="refund.html">Refunds and changes</a><a href="data-request.html">Data requests</a></div></div><div className="wrap fb"><p>Plans are general nutrition guidance, not medical advice. Nutrient values come from the ICMR-NIN Indian Food Composition Tables 2017 where available, and are estimates for prepared dishes. Health conditions, allergies, pregnancy and eating-disorder history need professional review.</p><span>© 2026 Love biteee</span></div></footer>
      <script src="/site.js?v=1" defer />
      <script src="/i18n-pages.js?v=15" defer />
      <script src="/notice.js?v=6" defer />
      <script src="/cta-bar.js?v=2" defer />
      <script src="/content.js?v=1" defer />
    </>
  );
}
