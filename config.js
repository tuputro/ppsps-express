/* Réglages du site. Remplir editeur avant l'ouverture, puis : node tools/lancer.mjs https://domaine.fr */
window.CONFIG = {
  id: 'ppsps', marque: 'PPSPS Express', url: '',
  lancement: false,
  editeur: { nom: '', statut: '', siret: '', adresse: '', email: '', telephone: '', directeur: '' },
  hebergeur: { nom: 'GitHub, Inc.', adresse: '88 Colin P Kelly Jr St, San Francisco, CA 94107, États-Unis' },
  offres: [
    { id: 'complet', nom: 'PPSPS d’un chantier', prix: 79, chantiers: 1, description: 'PPSPS complet ou simplifié, avec la fiche secours, l’accueil, l’émargement, les vérifications et le courrier au coordonnateur. Modifiable 12 mois.' },
    { id: 'pack5', nom: 'Pack 5 chantiers', prix: 249, chantiers: 5, description: 'Cinq chantiers à préparer dans les 12 mois, avec tous les documents pour chacun.' }
  ]
};
