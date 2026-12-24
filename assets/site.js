/* site.js : comportements communs. Dossiers de chantier, droits par chantier, accordéons, menu. */
(function () {
  'use strict';
  const K = window.K, $ = K.$, $$ = K.$$, ls = K.ls, C = window.CONFIG, S = window.SITE = {};

  /* ---------- dossiers : un chantier = un dossier ; le dossier ouvert vit sous la clé « ppsps » ---------- */
  const LISTE = 'ppsps:dossiers', USAGE = 'ppsps:usage';
  S.neuf = () => 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  S.dossiers = () => ls.get(LISTE) || {};
  S.nom = d => ((d.ch || {}).nom || '').trim() || 'Chantier sans nom';
  S.court = (d, n = 60) => { const t = [...S.nom(d)]; return t.length > n ? t.slice(0, n - 1).join('').trim() + '…' : t.join(''); };
  S.ranger = d => { if (!d || !d.id) return; const all = S.dossiers(); all[d.id] = { maj: Date.now(), data: d }; ls.set(LISTE, all); };
  S.jeter = id => { const all = S.dossiers(); delete all[id]; ls.set(LISTE, all); };

  /* ---------- droits : 1 achat « complet » = 1 chantier, 1 « pack5 » = 5 chantiers ---------- */
  const valides = () => (ls.get('acces:' + C.id) || []).filter(a => a.expire > Date.now());
  const places = a => ((C.offres || []).find(o => o.id === a.offre) || {}).chantiers || 1;
  const usage = () => ls.get(USAGE) || {};
  S.courant = () => (ls.get('ppsps') || {}).id;
  S.droit = id => valides().find(a => (usage()[a.id] || []).includes(id)) || null;
  S.libre = () => valides().find(a => (usage()[a.id] || []).length < places(a)) || null;
  S.reste = () => valides().reduce((n, a) => n + Math.max(0, places(a) - (usage()[a.id] || []).length), 0);
  S.attribuer = id => { if (S.droit(id)) return true; const a = S.libre(); if (!a) return false; const u = usage(); u[a.id] = (u[a.id] || []).concat(id); ls.set(USAGE, u); return true; };
  /* le kit demande « ce client a-t-il payé ? » : ici, la réponse dépend du chantier ouvert */
  K.access = () => S.droit(S.courant());

  /* ---------- accordéons : ouverture et fermeture animées, sans rien cacher si le script manque ---------- */
  S.accordeons = (r = document) => $$('.faq details', r).forEach(d => { if (d._a) return; d._a = 1; const s = $('summary', d), c = $('.faq-r', d); let en = null;
    s.addEventListener('click', e => { if (K.calm || !c.animate) return; e.preventDefault(); const ouvrir = !d.open || (en && en.sens === 0); if (en) en.anim.cancel(); if (ouvrir) d.open = true; const h = c.scrollHeight, a = c.animate(ouvrir ? [{ height: 0, opacity: 0 }, { height: h + 'px', opacity: 1 }] : [{ height: h + 'px', opacity: 1 }, { height: 0, opacity: 0 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.2,1)' }); en = { sens: ouvrir ? 1 : 0, anim: a }; a.onfinish = () => { if (!ouvrir) d.open = false; en = null; }; }); });

  /* bouton : état de chargement puis de réussite */
  S.occupe = async (b, f) => { if (b._o) return; b._o = 1; b.classList.add('charge'); b.setAttribute('aria-busy', 'true'); try { await new Promise(r => setTimeout(r, 60)); const ok = await f(); b.classList.remove('charge'); if (ok !== false) { b.classList.add('fait'); setTimeout(() => b.classList.remove('fait'), 1800); } } finally { b.classList.remove('charge'); b.removeAttribute('aria-busy'); b._o = 0; } };

  /* espaces insécables devant la ponctuation double, dans les textes écrits par les scripts */
  S.typo = el => { const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) { const v = n.nodeValue, x = v.replace(/ ([;?!:»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\d) (€|pages|mois|jours|volts|t\.m|m³|m(?![a-zà-ÿ]))/g, '$1\u00a0$2'); if (x !== v) n.nodeValue = x; } };

  /* onglets accessibles (flèches du clavier) */
  S.onglets = liste => { if (!liste) return; const t = $$('[role=tab]', liste), go = (b, foc) => { t.forEach(x => { const on = x === b, p = document.getElementById(x.getAttribute('aria-controls')); x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; if (p) { const avant = p.hidden; p.hidden = !on; if (on && avant && !K.calm) $$('li', p).slice(0, 12).forEach((l, i) => l.animate([{ opacity: 0, transform: 'translateY(-14px)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: i * 38, easing: 'cubic-bezier(.3,1.2,.5,1)', fill: 'backwards' })); } }); if (foc) b.focus(); };
    t.forEach((b, i) => { b.addEventListener('click', () => go(b)); b.addEventListener('keydown', e => { const k = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (k) { e.preventDefault(); go(t[(i + k + t.length) % t.length], true); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); go(t[e.key === 'Home' ? 0 : t.length - 1], true); } }); }); };

  const prep = () => { new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.nodeName === 'DIALOG') S.typo(n); }))).observe(document.body, { childList: true }); S.accordeons(); S.onglets($('.choix-m')); const b = $('[data-menu]'), h = $('[data-header]'); if (b && h) new MutationObserver(() => h.classList.toggle('k-ouvert', b.getAttribute('aria-expanded') === 'true')).observe(b, { attributes: true, attributeFilter: ['aria-expanded'] }); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', prep) : prep();
})();
