/* exemple.js : feuilletage de l'exemple fictif et téléchargement du spécimen. */
(function () {
  'use strict';
  const K = window.K, S = window.SITE, P = window.PPSPS, $ = K.$, h = K.h, D = window.Doc, make = m => P.make(P.EXEMPLE, m);
  const pv = K.preview({ el: $('#livre'), make: () => make(null) }), som = $('#som');
  som.replaceChildren(...pv.doc.outline.filter(o => o.lvl === 1).map(o => h('li', h('button', { type: 'button', onclick: () => { pv.goto(o.page); if (!K.calm) $('#livre svg').animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0)' }], { duration: 480, easing: 'cubic-bezier(.2,.8,.2,1)' }); if (innerWidth < 900) $('#livre').scrollIntoView({ behavior: K.calm ? 'auto' : 'smooth', block: 'start' }); } }, h('span', o.s), h('b', o.page + 1)))));
  addEventListener('keydown', e => { if (e.target.closest('input,select,textarea,dialog') || !/^Arrow(Left|Right)$/.test(e.key)) return; const b = K.$$('#livre .k-pager button')[e.key === 'ArrowLeft' ? 0 : 1]; if (b && !b.disabled) b.click(); });
  $('#spec').addEventListener('click', e => S.occupe(e.currentTarget, async () => { const ok = await K.download(await make('SPÉCIMEN').blob(), 'SPECIMEN-PPSPS-exemple.pdf'); if (ok) K.toast('Spécimen téléchargé'); return ok; }));
})();
