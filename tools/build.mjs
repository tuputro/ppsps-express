/* node tools/build.mjs : fabrique toutes les pages .html à la racine. Les images viennent de tools/images.py (à lancer si le document change). */
import { moteur } from './moteur.mjs'; import { accueil } from './pages-accueil.mjs';
import fs from 'node:fs';
const w = moteur();
accueil(w);
for (const f of ['pages-outils', 'pages-guides', 'pages-autres']) if (fs.existsSync(new URL(`./${f}.mjs`, import.meta.url))) (await import(`./${f}.mjs`)).default(w);
console.log('pages construites');
