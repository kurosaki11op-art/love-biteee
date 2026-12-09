// We only store what the site needs (language, your draft answers) in this browser. No tracking cookies, so this is a notice, not a consent wall.
(function () {
  try { if (localStorage.getItem('lb-notice')) return; } catch (e) { return; }
  var b = document.createElement('div'); b.className = 'cnote'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Storage notice');
  b.innerHTML = '<p>We save your language and draft answers in this browser so you do not lose them. No ads, no tracking. <a href="/privacy.html">Details</a></p><button type="button">Got it</button>';
  b.querySelector('button').onclick = function () { try { localStorage.setItem('lb-notice', '1'); } catch (e) {} b.remove(); };
  document.body.append(b);
})();

// mobile menu: a burger button opens the same links the desktop bar shows
(function () {
  const h = document.querySelector('header.pill'); if (!h || h.querySelector('.burger')) return;
  const nav = h.querySelector('nav'), lang = h.querySelector('.lang'), cta = h.querySelector('a.btn');
  const b = document.createElement('button'); b.type = 'button'; b.className = 'burger'; b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false'); b.innerHTML = '<i></i>';
  (lang || h.lastElementChild).before(b);
  if (nav && cta) { const c = document.createElement('a'); c.className = 'menucta'; c.href = cta.getAttribute('href'); c.textContent = cta.textContent.trim(); nav.append(c); }
  const set = o => { h.classList.toggle('open', o); b.setAttribute('aria-expanded', o); };
  b.addEventListener('click', () => set(!h.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  document.addEventListener('click', e => { if (!h.contains(e.target)) set(false); });
  nav && nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
})();

// phones: header slides away when scrolling down, and "Create my plan" sits at the bottom within thumb reach
(function () {
  const h = document.querySelector('header.pill'), cta = h && h.querySelector('a.btn'); if (!h) return;
  const mq = window.matchMedia('(max-width:860px)');
  if (cta && !document.getElementById('wiz') && !document.querySelector('.thumbbar')) {
    const bar = document.createElement('div'); bar.className = 'thumbbar';
    const a = document.createElement('a'); a.href = cta.getAttribute('href'); a.textContent = cta.textContent.trim(); bar.append(a); document.body.append(bar);
    document.body.classList.add('hasthumb');
  }
  const wrap = h.parentElement; let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY; if (!mq.matches) { wrap.classList.remove('away'); last = y; return; }
    if (h.classList.contains('open')) return;
    wrap.classList.toggle('away', y > last && y > 120); last = y;
  }, { passive: true });
})();
