# PPSPS Express

Site statique : un artisan ou une petite entreprise du bâtiment répond à un questionnaire, voit son PPSPS (complet ou simplifié) se composer, paie une fois et télécharge un PDF. Rien n’est envoyé à un serveur, il n’y a pas de compte.

## Lancer en local
`python3 -m http.server 8000` à la racine, puis http://localhost:8000/

## Organisation
- `config.js` : marque, prix, éditeur. Les prix sont répétés dans `functions/_lib/offres.js` (les deux fichiers doivent rester identiques).
- `assets/data-risques.js`, `assets/data-metiers.js` : base de contenu (métiers, phases, risques, matériels, formations, produits).
- `assets/doc.js` : fabrication du document (`PPSPS.make`), des fiches de terrain (`PPSPS.terrain`) et de la fiche secours (`PPSPS.ficheSeule`).
- `assets/creer.js` : questionnaire, phases, dossiers de chantier, achat. `assets/outils.js` : outils gratuits. `assets/site.js` : comportements communs et droits par chantier.
- `kit/` : briques communes (PDF, questionnaire, paiement). `functions/` : paiement Stripe sur Cloudflare Pages.
- `tools/build.mjs` : fabrique les pages HTML à partir de `tools/pages-*.mjs`. Lancer `node tools/build.mjs` après chaque modification de texte. Si le document change : `node tools/build.mjs && python3 tools/images.py`.

## Avant l’ouverture
1. Remplir `editeur` dans `config.js` (nom, statut, SIRET, adresse, e-mail, téléphone, directeur) et vérifier l’hébergeur.
2. Publier sur Cloudflare Pages et ajouter le secret `STRIPE_SECRET_KEY`.
3. Faire relire les CGV et recontrôler les articles de loi cités (dernière vérification : 24 décembre 2026).
4. `node tools/lancer.mjs https://domaine.fr` : retire le noindex, crée le sitemap et active le paiement. À lancer en dernier, car `tools/build.mjs` remet le noindex.
5. Faire un achat test puis un remboursement test.
