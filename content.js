/**
 * PERSONNALISEZ VOTRE SITE ICI.
 * - Remplacez les huit chemins `asset` par vos images PNG/WebP/SVG.
 * - Éditez name, role, city, email, links et les textes des chapitres.
 * - Changez les couleurs sans toucher à l'animation ni à la navigation.
 * Les textes des chapitres sont des EXEMPLES, pas une biographie réelle.
 */
window.PORTFOLIO_CONFIG = {
  name: 'Céline Jin',
  role: 'Portfolio personnel',
  city: 'Paris',
  words: ['moi', 'j’aime'],
  overline: 'PORTFOLIO · DESIGN PERSONNEL & INFORMATIQUE',
  subtitle: 'M1 DIPAQ · C++ · HIGH-PERFORMANCE COMPUTING',
  email: 'bonjour@exemple.fr',
  linkedin: 'https://www.linkedin.com/',
  introduction: 'Un univers de projets, de curiosités et d’expérimentations. Cliquez sur un objet pour découvrir un chapitre.',
  about: [
    'Ce portfolio est une collection de petites histoires : projets, découvertes et choses qui m’inspirent. Chaque objet représente une facette de mon parcours.',
    'Remplacez ce texte par votre présentation, puis racontez vos huit chapitres dans le fichier content.js.'
  ]
};
window.PORTFOLIO_CHAPTERS = [
  {
    id: 1, label: 'Studio', asset: 'assets/img1.png', readingBackground: '#c4acae', paper: '#f1dadb', accent: '#a82b46', ink: '#612332',
    period: 'CHAPITRE 01', title: 'Mon studio, mes règles',
    premise: 'Une idée, beaucoup de possibilités.', reality: 'Apprendre à donner une forme à ses idées.',
    teaser: 'Un chapitre sur ce que je crée et les intentions qui guident mes projets.',
    story: [
      'Chaque chapitre peut commencer par une idée simple : pourquoi ai-je eu envie de créer quelque chose, et qu’ai-je appris en chemin ?',
      'Racontez ici le contexte de votre projet, les personnes avec qui vous avez travaillé et les choix qui ont compté.',
      'Les plus beaux portfolios parlent aussi des détours, des essais et des surprises, pas seulement du résultat final.'
    ]
  },
  {
    id: 2, label: 'Produit', asset: 'assets/img2.png', readingBackground: '#8faab8', paper: '#dfe5f5', accent: '#425cc3', ink: '#2b3971',
    period: 'CHAPITRE 02', title: 'Fabriquer des expériences',
    premise: 'Imaginer un produit agréable à utiliser.', reality: 'Apprendre à résoudre les détails invisibles.',
    teaser: 'Les systèmes, les idées et les interactions qui font la différence.',
    story: [
      'Décrivez un produit ou une interface qui vous tient à cœur : le problème initial, les contraintes et votre rôle dans la réalisation.',
      'Parlez d’un choix de conception concret. Pourquoi cette solution plutôt qu’une autre ?',
      'Vous pouvez ensuite ajouter des captures d’écran, une courte vidéo ou des liens vers votre projet.'
    ]
  },
  {
    id: 3, label: 'Recherche', asset: 'assets/img3.png', readingBackground: '#cfc0aa', paper: '#f2d8db', accent: '#ab3350', ink: '#67283a',
    period: 'CHAPITRE 03', title: 'Explorer, questionner',
    premise: 'Trouver les bonnes questions.', reality: 'Découvrir que les réponses changent le projet.',
    teaser: 'Une petite histoire sur la curiosité et la recherche.',
    story: [
      'Présentez ici un moment où vous avez dû apprendre quelque chose de nouveau avant de pouvoir avancer.',
      'Expliquez comment vous avez exploré le sujet : lecture, observations, prototypes, tests ou expérimentations.',
      'Terminez par la découverte qui a changé votre regard sur le problème.'
    ]
  },
  {
    id: 4, label: 'Marque', asset: 'assets/img4.png', readingBackground: '#96b0a7', paper: '#d9ece7', accent: '#188c91', ink: '#175a5c',
    period: 'CHAPITRE 04', title: 'Identités & systèmes',
    premise: 'Créer une identité reconnaissable.', reality: 'Faire vivre cette identité dans chaque détail.',
    teaser: 'Des formes, des codes et des idées qui construisent un univers.',
    story: [
      'Une identité visuelle est un système : couleurs, typographies, images, règles et exceptions.',
      'Utilisez ce chapitre pour décrire un univers graphique, une direction artistique ou une bibliothèque de composants.',
      'Ajoutez votre propre travail pour raconter l’histoire derrière les choix visuels.'
    ]
  },
  {
    id: 5, label: 'Enseignement', asset: 'assets/img5.png', readingBackground: '#bd908a', paper: '#faedcb', accent: '#b07c23', ink: '#735322',
    period: 'CHAPITRE 05', title: 'Partager ce que j’apprends',
    premise: 'Apprendre seule.', reality: 'Progresser encore plus en expliquant aux autres.',
    teaser: 'Les rencontres et les idées que l’on transmet.',
    story: [
      'Enseigner, aider ou partager un projet oblige à reformuler ce qui semblait évident.',
      'Racontez une expérience de mentorat, de collaboration, de présentation ou de documentation.',
      'Ce type de chapitre permet de montrer la personne derrière les projets.'
    ]
  },
  {
    id: 6, label: 'Projet personnel', asset: 'assets/img6.png', readingBackground: '#bdc6a9', paper: '#e0e5f5', accent: '#627bc8', ink: '#34446d',
    period: 'CHAPITRE 06', title: 'Un projet fait main',
    premise: 'Créer quelque chose juste pour le plaisir.', reality: 'Découvrir de nouveaux outils en expérimentant.',
    teaser: 'Une place pour les curiosités, les essais et les side projects.',
    story: [
      'Les projets personnels disent souvent quelque chose de différent des projets professionnels.',
      'Décrivez ce que vous avez fabriqué, ce que vous vouliez tester et les problèmes inattendus rencontrés.',
      'Un lien vers un dépôt GitHub, un prototype interactif ou une démo vidéo fonctionnera ici.'
    ]
  },
  {
    id: 7, label: 'Débuts', asset: 'assets/img7.png', readingBackground: '#b3ad93', paper: '#f5dfdf', accent: '#ba5770', ink: '#74364a',
    period: 'CHAPITRE 07', title: 'Là où tout a commencé',
    premise: 'Un premier pas un peu hésitant.', reality: 'De premières expériences qui donnent confiance.',
    teaser: 'Les petits commencements derrière une grande curiosité.',
    story: [
      'Racontez le premier projet, le premier cours ou le premier moment qui vous a donné envie de continuer.',
      'Vous pouvez parler de vos études, de vos inspirations, d’un premier résultat ou d’un échec formateur.',
      'Ce chapitre peut être plus personnel et moins technique que les autres.'
    ]
  },
  {
    id: 8, label: 'Ailleurs', asset: 'assets/img8.png', readingBackground: '#cbc7bd', paper: '#e0e9df', accent: '#5b7b9b', ink: '#324a61',
    period: 'CHAPITRE 08', title: 'Et maintenant ?',
    premise: 'Continuer à apprendre.', reality: 'Ouvrir de nouvelles portes.',
    teaser: 'Une dernière histoire tournée vers la suite.',
    story: [
      'Présentez ce qui vous enthousiasme pour la suite : technologies, collaborations, problèmes à résoudre ou idées à construire.',
      'Parlez de la direction que vous aimeriez donner à vos prochains projets.',
      'Et laissez une invitation à entrer en contact si quelqu’un partage ces centres d’intérêt.'
    ]
  }
];
