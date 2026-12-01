export type Experience = {
  id: string;
  company: string;
  location: string;
  role: string;
  period: string;
  tagline: string;
  summary: string[];
  context: string;
  actions: string[];
  results: string[];
  kpis: { value: string; label: string }[];
};

export const experiences: Experience[] = [
  {
    id: "lesgrappes",
    company: "Les Grappes",
    location: "Full remote (siège Paris / Mâcon)",
    role: "Head of Product",
    period: "2025 — Aujourd'hui",
    tagline: "Marketplace viticole & écosystème SaaS pour vignerons indépendants — B2C, B2B et marketplaces tierces (Vivino, Veepee)",
    summary: [
      "Direction de la migration Magento → Shopify, livrée en janvier 2026",
      "Refonte complète de l'écosystème SaaS vignerons : livrée en temps et en heure, en seulement 6 mois, sur un outil construit depuis 10 ans",
      "Refonte page produit & cohérence sur tous les canaux de vente : +2% de mise au panier sur la page produit",
    ],
    context:
      "Les Grappes est une marketplace viticole B2C et B2B connectant vignerons indépendants et professionnels, adossée à un écosystème SaaS complet pour les vignerons : générateur de sites e-commerce, services vignerons, logistique, site marketplace B2B, et connexions à des marketplaces tierces B2C comme Vivino ou Veepee. En full remote (l'entreprise est basée à Paris et Mâcon), j'ai d'abord dirigé la migration Magento → Shopify, livrée en janvier 2026. J'ai ensuite piloté la refonte complète de cet écosystème SaaS, un outil construit depuis 10 ans : livrée en temps et en heure, en seulement 6 mois, avec l'intégration de l'IA au cœur du projet en cours de route.",
    actions: [
      "Direction de la refonte e-commerce : migration de Magento vers Shopify, de la conception au déploiement (livrée janvier 2026)",
      "Mise en place complète de Shopify B2C & B2B : choix et paramétrage du PSP, configuration boutique, facturation client et fournisseur",
      "Direction de la refonte de l'écosystème SaaS vignerons : générateur de sites e-commerce, services vignerons, logistique, site marketplace B2B",
      "Pilotage des connexions aux marketplaces tierces B2C (Vivino, Veepee)",
      "Refonte de la page produit et travail de cohérence sur l'ensemble des canaux de vente gérés par l'entreprise",
      "Repenser l'expérience utilisateur d'un outil construit en 10 ans : ateliers avec les métiers et les vignerons testeurs, livrée en temps et en heure en seulement 6 mois, avec l'intégration de l'IA en cours de route",
      "Refonte de l'expérience de souscription et d'onboarding grâce à une UX totalement repensée, ramenée à 5 minutes en autonomie — contre un cycle de vente impliquant jusqu'ici 3 équipes différentes",
      "Génération de maquettes via Cursor et déploiement de sites en autonomie — ateliers métiers intégrés au processus de validation",
      "Utilisation de l'IA pour le benchmark concurrentiel, l'idéation, la rédaction de tickets et la création de maquettes avec fort travail UX calqué sur les besoins utilisateurs et business",
      "Construction et priorisation de la roadmap produit trimestrielle",
      "Animation des rituels produit (discovery, refinement, démos)",
      "Coordination étroite avec les équipes commerce, ops, finance et marketing",
    ],
    results: [
      "Migration Magento → Shopify livrée en janvier 2026 : sans cette prise en charge, le site n'aurait pas pu sortir",
      "Paiements B2B migrés et opérationnels sur Shopify — solution pilotée de bout en bout lors de la refonte",
      "+2% de mise au panier sur la page produit grâce à sa refonte et au travail de cohérence mené sur l'ensemble des canaux de vente",
      "Cycle de vente et onboarding ramené de 3 semaines (impliquant 3 équipes différentes) à 5 minutes en autonomie, grâce à une expérience utilisateur totalement repensée",
      "Refonte SaaS d'un outil construit en 10 ans, livrée de façon incroyable dans les temps en seulement 6 mois, avec l'intégration de l'IA en cours de route",
      "Ateliers métiers sur la plateforme SaaS : retours unanimes des équipes internes et des vignerons testeurs sur l'expérience utilisateur",
    ],
    kpis: [
      { value: "Jan. 2026", label: "migration Magento → Shopify livrée" },
      { value: "+2%", label: "mise au panier sur la page produit refondue" },
      { value: "3 sem. → 5 min", label: "cycle de vente & onboarding, grâce à une UX totalement repensée" },
      { value: "6 mois", label: "pour refondre un outil vieux de 10 ans — livrée en temps et en heure, IA intégrée en cours de route" },
    ],
  },
  {
    id: "careside",
    company: "Careside",
    location: "Lyon",
    role: "Lead Product Manager",
    period: "Sept. 2024 — Mai 2025",
    tagline: "Solution d'orchestration du parcours de soin",
    summary: [
      "Management d'une équipe de 3 PO",
      "Discovery & delivery sur ma squad",
      "Garante du produit Maela 'Saas pour les professionnels de santé' & responsable de l'offre C-easy",
    ],
    context:
      "Careside édite Maela, une plateforme de télésuivi patient utilisée par les hôpitaux et cliniques. J'ai pris le lead produit sur l'offre C-easy et accompagné la montée en compétence d'une équipe de 3 PO sur des sujets santé à fort enjeu réglementaire.",
    actions: [
      "Coaching et structuration d'une équipe de 3 Product Owners",
      "Animation de la discovery avec professionnels de santé et patients",
      "Pilotage du delivery : qualité des US, priorisation, démos",
      "Formation des utilisateurs internes et garante de la connaissance produit Maela",
      "Cadrage et lancement de l'offre C-easy de bout en bout",
    ],
    results: [
      "Équipe PO autonome et alignée sur la vision produit",
      "Lancement de C-easy : 3 établissements clients dès l'ouverture, dont un projet à 5M€",
      "~25 personnes formées et embarquées à chaque version (commerce, CS, PO, devs)",
    ],
    kpis: [
      { value: "3", label: "PO managés" },
      { value: "3", label: "établissements clients C-easy au lancement dont 1 projet à 5M€" },
      { value: "80k/an", label: "économisés grâce aux optimisations produit et à l'analyse des pain points" },
      { value: "~25", label: "personnes embarquées à chaque release" },
    ],
  },
  {
    id: "farmitoo",
    company: "Farmitoo",
    location: "Full-remote",
    role: "Lead Product Manager",
    period: "Sept. 2021 — Mai 2023",
    tagline: "Marketplace agricole — redonner du pouvoir d'achat aux agriculteurs",
    summary: [
      "Management d'une équipe de 2 PM",
      "Discovery & delivery, automatisation des flux partenaires",
      "Amélioration continue des process produit",
    ],
    context:
      "Farmitoo est la marketplace de référence des produits agricoles en France. J'ai porté la roadmap produit avec une équipe de 2 PM, en lien étroit avec les partenaires fournisseurs et les développeurs, pour fluidifier la marketplace et maximiser l'impact business.",
    actions: [
      "Discovery : étude de marché, interviews et tests utilisateurs",
      "Delivery : qualité US, priorisation backlog, livrables en production",
      "Automatisation des flux partenaires (catalogue, prix, stocks)",
      "Mise en place data & monitoring : Algolia, GA4, Hotjar",
      "Coordination cross-équipes pour l'étude de besoin et la construction des features"
    ],
    results: [
      "Recherche on-site nettement plus pertinente",
      "Conversion mobile en hausse",
      "Rétention améliorée grâce au programme de fidélité",
    ],
    kpis: [
      { value: "20% → 5%", label: "taux de non-réponse de recherche" },
      { value: "+0,5 pt", label: "conversion mobile" },
      { value: "+5%", label: "user returning en 2 mois" },
      { value: "2", label: "PM managés" },
    ],
  },
  {
    id: "fabernovel",
    company: "Fabernovel",
    location: "Lyon",
    role: "Chef de projet / Product Manager",
    period: "Mai 2019 — Août 2021",
    tagline: "Studio mobile-first — luxe, coworking, événementiel",
    summary: [
      "Accompagnement clients de la conception au déploiement",
      "Discovery, delivery, gestion d'équipe et relation client",
      "Approche MVP à fort impact",
    ],
    context:
      "Fabernovel est un studio spécialisé dans le développement d'applications mobiles. J'ai accompagné des clients du luxe, du coworking et de l'événementiel sur l'ensemble du cycle produit — de l'idéation au run — en pilotant des équipes pluridisciplinaires.",
    actions: [
      "Discovery : recherche utilisateurs, étude de marché, ateliers de conception",
      "Delivery : planning, budget, périmètre, priorisation backlog",
      "Phases Build, Run et QA",
      "Gestion d'équipes de développement de 1 à 6 personnes",
      "Relation client en direct sur des projets de 1 mois à 1 an"
    ],
    results: [
      "4 produits livrés de l'idée au run sur des cycles courts et des périmètres variés",
      "Clients grands comptes accompagnés de la conception au post-lancement sur des projets jusqu'à 1 an",
      "Équipes pluridisciplinaires pilotées en autonomie, de 1 à 6 personnes",
    ],
    kpis: [
      { value: "4", label: "projets produit livrés de bout en bout" },
      { value: "3 secteurs", label: "luxe · coworking · événementiel" },
      { value: "1m – 1an", label: "cycles projet maîtrisés" },
    ],
  },
  {
    id: "hardis",
    company: "Hardis Group",
    location: "Lyon",
    role: "Solution Designer · PO · Scrum Master",
    period: "Oct. 2016 — Avr. 2019",
    tagline: "Missions ESN — luxe, banque, industrie, assurance",
    summary: [
      "Consultante PO sur projets stratégiques",
      "Solution design & cadrage fonctionnel",
      "Scrum master d'une équipe de 6 sur migration bancaire",
    ],
    context:
      "Au sein de Hardis Group, j'ai exercé en tant que consultante produit et agile sur des missions clients grands comptes — deux missions longue durée (dont une migration SI bancaire critique) et plusieurs projets courts. Cette expérience m'a forgé une capacité d'adaptation rapide aux contextes métier complexes et multi-parties-prenantes, tout en maîtrisant simultanément les rôles de Solution Designer, Product Owner et Scrum Master.",
    actions: [
      "Consultante longue durée pour Adecco Médical sur un projet stratégique de gestion de vacataires",
      "Solution Designer & PO sur un site métier de gestion de projet (secteur luxe)",
      "Scrum Master sur une migration SI bancaire critique — équipe de 6",
      "PO sur plusieurs projets mobiles courts (industrie, assurance)",
    ],
    results: [
      "Missions longue durée livrées dans les engagements contractuels sur des périmètres complexes",
      "Montée en maturité agile des équipes accompagnées",
      "Capacité prouvée à changer de contexte métier rapidement et à produire de la valeur dès la prise de poste",
    ],
    kpis: [
      { value: "2", label: "missions longue durée sur des projets complexes (banque, santé)" },
      { value: "4 secteurs", label: "santé · luxe · banque · industrie" },
      { value: "3 rôles", label: "Solution Designer · PO · Scrum Master" },
    ],
  },
  {
    id: "sword",
    company: "Sword",
    location: "St Didier au Mt d'Or",
    role: "Développeur Web",
    period: "Fév. 2015 — Sept. 2016",
    tagline: "SIG, GED & refonte de Vianavigo",
    summary: [
      "Application Web SIG/GED de géo-localisation documentaire",
      "Refonte de l'app Vianavigo (itinéraires transport Paris)",
      "Stack : React, Angular, Java, JS, SQL",
    ],
    context:
      "Premier poste en tant que développeuse web sur des applications métier complexes : un SIG/GED documentaire et la refonte de Vianavigo, le calculateur d'itinéraires transports en commun parisien.",
    actions: [
      "Développement front et back sur applications métier",
      "Refonte fonctionnelle et technique de Vianavigo",
      "Travail en équipe sur des stacks variées",
    ],
    results: [
      "Contribution à la refonte de Vianavigo, calculateur d'itinéraires utilisé par des millions de voyageurs en Île-de-France",
      "Solide culture technique qui nourrit aujourd'hui la qualité de mon dialogue avec les équipes devs",
    ],
    kpis: [
      { value: "millions", label: "d'utilisateurs touchés via Vianavigo" },
      { value: "2", label: "produits complexes livrés" },
      { value: "5 techs", label: "React · Angular · Java · JS · SQL" },
    ],
  },
  {
    id: "kitware",
    company: "Kitware",
    location: "Carrboro, NC — USA",
    role: "Stage développeur C++",
    period: "Juil. 2013 — Juin 2014",
    tagline: "Année de césure · imagerie médicale",
    summary: [
      "Année de césure aux États-Unis",
      "Développement C++ en imagerie médicale",
      "Immersion internationale & culture open source",
    ],
    context:
      "Année de césure aux États-Unis chez Kitware, acteur majeur de l'open source scientifique et de l'imagerie médicale.",
    actions: [
      "Développement C++ sur des outils d'imagerie médicale",
      "Travail en anglais dans une équipe internationale",
    ],
    results: [
      "Anglais professionnel consolidé",
      "Sensibilité forte aux produits techniques exigeants",
    ],
    kpis: [
      { value: "12", label: "mois aux USA" },
      { value: "EN", label: "environnement 100% anglophone" },
    ],
  },
];

export const skillsDescription =
  "10 ans d'expérience produit & tech, de la vision à l'exécution — sur des produits B2B, B2C et marketplace, en startup comme en scale-up. À l'aise aussi bien sur la stratégie que sur le delivery.";

export const skills = [
  "Stratégie & vision produit",
  "Discovery & user research",
  "Roadmap & priorisation",
  "Delivery & specs",
  "Management d'équipes produit",
  "Scrum / Agile",
  "Data-driven (GA4, GTM, Hotjar, Algolia)",
  "B2B · B2C · Marketplace",
  "Gestion des parties prenantes",
  "Refonte de produits complexes",
  "Accessibilité numérique",
];

export const aiUsages = [
  {
    category: "Product Management",
    description:
      "Analyse de données, priorisation, rédaction de specs et aide à la décision — sans remplacer le jugement humain",
    tools: ["Claude", "ChatGPT"],
  },
  {
    category: "Design & Déploiement",
    description:
      "Conception de maquettes et déploiement de sites web en autonomie complète",
    tools: ["Lovable", "Cursor", "Claude Code", "Claude Cowork"],
  },
  {
    category: "E-commerce & Shopify",
    description:
      "Intégration de Shopify dans une marketplace, optimisation des process via l'IA native Shopify",
    tools: ["Shopify AI"],
  },
];

export const featuredSideProject = {
  name: "Livaly",
  year: "2026",
  label: "Projet perso",
  url: "https://livaly.fr",
  tagline: "Qui garde, combien ça coûte, combien on récupère.",
  pitch:
    "Pendant les vacances scolaires, les parents jonglent entre grands-parents, nounou et centre aéré, puis entre les factures, les relevés Pajemploi et un tableur pour s'y retrouver. Livaly réunit les deux : un planning partagé où chaque gardien voit ses créneaux sans créer de compte, et un suivi des dépenses de garde rattaché à chaque créneau. En fin d'année, l'attestation pour le crédit d'impôt de 50 % est prête, sans ressaisie.",
  highlights: [
    {
      title: "Le besoin",
      text: "Savoir à tout moment qui garde, combien chaque garde a coûté et ce qui ouvre droit au crédit d'impôt, sans recouper planning et factures à la main.",
    },
    {
      title: "Le produit",
      text: "Planning et dépenses liés : chaque créneau porte son coût, totaux par gardien et par enfant, export prêt pour la déclaration d'impôts.",
    },
    {
      title: "Construit en solo",
      text: "De la discovery au développement, assisté par l'IA. Modèle freemium : le planning est gratuit, le suivi des dépenses et l'attestation fiscale sont dans l'offre payante.",
    },
  ],
  tags: ["Produit 0 → 1", "Discovery", "Besoin utilisateur", "Suivi des dépenses", "Crédit d'impôt", "Business model", "Next.js · Firebase", "Claude Code"],
};

export const personalProjects = [
  {
    title: "Organisation de deux mariages",
    subtitle: "Mariage civil + grand mariage laïque",
    description:
      "Pilotage complet de deux événements de A à Z : cadrage du projet, gestion du budget, sélection et coordination des prestataires, gestion des invités, roadmap et timeline détaillée, délégation des responsabilités et synchronisation de toutes les parties jusqu'au jour J.",
    tags: ["Gestion de projet", "Budget & prestataires", "Roadmap & timeline", "Délégation", "Coordination multi-parties", "Leadership", "Gestion de la qualité"],
  },
  {
    title: "Maman de 2 enfants",
    subtitle: "La vraie école du product management",
    description:
      "Jongler en permanence avec des agendas, des besoins contradictoires et des imprévus — tout en maintenant le cap et la sérénité. Une formation continue à la priorisation sous contrainte, à l'empathie, à l'anticipation et à la gestion de ressources limitées.",
    tags: ["Priorisation en simultané", "Planification & anticipation", "Adaptabilité", "Empathie & négociation", "Résilience", "Organisation rigoureuse"],
  },
];

export const certifications = ["Scrum Master PSM1", "Product Owner PSPO1"];

export const languages = [
  { name: "Français", level: "Langue maternelle" },
  { name: "Anglais", level: "Professionnel" },
];

export const hobbies = ["Basket", "Ultimate frisbee", "Couture & DIY"];
