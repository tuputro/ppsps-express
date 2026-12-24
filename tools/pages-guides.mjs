import { page, faq, ldFaq, art, texte } from './gabarit.mjs';
import { illu } from './illus.mjs';
const MIN = 'https://travail-emploi.gouv.fr/formation-du-coordonnateur-en-matiere-de-securite-et-de-protection-de-la-sante-sps', ARR = 'https://content.preventionbtp.fr/legal_prevention/xkFnS75iTaJSAdFWZVTYT7', SP = 'https://entreprendre.service-public.gouv.fr/vosdroits/F32295', JOUR = '2026-12-24';
const lien = (u, t) => `<a href="${u}">${t}</a>`;

const G = [
{ f: 'guide-ppsps-obligatoire.html', court: 'PPSPS obligatoire ou non', titre: 'PPSPS obligatoire : quelles entreprises, quels chantiers ?', h1: 'Le PPSPS est-il obligatoire pour mon entreprise ?', desc: 'Le PPSPS est obligatoire pour chaque entreprise, sous-traitants compris, quand le chantier a un plan général de coordination. Les cas, les exceptions, les textes.', im: 'carrefour',
  r: `<p>Oui, si le chantier fait l’objet d’un plan général de coordination (PGC). Chaque entreprise qui y travaille établit alors son PPSPS avant de commencer, même pour deux jours et même en sous-traitance. Sans plan général, il n’y a pas de PPSPS à fournir, sauf pour une très grosse entreprise qui travaille seule.</p>`,
  c: `<h2>Le point de départ : y a-t-il un plan général ?</h2>
<p>La règle tient dans l’article ${art('L4532-9')} du code du travail. Elle ne dépend ni de votre chiffre d’affaires, ni de votre nombre de salariés. Elle dépend du chantier. Ce plan général est rédigé par le coordonnateur SPS, c’est-à-dire la personne que le client a chargée de la sécurité entre les entreprises.</p>
<p>Il est imposé dans deux cas (${art('L4532-8')}) :</p>
<ul><li>le chantier est assez grand pour être déclaré à l’avance : plus de 20 personnes à un moment donné et plus de 30 jours ouvrés, ou plus de 500 hommes-jours au total (${art('R4532-2')}) ;</li><li>le chantier est plus petit, mais comporte des travaux à risques particuliers. Le plan général est alors simplifié, et seules les entreprises concernées par ces risques font un ${lien('guide-ppsps-simplifie.html', 'PPSPS simplifié')}.</li></ul>
<p>Un homme-jour, c’est une personne présente une journée. Dix compagnons pendant trois mois font environ 600 hommes-jours, selon la ${lien(SP, 'méthode donnée par Service-Public')}. On franchit donc le seuil plus vite qu’on ne le croit sur une rénovation d’immeuble.</p>
<h2>Qui est visé depuis la décision de 2025</h2>
<p>Pendant longtemps, on a considéré que seules les entreprises qui construisent devaient un PPSPS. La Cour de cassation a élargi cette lecture le 14 janvier 2025 : l’obligation touche toutes les entreprises dont les travaux concourent à l’opération. Le ministère du Travail a précisé ce que cela veut dire dans un ${lien(MIN, 'questions-réponses de mars 2026')}.</p>
<div class="tab"><table><thead><tr><th scope="col">Vous intervenez pour…</th><th scope="col">PPSPS ?</th></tr></thead><tbody>
<tr><th scope="row">Poser, monter, réparer ou régler une partie de l’ouvrage</th><td>Oui</td></tr>
<tr><th scope="row">Installer ou dépanner une grue, un ascenseur de chantier, une base vie</th><td>Oui</td></tr>
<tr><th scope="row">Mettre en service un équipement avant la réception</th><td>Oui</td></tr>
<tr><th scope="row">Livrer sans mettre en place ni régler</th><td>Non</td></tr>
<tr><th scope="row">Mesurer, implanter, contrôler, visiter</th><td>Non</td></tr>
<tr><th scope="row">Faire un diagnostic ou une étude pendant la conception</th><td>Non</td></tr></tbody></table></div>
<p>Le statut ne change rien : titulaire, sous-traitant ou prestataire de services, c’est l’action technique sur le chantier qui compte.</p>
<h2>Les artisans sans salarié</h2>
<p>Un indépendant est une entreprise. Il entre dans le compte des intervenants (${art('L4532-2')}) et l’article ${art('R4532-64')} cite expressément le travailleur indépendant. Si le chantier a un plan général, il remet donc son PPSPS comme les autres. Son plan sera plus court : pas d’émargement, mais une attention forte au travail isolé.</p>
<h2>Les exceptions admises</h2>
<h3>L’urgence réelle</h3>
<p>Le ministère accepte l’absence de PPSPS quand la poursuite du chantier est impossible ou dangereuse, à cause d’une panne ou d’une menace pour les personnes. Remettre en place un garde-corps arraché entre dans ce cas. Un planning serré, non.</p>
<h3>L’entreprise seule</h3>
<p>Si vous êtes la seule entreprise, le PPSPS n’est dû que pour un chantier de plus d’un an avec plus de 50 personnes pendant plus de 10 jours ouvrés d’affilée (${art('R4532-57')}). Il est alors remis au maître d’ouvrage.</p>
<h3>Le chantier chez un particulier</h3>
<p>Pour son logement, le particulier ne nomme pas de coordonnateur. La coordination revient au maître d’œuvre et à la personne qui dirige le chantier, ou à l’un des entrepreneurs s’il n’y a pas de permis de construire (${art('L4532-7')}). Dans la pratique, on vous demandera rarement un PPSPS.</p>
<h2>Ce que vous devez faire même sans PPSPS</h2>
<p>Ne pas devoir de PPSPS ne dispense pas de prévention. Votre document unique reste obligatoire, les protections aussi. Et si d’autres entreprises sont présentes, demandez les risques du site, les consignes de secours et les règles d’accès avant de venir.</p>`,
  q: [['Le maître d’ouvrage dit que ce n’est pas nécessaire. Que répondre ?', '<p>Demandez-lui par écrit si le chantier a un plan général de coordination. S’il existe, votre PPSPS est dû, quoi qu’en dise votre interlocuteur. S’il n’existe pas, gardez sa réponse dans votre dossier.</p>'], ['Je ne viens que deux jours. Est-ce quand même obligatoire ?', '<p>Oui. L’article L4532-9 vise l’entreprise qui intervient « à un moment quelconque des travaux ». Aucune durée minimale n’est prévue.</p>']], lies: ['guide-ppsps-simplifie.html', 'guide-sous-traitant-ppsps.html', 'outil-quel-document.html'], src: [['L4532-8'], ['L4532-9'], ['R4532-2'], ['R4532-57'], [MIN, 'Ministère du Travail, questions-réponses du 10 mars 2026'], [SP, 'Service-Public Entreprendre, déclaration préalable SPS']] },

{ f: 'guide-ppsps-simplifie.html', court: 'PPSPS simplifié', titre: 'PPSPS simplifié : quand suffit-il et que contient-il ?', h1: 'PPSPS complet ou simplifié : lequel remettre ?', desc: 'Le PPSPS simplifié concerne les chantiers de 3e catégorie avec des travaux à risques particuliers. Différences avec le PPSPS complet, contenu et cas concrets.', im: 'echafaudage',
  r: '<p>Le PPSPS simplifié suffit quand le chantier est en 3e catégorie, que le coordonnateur a rédigé un plan général simplifié et que vos propres travaux présentent un risque particulier. En 1re et 2e catégorie, c’est toujours le PPSPS complet.</p>',
  c: `<h2>Tout part de la catégorie du chantier</h2>
<p>Le code du travail classe les opérations en trois catégories (${art('R4532-1')}). Votre coordonnateur l’indique en tête de son plan général.</p>
<div class="tab"><table><thead><tr><th scope="col">Catégorie</th><th scope="col">Repère</th><th scope="col">Votre document</th></tr></thead><tbody>
<tr><th scope="row">1re</th><td>Plus de 10 000 hommes-jours et plus de 10 entreprises en bâtiment, ou plus de 5 en génie civil (${art('R4532-77')})</td><td>PPSPS complet</td></tr>
<tr><th scope="row">2e</th><td>Plus de 500 hommes-jours, ou plus de 20 personnes et plus de 30 jours ouvrés (${art('R4532-2')})</td><td>PPSPS complet</td></tr>
<tr><th scope="row">3e, avec risques particuliers</th><td>En dessous de ces seuils, avec des travaux de la liste officielle (${art('R4532-52')})</td><td>PPSPS simplifié, pour les seules entreprises concernées</td></tr>
<tr><th scope="row">3e, sans risque particulier</th><td>En dessous de ces seuils</td><td>Aucun PPSPS</td></tr></tbody></table></div>
<h2>Qui doit la version simplifiée</h2>
<p>La différence est importante : sur un chantier simplifié, l’obligation ne pèse pas sur tout le monde. Seule l’entreprise qui exécute des travaux à risques particuliers établit le plan (${art('R4532-75')}).</p>
<p>Prenons la rénovation d’une petite école en trois mois, avec six entreprises. Le couvreur travaille à 7 m : il fait un PPSPS simplifié. Le carreleur, au rez-de-chaussée, n’en doit pas. Il participe quand même à l’inspection commune et applique les consignes du coordonnateur.</p>
<p>La ${lien('guide-travaux-risques-particuliers.html', 'liste des travaux à risques particuliers')} compte treize points. Les plus fréquents pour un artisan sont la chute de plus de 3 m, la tranchée et les produits qui imposent un suivi médical.</p>
<h2>Ce que contient le PPSPS simplifié</h2>
<p>L’article ${art('R4532-76')} renvoie à une partie seulement des règles du PPSPS complet. Il faut y trouver :</p>
<ul><li>le nom et l’adresse de l’entreprise, l’évolution de l’effectif et la personne qui dirige les travaux ;</li><li>l’évaluation des risques particuliers que présentent vos travaux ;</li><li>ce que vos travaux peuvent faire courir aux autres intervenants ;</li><li>les mesures prises pour vos propres salariés ;</li><li>les consignes à observer et à transmettre à l’équipe.</li></ul>
<p>En revanche, le détail de l’hygiène et des locaux, ou l’analyse point par point de tous vos modes opératoires, n’est pas exigé. Rien n’interdit de les ajouter. Une fiche secours, par exemple, sert toujours.</p>
<h2>Ce qui ne change pas</h2>
<p>Simplifié ne veut pas dire facultatif ni bâclé. Les mêmes règles de vie s’appliquent aux deux documents :</p>
<ul><li>le plan est écrit avant le début ou avant la reprise des travaux concernés ;</li><li>il est remis au coordonnateur ;</li><li>un exemplaire part à l’inspection du travail, à la Carsat et à l’OPPBTP, puisque vos travaux comportent des risques particuliers (${art('R4532-70')}) ;</li><li>un exemplaire à jour reste sur le chantier, puis il est conservé cinq ans après la réception (${art('R4532-74')}).</li></ul>
<h2>Et si l’on vous demande un « PPSPS » sans préciser ?</h2>
<p>Demandez au coordonnateur la catégorie de l’opération. S’il ne répond pas à temps, remettez la version complète : elle contient tout ce que demande la version simplifiée, et personne ne vous reprochera d’en avoir trop dit. L’inverse n’est pas vrai.</p>
<p>Dans notre questionnaire, le choix « Je ne sais pas » suit cette logique. Si vous indiquez la 3e catégorie, la version simplifiée est préparée ; dans le doute, c’est la version complète.</p>`,
  q: [['Peut-on passer du simplifié au complet en cours de chantier ?', '<p>Oui, si l’opération change de catégorie. Le coordonnateur met à jour son plan général et vous demande de compléter le vôtre. Gardez vos fichiers : reprendre un plan existant va beaucoup plus vite que le réécrire.</p>'], ['Des travaux à risques apparaissent après le démarrage. Que se passe-t-il ?', `<p>Le coordonnateur rédige un plan général simplifié avant toute poursuite des travaux (${art('R4532-54')}), et l’entreprise concernée établit son PPSPS simplifié avant de continuer.</p>`]], lies: ['guide-travaux-risques-particuliers.html', 'guide-contenu-ppsps.html', 'outil-quel-document.html'], src: [['R4532-1'], ['R4532-52'], ['R4532-75'], ['R4532-76'], ['R4532-77']] },

{ f: 'guide-contenu-ppsps.html', court: 'Contenu du PPSPS', titre: 'Contenu d’un PPSPS : la liste de ce qu’il doit dire', h1: 'Que doit contenir un PPSPS ?', desc: 'Renseignements, secours, hygiène, risques du site, risques pour les autres, modes opératoires, contrôles : le contenu du PPSPS point par point, avec les articles.', im: 'etage',
  r: '<p>Un PPSPS dit qui travaille, comment vous procédez, quels risques vous prenez, quels risques vous faites courir aux autres, et ce que vous faites pour les éviter. Il décrit aussi les secours et les locaux du personnel. Les articles R4532-63 à R4532-67 du code du travail en donnent le contenu exact.</p>',
  c: `<h2>L’identité du chantier et de l’équipe</h2>
<p>C’est la partie la plus courte (${art('R4532-63')}) : votre nom et votre adresse, l’évolution de l’effectif sur place, le nom et la qualité de la personne qui dirige les travaux. Un effectif unique ne suffit pas si vous passez de deux à huit personnes : indiquez le démarrage, la pointe et la fin.</p>
<h2>Trois familles de risques, à ne pas mélanger</h2>
<p>L’article ${art('R4532-64')} demande de les distinguer. C’est le défaut le plus fréquent des plans recopiés, où tout est versé dans un seul tableau.</p>
<ul><li><strong>Ce que les autres et le site vous font courir.</strong> Une grue qui survole votre zone, une ligne électrique, une rue passante, une équipe au-dessus de vous.</li><li><strong>Ce que vous faites courir aux autres.</strong> Une trémie ouverte, de la poussière de silice, une coupure d’électricité, une charge levée.</li><li><strong>Ce que vos salariés risquent en faisant leur propre travail.</strong> La chute, le port de charges, la coupure, les produits.</li></ul>
<h2>Vos modes opératoires</h2>
<p>C’est le cœur du plan (${art('R4532-66')}). Pour chaque phase de travail, décrivez le déroulement réel, puis les risques liés à la méthode, au matériel, aux produits et aux déplacements, et enfin les mesures.</p>
<p>Les mesures collectives passent avant les mesures individuelles. Écrire « port du harnais » alors qu’un garde-corps est possible attirera une remarque. Pour un garde-corps, la règle donne des cotes : entre 1 m et 1,10 m de haut, avec une plinthe de 10 à 15 cm, une main courante et une lisse intermédiaire (${art('R4323-59')}).</p>
<h3>Un exemple de phrase qui sert</h3>
<p>« Les blocs sont livrés au niveau 1 par le chariot télescopique, posés à 2 m au moins de la rive. Les garde-corps sont en place avant la livraison. Le chef d’équipe les contrôle chaque matin. »</p>
<h3>Un exemple de phrase qui ne sert à rien</h3>
<p>« Le personnel respectera les consignes de sécurité en vigueur. » Elle ne dit ni qui, ni quoi, ni quand.</p>
<h2>Le contrôle et la continuité des protections</h2>
<p>Deux points sont souvent oubliés. Le plan doit dire comment les mesures sont contrôlées et comment le matériel est entretenu. Il précise aussi comment une protection collective reste efficace quand il faut l’adapter : qui remplace le garde-corps pendant que l’on passe la palette, et avec quoi.</p>
<h2>Les secours et l’hygiène</h2>
<p>L’article ${art('R4532-67')} demande un vrai détail :</p>
<ul><li>les consignes de premiers secours et le nombre de personnes formées ;</li><li>le matériel médical présent et l’organisation de l’évacuation ;</li><li>les vestiaires, l’eau, les toilettes, les repas, avec l’emplacement et la date de mise en service de chaque installation.</li></ul>
<p>Si le plan général règle déjà les secours, vous pouvez y renvoyer (${art('R4532-68')}). Recopiez au moins l’adresse et le point de rendez-vous : le jour venu, personne n’ira chercher un second classeur. Vous pouvez imprimer une ${lien('outil-fiche-secours.html', 'fiche secours gratuite')}.</p>
<h2>Dire aussi ce qui n’existe pas</h2>
<p>Quand un risque de la liste officielle est absent, le plan le mentionne expressément (${art('R4532-65')}). Une ligne « non concerné » évite une question du coordonnateur. Depuis juin 2025, le plan tient aussi compte des épisodes de chaleur intense lorsqu’ils sont possibles (${art('R4463-8')}).</p>
<h2>La bonne longueur</h2>
<p>Aucun texte n’impose un nombre de pages. Un plan utile se lit en réunion de chantier : quelques lignes par phase, des tableaux courts, les noms et les dates du chantier. Notre ${lien('exemple.html', 'exemple pour un maçon')} montre un plan complet avec ses annexes.</p>`,
  q: [['Peut-on réutiliser le PPSPS d’un autre chantier ?', `<p>Comme base, oui. Tel quel, non : le plan doit être adapté aux conditions propres à l’intervention (${art('R4532-64')}). Changez au minimum les accès, les voisins, les dates, l’effectif, les secours et les phases.</p>`], ['Faut-il joindre les attestations de formation ?', '<p>Le code ne le demande pas dans le plan lui-même. Beaucoup de coordonnateurs les réclament : gardez une copie des habilitations, autorisations de conduite et certificats SST à portée de main.</p>']], lies: ['exemple.html', 'guide-inspection-commune.html', 'guide-travaux-risques-particuliers.html'], src: [['R4532-63'], ['R4532-64'], ['R4532-65'], ['R4532-66'], ['R4532-67'], ['R4463-8']] },

{ f: 'guide-delai-remise-ppsps.html', court: 'Délais et destinataires', titre: 'Quand et à qui remettre le PPSPS : délais et envois', h1: 'Quand et à qui remettre le PPSPS ?', desc: 'Trente jours pour le titulaire, huit jours au moins pour certains sous-traitants, toujours avant les travaux. Destinataires, mise à jour et conservation du PPSPS.', im: 'delai',
  r: '<p>Le PPSPS est remis au coordonnateur SPS avant le début de vos travaux. Vous avez trente jours pour l’établir à partir de la réception du contrat signé. Pour un sous-traitant de second œuvre sans risque particulier, ce délai peut descendre à huit jours.</p>',
  c: `<h2>Le délai du titulaire : trente jours</h2>
<p>Le compteur démarre le jour où vous recevez le contrat signé par le maître d’ouvrage (${art('R4532-56')}). Il ne s’agit ni de la date du devis, ni de l’ordre de service.</p>
<p>Ce délai vous protège : on ne peut pas vous reprocher de ne pas avoir remis le plan le lendemain de la signature. Mais il ne permet pas d’entrer sur le chantier sans plan. L’article ${art('L4532-9')} est clair, le document existe avant le début des travaux. Si vous démarrez dans douze jours, vous avez donc douze jours, pas trente.</p>
<h2>Le délai du sous-traitant : trente ou huit jours</h2>
<p>L’entreprise qui vous confie des travaux doit vous laisser au moins trente jours. Pour le second œuvre d’une opération de bâtiment, ce minimum descend à huit jours, à condition que vos travaux ne figurent pas parmi les travaux à risques particuliers (${art('R4532-62')}).</p>
<div class="tab"><table><thead><tr><th scope="col">Votre situation</th><th scope="col">Délai</th></tr></thead><tbody>
<tr><th scope="row">Titulaire du marché, tous corps d’état</th><td>30 jours</td></tr>
<tr><th scope="row">Sous-traitant en gros œuvre</th><td>30 jours au moins</td></tr>
<tr><th scope="row">Sous-traitant en peinture, sans travail à plus de 3 m</th><td>8 jours au moins</td></tr>
<tr><th scope="row">Sous-traitant en façade, sur échafaudage à 10 m</th><td>30 jours au moins</td></tr></tbody></table></div>
<p>Notre ${lien('outil-delai.html', 'calculateur gratuit')} donne la date exacte à partir de votre contrat.</p>
<h2>L’étape que tout le monde oublie</h2>
<p>L’inspection commune avec le coordonnateur a lieu <strong>avant</strong> la remise du plan (${art('R4532-13')}). C’est logique : vous y recevez des consignes qui doivent figurer dans votre document. Demandez une date dès la signature du contrat. Beaucoup de retards viennent de là, pas de la rédaction. Le guide sur ${lien('guide-inspection-commune.html', 'l’inspection commune')} donne la liste des points à noter.</p>
<h2>À qui envoyer le plan</h2>
<ul><li><strong>Au coordonnateur SPS</strong>, dans tous les cas où il y en a un.</li><li><strong>Au maître d’ouvrage</strong>, si vous êtes la seule entreprise et que le chantier dépasse les seuils (${art('R4532-57')}).</li><li><strong>À l’inspection du travail, au service prévention de la Carsat et à l’OPPBTP</strong>, avant toute intervention, si vous êtes chargé du gros œuvre, du lot principal ou de travaux à risques particuliers (${art('R4532-70')}). En Île-de-France, la Cramif remplace la Carsat.</li></ul>
<p>Les avis du médecin du travail et des représentants du personnel sont joints quand ils ont été donnés. Ils ne sont pas obligatoires : le code dit que ces personnes « peuvent » être consultées (${art('R4532-69')}).</p>
<h2>Papier ou e-mail ?</h2>
<p>Le code ne fixe pas de forme. Un e-mail avec le PDF en pièce jointe convient, à condition de garder la preuve de l’envoi. Demandez un accusé de réception simple : « Bien reçu le PPSPS version 1 ». C’est ce message que l’on vous réclamera en cas de contrôle.</p>
<h2>Après la remise</h2>
<h3>Mettre à jour</h3>
<p>Un exemplaire à jour reste disponible sur le chantier en permanence (${art('R4532-71')}). Si une mesure prévue ne peut pas être appliquée, vous notez sur le plan le moyen aussi efficace qui la remplace et vous prévenez le coordonnateur (${art('R4532-72')}).</p>
<h3>Conserver</h3>
<p>Après les travaux, gardez le plan cinq ans à partir de la réception de l’ouvrage (${art('R4532-74')}). La réception est celle de l’opération entière, pas la fin de votre lot.</p>`,
  q: [['Le coordonnateur peut-il refuser mon PPSPS ?', `<p>Le coordonnateur ne délivre pas d’autorisation, et son intervention ne modifie pas vos responsabilités (${art('L4532-6')}). Il peut en revanche demander des compléments et signaler au maître d’ouvrage un plan absent ou insuffisant. En pratique, répondez à ses remarques par une nouvelle version datée.</p>`], ['Faut-il remettre un plan à chaque changement ?', '<p>Mettez à jour la page concernée, changez le numéro de version et transmettez-la au coordonnateur. Un simple changement d’horaire se règle en réunion ; une nouvelle méthode, un nouvel engin ou un nouveau sous-traitant justifie une nouvelle version.</p>']], lies: ['outil-delai.html', 'guide-inspection-commune.html', 'guide-sous-traitant-ppsps.html'], src: [['R4532-56'], ['R4532-62'], ['R4532-69'], ['R4532-70'], ['R4532-71'], ['R4532-74']] },

{ f: 'guide-sous-traitant-ppsps.html', court: 'Sous-traitants', titre: 'Sous-traitant du BTP : devez-vous votre propre PPSPS ?', h1: 'Sous-traitant : faut-il votre propre PPSPS ?', desc: 'Oui, un sous-traitant remet son propre PPSPS quand le chantier a un plan général. Documents à recevoir, délai minimum, contenu et erreurs à éviter.', im: 'relais',
  r: '<p>Oui. Quand le chantier a un plan général de coordination, chaque sous-traitant établit son propre PPSPS et le remet au coordonnateur. Celui de l’entreprise principale ne vous couvre pas, même si vous travaillez avec son matériel et sous ses ordres.</p>',
  c: `<h2>Ce que dit la règle</h2>
<p>L’article ${art('L4532-9')} vise chaque entreprise « y compris les entreprises sous-traitantes ». Le rang ne compte pas : un sous-traitant de sous-traitant est concerné aussi. Le statut non plus : un artisan sans salarié est une entreprise.</p>
<p>La raison est simple. L’entreprise principale décrit ses méthodes, pas les vôtres. Si elle pose des cloisons et que vous réalisez l’étanchéité à la flamme, son plan ne dit rien de vos bouteilles de gaz, ni des deux heures de surveillance après le dernier point chaud.</p>
<h2>Ce que l’entreprise principale doit vous donner</h2>
<p>Vous n’avez pas à deviner les règles du chantier. L’entreprise qui vous confie les travaux vous remet (${art('R4532-60')}) :</p>
<ul><li>un exemplaire du plan général de coordination ;</li><li>s’il existe, un document qui décrit les mesures d’organisation générale qu’elle a retenues pour sa partie du chantier.</li></ul>
<p>Elle doit aussi vous signaler, dans les documents remis avant le contrat, que le chantier est soumis à un plan général (${art('R4532-42')}). Si vous découvrez l’obligation le matin de votre arrivée, le problème vient de là. Demandez les pièces par e-mail, cela date votre demande.</p>
<h2>Le temps dont vous disposez</h2>
<p>Au moins trente jours à partir de la réception du contrat signé. Au moins huit jours pour le second œuvre d’un bâtiment, sans risque particulier (${art('R4532-62')}). Ces durées sont des minimums : l’entreprise principale peut vous laisser plus, jamais moins. Le ${lien('outil-delai.html', 'calculateur de délai')} vous donne la date.</p>
<h2>Ce qui change dans votre plan</h2>
<p>Vous tenez compte des informations reçues de l’entreprise principale (${art('R4532-61')}). Concrètement, votre plan dit :</p>
<ul><li>de qui vous êtes le sous-traitant et pour quels travaux ;</li><li>quelles installations vous utilisez : base vie commune, échafaudage de l’entreprise principale, grue du chantier ;</li><li>qui a posé les protections collectives et qui les contrôle ;</li><li>comment vous vous organisez avec les équipes présentes au même moment.</li></ul>
<h3>Attention à l’échafaudage des autres</h3>
<p>Utiliser l’échafaudage d’une autre entreprise est courant. Vérifiez qu’il a été réceptionné, faites l’examen quotidien et ne le modifiez pas : seules des personnes formées au montage peuvent le faire (${art('R4323-69')}). Écrivez-le dans votre plan, avec le nom de l’entreprise qui l’a monté.</p>
<h2>À qui le remettre</h2>
<p>Au coordonnateur SPS, directement. Envoyez-en une copie à l’entreprise principale, qui la demandera de toute façon. Si vos travaux comportent des risques particuliers, un exemplaire part aussi à l’inspection du travail, à la Carsat et à l’OPPBTP (${art('R4532-70')}).</p>
<h2>Trois erreurs qui coûtent du temps</h2>
<ul><li><strong>Recopier le plan de l’entreprise principale.</strong> Le coordonnateur l’a déjà lu, il le verra tout de suite.</li><li><strong>Attendre la première réunion.</strong> L’inspection commune doit être faite avant la remise du plan. Demandez-la dès la signature.</li><li><strong>Oublier vos propres sous-traitants.</strong> Si vous confiez une partie du travail, vous devenez à votre tour celui qui transmet les documents.</li></ul>
<h2>Prêt de main-d’œuvre et intérim</h2>
<p>Un intérimaire n’établit pas de PPSPS : il fait partie de votre équipe. Il est compté dans votre effectif, accueilli comme un salarié et signe la feuille d’émargement. Un artisan qui vous facture une prestation est, lui, une entreprise à part entière.</p>`,
  q: [['Mon client me demande le PPSPS avant le contrat. Est-ce normal ?', '<p>Il peut souhaiter un projet pour juger de votre sérieux. Mais le délai légal ne court qu’à partir du contrat signé, et le plan définitif se rédige après l’inspection commune. Remettez une première version en l’indiquant comme projet.</p>'], ['Je travaille avec le matériel de l’entreprise principale. Dois-je l’écrire ?', '<p>Oui. Indiquez quel matériel vous est prêté, qui le vérifie et qui peut l’utiliser. Une nacelle prêtée sans autorisation de conduite engage les deux entreprises.</p>']], lies: ['guide-delai-remise-ppsps.html', 'guide-ppsps-obligatoire.html', 'creer.html'], src: [['L4532-9'], ['R4532-42'], ['R4532-60'], ['R4532-61'], ['R4532-62'], ['R4323-69']] },

{ f: 'guide-ppsps-ou-plan-de-prevention.html', court: 'PPSPS ou plan de prévention', titre: 'PPSPS ou plan de prévention : comment choisir ?', h1: 'PPSPS ou plan de prévention : lequel faut-il ?', desc: 'PPSPS sur un chantier coordonné, plan de prévention dans une entreprise en activité. Les différences, les seuils de 400 heures et les cas limites expliqués.', im: 'zones',
  r: '<p>Le PPSPS sert sur un chantier de bâtiment ou de travaux publics suivi par un coordonnateur SPS. Le plan de prévention sert quand vous intervenez chez une entreprise qui continue de travailler. Les deux ne se cumulent pas pour les mêmes travaux.</p>',
  c: `<h2>La question à se poser</h2>
<p>Regardez le lieu, pas la nature du travail. Refaire une toiture est un chantier si la zone est close et que plusieurs entreprises interviennent. Le même travail au-dessus d’un atelier qui tourne, sans séparation, relève du plan de prévention.</p>
<p>L’article ${art('R4511-3')} trace la limite : les règles du plan de prévention ne s’appliquent ni aux chantiers soumis à la coordination SPS, ni aux autres chantiers clos et indépendants.</p>
<h2>Les différences</h2>
<div class="tab"><table><thead><tr><td></td><th scope="col">PPSPS</th><th scope="col">Plan de prévention</th></tr></thead><tbody>
<tr><th scope="row">Lieu</th><td>Chantier avec plan général de coordination</td><td>Établissement en activité</td></tr>
<tr><th scope="row">Qui l’écrit</th><td>Vous, seul</td><td>Vous et l’entreprise qui vous accueille, ensemble</td></tr>
<tr><th scope="row">Interlocuteur</th><td>Le coordonnateur SPS</td><td>Le chef de l’entreprise utilisatrice</td></tr>
<tr><th scope="row">Sujet principal</th><td>Vos méthodes et la présence d’autres entreprises</td><td>Les interférences entre votre travail et l’activité du site</td></tr>
<tr><th scope="row">Avant de l’écrire</th><td>Inspection commune avec le coordonnateur (${art('R4532-13')})</td><td>Inspection commune des lieux (${art('R4512-2')})</td></tr></tbody></table></div>
<h2>Quand le plan de prévention doit être écrit</h2>
<p>Dès qu’il existe des risques liés à la présence des deux entreprises, un plan de prévention est arrêté avant les travaux (${art('R4512-6')}). Il est obligatoirement écrit dans deux cas (${art('R4512-7')}) :</p>
<ul><li>l’opération représente au moins 400 heures de travail sur douze mois, sous-traitants compris ;</li><li>les travaux figurent dans la liste des travaux dangereux fixée par un arrêté du 19 mars 1993, quelle que soit leur durée. La chute de plus de 3 m en fait partie.</li></ul>
<p>Les 400 heures arrivent vite : trois personnes pendant quatre semaines les dépassent.</p>
<h2>Quatre situations courantes</h2>
<h3>Rénovation d’un magasin fermé pendant les travaux</h3>
<p>Le lieu est vide, plusieurs entreprises se succèdent : c’est un chantier. Un coordonnateur SPS est désigné. Selon la taille et les risques, vous remettez un PPSPS, un PPSPS simplifié ou rien.</p>
<h3>Remplacement de luminaires dans une usine qui produit</h3>
<p>Vous croisez les salariés et les chariots du site : plan de prévention. Il sera écrit, car le travail en hauteur ou près de pièces nues sous tension figure parmi les travaux dangereux.</p>
<h3>Extension d’une école occupée</h3>
<p>Le chantier est clos par une palissade, avec son accès propre. La coordination SPS s’applique. Le coordonnateur prend en compte l’activité de l’école et organise une visite avec son responsable (${art('R4532-14')}). Votre PPSPS décrit les accès, les horaires de livraison et la présence des enfants.</p>
<h3>Dépannage chez un industriel, une matinée</h3>
<p>L’inspection commune et l’analyse des risques restent dues. L’écrit dépend des travaux : un point chaud ou une intervention en hauteur peut suffire à le rendre obligatoire. Demandez aussi le permis de feu.</p>
<h2>En cas de désaccord</h2>
<p>Il arrive que le client réclame « un plan de prévention » pour un vrai chantier, ou l’inverse. Posez deux questions : y a-t-il un coordonnateur SPS, et la zone est-elle close ? Si oui aux deux, c’est le régime du chantier. Le ${lien('outil-quel-document.html', 'test gratuit')} suit ce raisonnement et cite les articles à montrer à votre interlocuteur.</p>
<h2>Ce que ce site fait, et ne fait pas</h2>
<p>PPSPS Express prépare des PPSPS complets ou simplifiés. Il ne produit pas de plan de prévention : ce document se rédige à deux, avec les informations du site qui vous accueille.</p>`,
  q: [['Peut-on avoir besoin des deux sur la même opération ?', '<p>Oui, pour des travaux différents. Vous pouvez remettre un PPSPS pour l’extension close, et signer un plan de prévention pour le raccordement réalisé dans l’atelier resté en service.</p>'], ['Le DTA ou le rapport amiante remplace-t-il l’un de ces documents ?', '<p>Non. C’est une information que l’on doit vous transmettre avant les travaux. Elle alimente votre plan, elle ne le remplace pas.</p>']], lies: ['outil-quel-document.html', 'guide-ppsps-obligatoire.html', 'guide-ppsps-document-unique.html'], src: [['R4511-3'], ['R4512-2'], ['R4512-6'], ['R4512-7'], ['R4532-14']] },

{ f: 'guide-sanctions-ppsps.html', court: 'Absence de PPSPS', titre: 'Absence de PPSPS : amende et conséquences réelles', h1: 'Que risque-t-on sans PPSPS ?', desc: 'Ne pas remettre son PPSPS est puni d’une amende de 9 000 €. Ce que prévoit le code du travail, ce que fait l’inspection, et comment régulariser un retard.', im: 'portail',
  r: '<p>Ne pas remettre un PPSPS obligatoire est un délit, puni d’une amende de 9 000 € au maximum. En cas de récidive, la peine monte à un an de prison et 15 000 €. Dans les faits, la première conséquence est souvent plus simple : on vous refuse l’entrée du chantier.</p>',
  c: `<h2>La sanction prévue par le code</h2>
<p>L’article ${art('L4744-5')} vise précisément l’entrepreneur qui ne remet pas son plan au coordonnateur ou au maître d’ouvrage. Les montants indiqués sont des plafonds : c’est un tribunal qui décide, au vu du dossier. Il peut aussi ordonner l’affichage du jugement.</p>
<div class="tab"><table><thead><tr><th scope="col">Manquement</th><th scope="col">Qui</th><th scope="col">Peine maximale</th></tr></thead><tbody>
<tr><th scope="row">PPSPS non remis</th><td>L’entrepreneur</td><td>9 000 € ; récidive : 1 an de prison et 15 000 € (${art('L4744-5')})</td></tr>
<tr><th scope="row">Pas de coordonnateur, pas de plan général</th><td>Le maître d’ouvrage</td><td>10 000 € ; récidive : 1 an de prison et 15 000 € (${art('L4744-4')})</td></tr>
<tr><th scope="row">Règles de prévention non appliquées par un indépendant</th><td>Le travailleur indépendant</td><td>4 500 € (${art('L4744-6')})</td></tr>
<tr><th scope="row">Règles de sécurité méconnues envers les salariés</th><td>L’employeur ou son délégataire</td><td>10 000 € par salarié concerné (${art('L4741-1')})</td></tr></tbody></table></div>
<h2>Le document compte moins que ce qu’il décrit</h2>
<p>Un PPSPS remis mais non appliqué ne protège personne. Si le plan annonce des garde-corps et qu’il n’y en a pas, l’écart se voit au premier contrôle. L’inspection du travail peut alors faire arrêter immédiatement la partie dangereuse des travaux, notamment en cas de défaut de protection contre les chutes ou de risque d’ensevelissement (${art('L4731-1')}).</p>
<p>C’est pourquoi un plan honnête vaut mieux qu’un plan parfait. N’écrivez que ce que vous ferez vraiment. Si une mesure devient impossible, la loi prévoit de la remplacer par une autre au moins aussi efficace, notée sur le plan (${art('R4532-72')}).</p>
<h2>Ce qui arrive en pratique</h2>
<ul><li><strong>Avant le démarrage.</strong> Le coordonnateur relance, puis prévient le maître d’ouvrage. L’accès au chantier attend le document.</li><li><strong>Pendant les travaux.</strong> Le retard bloque les réunions, parfois le paiement, si votre marché le prévoit. Relisez vos pièces de marché : beaucoup contiennent une pénalité pour document non remis.</li><li><strong>Après un accident.</strong> Le plan est l’une des premières pièces demandées. Son absence ne prouve pas à elle seule une faute, mais elle rend votre organisation très difficile à démontrer.</li></ul>
<h2>Ce que l’inspection peut vous demander sur place</h2>
<p>Un exemplaire à jour du plan est tenu en permanence sur le chantier (${art('R4532-71')}). L’inspection du travail, la Carsat, l’OPPBTP, le médecin du travail et les représentants du personnel peuvent le consulter (${art('R4532-73')}). Gardez-le dans le véhicule ou dans la base vie, avec les émargements et les dernières vérifications du matériel.</p>
<h2>Vous avez commencé sans plan : que faire ?</h2>
<p>Cela arrive, surtout en sous-traitance. Ne fabriquez pas un document antidaté : ce serait bien plus grave que le retard.</p>
<ol><li>Prévenez le coordonnateur et fixez l’inspection commune au plus vite.</li><li>Arrêtez les tâches à risques particuliers jusqu’à la remise du plan.</li><li>Rédigez le PPSPS avec sa vraie date, en décrivant l’état actuel du chantier.</li><li>Envoyez-le, puis faites-le lire et signer par l’équipe.</li></ol>
<h2>Et le document unique ?</h2>
<p>Ce sont deux obligations séparées. Depuis le 27 juin 2026, l’administration peut prononcer une amende allant jusqu’à 4 000 € par salarié concerné lorsque le document unique n’existe pas (${art('L8115-1')} et ${art('L8115-3')}). Un contrôle de chantier porte souvent sur les deux. Voyez ${lien('guide-ppsps-document-unique.html', 'ce qui les distingue')}.</p>`,
  q: [['Le coordonnateur SPS peut-il me mettre une amende ?', '<p>Non. Il alerte et consigne ses observations dans son registre-journal. Seuls un tribunal ou, pour certaines infractions, l’administration peuvent prononcer une amende.</p>'], ['L’assurance peut-elle refuser de payer sans PPSPS ?', '<p>Tout dépend du contrat, et nous ne pouvons pas répondre à la place de votre assureur. Posez-lui la question par écrit avant un chantier important.</p>']], lies: ['guide-delai-remise-ppsps.html', 'guide-ppsps-document-unique.html', 'creer.html'], src: [['L4744-4'], ['L4744-5'], ['L4744-6'], ['L4731-1'], ['R4532-73'], ['L8115-3']] },

{ f: 'guide-inspection-commune.html', court: 'Inspection commune', titre: 'Inspection commune SPS : comment la préparer', h1: 'Inspection commune avec le coordonnateur : comment s’y préparer ?', desc: 'L’inspection commune a lieu avant votre intervention et avant la remise du PPSPS. Ce que le coordonnateur regarde, ce qu’il faut apporter et noter sur place.', im: 'visite',
  r: '<p>L’inspection commune est une visite du chantier avec le coordonnateur SPS, avant votre intervention et avant la remise de votre PPSPS. Venez avec vos phases de travail et vos questions sur les accès, les protections, les secours et les autres équipes. Repartez avec des consignes précises à écrire dans le plan.</p>',
  c: `<h2>Une étape obligatoire, et dans cet ordre</h2>
<p>L’article ${art('R4532-13')} charge le coordonnateur de visiter le chantier avec chaque entreprise avant qu’elle intervienne. Il précise que cette visite est faite avant la remise du plan quand l’entreprise en doit un. Remettre un PPSPS sans avoir vu le site revient donc à mettre la charrue avant les bœufs.</p>
<p>Chaque entreprise est concernée, sous-traitants compris, qu’elle soit présente ou non en même temps que les autres.</p>
<h2>Demander la visite sans attendre</h2>
<p>Envoyez un e-mail le jour où vous recevez le contrat signé. Proposez deux dates, joignez la liste de vos phases et demandez le plan général si vous ne l’avez pas. Notre service ajoute ce courrier au dossier tant que la date de visite n’est pas renseignée.</p>
<h2>Ce qu’il faut apporter</h2>
<ul><li>le plan général de coordination, annoté ;</li><li>la liste de vos phases, avec les dates et l’effectif ;</li><li>la liste de votre matériel : engins, échafaudages, levage ;</li><li>le nom de la personne qui dirigera les travaux. Le mieux est qu’elle vienne ;</li><li>un plan ou un croquis, pour noter les emplacements.</li></ul>
<h2>Les points à régler sur place</h2>
<h3>Accès et stockage</h3>
<p>Par où entrent les camions, à quelles heures, où se fait le déchargement, quel poids le sol supporte. Demandez où passent les piétons.</p>
<h3>Protections collectives</h3>
<p>Qui pose les garde-corps, l’échafaudage, les protections de trémies ? Qui les contrôle ? Que se passe-t-il quand vous devez en déposer un ? C’est la question qui crée le plus de litiges.</p>
<h3>Énergies et réseaux</h3>
<p>Emplacement du coffret électrique, de l’arrivée d’eau, des coupures d’urgence. Réseaux enterrés, lignes aériennes, anciens câbles.</p>
<h3>Base vie et secours</h3>
<p>Vestiaires, toilettes, repas. Accès des pompiers et point de rendez-vous. Nom des secouristes déjà présents. De quoi remplir votre ${lien('outil-fiche-secours.html', 'fiche secours')}.</p>
<h3>Présence des autres entreprises</h3>
<p>Qui travaille au-dessus, en dessous, dans la même pièce, et à quelles dates. Demandez les horaires des levages et les travaux par point chaud.</p>
<h3>Amiante et plomb</h3>
<p>Pour une rénovation, demandez les rapports de repérage. La recherche d’amiante avant travaux incombe au donneur d’ordre (${art('R4412-97')}). Les dossiers techniques amiante sont joints au plan général (${art('R4532-46')}). Sans eux, ne percez pas.</p>
<h2>Noter, puis écrire</h2>
<p>Le coordonnateur consigne la visite. Faites de même : la date, les personnes présentes, trois à cinq consignes. Reportez-les ensuite dans votre plan. Une phrase comme « livraisons interdites de 8 h à 9 h, entrée par la rue du Stade » prouve que votre document parle de ce chantier.</p>
<p>Prenez des photos des accès et des zones dangereuses. Elles servent aussi à expliquer le site à l’équipe le premier jour.</p>
<h2>Si le coordonnateur ne répond pas</h2>
<p>Relancez par écrit, avec le maître d’ouvrage en copie. Le coordonnateur exerce sa mission sous sa responsabilité. Préparez votre plan en attendant et laissez un blanc pour la date de visite. N’entamez pas les travaux : l’inspection est aussi ce qui vous garantit de connaître les dangers du site.</p>`,
  q: [['Peut-on faire l’inspection commune en visioconférence ?', '<p>Le code parle d’une inspection réalisée avec chaque entreprise avant son intervention. Un échange à distance peut préparer la visite, mais il ne montre ni l’état du sol, ni les accès. Demandez à voir le site.</p>'], ['Faut-il une nouvelle visite si je reviens plus tard ?', '<p>Si le chantier a changé, oui, demandez-la. Entre une première et une seconde intervention, les accès, les protections et les entreprises présentes sont souvent différents.</p>']], lies: ['guide-delai-remise-ppsps.html', 'guide-contenu-ppsps.html', 'outil-fiche-secours.html'], src: [['R4532-13'], ['R4532-46'], ['R4412-97'], ['https://www.inrs.fr/metiers/btp/coordination-sps.html', 'INRS, la coordination SPS']] },

{ f: 'guide-ppsps-document-unique.html', court: 'PPSPS et document unique', titre: 'PPSPS et document unique : faut-il les deux ?', h1: 'PPSPS et document unique : quelle différence ?', desc: 'Le document unique couvre toute l’entreprise, le PPSPS un seul chantier. Pourquoi il faut les deux et comment passer de l’un à l’autre.', im: 'mallette',
  r: '<p>Le document unique recense tous les risques de votre entreprise, une fois pour toutes les activités, et se met à jour. Le PPSPS décrit un seul chantier et vos méthodes sur ce chantier. Avec au moins un salarié, il vous faut le premier. Le second s’ajoute quand le chantier l’exige.</p>',
  c: `<h2>Deux documents, deux échelles</h2>
<div class="tab"><table><thead><tr><td></td><th scope="col">Document unique</th><th scope="col">PPSPS</th></tr></thead><tbody>
<tr><th scope="row">Périmètre</th><td>Toute l’entreprise : atelier, dépôt, route, chantiers</td><td>Un chantier, une intervention</td></tr>
<tr><th scope="row">Obligatoire pour</th><td>Tout employeur, dès le premier salarié</td><td>Toute entreprise sur un chantier avec plan général</td></tr>
<tr><th scope="row">Destinataire</th><td>Vos salariés, le médecin du travail, l’inspection</td><td>Le coordonnateur SPS</td></tr>
<tr><th scope="row">Mise à jour</th><td>Au moins une fois par an à partir de 11 salariés, et à chaque changement important</td><td>Pendant tout le chantier</td></tr>
<tr><th scope="row">Conservation</th><td>40 ans, avec les versions précédentes</td><td>5 ans après la réception de l’ouvrage</td></tr></tbody></table></div>
<p>Sources : ${art('L4121-3')}, ${art('R4121-1')}, ${art('R4121-2')} et ${art('R4121-4')} pour le document unique ; ${art('L4532-9')} et ${art('R4532-74')} pour le PPSPS.</p>
<h2>Pourquoi l’un ne remplace pas l’autre</h2>
<p>Votre document unique dit, par exemple, que la pose de cloisons expose au port de charges et que vous utilisez un chariot porte-plaques. Il ne sait pas que, sur le chantier de la rue Haute, l’ascenseur est en panne et que les plaques montent par la façade. Cette information a sa place dans le PPSPS.</p>
<p>À l’inverse, le PPSPS ne parle ni de votre atelier, ni des trajets, ni du bureau. L’inspection du travail peut demander les deux, au même moment.</p>
<h2>Passer de l’un à l’autre</h2>
<p>Un bon document unique fait gagner du temps. Voici une méthode simple :</p>
<ol><li>Listez les phases de travail du chantier, dans l’ordre.</li><li>Pour chacune, reprenez les risques et les mesures déjà évalués dans votre document unique.</li><li>Ajoutez ce qui est propre au site : accès, voisins, autres entreprises, saison.</li><li>Retirez ce qui ne vous concerne pas ici.</li><li>Ajoutez les secours, les locaux et les personnes de ce chantier.</li></ol>
<p>Le retour marche aussi. Si le chantier révèle un risque que vous n’aviez pas vu, ajoutez-le au document unique. La mise à jour est d’ailleurs obligatoire quand une information nouvelle est portée à votre connaissance (${art('R4121-2')}).</p>
<h2>Et pour un artisan seul ?</h2>
<p>Sans salarié, le document unique n’est pas obligatoire : il est lié à la qualité d’employeur. Le PPSPS, lui, reste dû si le chantier a un plan général. Dès l’embauche d’un apprenti ou d’un intérimaire, le document unique devient nécessaire.</p>
<h2>Les sanctions sont séparées</h2>
<p>Ne pas remettre un PPSPS obligatoire expose à une amende de 9 000 € (${art('L4744-5')}). Pour le document unique, l’absence ou le défaut de mise à jour est une contravention de cinquième classe (${art('R4741-1')}). S’y ajoute, depuis le 27 juin 2026, une amende administrative possible quand le document n’existe pas, jusqu’à 4 000 € par salarié concerné (${art('L8115-1')} et ${art('L8115-3')}).</p>
<h2>Par lequel commencer ?</h2>
<p>Si vous n’avez ni l’un ni l’autre et que le chantier démarre dans dix jours, commencez par le PPSPS : c’est lui que l’on vous réclame. Il décrira déjà la plupart de vos situations de travail. Reprenez-les ensuite dans le document unique, avant la fin du chantier. Deux documents cohérents valent mieux que deux documents rédigés à un an d’écart et qui se contredisent.</p>`,
  q: [['Le coordonnateur peut-il exiger mon document unique ?', '<p>Il n’en est pas le destinataire prévu par les textes. Certains le demandent dans les pièces du marché. Vous pouvez en transmettre l’extrait utile aux travaux concernés plutôt que le document entier.</p>'], ['PPSPS Express fait-il aussi le document unique ?', '<p>Non. Ce service se limite au PPSPS et à ses annexes. Il ne remplace pas l’évaluation des risques de votre entreprise.</p>']], lies: ['guide-contenu-ppsps.html', 'guide-sanctions-ppsps.html', 'guide-ppsps-obligatoire.html'], src: [['L4121-3'], ['R4121-1'], ['R4121-2'], ['R4121-4'], ['R4741-1'], ['L8115-1']] },

{ f: 'guide-travaux-risques-particuliers.html', court: 'Travaux à risques particuliers', titre: 'Travaux à risques particuliers : la liste des 13 points', h1: 'Travaux à risques particuliers : la liste, expliquée', desc: 'Chute de plus de 3 m, tranchée, amiante, structure porteuse, levage… Les 13 travaux de l’arrêté du 25 février 2003 et ce qu’ils changent pour votre PPSPS.', im: 'tranchee',
  r: '<p>Un arrêté du 25 février 2003 liste treize sortes de travaux dits à risques particuliers. Si vous en réalisez un seul, un petit chantier peut exiger un PPSPS simplifié, votre délai reste à trente jours et votre plan part aussi à l’inspection du travail.</p>',
  c: `<h2>La liste en mots simples</h2>
<p>Le texte est court mais technique. Voici ce que recouvre chaque point, avec des cas de chantier. La version d’origine est consultable ${lien(ARR, 'sur le site de l’OPPBTP')}.</p>
<div class="tab"><table><thead><tr><th scope="col">Travaux</th><th scope="col">Exemples</th></tr></thead><tbody>
<tr><th scope="row">1. Chute de plus de 3 m, ou ensevelissement</th><td>Toiture, façade, plancher en rive ; tranchée, fouille</td></tr>
<tr><th scope="row">2. Substances ou agents biologiques imposant un suivi médical</th><td>Certaines résines, poussières cancérogènes, zones souillées</td></tr>
<tr><th scope="row">3. Retrait ou confinement d’amiante friable</th><td>Flocages, calorifugeages</td></tr>
<tr><th scope="row">4. Rayonnements ionisants en zone réglementée</th><td>Radiographie de soudures</td></tr>
<tr><th scope="row">5. Pièces nues sous tension, lignes à haute tension proches</th><td>Armoires ouvertes, travaux près d’une ligne HTB</td></tr>
<tr><th scope="row">6. Risque de noyade</th><td>Berge, quai, bassin</td></tr>
<tr><th scope="row">7. Puits, travaux souterrains, reprise en sous-œuvre</th><td>Fondations sous un mur existant</td></tr>
<tr><th scope="row">8. Plongée</th><td>Ouvrages en eau</td></tr>
<tr><th scope="row">9. Milieu hyperbare</th><td>Caissons sous pression</td></tr>
<tr><th scope="row">10. Démolition ou réhabilitation touchant la structure</th><td>Mur porteur, pour un ouvrage de plus de 200 m³</td></tr>
<tr><th scope="row">11. Explosifs</th><td>Terrassement rocheux</td></tr>
<tr><th scope="row">12. Éléments préfabriqués lourds</th><td>Pose ou dépose de panneaux de béton</td></tr>
<tr><th scope="row">13. Levage de plus de 60 tonnes-mètres</th><td>Grue à tour, grosse grue mobile</td></tr></tbody></table></div>
<h2>Les trois mètres : comment compter</h2>
<p>On regarde la hauteur de chute possible, pas celle du poste. Un peintre sur une plateforme à 2 m, devant une trémie ouverte sur l’étage inférieur, risque une chute de 5 m. Il est concerné.</p>
<p>Attention à une idée reçue : en dessous de 3 m, la protection reste obligatoire. Le code du travail ne fixe pas de hauteur minimale pour protéger un poste en hauteur (${art('R4323-58')}). Les 3 m servent ici à classer le chantier, rien d’autre.</p>
<h2>La tranchée : un autre seuil</h2>
<p>Dans une fouille en tranchée, les parois verticales sont blindées ou étayées au-delà de 1,30 m de profondeur, quand la largeur est au plus égale aux deux tiers de la profondeur (${art('R4534-24')}). Exemple : une tranchée de 1,50 m de profondeur et de 0,60 m de large. La protection est posée avant que quelqu’un descende.</p>
<h2>La grue : 60 tonnes-mètres, c’est vite atteint</h2>
<p>Pour connaître cette valeur, multipliez la charge par la distance qui la sépare de l’axe de l’appareil. La ${lien(ARR, 'liste')} regarde ce que la grue est capable de lever, pas la palette du jour. Une grue mobile donnée pour 10 t à 8 m atteint 80 tonnes-mètres : elle compte, même pour monter un petit colis. Le chiffre se lit sur l’abaque de l’appareil. Demandez-le au loueur avant de remettre votre plan.</p>
<h2>Ce que cela change pour vous</h2>
<ul><li><strong>Un PPSPS simplifié</strong> devient obligatoire sur un petit chantier, pour votre entreprise (${art('R4532-75')}).</li><li><strong>Votre délai de sous-traitant</strong> reste à trente jours au moins, même en second œuvre (${art('R4532-62')}).</li><li><strong>Trois envois de plus</strong> : inspection du travail, Carsat et OPPBTP, avant toute intervention (${art('R4532-70')}).</li><li><strong>Une diffusion plus large</strong> : en bâtiment, le coordonnateur communique votre plan aux autres entreprises (${art('R4532-59')}).</li></ul>
<h2>Ce que PPSPS Express couvre dans cette liste</h2>
<p>Le service traite les cas courants : travail en hauteur, tranchées, produits et poussières, armoires électriques hors tension, noyade, préfabriqué. Il ne traite pas l’amiante, les rayonnements, le sous-œuvre, la plongée, l’hyperbare, les murs porteurs, les explosifs ni le levage lourd. Ces travaux demandent une étude ou une certification. Si vous les cochez, le plan l’écrit en toutes lettres et indique le document à obtenir. Pour un appareil de levage, le questionnaire demande sa capacité.</p>
<h2>Et si aucun point ne vous concerne ?</h2>
<p>Dites-le. Sur un chantier avec plan général, le code demande de mentionner l’absence de ces risques dans le plan (${art('R4532-65')}). Le document produit ici contient un tableau des treize points. « Non concerné » n’y figure que si vos réponses le montrent. Si un doute subsiste, le plan écrit « à préciser » et dit quel renseignement manque.</p>`,
  q: [['La silice fait-elle partie de la liste ?', '<p>La liste vise les substances qui imposent un suivi médical. Les travaux exposant à la poussière de silice cristalline alvéolaire sont classés cancérogènes, et les postes exposés aux agents cancérogènes relèvent d’un suivi renforcé (<a class="src" href="https://code.travail.gouv.fr/code-du-travail/r4624-23">R4624-23</a>). Parlez-en à votre service de santé au travail.</p>'], ['Qui décide si mes travaux sont à risques particuliers ?', '<p>Vous évaluez vos propres travaux, le coordonnateur évalue l’opération. En cas de doute, choisissez la réponse la plus protectrice et parlez-en pendant l’inspection commune.</p>']], lies: ['guide-ppsps-simplifie.html', 'guide-contenu-ppsps.html', 'travaux-couverts.html'], src: [[ARR, 'Arrêté du 25 février 2003, liste des travaux à risques particuliers'], ['L4532-8'], ['R4532-59'], ['R4532-65'], ['R4323-58'], ['R4534-24']] }
];
const noms = { 'outil-quel-document.html': 'Test : quel document pour ce chantier ?', 'outil-delai.html': 'Calculer la date limite de remise', 'outil-fiche-secours.html': 'Imprimer une fiche secours', 'exemple.html': 'Feuilleter un PPSPS complet', 'creer.html': 'Créer mon PPSPS', 'travaux-couverts.html': 'Voir les travaux couverts' };
export const GUIDES = G;
export default function () {
  G.forEach(g => page({ f: g.f, titre: g.titre, desc: g.desc, og: 'article', ld: [{ '@context': 'https://schema.org', '@type': 'Article', headline: texte(g.h1), description: g.desc, inLanguage: 'fr', datePublished: JOUR, dateModified: JOUR, author: { '@type': 'Organization', name: 'PPSPS Express' }, publisher: { '@type': 'Organization', name: 'PPSPS Express' } }, ldFaq([[g.h1, g.r], ...g.q])], corps: `
<section class="titre"><div class="large titre-in duo"><div><p class="fil"><a href="guides.html">Guides</a></p><h1 data-split>${g.h1}</h1></div><div class="cadre">${illu[g.im]()}</div></div></section>
<div class="large article"><article class="prose"><div class="reponse">${g.r}</div>${g.c}<h2>Questions fréquentes</h2>${faq(g.q)}
<div class="sources"><h2>Textes et sources</h2><ul>${g.src.map(([a, t]) => `<li>${t ? lien(a, t) : art(a, `Code du travail, article ${a}`)}</li>`).join('')}</ul><p class="maj">Vérifié le 24 décembre 2026. Ce guide donne une information générale, pas un conseil juridique individuel.</p></div></article>
<aside class="cote"><div class="boite"><h2>Votre plan à rédiger ?</h2><p>Les phases de votre métier sont déjà écrites. Vous voyez tout avant de payer ${'<span data-prix="complet">79 €</span>'}.</p><a class="k-btn" href="creer.html">Créer mon PPSPS</a></div><div class="boite"><h2>À lire ensuite</h2><ul>${g.lies.map(l => `<li><a href="${l}">${noms[l] || G.find(x => x.f === l).h1}</a></li>`).join('')}</ul></div></aside></div>` }));
  const ordre = [['Savoir ce que l’on vous demande', ['guide-ppsps-obligatoire.html', 'guide-ppsps-simplifie.html', 'guide-ppsps-ou-plan-de-prevention.html', 'guide-travaux-risques-particuliers.html']], ['Rédiger et remettre', ['guide-contenu-ppsps.html', 'guide-inspection-commune.html', 'guide-delai-remise-ppsps.html', 'guide-sous-traitant-ppsps.html']], ['Se protéger', ['guide-sanctions-ppsps.html', 'guide-ppsps-document-unique.html']]];
  page({ f: 'guides.html', titre: 'Guides PPSPS : obligations, délais, contenu, sanctions', desc: 'Dix guides en français simple pour comprendre le PPSPS : qui le doit, version simplifiée, contenu, délais, sous-traitance, inspection commune. Articles de loi liés.', corps: `
<section class="titre"><div class="large titre-in"><div><h1 data-split>Comprendre le PPSPS sans jargon</h1><p class="chapo">Dix réponses courtes aux questions que se posent les artisans. Chaque chiffre renvoie à son article de loi.</p></div></div></section>
<div class="large pose">${ordre.map(([t, l], i) => `<h2 style="margin-top:${i ? '3.4rem' : 0}">${t}</h2><ul class="dalles">${l.map((f, n) => { const g = G.find(x => x.f === f); return `<li data-reveal="${['left', 'up', 'right', 'scale'][n % 4]}"><a href="${f}"><div class="cadre">${illu[g.im]()}</div><div><h3>${g.h1}</h3><p>${g.desc}</p></div></a></li>`; }).join('')}</ul>`).join('')}</div>` });
}
