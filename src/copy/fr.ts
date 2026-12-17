import type { Copy } from "./en";

/**
 * French UI copy. Typed against the English object: every key is required.
 * Links to English-only pages (agencies, founders, service pages, resume)
 * say so, e.g. "(EN)".
 */
export const fr: Copy = {
  skip: "Aller au contenu",
  langSwitch: { label: "EN", aria: "English version" },
  home: "Accueil",

  // Header and footer pass these through localizePath(), so keep EN base paths.
  nav: [
    { label: "Projets", href: "/projects/" },
    { label: "Services", href: "/services/" },
    { label: "Agences", href: "/agencies/" },
    { label: "À propos", href: "/about/" },
    { label: "CV", href: "/resume/" },
    { label: "Contact", href: "/contact/" },
  ],
  header: {
    book: "Réserver un appel",
    bookShort: "Rendez-vous",
    menu: "Menu",
    close: "Fermer",
    navLabel: "Principale",
    message: "Envoyer un message",
  },
  contactHref: "/fr/contact/",
  resumeHref: "/resume/",

  meta: {
    home: {
      title: "Ingénieur full-stack senior Laravel et Next.js",
      description:
        "Ingénieur full-stack senior et lead technique (Laravel, Next.js, Node.js) : reprise d'applications, renfort d'agences, SaaS et checkouts, depuis le Maroc.",
    },
    services: {
      title: "Services de développement Laravel et Next.js",
      description:
        "Développement Laravel et Next.js, reprise d'applications, maintenance, audits de checkout et de performance, et lead technique à temps partiel.",
    },
    about: {
      title: "À propos : ingénieur full-stack senior et lead technique",
      description:
        "Hassan Tahrioui, ingénieur full-stack senior et lead technique au Maroc : 9+ ans de logiciels commerciaux, à la tête du développement de marques e-commerce européennes.",
    },
    contact: {
      title: "Contact : parler d'un projet ou réserver un appel",
      description:
        "Parlez-moi de votre projet, du backlog de votre agence ou d'un poste senior : message, appel de 30 minutes, e-mail, WhatsApp ou LinkedIn.",
    },
    projects: {
      title: "Projets et études de cas",
      description:
        "Études de cas avec contexte, rôle, architecture et compromis : une billetterie multi-marques que je dirige, Tracefox (SaaS construit seul) et OpenMatch.",
    },
  },

  /* ── Accueil ──────────────────────────────────────────────── */
  hero: {
    h1: "Ingénieur full-stack senior pour les logiciels dont votre activité dépend.",
    lead: "Je reprends des applications Laravel, Next.js et Node.js existantes, j'apporte une capacité senior aux équipes d'agence, je corrige les problèmes de checkout et de paiement, et je prends les décisions techniques.",
    sub: "Depuis 2021, je dirige le développement des quatre marques de billetterie et de voyages du groupe VisitFootball, avec des équipes néerlandaises et européennes. Je construis aussi mes propres produits, dont Tracefox.",
    ctaPrimary: "Parler d'un projet",
    ctaSecondary: "Voir mes projets",
    facts: ["Basé au Maroc", "À distance, partout", "Horaires européens", "Consultant indépendant"],
    shots: {
      visitfootball: { label: "VisitFootball", sub: "Lead developer depuis 2021" },
      tracefox: { label: "Tracefox", sub: "Fondateur, construit seul" },
    },
    router: {
      label: "Par où commencer",
      items: [
        { label: "Je dirige une agence", href: "/agencies/" },
        { label: "Je fonde un SaaS", href: "/for-founders/" },
        { label: "Mon app Laravel a besoin d'aide", href: "/laravel-rescue/" },
        { label: "Je recrute", href: "/resume/" },
      ],
    },
  },

  proof: {
    heading: "Plateformes que je dirige ou que j'ai construites",
    groups: [
      {
        label: "Groupe VisitFootball : je dirige le développement",
        names: ["VisitFootball", "Voetbaltrips", "Voetbaltickets.nl", "TrustedSeats"],
        href: "/projects/visitfootball/",
      },
      { label: "Mon propre SaaS, construit seul", names: ["Tracefox"], href: "/projects/tracefox/" },
    ],
    stats: [
      { value: "9+ ans", label: "à construire des logiciels web commerciaux" },
      { value: "4 marques", label: "dans le groupe dont je dirige le développement" },
      { value: "Depuis 2021", label: "avec des équipes néerlandaises et européennes" },
      { value: "100 %", label: "de Job Success Score sur Upwork" },
    ],
  },

  help: {
    eyebrow: "Services",
    heading: "Là où je peux aider",
    sub: "La plupart de mes missions commencent par un problème précis. Voici ceux pour lesquels on fait le plus souvent appel à moi.",
    all: "Tous les services",
    items: [
      {
        icon: "lifebuoy",
        title: "Applications existantes",
        body: "Reprendre des applications Laravel, Next.js et Node.js existantes : comprendre ce qui est là, corriger ce qui est cassé et livrer de nouvelles fonctionnalités sans casser le reste.",
        signals: ["Le développeur précédent est parti", "Les mêmes bugs reviennent", "Personne ne veut toucher au code"],
        links: [
          { label: "Reprise Laravel (EN)", href: "/laravel-rescue/" },
          { label: "Maintenance (EN)", href: "/website-maintenance/" },
        ],
      },
      {
        icon: "users",
        title: "Renfort pour les agences",
        body: "Une capacité de développement senior pour les agences face aux échéances clients, à un backlog qui grossit ou à des intégrations que l'équipe n'a jamais faites. En marque blanche si besoin.",
        signals: ["Trop de projets, pas assez de développeurs", "Une intégration client complexe", "La maintenance mange le temps des seniors"],
        links: [{ label: "Travailler avec les agences (EN)", href: "/agencies/" }],
      },
      {
        icon: "rocket",
        title: "Développement SaaS",
        body: "Architecture, abonnements, tableaux de bord, intégrations, déploiement et amélioration continue après le lancement. J'ai construit et j'exploite le mien.",
        links: [{ label: "Pour les fondateurs SaaS (EN)", href: "/for-founders/" }],
      },
      {
        icon: "cart",
        title: "E-commerce et paiements",
        body: "Parcours de checkout, prestataires de paiement, webhooks, workflows de commande, et l'enquête quand des transactions disparaissent.",
        links: [{ label: "Audit de checkout (EN)", href: "/checkout-audit/" }],
      },
      {
        icon: "server",
        title: "Problèmes en production",
        body: "Pages lentes, problèmes de base de données, déploiements qui échouent, workers bloqués. Je trouve la cause, je corrige et je réduis le risque que ça recommence.",
        links: [{ label: "Performance Next.js (EN)", href: "/nextjs-performance/" }],
      },
      {
        icon: "compass",
        title: "Lead technique",
        body: "Revues d'architecture, planification technique, revue de code, processus de release et coordination des développeurs.",
        links: [{ label: "Lead technique à temps partiel (EN)", href: "/fractional-technical-lead/" }],
      },
    ],
  },

  work: {
    eyebrow: "Projets choisis",
    heading: "Des produits que j'ai dirigés et construits",
    sub: "Une plateforme d'équipe que je dirige, un SaaS construit seul et un produit développé pour un employeur. Chaque étude de cas présente le problème, mon rôle et les compromis.",
    problem: "Le problème",
    delivered: "Ce que j'ai fait",
    outcome: "Résultat",
    all: "Tous les projets",
  },

  agencies: {
    eyebrow: "Pour les agences web",
    heading: "Besoin d'un développeur senior de plus dans votre équipe ?",
    body: "J'accompagne des agences qui ont besoin d'un renfort expérimenté pour leurs projets clients, leurs applications existantes et la maintenance. Je m'intègre à votre façon de travailler, je communique avec votre équipe et je prends la responsabilité de la livraison.",
    points: [
      "Collaboration en marque blanche, sous le nom de votre agence",
      "Une capacité continue, réservée chaque mois",
      "Maintenance de bases de code clients existantes",
      "Recouvrement complet avec les horaires européens",
      "Flexible : d'un ticket à un partenariat sur la durée",
      "Contact direct avec le développeur qui fait le travail",
    ],
    cta: "Partenariats agences (EN)",
    secondary: "Démarrer la conversation",
  },

  engagements: {
    eyebrow: "Collaboration",
    heading: "Comment travailler ensemble",
    sub: "Quatre façons de commencer, selon votre besoin. Chaque collaboration démarre par une courte conversation.",
    bestFor: "Idéal pour",
    pricingNote:
      "Les projets et les audits sont chiffrés au forfait une fois le périmètre clair. Le travail continu est facturé chaque mois pour la capacité réservée.",
  },

  reviews: {
    eyebrow: "Retours clients",
    heading: "Ce qu'en disent les clients",
    subBefore: "Avis (en anglais) de missions freelance sur",
    subLink: "Upwork",
    subAfter: ", où j'affiche un Job Success Score de 100 %.",
    verified: "Avis vérifié sur Upwork",
  },

  aboutPreview: {
    eyebrow: "À propos",
    heading: "Quelques mots sur moi",
    paragraphs: [
      "Je suis un développeur full-stack devenu lead technique. J'ai commencé par des sites e-commerce, un ERP et des sites clients, surtout en Laravel et Vue. Depuis 2021, je dirige le développement d'un groupe de marques de billetterie et de voyages football, à distance, avec des collègues néerlandais et européens du produit, des opérations, du design et du SEO.",
      "J'aime prendre les choses en charge de bout en bout : le choix d'architecture, le code, la release, et la question de savoir pourquoi la production est lente aujourd'hui. C'est aussi pour ça que je construis mes propres produits. Tracefox, un SaaS de test de checkout, est à moi de la première ligne de code à la page de facturation.",
    ],
    cta: "En savoir plus",
    resume: "Voir le CV (EN)",
  },

  cta: {
    heading: "Un projet qui a besoin d'un renfort expérimenté ?",
    sub: "Dites-moi sur quoi vous travaillez, ce qui bloque et où vous avez besoin d'aide. Je vous donnerai un avis honnête sur ce que je peux apporter.",
    book: "Réserver un appel de 30 min",
    message: "Envoyer un message",
    orEmail: "Ou écrivez-moi à",
  },

  readCaseStudy: "Lire l'étude de cas",
  visit: "Visiter",
  stage: {
    live: "En ligne",
    "in-development": "En développement",
    prototype: "Prototype",
    offline: "Plus en ligne",
  },

  footer: {
    blurb: "Ingénieur full-stack senior et lead technique. Je construis, reprends et dirige des applications web pour des agences, des fondateurs et des équipes produit.",
    services: "Services",
    explore: "Explorer",
    contact: "Contact",
    book: "Réserver un appel",
    whatsapp: "WhatsApp",
    rights: "Tous droits réservés.",
    privacy: "Politique de confidentialité",
    cookies: "Paramètres cookies",
    location: "Maroc · À distance, avec des équipes européennes",
    insights: "Articles",
  },

  consent: {
    text: "J'utilise Google Analytics pour savoir quelles pages sont utiles. Il dépose des cookies, donc il ne se charge que si vous l'acceptez.",
    accept: "Accepter la mesure",
    decline: "Non merci",
    privacy: "Confidentialité",
    label: "Consentement à la mesure d'audience",
  },

  form: {
    name: "Nom",
    namePh: "Votre nom",
    email: "E-mail",
    emailPh: "vous@entreprise.com",
    company: "Entreprise",
    companyPh: "Nom de l'entreprise ou de l'agence",
    engagement: "Sur quoi puis-je aider ?",
    engagementPh: "Choisir",
    budget: "Budget estimé",
    budgetPh: "Choisir une fourchette",
    start: "Démarrage souhaité",
    startPh: "Choisir",
    message: "Message",
    messagePh: "Sur quoi travaillez-vous, et où avez-vous besoin d'aide ? Les liens vers le site ou le dépôt sont les bienvenus.",
    optional: "facultatif",
    send: "Envoyer le message",
    sending: "Envoi en cours…",
    privacyHtml: `Vos coordonnées servent uniquement à vous répondre. Voir la <a href="/fr/privacy/" class="link-quiet">politique de confidentialité</a>.`,
    errors: {
      summary: "Merci de vérifier les champs signalés.",
      nameRequired: "Indiquez votre nom.",
      emailRequired: "Indiquez votre adresse e-mail.",
      emailInvalid: "Cette adresse e-mail semble incorrecte. Merci de la vérifier.",
      messageRequired: "Dites-m'en un peu plus sur votre besoin.",
      messageShort: "Pouvez-vous ajouter un peu de détail ? Deux ou trois phrases suffisent.",
      tooFast: "C'était rapide. Relisez votre message, puis cliquez à nouveau sur Envoyer.",
      duplicate: "Vous avez déjà envoyé ce message. Je vous réponds par e-mail.",
      rateLimited: "Vous avez envoyé plusieurs messages en peu de temps. Patientez quelques minutes, ou écrivez-moi directement à",
      server: "Votre message n'a pas pu être envoyé. Réessayez, ou écrivez-moi directement à",
      network: "Le service de formulaire est injoignable. Vérifiez votre connexion et réessayez, ou écrivez-moi directement à",
    },
    okTitle: "Merci, votre message est bien parti.",
    okBody: "Je lis chaque message moi-même et je réponds par e-mail. Si c'est urgent, vous pouvez aussi réserver un appel dès maintenant.",
  },

  /* ── Services ─────────────────────────────────────────────── */
  servicesPage: {
    eyebrow: "Services",
    h1: "De l'ingénierie senior pour des produits qui doivent fonctionner",
    intro:
      "J'accompagne des agences, des fondateurs SaaS et des éditeurs dont l'application Laravel ou Next.js est devenue assez importante pour que chaque erreur coûte cher. Vous avez un seul ingénieur senior qui tranche sur l'architecture, écrit le code et en répond en production.",
    groupsHeading: "Services",
    audiencesHeading: "Des pages écrites pour vous",
    audiences: [
      {
        href: "/agencies/",
        title: "Agences web",
        body: "Une capacité senior en plus pour les projets clients, les applications existantes et la maintenance, en marque blanche si besoin.",
      },
      {
        href: "/for-founders/",
        title: "Fondateurs SaaS",
        body: "Un partenaire technique pour votre MVP, la facturation, l'infrastructure et les décisions, en commençant par un audit.",
      },
    ],
    view: "Voir le service",
    process: {
      heading: "Ce qui se passe après votre prise de contact",
      steps: [
        {
          title: "Appel de découverte",
          body: "30 minutes sur ce que vous construisez, ce qui ne fonctionne pas et vos contraintes. Si je ne suis pas la bonne personne, je vous le dis.",
        },
        {
          title: "Proposition écrite",
          body: "Périmètre, approche, risques et coût par écrit, pour que vous puissiez comparer et partager avec votre équipe.",
        },
        {
          title: "Un travail transparent",
          body: "Des points d'avancement réguliers, le code dans vos dépôts et l'infrastructure sur vos comptes dès le premier jour.",
        },
        {
          title: "Passation ou suivi",
          body: "Documentation et passation propre à la fin, ou un forfait mensuel si vous souhaitez que je reste impliqué.",
        },
      ],
    },
    pricing: {
      heading: "Comment je fixe les prix",
      body: "Chaque mission est chiffrée selon son périmètre. Les audits et les projets bien définis ont un prix fixe avant de commencer. Le travail continu est un forfait mensuel pour une capacité réservée. Les développements plus importants sont estimés après un appel de cadrage, et vous recevez l'estimation par écrit.",
    },
    ctaHeading: "Vous ne savez pas quel service choisir ?",
    ctaSub: "Décrivez la situation en quelques phrases. Je vous dirai ce que je ferais en premier, même si la réponse est que vous n'avez pas besoin de moi.",
  },

  /* ── Contact ──────────────────────────────────────────────── */
  contactPage: {
    eyebrow: "Contact",
    h1: "Parlez-moi de votre projet",
    intro:
      "Quelques phrases suffisent : ce que vous construisez ou maintenez, ce qui bloque, et quand vous aimeriez commencer. Je lis chaque message moi-même et je réponds par e-mail.",
    formHeading: "Envoyer un message",
    bookTitle: "Vous préférez en parler ?",
    bookBody: "Choisissez un créneau pour un appel vidéo de 30 minutes. Aucune préparation nécessaire.",
    book: "Réserver un appel de 30 min",
    direct: "Contact direct",
    copy: "Copier",
    copied: "Copié",
    copyLabel: "Copier l'adresse e-mail",
    whatsapp: "WhatsApp",
    linkedin: "LinkedIn",
    availability: "Disponibilité",
    timezone: "Maroc (UTC+1) : horaires européens ; mes après-midi recoupent les matinées de la côte Est américaine.",
    nextHeading: "La suite",
    next: [
      "Je réponds par e-mail, avec des questions ou une prochaine étape.",
      "Si c'est pertinent, nous faisons un court appel.",
      "Vous recevez une proposition ou une estimation écrite avant tout travail.",
    ],
  },

  faq: {
    heading: "Questions fréquentes",
    items: [
      {
        q: "Quel type de mission acceptez-vous ?",
        a: "Le travail sur des applications Laravel, Next.js et Node.js existantes, le renfort d'agences, le développement SaaS, les problèmes de checkout et de paiement, et le lead technique à temps partiel. En cas de doute, décrivez la situation : je vous dirai honnêtement si je suis la bonne personne.",
      },
      {
        q: "Êtes-vous ouvert à un poste à temps plein ?",
        a: "Oui, pour le bon poste sur le long terme dans une équipe remote-first. Mon CV et mes études de cas donnent l'aperçu le plus rapide. Écrivez-moi ou réservez un appel pour en parler.",
      },
      {
        q: "Travaillez-vous dans mon fuseau horaire ?",
        a: "Je suis au Maroc (UTC+1), ce qui correspond aux horaires d'Europe centrale : la même heure qu'Amsterdam ou Berlin en hiver, une heure de moins en été. Mes après-midi recoupent les matinées de la côte Est américaine.",
      },
      {
        q: "Comment fixez-vous vos prix ?",
        a: "Par mission. Les audits et les projets bien définis sont chiffrés au forfait une fois le périmètre clair ; le travail continu est facturé chaque mois pour une capacité réservée.",
      },
      {
        q: "Pouvez-vous reprendre un code existant ?",
        a: "Oui. Une grande partie de mon travail consiste à stabiliser et faire évoluer des applications démarrées par d'autres, y compris le débogage en production.",
      },
      {
        q: "À qui appartient le code ?",
        a: "À vous. Le code, les dépôts, les serveurs et les comptes sont créés à votre nom ou vous sont transférés, avec la documentation.",
      },
      {
        q: "Signez-vous des NDA ?",
        a: "Oui, je signe volontiers votre NDA avant d'entrer dans les détails.",
      },
    ],
  },

  /* ── À propos ─────────────────────────────────────────────── */
  aboutPage: {
    eyebrow: "À propos",
    h1: "Ingénieur dans le code, lead technique, créateur de produits.",
    intro:
      "Je suis Hassan Tahrioui, ingénieur full-stack senior et lead technique basé au Maroc. Depuis plus de 9 ans, je construis des logiciels web commerciaux. Aujourd'hui, je dirige le développement d'un groupe de marques de billetterie et de voyages football, et j'exploite mon propre SaaS.",
    sections: [
      {
        id: "journey",
        heading: "Mon parcours",
        paragraphsHtml: [
          "J'ai commencé comme développeur full-stack en construisant des choses de zéro : un ERP pour Audit Action Plus, des sites clients pour une agence web, et le site e-commerce d'e-Coopera en Laravel et Nuxt. Chez Inbetween, j'ai développé <a href=\"/fr/projects/openmatch/\" class=\"link\">OpenMatch</a>, une plateforme d'emploi à deux faces avec création de CV assistée par IA et abonnements. En parallèle, j'ai pris des missions freelance, surtout via Upwork.",
          "En 2021, j'ai rejoint le groupe VisitFootball, qui vend des billets et des voyages football dans toute l'Europe sous quatre marques. Le poste est passé du développement à la direction du développement : je porte la direction technique, je pilote le workflow de release, je relis et coordonne le travail des autres développeurs, et je suis responsable de la production. J'écris toujours du code chaque semaine.",
        ],
      },
      {
        id: "remote",
        heading: "Travailler à distance avec des équipes européennes",
        paragraphsHtml: [
          "Je travaille à distance avec des collègues néerlandais et européens depuis 2021. Le Maroc est en UTC+1, la même heure qu'Amsterdam en hiver et une heure de moins en été : ma journée recoupe entièrement celle des équipes d'Europe centrale.",
          "L'essentiel de ma communication est écrit : des tickets clairs, des descriptions de pull requests, de courts points d'avancement et des décisions consignées là où l'équipe les retrouve. Je propose un appel quand c'est plus rapide.",
        ],
      },
      {
        id: "products",
        heading: "Pourquoi je construis mes propres produits",
        paragraphsHtml: [
          "En 2025, j'ai lancé <a href=\"/fr/projects/tracefox/\" class=\"link\">Tracefox</a>, un SaaS qui teste les checkouts e-commerce dans un vrai navigateur, à intervalles réguliers, et signale l'étape qui a échoué. Je l'ai construit seul : positionnement et tarification, application, moteur d'automatisation de navigateur, workers en arrière-plan, facturation et infrastructure.",
          "Exploiter mon propre produit m'oblige à rester lucide sur les compromis. Chaque heure d'ingénierie doit se justifier, chaque panne est mon problème, et chaque fonctionnalité doit être expliquée à quelqu'un qui paie. J'apporte ce regard dans mes missions.",
        ],
      },
    ],
    principlesHeading: "Comment je prends les décisions techniques",
    principles: [
      { title: "Partir du résultat business", body: "Puis choisir l'architecture la plus simple qui le sert. L'astuce a un coût." },
      { title: "Traiter l'argent et les données comme irréversibles", body: "Paiements, migrations de données et changements en production ont droit à plus de soin, aux tests et à un plan de retour arrière." },
      { title: "Rendre les compromis explicites", body: "Par écrit, pour que l'équipe puisse les voir, les questionner et y revenir plus tard." },
      { title: "Laisser les choses plus simples à exploiter", body: "Chaque système que je touche doit être plus simple à déployer, déboguer et transmettre qu'à mon arrivée." },
    ],
    collaborationHeading: "Comment j'aime travailler avec mes clients",
    collaboration: [
      "Les questions avant le code, pour que vous ne payiez pas la mauvaise chose.",
      "Estimations et risques par écrit, et les mauvaises nouvelles tôt, pas le jour de l'échéance.",
      "Des changements petits et relisibles plutôt que des mises en production massives.",
      "Votre code, vos comptes, votre documentation, dès le premier jour.",
      "Une communication directe avec moi, la personne qui fait le travail.",
    ],
    glanceHeading: "En bref",
    glance: [
      { label: "Basé au", value: "Maroc, en télétravail" },
      { label: "Horaires", value: "UTC+1, journée d'Europe centrale" },
      { label: "Expérience", value: "9+ ans de logiciels web commerciaux" },
      { label: "Aujourd'hui", value: "Lead developer, groupe VisitFootball · Fondateur, Tracefox" },
      { label: "Langues", value: "Arabe, anglais, français" },
    ],
    experienceHeading: "Parcours",
    experienceSub: "Tous ces postes étaient dans le code. Les intitulés sont ceux que j'ai occupés.",
    skillsHeading: "Compétences",
    languagesHeading: "Langues",
    languages: "Arabe (langue maternelle), anglais (courant), français (courant).",
    resumeCta: "Voir le CV (EN)",
    resumePdf: "Télécharger le PDF",
    elsewhere: "Ailleurs",
  },

  /* ── Projets ──────────────────────────────────────────────── */
  projectsPage: {
    eyebrow: "Projets",
    h1: "Études de cas et autres projets",
    intro:
      "Des plateformes et des produits que j'ai dirigés ou construits, d'un groupe de billetterie multi-marques à mon propre SaaS. Chaque étude de cas explique le contexte, mon rôle exact et les décisions prises. Les étiquettes indiquent ce qui est en ligne et ce qui ne l'est plus.",
    caseStudiesHeading: "Études de cas",
    moreHeading: "Autres projets",
    moreSub: "Des produits plus modestes, des développements clients et des expérimentations.",
    earlierHeading: "Projets antérieurs",
    earlierSub: "Des projets sur lesquels j'ai travaillé et qui ne sont plus en ligne ou plus maintenus.",
  },

  caseStudy: {
    back: "Tous les projets",
    prev: "Étude de cas précédente",
    next: "Étude de cas suivante",
    more: "Autres études de cas",
    role: "Rôle",
    period: "Période",
    client: "Client",
    team: "Équipe",
    status: "Statut",
    stack: "Technologies",
    scope: "Périmètre",
    source: "Code source",
    glance: { problem: "Le problème", role: "Mon rôle", outcome: "Résultat" },
    onThisPage: "Sur cette page",
    facts: "Fiche projet",
    related: "Services associés",
    ctaHeading: "Un problème similaire ?",
    ctaSub: "Si votre plateforme a des rouages comparables, ou si votre équipe a besoin de quelqu'un qui en a déjà fait tourner une, parlons-en.",
    aside: {
      heading: "Une situation comparable ?",
      body: "Un appel de 30 minutes suffit en général pour savoir si je peux vous aider.",
      message: "Ou envoyez un message",
    },
  },

  notFound: {
    title: "Page introuvable",
    body: "La page que vous cherchez n'existe pas ou a été déplacée.",
    home: "Retour à l'accueil",
    work: "Voir mes projets",
  },
};
