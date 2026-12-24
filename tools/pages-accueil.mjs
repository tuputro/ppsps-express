import { page, faq, ldFaq, art } from './gabarit.mjs';
import { illu, immeuble, plan, flecheGrue, contrepoids, mat, gars, C } from './illus.mjs';

export function accueil(w, images) {
  const B = w.BASE, P = w.PPSPS, nb = { metiers: Object.keys(B.metiers).length, phases: Object.keys(B.phases).length };
  /* vraie page du document d'exemple, découpée en blocs posés par la grue */
  const d = P.make(P.EXEMPLE, null); d.finish(); const n = d.pages.findIndex((p, i) => i > 7 && p.ops.some(o => o[0] === 't' && /Élévation de murs/.test(o[3]))), dessin = d.svg(n).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '').replace(/ xml:space="preserve"/g, '');
  const coupes = [0, 112, 291, 418, 527, 841.89]; // hauteurs (points) entre deux blocs de la page
  const bandes = coupes.slice(0, -1).map((y, i) => { const h = coupes[i + 1] - y; return `<div class="bande" data-y="${y}" data-h="${h}" style="top:${(y / 841.89 * 100).toFixed(3)}%;height:${(h / 841.89 * 100).toFixed(3)}%"><svg viewBox="0 ${y} 595.28 ${h}" preserveAspectRatio="none"><use href="#page-ex" width="595.28" height="841.89"/></svg></div>`; }).join('');
  const scene = `<div class="scene" data-scene role="img" aria-label="Chantier vu de haut : une grue prend des blocs sur un camion et compose une vraie page de PPSPS sur l’emprise du bâtiment">
<svg class="def" width="0" height="0" aria-hidden="true"><symbol id="page-ex" viewBox="0 0 595.28 841.89" font-family="Helvetica, Arial, 'Liberation Sans', sans-serif">${dessin}</symbol></svg>
<svg class="fond" viewBox="0 0 800 716" aria-hidden="true">${plan()}</svg>
<div class="emprise" aria-hidden="true">${bandes}</div>
<div class="gars g1" aria-hidden="true"><svg viewBox="-30 -30 60 60">${gars(0, 0, { c: C.or, r: 90 })}</svg></div>
<div class="gars g2" aria-hidden="true"><svg viewBox="-30 -34 60 64">${gars(0, 2, { c: C.bl, bras: 1, r: -20, g: C.or, gb: C.bl })}</svg></div>
<div class="fleche ombre" aria-hidden="true"><svg viewBox="-140 -40 680 80">${flecheGrue('#23272b')}</svg></div>
<div class="fleche vraie" aria-hidden="true"><svg viewBox="-140 -40 680 80">${flecheGrue('#23272b')}${contrepoids()}</svg><div class="chariot"><svg viewBox="-20 -20 40 40"><rect x="-13" y="-15" width="26" height="30" fill="#ff6a13" stroke="#23272b" stroke-width="3"/><circle r="4.500" fill="#23272b"/></svg></div></div>
<svg class="mat" viewBox="-40 -40 80 80" aria-hidden="true">${mat()}</svg>
</div>`.replace('4.500', '4.5');

  const etages = [
    ['Renseignements généraux', 'Le chantier, les intervenants, vos dates, votre effectif, l’inspection commune. Et la liste des travaux à risques particuliers, avec « concerné », « non concerné » ou « à préciser » en face de chacun.', 'R4532-63 et -65'],
    ['Secours et évacuation', 'Les numéros, l’adresse exacte à donner, l’accès des pompiers, le point de rendez-vous, les secouristes et l’hôpital.', 'R4532-67'],
    ['Hygiène et locaux', 'Vestiaires, eau, toilettes, repas : ce qui est prévu, à quel endroit et à partir de quel jour.', 'R4532-67'],
    ['Risques venus du site', 'La rue, la ligne électrique, l’école d’à côté, l’équipe qui travaille au-dessus de vous.', 'R4532-64, 1°'],
    ['Risques pour les autres', 'Ce que vos travaux font courir aux voisins de chantier : poussières, trémie ouverte, charge levée.', 'R4532-64, 2°'],
    ['Modes opératoires', 'Chaque phase de travail, dans l’ordre : étapes, matériel, risques, mesures, et qui contrôle.', 'R4532-64, 3° et -66'],
    ['Protections collectives', 'Qui les pose, qui les contrôle, et ce qui les remplace quand il faut les déplacer.', 'R4532-66, 4°'],
    ['Matériel, formations, produits', 'Les vérifications à faire et leur fréquence, les habilitations, les produits dangereux et leurs précautions.', 'R4532-66, 3°'],
    ['Diffusion et signatures', 'Les destinataires, le suivi des versions et les signatures. Le bouquet est posé, le plan peut partir.', 'R4532-69 à -74']
  ];
  const cles = Object.keys(B.metiers), fiche = (k, i) => { const ph = B.phasesDe(k), m = B.metiers[k], r = new Set(ph.flatMap(p => p.r.map(x => x[0]))), e = new Set(ph.flatMap(p => p.e)); return `<div class="fiche-m" id="m-${k}" role="tabpanel" aria-labelledby="t-${k}"${i ? ' hidden' : ''}><p class="fiche-n"><b>${ph.length}</b> phases rédigées, <b>${r.size}</b> familles de risques, <b>${e.size}</b> matériels à vérifier</p><ul>${ph.map(p => `<li><b>${p.t}</b><span>${p.r.map(x => B.risques[x[0]].n.toLowerCase()).join(', ')}</span></li>`).join('')}</ul><p><a href="travaux-couverts.html#${k}">Lire les mesures prévues pour ce métier</a></p></div>`; };
  const places = [['couverture', 'Le PPSPS', 'Complet ou simplifié, avec sommaire et numéros de page.', -1.6], ['modes', 'Vos modes opératoires', 'Une partie par phase, prête à être discutée avec l’équipe.', 1.2], ['secours', 'La fiche secours', 'Une page à afficher près de l’entrée et dans le fourgon.', -.8], ['accueil', 'L’accueil des arrivants', 'La liste à cocher pour chaque nouveau, intérimaire compris.', 1.8], ['verif', 'Le suivi des vérifications', 'Votre matériel est déjà listé, avec la bonne fréquence.', -1.2], ['courrier', 'Les courriers', 'Au coordonnateur, et aux organismes quand la loi le demande.', .9], ['terrain', 'Les fiches de terrain', 'Une page par phase, en gros caractères, à garder au poste.', -1.9], ['emargement', 'L’émargement', 'La feuille que chaque salarié signe avant de commencer.', 1.1]];
  const questions = [
    ['Le coordonnateur SPS acceptera-t-il ce document ?', '<p>Le plan suit l’ordre et le contenu demandés par le code du travail. Une grille en page 3 indique où trouver chaque point. Le coordonnateur garde le droit de demander une précision : vous corrigez et vous retéléchargez, autant de fois que nécessaire pendant 12 mois.</p>'],
    ['Combien de temps faut-il ?', '<p>Comptez une dizaine de minutes si vous avez sous la main le nom du coordonnateur, les dates et l’adresse du chantier. Vos réponses restent enregistrées sur votre appareil : vous pouvez vous arrêter et reprendre.</p>'],
    ['Que se passe-t-il si mes travaux ne sont pas dans la liste ?', '<p>Vous ajoutez votre propre phase : déroulement, risques, mesures. Elle prend la même forme que les autres dans le document. Vous pouvez aussi renommer une phase, retirer une étape ou ajouter une mesure propre au chantier.</p>'],
    ['Mes informations sont-elles envoyées quelque part ?', '<p>Non. Le questionnaire et le PDF sont fabriqués dans votre navigateur. Rien n’est envoyé à un serveur, sauf ce que vous tapez dans la recherche d’entreprise, transmis à l’annuaire public de l’État. Il n’y a pas de compte à créer.</p>'],
    ['Et si je ne suis pas satisfait ?', '<p>Vous avez 30 jours après l’achat pour demander le remboursement, sans justification. Le détail figure dans les <a href="cgv.html">conditions de vente</a>.</p>']
  ];
  page({
    f: 'index.html', titre: 'PPSPS en ligne pour artisans du bâtiment, 79 € par chantier', desc: `Créez le PPSPS de votre chantier : ${nb.phases} phases de travaux déjà rédigées pour ${nb.metiers} métiers, aperçu complet gratuit, PDF prêt à remettre au coordonnateur SPS.`, cls: 'p-accueil', js: ['assets/accueil.js'],
    ld: [{ '@context': 'https://schema.org', '@type': 'Service', name: 'PPSPS Express', serviceType: 'Aide à la rédaction du plan particulier de sécurité et de protection de la santé', areaServed: 'FR', description: 'Questionnaire en ligne qui compose un PPSPS complet ou simplifié pour un chantier de bâtiment.', offers: [{ '@type': 'Offer', name: 'PPSPS d’un chantier', price: '79', priceCurrency: 'EUR' }, { '@type': 'Offer', name: 'Pack 5 chantiers', price: '249', priceCurrency: 'EUR' }] }, ldFaq(questions)],
    corps: `
<section class="heros">
<div class="heros-in">
<div class="heros-t">
<h1 data-split>Le PPSPS de votre chantier, prêt à remettre</h1>
<p class="chapo">Répondez à quelques questions sur vos travaux. Le plan se monte sous vos yeux, avec les risques et les gestes de votre métier. Vous relisez, vous signez, vous l’envoyez au coordonnateur.</p>
<p class="actions"><a class="k-btn sombre" href="creer.html">Créer mon PPSPS</a><a class="lien-f" href="exemple.html">Feuilleter un exemple</a></p>
<p class="prix-l"><b><span data-prix="complet">79 €</span> par chantier</b>, payé une seule fois. Vous voyez tout le document avant de payer.</p>
</div>
${scene}
</div>
</section>

<section class="pose qui">
<div class="large deux">
<div>
<h2 data-reveal="left">On vous réclame un PPSPS. Est-ce bien le bon document ?</h2>
<p>Le PPSPS est demandé à <strong>chaque entreprise, sous-traitants compris</strong>, sur les chantiers où un plan général de coordination existe (${art('L4532-9', 'article L4532-9')}). Le <a href="https://travail-emploi.gouv.fr/formation-du-coordonnateur-en-matiere-de-securite-et-de-protection-de-la-sante-sps">ministère du Travail</a> a précisé en mars 2026 que cela vaut aussi pour la maintenance et les essais réalisés pendant le chantier.</p>
<p>Sur un petit chantier avec des travaux à risques particuliers, une version simplifiée suffit. Dans une usine en activité, c’est souvent un plan de prévention qu’il faut, pas un PPSPS.</p>
<p class="actions"><a class="k-btn" href="outil-quel-document.html">Faire le test en 1 minute</a><a class="lien-f" href="guide-ppsps-obligatoire.html">Lire la règle</a></p>
</div>
<div class="cadre" data-reveal="clip">${illu.carrefour()}</div>
</div>
</section>

<section class="monte" data-monte aria-labelledby="monte-t">
<div class="large monte-in">
<div class="monte-vue"><div class="monte-fixe">${immeuble()}</div></div>
<div class="monte-txt">
<h2 id="monte-t">Neuf étages, neuf parties : voilà ce que contient le plan</h2>
<ol>${etages.map(([t, x, a], i) => `<li data-pas="${i}"><h3>${t}</h3><p>${x}</p><p class="ref">Code du travail, article ${a}</p></li>`).join('')}</ol>
</div>
</div>
</section>

<section class="metiers">
<div class="large">
<h2 data-reveal="up">Vos travaux sont déjà rédigés</h2>
<p class="intro">${nb.phases} phases de chantier pour ${nb.metiers} métiers. Vous cochez celles que vous réalisez, vous les mettez dans l’ordre, vous adaptez ce qui change.</p>
<div class="metiers-in">
<div class="choix-m" role="tablist" aria-label="Métiers">${cles.map((k, i) => `<button type="button" role="tab" id="t-${k}" aria-controls="m-${k}" aria-selected="${!i}"${i ? ' tabindex="-1"' : ''}>${B.metiers[k].q}</button>`).join('')}</div>
<div class="fiches-m">${cles.map(fiche).join('')}</div>
</div>
</div>
</section>

<section class="parking">
<div class="large">
<h2 data-reveal="right">Ce que vous téléchargez</h2>
<p class="intro">Un PDF net, à imprimer ou à envoyer par e-mail, et des fiches prêtes pour le terrain. Voici de vraies pages, tirées de l’exemple fictif.</p>
<ul class="places">${places.map(([im, t, x, r], i) => `<li data-reveal="${['scale', 'up'][i % 2]}" style="--d:${i % 4 * 80}ms"><img src="assets/img/${im}.webp" width="420" height="594" alt="" fetchpriority="low" style="--r:${r}deg"><h3>${t}</h3><p>${x}</p></li>`).join('')}</ul>
<p class="actions"><a class="k-btn" href="exemple.html">Voir les ${d.pages.length} pages de l’exemple</a></p>
</div>
</section>

<section class="pose interdit">
<div class="large">
<div class="zone">
<div class="ruban" aria-hidden="true"></div>
<div class="zone-in deux">
<div><h2>Ce que ce service ne couvre pas</h2><p>Certains travaux demandent une étude, une certification ou un document à part. Le questionnaire les repère, le plan l’écrit clairement, et nous ne faisons pas semblant de les traiter.</p><p>Dans ces cas, le PPSPS reste utile pour le reste de vos travaux. Il ne remplace ni l’étude, ni le document unique de votre entreprise.</p></div>
<ul class="non">${Object.values(P.HORS).map(h => `<li>${h.n}</li>`).join('')}</ul>
</div>
<div class="ruban bas" aria-hidden="true"></div>
</div>
</div>
</section>

<section class="pose compar">
<div class="large">
<h2 data-reveal="left">Trois façons d’obtenir un PPSPS</h2>
<p class="intro">Un outil gratuit existe. S’il vous convient, prenez-le.</p>
<div class="scroll" tabindex="0" role="region" aria-label="Comparaison des solutions"><table>
<thead><tr><td></td><th scope="col"><a href="https://www.preventionbtp.fr/outils-en-ligne/ppsps">Outil de l’OPPBTP</a></th><th scope="col" class="nous">PPSPS Express</th><th scope="col">Rédaction par un consultant</th></tr></thead>
<tbody>
<tr><th scope="row">Prix</th><td data-l="Outil de l’OPPBTP">Gratuit</td><td data-l="PPSPS Express" class="nous">79 € par chantier</td><td data-l="Consultant">Sur devis</td></tr>
<tr><th scope="row">Qui écrit les mesures</th><td data-l="Outil de l’OPPBTP">Vous, guidé étape par étape, avec un pré-remplissage à partir du plan général</td><td data-l="PPSPS Express" class="nous">Déjà rédigées par métier et par phase, vous adaptez</td><td data-l="Consultant">Le consultant, après visite ou échange</td></tr>
<tr><th scope="row">Vos données</th><td data-l="Outil de l’OPPBTP">Enregistrées dans votre espace en ligne</td><td data-l="PPSPS Express" class="nous">Gardées sur votre appareil, sans compte</td><td data-l="Consultant">Transmises au consultant</td></tr>
<tr><th scope="row">Pièces jointes</th><td data-l="Outil de l’OPPBTP">Le PPSPS, à partager avec vos collègues</td><td data-l="PPSPS Express" class="nous">PPSPS, fiche secours, accueil, émargement, vérifications, courriers, fiches de terrain</td><td data-l="Consultant">Selon le devis</td></tr>
<tr><th scope="row">Le bon choix si</th><td data-l="Outil de l’OPPBTP">Vous avez du temps et voulez l’avis d’un expert de l’OPPBTP</td><td data-l="PPSPS Express" class="nous">Vos travaux sont courants et le délai est court</td><td data-l="Consultant">Le chantier sort de l’ordinaire</td></tr>
</tbody></table></div>
</div>
</section>

<section class="prix" id="prix">
<div class="large">
<h2 data-reveal="up">Un prix par chantier, sans abonnement</h2>
<div class="panneaux">
<article class="panneau" data-reveal="scale"><h3>Un chantier</h3><p class="montant" data-prix="complet">79 €</p><dl><div><dt>Contenu</dt><dd>PPSPS complet ou simplifié, annexes et fiches de terrain</dd></div><div><dt>Modifications</dt><dd>12 mois, autant de versions que nécessaire</dd></div><div><dt>Remboursement</dt><dd>30 jours, sans justification</dd></div></dl><a class="k-btn" href="creer.html">Créer mon PPSPS</a></article>
<article class="panneau" data-reveal="scale" style="--d:120ms"><h3>Cinq chantiers</h3><p class="montant" data-prix="pack5">249 €</p><dl><div><dt>Revient à</dt><dd>49,80 € le chantier</dd></div><div><dt>Pratique</dt><dd>Dupliquez un chantier : l’entreprise, l’équipe et les phases sont reprises</dd></div><div><dt>Durée</dt><dd>5 chantiers à préparer dans les 12 mois</dd></div></dl><a class="k-btn ghost" href="creer.html">Commencer le premier</a></article>
</div>
<p class="note">Paiement par carte, facture envoyée par e-mail. L’aperçu est complet et gratuit : vous ne payez que pour télécharger la version sans filigrane.</p>
</div>
</section>

<section class="pose">
<div class="large etroit">
<h2 data-reveal="left">Vos questions avant de commencer</h2>
${faq(questions)}
<p class="actions"><a class="lien-f" href="aide.html">Toutes les questions</a></p>
</div>
</section>

<section class="fin">
<div class="large fin-in"><h2>Votre plan peut être prêt aujourd’hui.</h2><p class="actions"><a class="k-btn sombre" href="creer.html">Créer mon PPSPS</a></p></div>
</section>`
  });
}
