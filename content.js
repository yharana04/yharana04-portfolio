// content.js — TOUT le contenu texte du portfolio, séparé du design (style.css) et de la structure (render.js).
// Pour changer un texte : modifie uniquement ce fichier, rien d'autre.

const CONTENT = {

  hero: {
    kicker: "Antananarivo · Madagascar",
    name: "Yharana Rianivo",
    role: "Étudiante en Informatique de Gestion",
    tagline: "Le plus important n'est pas seulement ce que l'on apprend, mais la valeur que l'on apporte.",
    tags: ["Management", "Systèmes d'information", "Digital", "Création de contenu", "Gestion de projet"]
  },

  about: {
    number: "02",
    eyebrow: "À propos de moi",
    title: "Qui je suis",
    paragraphs: [
      "Passionnée d'informatique depuis longtemps, j'ai choisi l'Informatique de Gestion pour un domaine précis : la gestion de projet. Ce qui m'anime, c'est de prendre des problèmes complexes et de les simplifier en schémas que tout le monde peut comprendre.",
      "En parallèle, je suis créatrice de contenu depuis 2021: danse, vlogs, lives entre amis, avec une audience cumulée de plus de 5 000 abonnés sur TikTok, Instagram, Threads et Facebook. Cette aisance avec le digital nourrit directement mes projets : que ce soit NextGen Elites (RH) ou G.R.I.T. (formation digitale que j'ai fondée), le fil conducteur reste le même: faire grandir le potentiel des jeunes malgaches.",
      "Mon sens du relationnel client vient aussi du terrain : j'ai géré ma propre page Facebook de vente et j'ai souvent remplacé ma mère à l'épicerie familiale."
    ],
    traits: ["Bavarde", "Leader", "Amicale", "Créative", "Curieuse", "Organisée", "Autonome", "Persévérante"]
  },

  langues: {
    number: "03",
    eyebrow: "Langues",
    title: "Ce que je parle",
    items: [
      { name: "Malagasy", level: "Langue maternelle" },
      { name: "Français", level: "Courant" },
      { name: "Anglais", level: "Intermédiaire" },
      { name: "Espagnol", level: "Débutante" }
    ]
  },

  parcours: {
    number: "04",
    eyebrow: "Mon parcours",
    title: "Timeline",
    timeline: [
      {
        date: "2024",
        blocks: [
          { title: "Obtention du Baccalauréat", text: "Série: Organisation socio-économique (OSE)." }
        ]
      },
      {
        date: "2024 - aujourd'hui",
        blocks: [
          { title: "Informatique de Gestion - ESSCA", text: "École Supérieure Sacré-Cœur Antanimena." }
        ]
      },
      {
        date: "Formations",
        blocks: [
          {
            title: "Stage de découverte - Axian Group",
            text: "Répartitions Excel, montages vidéo. J'y ai découvert que j'aimais travailler en équipe et venir en aide et que le poste de cheffe de projet me correspond finalement mieux que celui de consultante SI."
          }
        ]
      }
    ]
  },

  competences: {
    number: "05",
    eyebrow: "Mes compétences",
    title: "Ce que je maîtrise",
    categories: [
      { name: "Gestion & IT", items: ["Analyse des systèmes d'information", "Gestion de projet", "MERISE", "Bases de données"] },
      { name: "Digital & Créatif", items: ["Marketing digital", "Création de contenu", "Design graphique", "Community Management"] },
      { name: "Outils", items: ["Canva, CapCut, Notion", "VS Code", "SQL, XAMPP, PostgreSQL", "MS Office, MS Project"] },
      { name: "En apprentissage", items: ["DaVinci Resolve", "Affinity Designer", "Figma"] }
    ]
  },

  projets: {
    number: "06",
    eyebrow: "Mes projets",
    title: "Ce que j'ai construit",
    sub: "Deux facettes, une même mission : faire grandir le potentiel des jeunes malgaches.",
    groups: [
      {
        label: "SI & Gestion de projet",
        items: [
          {
            num: "01",
            role: "Ma vision, en construction",
            title: "NextGen Elites",
            quote: "« Le plus important n'est pas seulement ce que l'on apprend, mais la valeur que l'on apporte. »",
            meta: [
              { label: "Contexte", value: "Une idée née en juin 2025 : de nombreux jeunes malgaches ont du talent mais manquent de formation pour en vivre. NextGen Elites repère, forme et accompagne les jeunes talents du digital à Madagascar; formations, mentorat, stages & projets, réseau pro." },
              { label: "Mon rôle", value: "Fondatrice / Cheffe de projet." },
              { label: "Outils", value: "VS Code, PostgreSQL, React, RBAC" },
              { label: "Résultats", value: "Idée et structure définies ; application web développée mais pas encore en ligne,  personnalisation en cours." }
            ]
          },
          {
            num: "02",
            role: "Projet académique",
            title: "Gestion des Ressources Humaines",
            meta: [
              { label: "Contexte", value: "Cas pratique ESSCA : création d'une application web de gestion des ressources humaines." },
              { label: "Mon rôle", value: "Analyse, modélisation et développement complet." },
              { label: "Outils", value: "Merise, PostgreSQL, VS Code" },
              { label: "Résultats", value: "Modélisation complète (MCD, MLD, MPD), base de données fonctionnelle, interface opérationnelle, conception assistée par IA, une méthode de travail que j'assume." }
            ]
          },
          {
            num: "03",
            role: "Cas pratique ESSCA - Seule",
            title: "Dashboards Power BI",
            meta: [
              { label: "Contexte", value: "Trois exercices de cours réalisés seule : analyse des paiements d'écolage des étudiants, carte géographique des ventes à Madagascar, analyse des retards de vols." },
              { label: "Mon rôle", value: "Réalisation individuelle, de la donnée à la visualisation." },
              { label: "Outils", value: "Power BI, Excel" },
              { label: "Résultats", value: "Dashboards de visualisation de données, sans décision métier associée - exercices de cours." }
            ]
          },
          {
            num: "04",
            role: "Cas pratique ESSCA - Conception Merise, seule",
            title: "MadaExplore - plateforme de réservation",
            meta: [
              { label: "Contexte", value: "Conception Merise d'une plateforme de réservation en ligne pour explorer Madagascar." },
              { label: "Mon rôle", value: "Seule - modélisation Merise et maquette visuelle" },
              { label: "Outils", value: "Merise, Canva" },
              { label: "Résultats", value: "Maquette terminée, réalisée sur Canva en suivant la démarche Merise." }
            ]
          }
        ]
      },
      {
        label: "Digital & Communication",
        items: [
          {
            num: "05",
            role: "Projet personnel - communauté ESSCA",
            title: "Entraide ESSCA",
            meta: [
              { label: "Contexte", value: "Communauté Discord d'entraide entre étudiants de l'ESSCA : partage de cours et ressources, opportunités de stages, espace respectueux et modéré en lien avec l'AGEES." },
              { label: "Mon rôle", value: "Créatrice du serveur et de l'identité visuelle de l'affiche." },
              { label: "Outils", value: "Discord, Canva" },
              { label: "Résultats", value: "Serveur Discord actif, créé et géré par moi-même." }
            ]
          },
          {
            num: "06",
            role: "Projet fondé - Novembre 2025",
            title: "G.R.I.T.",
            quote: "Growth · Resilience · Identity · Talent",
            meta: [
              { label: "Contexte", value: "Un espace accessible pour aider les jeunes à développer leurs compétences et leur potentiel dans le digital, tout en renforçant leur autonomie et leur confiance." },
              { label: "Mon rôle", value: "Fondatrice - conception et développement du programme d'accompagnement." },
              { label: "Outils", value: "Création (Canva, CapCut) · Communication (TikTok, Discord, WhatsApp Business) · Gestion (Google Forms, Google Sheets) · IA (structuration des contenus)" },
              { label: "Résultats", value: "En cours de développement, contenus, ressources et structure de formation déjà en place, admissions gérées via formulaire." }
            ]
          },
          {
            num: "07",
            role: "Mini-entreprise perso - 17 ans",
            title: "The Trend",
            meta: [
              { label: "Contexte", value: "Page Facebook de vente de bloc-notes, lancée et gérée seule." },
              { label: "Mon rôle", value: "Fondatrice et gestionnaire de page." },
              { label: "Outils", value: "Facebook" },
              { label: "Résultats", value: "1000 abonnés, une dizaine de ventes. Apprentissage : gérer seule un petit business à 17 ans n'est pas facile." }
            ]
          },
          {
            num: "08",
            role: "Responsable Communication - Juin 2026",
            title: "Campagne électorale AGEES",
            meta: [
              { label: "Contexte", value: "Campagne électorale de l'AGEES à l'ESSCA, défendant la Journée des Métiers, le reboisement, un concours d'éloquence et la valorisation des talents des élèves." },
              { label: "Mon rôle", value: "Pilotage de la communication pour une équipe d'une quinzaine de personnes." },
              { label: "Outils", value: "Création de contenu, stratégie de communication, gestion des risques" },
              { label: "Résultats", value: "381 voix contre 418 pour la liste adverse (37 voix d'écart) - défaite, mais une communication cohérente menée malgré une forte concurrence et un temps limité." }
            ]
          },
          {
            num: "09",
            role: "Projet de classe - Février 2026",
            title: "Promotion de l'ESSCA",
            placeholder: true,
            meta: [
              { label: "Contexte", value: "Projet multimédia à 5 pour promouvoir l'école." },
              { label: "Mon rôle", value: "Montage vidéo, affiches, flyers." },
              { label: "Outils", value: "Montage vidéo, création d'affiches et flyers" },
              { label: "Résultats", value: "Réalisé dans un cadre pédagogique, non diffusé officiellement par l'école." }
            ]
          }
        ]
      }
    ]
  },

  realisations: {
    number: "07",
    eyebrow: "Mes réalisations",
    title: "Galerie",
    sub: "",
    tiles: [
      { label: "Affiche", image: "images/affiche-entraide-essca.jpg" },
      { label: "Design", image: "images/design-3d-si.jpg" },
      { label: "Présentation", image: "images/presentation-nextgen.jpg" },
      { label: "Contenu réseaux sociaux", image: "images/affiche-campagne.jpg" },
      { label: "Bannière LinkedIn", image: "images/banniere-linkedin.jpg" }
    ]
  },

  objectif: {
    number: "08",
    eyebrow: "Mon objectif professionnel",
    title: "Où je vais",
    sub: "Après mon stage chez Axian, j'ai affiné ma trajectoire.",
    roles: [
      { title: "Cheffe de projet IT", primary: true, tag: "Objectif principal" },
      { title: "Consultante SI junior" },
      { title: "Analyste en systèmes d'information" },
      { title: "Community Manager / Créatrice de contenu" }
    ]
  },

  contact: {
    number: "09",
    eyebrow: "Contact",
    title: "Travaillons ensemble",
    sub: "Étudiante en Informatique de Gestion, ouverte aux stages et collaborations en gestion de projet, analyse SI ou communication digitale : en présentiel, en télétravail ou en full remote.",
    email: "nhyainayharana@gmail.com",
    LinkedIn: "Yharana Fanomezantsoaniaina",
    signature: "Fanomezantsoaniaina Yharana Rianivo",
    footer: "Yharana Rianivo · Antananarivo, Madagascar"
  }

};
