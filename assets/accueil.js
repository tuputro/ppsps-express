/* accueil.js : la grue compose une vraie page du PPSPS ; l'immeuble monte avec la lecture. */
(function () {
  'use strict';
  const K = window.K, $ = K.$, $$ = K.$$;

  /* ---------- la grue ---------- */
  const scene = $('[data-scene]');
  if (scene && !K.calm) {
    const PIVOT = [236, 400], CAMION = [120, 634], bandes = $$('.bande', scene), vraie = $('.fleche.vraie', scene), ombre = $('.fleche.ombre', scene), chariot = $('.chariot', scene);
    const blocs = bandes.map(e => ({ e, x: 536, y: 96 + (+e.dataset.y + e.dataset.h / 2) / 841.89 * 520 }));
    const polaire = (x, y) => ({ a: Math.atan2(y - PIVOT[1], x - PIVOT[0]), r: Math.hypot(x - PIVOT[0], y - PIVOT[1]) }), doux = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), mix = (a, b, t) => a + (b - a) * t;
    let pos = polaire(blocs[2].x, blocs[2].y), i = 2, t0 = 0, etape = 0, depart = pos, visible = true, raf = 0, ech = 1;
    const mesure = () => { ech = scene.clientWidth / 800; }; mesure(); addEventListener('resize', mesure);
    const ETAPES = [['aller', 1500], ['prendre', 380], ['porter', 1900], ['poser', 520], ['souffler', 260]];
    const grue = () => { const d = pos.a * 180 / Math.PI; vraie.style.transform = ombre.style.transform = `rotate(${d.toFixed(2)}deg)`; chariot.style.transform = `translateX(${(pos.r * ech).toFixed(1)}px)`; };
    const bloc = (b, x, y, k, haut) => { b.e.style.transform = `translate(${((x - b.x) * ech).toFixed(1)}px,${((y - b.y) * ech).toFixed(1)}px) scale(${k.toFixed(3)})`; b.e.style.setProperty('--ox', haut * 18 + 'px'); b.e.style.setProperty('--oy', haut * 22 + 'px'); };
    const cacher = b => { b.e.style.opacity = 0; }, libre = b => { b.e.style.transform = 'none'; b.e.style.opacity = 1; b.e.style.zIndex = 2; b.e.style.setProperty('--ox', 0); b.e.style.setProperty('--oy', 0); };
    blocs.slice(2).forEach(cacher);
    const pas = t => {
      raf = 0; if (!visible) return; if (!t0) t0 = t;
      const b = blocs[i], [nom, duree] = ETAPES[etape], p = Math.min(1, (t - t0) / duree), e = doux(p), cam = polaire(...CAMION);
      if (b) {
        const but = polaire(b.x, b.y);
        if (nom === 'aller') { pos = { a: mix(depart.a, cam.a, e), r: mix(depart.r, cam.r, e) }; }
        if (nom === 'prendre') { pos = cam; b.e.style.opacity = Math.min(1, p * 2); b.e.style.zIndex = 3; bloc(b, CAMION[0], CAMION[1], .17 + .05 * e, e * .5); }
        if (nom === 'porter') { pos = { a: mix(cam.a, but.a, e), r: mix(cam.r, but.r, e) }; bloc(b, PIVOT[0] + Math.cos(pos.a) * pos.r, PIVOT[1] + Math.sin(pos.a) * pos.r, mix(.22, 1.05, e), .5 + .5 * Math.sin(p * Math.PI)); }
        if (nom === 'poser') { pos = but; bloc(b, b.x, b.y, mix(1.05, 1, e), 1 - e); }
        grue();
      }
      if (p >= 1) { t0 = t; if (nom === 'poser') libre(b); etape++; if (etape === ETAPES.length) { etape = 0; depart = pos; i++; if (i === blocs.length) { setTimeout(() => { bandes.forEach((x, n) => { x.style.transition = `opacity .5s ${n * 90}ms`; x.style.opacity = 0; }); setTimeout(() => { bandes.forEach(x => { x.style.transition = ''; }); i = 0; t0 = 0; lancer(); }, 1100); }, 5200); return; } } }
      lancer();
    };
    const lancer = () => { if (!raf && visible && i < blocs.length) raf = requestAnimationFrame(pas); };
    new IntersectionObserver(x => { const v = x[x.length - 1].isIntersecting; if (v && !visible) { visible = true; t0 = 0; lancer(); } else visible = v; }).observe(scene);
    document.addEventListener('visibilitychange', () => { t0 = 0; lancer(); });
    grue(); setTimeout(lancer, 700);
  }

  /* ---------- l'immeuble ---------- */
  const m = $('[data-monte]');
  if (m) {
    const pas = $$('[data-pas]', m), et = $$('[data-etage]', m); let vu = -2;
    const place = n => { if (n === vu) return; vu = n; et.forEach(e => e.classList.toggle('la', +e.dataset.etage <= n || (+e.dataset.etage === pas.length && n === pas.length - 1))); pas.forEach((p, i) => p.classList.toggle('la', i === n)); };
    if (K.calm) { place(pas.length - 1); pas.forEach(p => p.classList.add('la')); }
    else { let tk = 0; const f = () => { tk = 0; const petit = innerWidth < 900, y = innerHeight * (petit ? .74 : .55); let n = -1; pas.forEach((p, i) => { if (p.getBoundingClientRect().top < y - (petit ? 0 : 40)) n = i; }); place(n); }; addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(f); }, { passive: true }); addEventListener('resize', f); f(); }
  }
})();
