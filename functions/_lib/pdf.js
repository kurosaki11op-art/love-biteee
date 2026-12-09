// Dependency-free branded PDF for a diet plan. A4, built-in Helvetica (English and Latin characters only), vector logo.
const PW = 595, PH = 842, M = 40, CW = PW - 2 * M, BOTTOM = 782;
const C = {
  em: [0.055, 0.231, 0.18], em2: [0.1, 0.33, 0.255], gold: [0.784, 0.635, 0.29], iv: [0.98, 0.96, 0.914], cream: [0.945, 0.91, 0.835],
  coral: [0.878, 0.333, 0.227], ink: [0.11, 0.14, 0.12], mute: [0.38, 0.43, 0.4], white: [1, 1, 1], mint: [0.87, 0.94, 0.9], line: [0.85, 0.8, 0.7],
};
const col = c => c.map(v => v.toFixed(3)).join(' ');
const asc = s => String(s ?? '').replace(/₹/g, 'Rs ').replace(/[^\x20-\x7E]/g, '');
const esc = s => asc(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
const tw = (s, size, bold) => asc(s).length * size * (bold ? 0.58 : 0.53);   // rough width, enough for right alignment
const n0 = n => Math.round(Number(n) || 0).toLocaleString('en-US');

class Page {
  constructor() { this.o = []; }
  rect(x, y, w, h, fill) { this.o.push(`${col(fill)} rg ${x.toFixed(2)} ${(PH - y - h).toFixed(2)} ${w.toFixed(2)} ${h.toFixed(2)} re f`); }
  rrect(x, y, w, h, r, fill, stroke, lw) {
    const X = x, Y = PH - y - h, k = 0.5523 * r;
    const p = `${X + r} ${Y} m ${X + w - r} ${Y} l ${X + w - r + k} ${Y} ${X + w} ${Y + r - k} ${X + w} ${Y + r} c ${X + w} ${Y + h - r} l ${X + w} ${Y + h - r + k} ${X + w - r + k} ${Y + h} ${X + w - r} ${Y + h} c ${X + r} ${Y + h} l ${X + r - k} ${Y + h} ${X} ${Y + h - r + k} ${X} ${Y + h - r} c ${X} ${Y + r} l ${X} ${Y + r - k} ${X + r - k} ${Y} ${X + r} ${Y} c h`;
    if (fill) this.o.push(`${col(fill)} rg ${p} f`);
    if (stroke) this.o.push(`${col(stroke)} RG ${lw || 1} w ${p} S`);
  }
  circle(cx, cy, r, fill, stroke, lw) {
    const X = cx, Y = PH - cy, k = 0.5523 * r;
    const p = `${X + r} ${Y} m ${X + r} ${Y + k} ${X + k} ${Y + r} ${X} ${Y + r} c ${X - k} ${Y + r} ${X - r} ${Y + k} ${X - r} ${Y} c ${X - r} ${Y - k} ${X - k} ${Y - r} ${X} ${Y - r} c ${X + k} ${Y - r} ${X + r} ${Y - k} ${X + r} ${Y} c h`;
    if (fill) this.o.push(`${col(fill)} rg ${p} f`);
    if (stroke) this.o.push(`${col(stroke)} RG ${lw || 1} w ${p} S`);
  }
  heart(x, y, s, fill) {                                      // the logo heart, 64-unit box scaled by s, top-left at x,y
    const P = (px, py) => `${(x + px * s).toFixed(2)} ${(PH - (y + py * s)).toFixed(2)}`;
    this.o.push(`${col(fill)} rg ${P(32, 56)} m ${P(14, 42)} ${P(8, 31)} ${P(8, 22)} c ${P(8, 14)} ${P(14, 8)} ${P(21, 8)} c ${P(26, 8)} ${P(30, 11)} ${P(32, 15)} c ${P(34, 11)} ${P(38, 8)} ${P(43, 8)} c ${P(50, 8)} ${P(56, 14)} ${P(56, 22)} c ${P(56, 31)} ${P(50, 42)} ${P(32, 56)} c h f`);
  }
  line(x1, y1, x2, y2, c, lw) { this.o.push(`${col(c)} RG ${lw || 0.7} w ${x1} ${PH - y1} m ${x2} ${PH - y2} l S`); }
  text(x, y, s, size, bold, c, right) {
    const t = asc(s); if (!t) return;
    const X = right ? x - tw(t, size, bold) : x;
    this.o.push(`BT /${bold ? 'F2' : 'F1'} ${size} Tf ${col(c)} rg 1 0 0 1 ${X.toFixed(2)} ${(PH - y).toFixed(2)} Tm (${esc(t)}) Tj ET`);
  }
  clip(x, y, w, h) { this.o.push(`q ${x} ${PH - y - h} ${w} ${h} re W n`); }
  unclip() { this.o.push('Q'); }
}

function wrap(str, size, width) {
  const max = Math.floor(width / (size * 0.52)), out = []; let cur = '';
  for (const w of asc(str).split(/\s+/).filter(Boolean)) { if ((cur + ' ' + w).trim().length > max) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur); return out;
}

function logo(p, x, y, s) {                                   // rounded emerald tile, gold ring, gold heart
  p.rrect(x, y, s, s, s * 0.22, C.em2, C.gold, 1.2);
  p.circle(x + s / 2, y + s / 2, s * 0.3, null, C.gold, s * 0.1);
  p.heart(x + s * 0.28, y + s * 0.27, s * 0.0069 * 0.72 * 64 / 64 * 1.0, C.gold);
}

export function planPdf({ name, planName, days, targets: t, tips, reviewed, reviewerNotes, orderRef }) {
  const pages = []; let p, y;
  const date = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const first = () => {
    p = new Page(); pages.push(p);
    p.rect(0, 0, PW, 168, C.em);
    p.clip(0, 0, PW, 168);
    p.circle(PW - 40, 20, 96, null, C.gold, 14); p.circle(PW - 40, 20, 62, null, [0.2, 0.42, 0.34], 8);
    p.circle(PW - 175, 160, 34, C.coral); p.circle(6, 182, 30, C.gold);
    p.unclip();
    logo(p, M, 34, 58);
    p.text(M + 72, 62, 'Love biteee', 30, true, C.gold);
    p.text(M + 73, 82, 'INDIAN DIET & NUTRITION PLANS', 8.5, true, C.iv);
    p.text(M, 128, 'Your personal diet plan', 22, true, C.iv);
    p.text(M, 148, `Prepared for ${name}  |  ${planName} plan, ${days.length} day${days.length > 1 ? 's' : ''}  |  ${date}`, 10, false, [0.8, 0.88, 0.83]);
    y = 192;
  };
  const next = () => {
    p = new Page(); pages.push(p);
    p.rect(0, 0, PW, 44, C.em);
    logo(p, M, 9, 26); p.text(M + 34, 28, 'Love biteee', 14, true, C.gold);
    p.text(PW - M, 28, `${name}  |  ${planName} plan`, 9.5, false, C.iv, true);
    y = 66;
  };
  const ensure = h => { if (y + h > BOTTOM) next(); };

  first();
  // targets panel
  p.text(M, y, 'YOUR DAILY TARGETS', 9, true, C.coral); y += 10;
  const boxes = [['Calories', n0(t.kcal), 'kcal'], ['Protein', n0(t.protein), 'grams'], ['Carbs', n0(t.carbs), 'grams'], ['Fat', n0(t.fat), 'grams']];
  const bw = (CW - 3 * 10) / 4;
  boxes.forEach((b, i) => {
    const x = M + i * (bw + 10);
    p.rrect(x, y, bw, 62, 8, C.cream);
    p.rect(x, y + 14, 3, 34, i === 0 ? C.coral : C.gold);
    p.text(x + 14, y + 20, b[0].toUpperCase(), 7.5, true, C.mute);
    p.text(x + 14, y + 44, b[1], 22, true, C.em);
    p.text(x + 14 + tw(b[1], 22, true) * 0.93 + 4, y + 44, b[2], 8.5, false, C.mute);
  });
  y += 78;
  if (reviewed) {
    const note = reviewerNotes ? wrap('Note from your dietitian: ' + reviewerNotes, 9.5, CW - 28) : [];
    const h = 30 + note.length * 12;
    p.rrect(M, y, CW, h, 8, C.mint);
    p.text(M + 14, y + 19, 'Reviewed by a dietitian before sending', 10.5, true, C.em);
    note.forEach((l, i) => p.text(M + 14, y + 33 + i * 12, l, 9.5, false, C.ink));
    y += h + 16;
  }
  // days
  days.forEach((d, di) => {
    ensure(70); p.rrect(M, y, CW, 26, 6, C.em);
    p.text(M + 14, y + 17.5, `Day ${di + 1}`, 12, true, C.gold);
    p.text(PW - M - 12, y + 17.5, `${n0(d.totals.kcal)} kcal   |   ${Math.round(d.totals.p)} g protein   |   about Rs ${n0(d.totals.cost)} food cost`, 8.5, false, C.iv, true);
    y += 32;
    d.meals.forEach((m, mi) => {
      const items = m.items || [];
      const title = asc(m.name).trim() || items.map(i => i.name.replace(/ \(.*\)/, '')).join(', ');
      const h = 22 + items.length * 13 + 8;
      ensure(h);
      if (mi % 2 === 0) p.rect(M, y - 4, CW, h, [0.985, 0.972, 0.94]);
      p.text(M + 10, y + 10, (m.label || '').toUpperCase(), 8, true, C.coral);
      p.text(M + 110, y + 11, title, 10.5, true, C.ink);
      const kc = items.reduce((s, i) => s + (i.kcal || 0), 0);
      p.text(PW - M - 10, y + 11, `${n0(kc)} kcal`, 9.5, true, C.em, true);
      items.forEach((it, k) => {
        const yy = y + 26 + k * 13;
        const q = (it.pieces ? `${it.pieces} ${it.pieceName}, ` : '') + `${n0(it.grams)} g`;
        p.circle(M + 114, yy - 3, 1.6, C.gold);
        p.text(M + 122, yy, it.name.replace(/ \(.*\)/, ''), 9.5, false, C.ink);
        p.text(PW - M - 10, yy, `${q}   |   ${n0(it.kcal)} kcal`, 9, false, C.mute, true);
      });
      y += h;
    });
    y += 14;
  });
  // tips
  if (tips && tips.length) {
    const lines = tips.map(tp => wrap(tp, 10, CW - 52));
    const h = 36 + lines.reduce((s, l) => s + l.length * 13 + 6, 0);
    ensure(h); p.rrect(M, y, CW, h, 8, C.cream);
    p.text(M + 16, y + 22, 'TIPS FOR YOUR WEEK', 9, true, C.coral);
    let yy = y + 42;
    lines.forEach(l => { p.circle(M + 20, yy - 3, 2.2, C.gold); l.forEach((ln, i) => p.text(M + 32, yy + i * 13, ln, 10, false, C.ink)); yy += l.length * 13 + 6; });
    y += h + 14;
  }
  // how to use + disclaimer
  const how = ['Weigh cooked food on a kitchen scale for the first week, then judge portions by eye.', 'Swap a food you dislike for one from the same group and keep the portion close.', 'Drink water through the day and keep sleep regular. Both change how hungry you feel.'];
  const hl = how.map(s => wrap(s, 9.5, CW - 40));
  const h2 = 30 + hl.reduce((s, l) => s + l.length * 12.5 + 4, 0);
  ensure(h2 + 70); p.text(M, y + 4, 'HOW TO USE THIS PLAN', 9, true, C.coral); y += 16;
  hl.forEach(l => { p.circle(M + 4, y - 3, 2, C.gold); l.forEach((ln, i) => p.text(M + 14, y + i * 12.5, ln, 9.5, false, C.ink)); y += l.length * 12.5 + 4; });
  y += 10;
  const disc = wrap('General nutrition guidance, not medical advice. It does not replace your doctor or dietitian. If you have a medical condition, are pregnant or breastfeeding, or take medicines, follow your doctor first. Food values are estimates and your results will vary.', 8.5, CW - 28);
  ensure(disc.length * 11 + 24); p.rrect(M, y, CW, disc.length * 11 + 20, 6, null, C.line, 0.8);
  disc.forEach((l, i) => p.text(M + 14, y + 15 + i * 11, l, 8.5, false, C.mute));

  // footers with page numbers
  pages.forEach((pg, i) => {
    pg.line(M, 806, PW - M, 806, C.gold, 0.8);
    pg.text(M, 821, 'Love biteee  |  Indian diet & nutrition plans', 8, true, C.em);
    pg.text(PW / 2 + 40, 821, orderRef ? `Plan ref ${orderRef}` : '', 8, false, C.mute, true);
    pg.text(PW - M, 821, `Page ${i + 1} of ${pages.length}`, 8, false, C.mute, true);
  });
  return assemble(pages);
}

function assemble(pages) {
  const objs = []; const add = s => { objs.push(s); return objs.length; };
  add('<< /Type /Catalog /Pages 2 0 R >>'); add('');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
  add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
  const kids = [];
  for (const pg of pages) {
    const c = pg.o.join('\n');
    const cid = add(`<< /Length ${c.length} >>\nstream\n${c}\nendstream`);
    kids.push(add(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PW} ${PH}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${cid} 0 R >>`));
  }
  objs[1] = `<< /Type /Pages /Kids [${kids.map(k => k + ' 0 R').join(' ')}] /Count ${kids.length} >>`;
  const info = add('<< /Title (Love biteee diet plan) /Producer (Love biteee) >>');
  let out = '%PDF-1.4\n'; const off = [];
  objs.forEach((o, i) => { off.push(out.length); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + off.map(o => String(o).padStart(10, '0') + ' 00000 n \n').join('') + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R /Info ${info} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return new TextEncoder().encode(out);
}
