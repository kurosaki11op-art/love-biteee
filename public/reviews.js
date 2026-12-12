// SAMPLE DATA ONLY. Replace with real customers who gave written permission.
// before/after: kg. photo: real before/after photos go in media/. Keep sample:true until replaced.
window.REVIEWS = [
  { sample:true, name:'Sample A', city:'Chennai', age:32, tag:'Weight loss', photo:'media/t1.webp', before:'media/b1-before.webp', after:'media/b1-after.webp', start:74, now:66, months:3, line:'stopped skipping meals', tail:'and still lost weight!', quote:'The plan used foods my family already cooks.' },
  { sample:true, name:'Sample B', city:'Coimbatore', age:27, tag:'Muscle gain', photo:'media/t2.webp', before:'media/b2-before.webp', after:'media/b2-after.webp', start:61, now:67, months:4, line:'hit protein', tail:'on a budget!', quote:'High protein at ₹200 a day, without 250 g of chicken.' },
  { sample:true, name:'Sample C', city:'Madurai', age:44, tag:'Thyroid', photo:'media/t3.webp', before:'media/b3-before.webp', after:'media/b3-after.webp', start:78, now:70, months:6, line:'felt safe', tail:'with a dietitian review!', quote:'A dietitian checked my plan before it was sent.' }
  ,{ sample:true, name:'Sample D', city:'Trichy', age:36, tag:'Weight loss', photo:'media/t1.webp', start:70, now:64, months:3, line:'ate rice and still lost', quote:'I kept my rice and idli. The portions did the work.' },
  { sample:true, name:'Sample E', city:'Salem', age:30, tag:'Weight loss', photo:'media/t2.webp', start:82, now:75, months:4, line:'cooked once, ate all week', quote:'Swapping one food in the plan took a single tap.' },
  { sample:true, name:'Sample F', city:'Tirunelveli', age:41, tag:'Diabetes', photo:'media/t3.webp', start:76, now:71, months:5, line:'had a dietitian check it', quote:'Plus plan with a review gave my family confidence.' },
  { sample:true, name:'Sample G', city:'Salem', age:52, tag:'Weight loss', photo:'media/t3.webp', before:'media/b4-before.webp', after:'media/b4-after.webp', start:79, now:71, months:5, line:'walked and ate home food', tail:'and felt lighter!', quote:'Same kitchen, same dal. Just the right portions.' },
  { sample:true, name:'Sample H', city:'Trichy', age:53, tag:'Weight loss', photo:'media/t2.webp', before:'media/b5-before.webp', after:'media/b5-after.webp', start:88, now:79, months:6, line:'cut the extras', tail:'and kept the meals!', quote:'My doctor noticed the change before I did.' },
  { sample:true, name:'Sample I', city:'Madurai', age:26, tag:'Muscle gain', photo:'media/t1.webp', before:'media/b6-before.webp', after:'media/b6-after.webp', start:46, now:52, months:4, line:'finally ate enough protein', tail:'on a student budget!', quote:'Eggs, dal and soya did it. Nothing fancy.' }
  ,{ sample:true, name:'Sample J', city:'Chennai', age:45, tag:'Weight loss', photo:'media/t2.webp', before:'media/b7-before.webp', after:'media/b7-after.webp', start:96, now:84, months:6, line:'stopped late dinners', tail:'and kept the foods he loves!', quote:'Desk job, no gym. Just a plan I could follow.' }
];
(() => {
  const R = window.REVIEWS.filter(r => r.before && r.after), $ = s => document.querySelector(s), car = $('#rcar');
  if (!car) return;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const pic = (src, label) => { const f = el('figure', 'rph'); const i = el('img'); i.src = src; i.alt = label + ' photo (sample)'; i.width = 540; i.height = 805; i.loading = 'lazy'; i.decoding = 'async'; f.append(i, el('figcaption', '', label)); return f; };
  R.forEach(r => {
    const c = el('article', 'ba');
    const pics = el('div', 'pics'); pics.append(pic(r.before, 'Before'), pic(r.after, 'After')); c.append(pics);
    const diff = Math.abs(r.start - r.now);
    c.append(el('div', 'res', diff + ' kg ' + (r.now > r.start ? 'up' : 'down') + ' in ' + r.months + ' months'));
    c.append(el('blockquote', 'bq', '\u201C' + r.quote + '\u201D'));
    c.append(el('p', 'who', r.name + ', ' + r.city + ' \u00B7 ' + r.tag + ' \u00B7 Sample'));
    car.append(c);
  });
  const upd = () => { $('#rprev').disabled = car.scrollLeft < 4; $('#rnext').disabled = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4; };
  car.addEventListener('scroll', upd, { passive: true }); upd();
  const step = () => car.querySelector('.ba').offsetWidth + 16;
  $('#rprev').addEventListener('click', () => car.scrollBy({ left: -step(), behavior: 'smooth' }));
  $('#rnext').addEventListener('click', () => car.scrollBy({ left: step(), behavior: 'smooth' }));
})();
