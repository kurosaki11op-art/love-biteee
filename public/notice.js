// We only store what the site needs (language, your draft answers) in this browser. No tracking cookies, so this is a notice, not a consent wall.
(function () {
  try { if (localStorage.getItem('lb-notice')) return; } catch (e) { return; }
  var b = document.createElement('div'); b.className = 'cnote'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Storage notice');
  b.innerHTML = '<p>We save your language and draft answers in this browser so you do not lose them. No ads, no tracking. <a href="/privacy.html">Details</a></p><button type="button">Got it</button>';
  b.querySelector('button').onclick = function () { try { localStorage.setItem('lb-notice', '1'); } catch (e) {} b.remove(); };
  document.body.append(b);
})();
