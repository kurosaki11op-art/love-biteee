import { fetchT, esc } from './util.js';
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000)); return btoa(s); };
// Sends through Resend. Returns false (and logs nothing sensitive) if no key is configured.
export async function sendMail(env, { to, subject, html, pdf, filename }) {
  if (!env.RESEND_API_KEY) return false;
  const body = { from: env.MAIL_FROM || 'Love biteee <plans@example.com>', to: [to], subject, html };
  if (pdf) body.attachments = [{ filename: filename || 'love-biteee-plan.pdf', content: b64(pdf) }];
  const r = await fetchT('https://api.resend.com/emails', { method: 'POST', headers: { authorization: 'Bearer ' + env.RESEND_API_KEY, 'content-type': 'application/json' }, body: JSON.stringify(body) }, 15000);
  return r.ok;
}
export const planEmail = (name, reviewed) => `<div style="font-family:Arial,sans-serif;max-width:520px"><h2>Your Love biteee plan is ready, ${esc(name)}</h2><p>Your personal diet plan is attached as a PDF.${reviewed ? ' A dietitian reviewed it before sending.' : ''}</p><p style="color:#555;font-size:13px">General nutrition guidance, not medical advice. You can ask us to delete your data any time at our data requests page.</p></div>`;
