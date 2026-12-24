/* Gabarit commun : en-tête, pied de page, balises. Chemins toujours relatifs. */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
export const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
export const logo = `<svg class="logo-s" viewBox="0 0 44 44" aria-hidden="true"><rect x="2" y="2" width="40" height="40" fill="#ff6a13"/><path d="M12 34V11h11a7 7 0 0 1 0 14H12" fill="none" stroke="#23272b" stroke-width="6"/><path d="M4 11H40M34 11v9" stroke="#23272b" stroke-width="3"/><rect x="29.5" y="20" width="9" height="7" fill="#fff" stroke="#23272b" stroke-width="2"/></svg>`;
const menu = [['exemple.html', 'Exemple'], ['travaux-couverts.html', 'Travaux couverts'], ['outils.html', 'Outils gratuits'], ['guides.html', 'Guides'], ['aide.html', 'Aide']];
export const VERSION = '1';
/* espaces insécables à la française, dans le texte visible seulement */
const N = '\u00a0';
const typo = h => { let dans = 0; return h.split(/(<[^>]*>)/).map(x => { if (x[0] === '<') { if (/^<(script|style|symbol|title)\b/i.test(x)) dans++; if (/^<\/(script|style|symbol|title)/i.test(x)) dans--; return x; } return dans ? x : x.replace(/« /g, '«' + N).replace(/ »/g, N + '»').replace(/ ([;?!])/g, N + '$1').replace(/ :/g, N + ':').replace(/(\d) (€|%|m\b|cm|kg|mm|jours|mois|heures|V\b|litres|ans|salariés|personnes|hommes|m²|pages)/g, '$1' + N + '$2').replace(/(\d) (\d{3})(?!\d)/g, '$1' + N + '$2').replace(/(?<![\wÀ-ÿ-])(e-mail|sous-œuvre|tonnes-mètres|[LR]\d{4}(?:-\d+)+)(?![\wÀ-ÿ-])/g, '<span class="nw">$1</span>').replace(/([A-Za-zÀ-ÿ]+-(?:t-)?(?:ils?|elles?|on|je|vous|ce|nous))(?![\wÀ-ÿ-])/g, '<span class="nw">$1</span>'); }).join(''); };
/* titres animés mot à mot : le découpage du kit perd les espaces insécables, on garde donc ces mots ensemble */
const titres = h => h.replace(/(<h[12][^>]*data-split[^>]*>)([\s\S]*?)(<\/h[12]>)/g, (m, a, t, z) => a + t.split(/(<[^>]*>)/).map(x => (x[0] === '<' ? x : x.replace(/[^\s]+(?:\u00a0[^\s]+)+/g, '<span class="nw">$&</span>'))).join('') + z);
export function page(o) {
  const js = ['config.js', ...(o.pdf ? ['kit/pdf.js'] : []), 'kit/kit.js', ...(o.base ? ['assets/data-risques.js', 'assets/data-metiers.js'] : []), ...(o.doc ? ['assets/doc.js'] : []), 'assets/site.js', ...(o.js || [])];
  const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(o.titre)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#ff6a13">
<meta property="og:type" content="${o.og || 'website'}">
<meta property="og:locale" content="fr_FR">
<meta property="og:site_name" content="PPSPS Express">
<meta property="og:title" content="${esc(o.titre)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:image" content="og.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/fonts/fonts.css">
<link rel="stylesheet" href="kit/kit.css">
<link rel="stylesheet" href="assets/site.css">
${(o.ld || []).map(j => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body class="${o.cls || ''}">
<a class="saut" href="#contenu">Aller au contenu</a>
<header class="tete" data-header>
<div class="tete-in">
<a class="logo" href="index.html" aria-label="PPSPS Express, accueil">${logo}<span>PPSPS Express</span></a>
<button class="burger" type="button" data-menu aria-expanded="false" aria-controls="menu"><span class="b-ouvre">Menu</span><span class="b-ferme">Fermer</span></button>
<nav id="menu" class="menu" data-nav aria-label="Menu principal">${menu.map(([h, t]) => `<a href="${h}">${t}</a>`).join('')}<a class="k-btn petit" href="creer.html">Créer mon PPSPS</a></nav>
</div>
</header>
<main id="contenu">
${o.corps}
</main>
<footer class="pied">
<div class="pied-in">
<div class="pied-m"><a class="logo" href="index.html" aria-label="PPSPS Express, accueil">${logo}<span>PPSPS Express</span></a><p>Service privé d’aide à la rédaction. Il n’est lié ni à l’État, ni à l’OPPBTP, ni à l’Assurance maladie. L’entreprise relit, adapte et signe son plan.</p></div>
<nav aria-label="Le service"><h2>Le service</h2><a href="creer.html">Créer mon PPSPS</a><a href="exemple.html">Exemple complet</a><a href="travaux-couverts.html">Travaux couverts</a><a href="retrouver.html">Retrouver mon document</a><a href="aide.html">Aide</a></nav>
<nav aria-label="Outils gratuits"><h2>Outils gratuits</h2><a href="outil-quel-document.html">Quel document pour ce chantier ?</a><a href="outil-delai.html">Date limite de remise</a><a href="outil-fiche-secours.html">Fiche secours à afficher</a></nav>
<nav aria-label="Guides"><h2>Guides</h2><a href="guide-ppsps-obligatoire.html">PPSPS obligatoire ou non</a><a href="guide-ppsps-simplifie.html">PPSPS simplifié</a><a href="guide-contenu-ppsps.html">Contenu du PPSPS</a><a href="guides.html">Tous les guides</a></nav>
<nav aria-label="Informations légales"><h2>Informations</h2><a href="mentions-legales.html">Mentions légales</a><a href="cgv.html">Conditions de vente</a><a href="confidentialite.html">Confidentialité</a></nav>
</div>
</footer>
${js.map(s => `<script src="${s}"></script>`).join('\n')}
</body>
</html>
`;
  fs.writeFileSync(path.join(R, o.f), titres(typo(html)).replace(/<div class="tab">/g, '<div class="tab" tabindex="0" role="region" aria-label="Tableau">').replace(/[ \t]+\n/g, '\n').replace(/\n{2,}/g, '\n'));
  return o;
}
export const faq = (qs, id = 'faq') => `<div class="faq" id="${id}">${qs.map(([q, r]) => `<details><summary><span>${q}</span><i aria-hidden="true"></i></summary><div class="faq-r">${r.replace(/<a (?![^>]*aria-label)([^>]*)>([^<]*)<\/a>/g, '<a $1 aria-label="$2">$2</a>')}</div></details>`).join('')}</div>`;
const nu = h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
export const ldFaq = qs => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qs.map(([q, r]) => ({ '@type': 'Question', name: nu(q), acceptedAnswer: { '@type': 'Answer', text: nu(r) } })) });
export const texte = nu;
/* liens vers les textes officiels */
export const art = (a, t) => `<a class="src" href="https://code.travail.gouv.fr/code-du-travail/${a.toLowerCase()}"${t && t.length > 14 ? '' : ` aria-label="Code du travail, ${t && !/^[LR]\d/.test(t) ? t : 'article ' + (t || a)}"`}>${t || a}</a>`;
