// Browser script, ported from the old public/wizard-plus.js. Behaviour unchanged.
import { need, q, qa } from './lib/dom';
// Questionnaire upgrades layered on app.js: live numbers, saved progress, instant field checks.
(function () {
  'use strict';
  const wiz = document.getElementById('wiz') as HTMLFormElement | null; if (!wiz || !window.LB) return; const form = wiz;
  const KEY = 'lb-draft';
  const num = (id: string) => +(need<HTMLInputElement>(id).value || 0);
  const radio = (n: string) => { const e = q<HTMLInputElement>('input[name=' + n + ']:checked'); return e ? e.value : ''; };

  // ---- live numbers bar
  const bar = document.createElement('div');
  bar.className = 'livebar'; bar.setAttribute('aria-live', 'polite'); bar.hidden = true;
  bar.innerHTML = '<span class="lt">Your numbers so far</span><span><b id="lv-bmi">-</b><small>BMI</small></span><span><b id="lv-kcal">-</b><small>kcal a day</small></span><span><b id="lv-pro">-</b><small>g protein</small></span>';
  need('.stepno', form).after(bar);
  const live = () => {
    const p = { age: num('#age'), sex: radio('sex'), height: num('#height'), weight: num('#weight'), goal: radio('goal') || 'maintain', activity: radio('activity') || 'light' };
    if (!(p.age >= 18 && p.age <= 90 && p.sex && p.height >= 120 && p.height <= 220 && p.weight >= 30 && p.weight <= 250)) { bar.hidden = true; return; }
    try {
      const t = LB.targets(p);
      need('#lv-bmi').textContent = t.bmi.toFixed(1); need('#lv-kcal').textContent = Math.round(t.kcal).toLocaleString('en-IN'); need('#lv-pro').textContent = String(Math.round(t.protein));
      bar.hidden = false;
    } catch (e) { bar.hidden = true; }
  };

  // ---- stepper labels
  const labels = ['About you', 'Goal', 'Health', 'Foods', 'Plan'];
  qa('.prog i', form).forEach((i, n) => i.setAttribute('data-l', labels[n] || ''));

  // ---- instant checks (green tick when a field is valid)
  const rules: Record<string, (v: string) => boolean> = {
    name: v => v.trim().length >= 2, phone: v => /^[6-9]\d{9}$/.test(v), email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v),
    age: v => +v >= 18 && +v <= 90, height: v => +v >= 120 && +v <= 220, weight: v => +v >= 30 && +v <= 250,
  };
  Object.keys(rules).forEach(id => {
    const el = document.getElementById(id) as HTMLInputElement | null; if (!el) return;
    el.addEventListener('input', () => { if (id === 'phone') el.value = el.value.replace(/\D/g, '').slice(0, 10); el.classList.toggle('ok', rules[id](el.value)); });
    el.addEventListener('blur', () => { const e = q('.err[data-for=' + id + ']'); if (el.value && !rules[id](el.value) && e) { el.classList.add('bad'); } });
  });

  // ---- saved progress (stays in this browser only)
  const ids = ['name', 'phone', 'email', 'age', 'height', 'weight'];
  const save = () => {
    try {
      const d: Record<string, string> = {}; ids.forEach(i => d[i] = (document.getElementById(i) as HTMLInputElement).value);
      ['sex', 'goal', 'activity', 'budget', 'diet', 'region'].forEach(n => d[n] = radio(n));
      localStorage.setItem(KEY, JSON.stringify(d));
      clear.hidden = false;
    } catch (e) { /* storage blocked */ }
  };
  const clear = document.createElement('button');
  clear.type = 'button'; clear.className = 'clearbtn'; clear.textContent = 'Clear my saved answers'; clear.hidden = true;
  need('.nav2', form).after(clear);
  clear.addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ } form.reset(); qa('input.ok').forEach(i => i.classList.remove('ok')); clear.hidden = true; live(); });
  try {
    const d: Record<string, string> | null = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (d) {
      const dd = d; ids.forEach(i => { if (dd[i]) { const el = document.getElementById(i) as HTMLInputElement; el.value = dd[i]; if (rules[i]) el.classList.toggle('ok', rules[i](dd[i])); } });
      ['sex', 'goal', 'activity', 'budget', 'diet', 'region'].forEach(n => { if (dd[n]) { const r = q<HTMLInputElement>('input[name=' + n + '][value="' + dd[n] + '"]'); if (r) r.checked = true; } });
      clear.hidden = false;
    }
  } catch (e) { /* ignore bad draft */ }
  form.addEventListener('input', () => { live(); save(); });
  form.addEventListener('change', () => { live(); save(); });
  live();

  // ---- Enter moves forward instead of submitting
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.target as HTMLInputElement).tagName === 'INPUT' && (e.target as HTMLInputElement).type !== 'checkbox') { e.preventDefault(); need('#next').click(); } });
})();
