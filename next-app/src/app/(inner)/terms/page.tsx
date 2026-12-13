// Ported from the old static page terms.html (/terms). Markup, text and classes are unchanged.
import { Sprite, SkipLink } from '@/components/Chrome';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ClientScripts } from '@/components/ClientScripts';

export default function Page() {
  return (
    <>
      <title>{"Terms of service | Love biteee"}</title>
      <meta name="description" content="The rules for using Love biteee: your account, payment, plan changes, accuracy and liability." />
      <link rel="canonical" href="https://love-biteee.pages.dev/terms" />
      <meta name="robots" content="index,follow,max-image-preview:large" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Love biteee" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content="Terms of service | Love biteee" />
      <meta property="og:description" content="The terms for using Love biteee diet and nutrition plans." />
      <meta property="og:url" content="https://love-biteee.pages.dev/terms" />
      <meta property="og:image" content="https://love-biteee.pages.dev/og-logo.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"WebPage\",\"name\":\"Terms of service | Love biteee\",\"url\":\"https://love-biteee.pages.dev/terms\",\"description\":\"The terms for using Love biteee diet and nutrition plans.\",\"inLanguage\":\"en-IN\",\"dateModified\":\"2026-12-09\",\"isPartOf\":{\"@type\":\"WebSite\",\"name\":\"Love biteee\",\"url\":\"https://love-biteee.pages.dev/\"}}" }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\":\"https://schema.org\",\"@type\":\"BreadcrumbList\",\"itemListElement\":[{\"@type\":\"ListItem\",\"position\":1,\"name\":\"Home\",\"item\":\"https://love-biteee.pages.dev/\"},{\"@type\":\"ListItem\",\"position\":2,\"name\":\"Terms\",\"item\":\"https://love-biteee.pages.dev/terms\"}]}" }} />
<Sprite />
<SkipLink />
<Header />
<main id="top"><section className="ph "><div className="wrap"><h1>Terms of service</h1><p>The rules for using Love biteee.</p></div><svg className="lf lf1" aria-hidden="true"><use href="#lf"></use></svg><svg className="lf lf2" aria-hidden="true"><use href="#lf"></use></svg></section><article className="art"><div className="wrap"><h2>The service</h2><p>Love biteee creates a personal 7-day diet plan from Indian foods, based on the details you give us. Plans are general nutrition guidance. They are not medical advice, a diagnosis or treatment, and they do not replace your doctor or dietitian.</p><h2>Who can use it</h2><p>You must be aged 18 to 90. The service is not for anyone with a history of eating disorders unless a professional supervises. If you are pregnant or breastfeeding, or have a health condition, tell us in the questions so a doctor reviews your plan.</p><h2>Your account</h2><p>You create an account with your email and a password to buy and see your plan. Keep your password private and do not share your account. You are responsible for what happens under it. Tell us at once if you think someone else has used it.</p><h2>Giving us correct details</h2><p>Your plan is only as good as the information you give. Please answer truthfully, especially about allergies, health conditions, medicines and pregnancy. Never change or stop a medicine because of a plan. Follow your doctor's advice first, and stop and ask a doctor if anything in a plan makes you unwell.</p><h2>Price and payment</h2><p>The plan costs ₹911, paid once, with no renewal. It includes a 7-day menu. Payments are made through Razorpay, and we do not see or store your card, UPI or bank details. Plans without a medical condition or allergy are prepared and checked automatically and sent within minutes (if a safety check needs a person, within 6 to 12 hours). Plans with a medical condition or allergy are reviewed by a doctor first and take 24 to 48 hours.</p><h2>Changes and refunds</h2><p>If you have a problem with your plan, report it within 7 days of receiving it and we will change it at no cost. After 7 days, every change or new plan costs ₹99, each time you ask. We do not refund for a change of mind, but we refund in full if we cannot deliver your plan or you are charged more than once. The full rules are on the <a href="refund.html">refunds and changes</a> page.</p><h2>Accuracy of the numbers</h2><p>Calorie and nutrient figures come from the ICMR-NIN Indian Food Composition Tables 2017 where a food is listed there. Cooked foods are converted from raw values using standard cooking yields, and prepared dishes and foods not in the tables are estimates. Meat and fish amounts are raw weights. Real food varies, so treat the figures as a guide.</p><h2>Using your plan</h2><p>Your plan is for you only. Do not copy, sell or share it, or use it to run a competing service.</p><h2>Liability</h2><p>We take care to build safe plans and to have them reviewed, but results differ from person to person. To the extent the law allows, we are not liable for outcomes from following a plan or for indirect losses. Nothing here limits liability that the law does not allow us to limit, or your rights as a consumer.</p><h2>Stopping or suspending accounts</h2><p>We may suspend an account that is misused, for example by giving false details or abusing the service. You can delete your account at any time from the account page.</p><h2>Law and contact</h2><p>These terms are governed by the laws of India. For questions or complaints, see our <a href="contact.html">contact page</a>. We may update these terms, and the date below shows the latest version.</p><p className="fine">Last updated 12 December 2026.</p></div></article></main>
<Footer />
      <ClientScripts names={["site","i18n-pages","notice","cta-bar","content"]} />
    </>
  );
}
