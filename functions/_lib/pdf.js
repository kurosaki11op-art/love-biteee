// Tiny dependency-free PDF writer: A4, Helvetica, plain text with wrapping. English and Latin characters only.
export function makePdf(lines) {
  const W = 88, PER = 52;
  const safe = s => String(s).replace(/₹/g, 'Rs ').replace(/[^\x20-\x7E]/g, '').replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
  const wrapped = [];
  for (const raw of lines) {
    const isH = raw.startsWith('# '); const t = safe(isH ? raw.slice(2) : raw);
    if (!t) { wrapped.push({ t: '', h: false }); continue; }
    const words = t.split(' '); let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > W) { wrapped.push({ t: cur, h: isH }); cur = w; } else cur = (cur + ' ' + w).trim(); }
    wrapped.push({ t: cur, h: isH });
  }
  const pages = []; for (let i = 0; i < wrapped.length; i += PER) pages.push(wrapped.slice(i, i + PER));
  if (!pages.length) pages.push([]);
  const objs = []; const add = s => { objs.push(s); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>'); add(''); add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>'); add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');
  const kids = [];
  for (const pg of pages) {
    let c = 'BT\n'; let y = 800;
    for (const ln of pg) { c += `/${ln.h ? 'F2 14' : 'F1 10.5'} Tf 1 0 0 1 50 ${y} Tm (${ln.t}) Tj\n`; y -= ln.h ? 19 : 14.2; }
    c += 'ET';
    const cid = add(`<< /Length ${c.length} >>\nstream\n${c}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${cid} 0 R >>`));
  }
  objs[1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  let out = '%PDF-1.4\n'; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(out);
}
export function planToLines({ name, planName, days, targets, tips, reviewerNotes, reviewed }) {
  const L = ['# Love biteee - your diet plan', `Prepared for ${name}`, `${planName} plan, ${days.length} day${days.length > 1 ? 's' : ''}`, '',
    '# Your daily targets', `Calories: ${Math.round(targets.kcal)} kcal   Protein: ${targets.protein} g   Carbs: ${targets.carbs} g   Fat: ${targets.fat} g`, ''];
  if (reviewed) L.push(reviewed ? 'Reviewed by a dietitian before sending.' : '', reviewerNotes ? `Dietitian note: ${reviewerNotes}` : '', '');
  days.forEach((d, i) => {
    L.push(`# Day ${i + 1}`);
    d.meals.forEach(m => { L.push(`${m.label}: ${m.name}`); m.items.forEach(it => L.push(`   - ${it.name.replace(/ \(.*\)/, '')}: ${it.pieces ? it.pieces + ' ' + it.pieceName + ', ' : ''}${it.grams} g (${Math.round(it.kcal)} kcal)`)); });
    L.push(`Day total: ${Math.round(d.totals.kcal)} kcal, ${d.totals.p} g protein, about Rs ${Math.round(d.totals.cost)} food cost`, '');
  });
  if (tips && tips.length) { L.push('# Tips'); tips.forEach(t => L.push('- ' + t)); L.push(''); }
  L.push('General nutrition guidance, not medical advice. Follow your doctor for health conditions and medicines.', 'Values are estimates. Your plan was built from the foods you chose.');
  return L;
}
