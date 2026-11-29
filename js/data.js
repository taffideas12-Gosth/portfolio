/*
 * Contenu du portfolio : textes, compétences et créations.
 * Pour modifier le site, c'est ce fichier qu'il faut changer.
 */

// Vidéos hébergées sur Google Drive (dossier « BY ME » partagé par lien)
const drive = (id) => ({
  embed: `https://drive.google.com/file/d/${id}/preview`,
  thumb: `https://drive.google.com/thumbnail?id=${id}&sz=w1280`,
});

window.PROFILE = {
  name: "Yannick-Messayèm Salamy",
  first: "Yannick-Messayèm",
  last: "Salamy",
  roles: ["Community Manager", "Content Creator", "Infographiste", "Vidéographe", "Vibe codeur", "Créateur vidéo IA"],
  pitch:
    "Je donne aux marques une présence qui se voit et qui se retient : des visuels forts, des vidéos qui captent, des pages qui vivent. Basé à Abidjan, disponible pour vos projets.",
  email: "yannicksalamy@gmail.com",
  phones: [
    { label: "+225 07 18 88 67 24", tel: "+2250718886724" },
    { label: "+225 01 70 28 55 35", tel: "+2250170285535" },
  ],
  location: "Cocody, Riviera Faya — Abidjan",
  photo: "media/photos/portrait.webp",
  photoFull: "media/photos/portrait-full.webp",
  stats: [
    { value: 3, suffix: "+", label: "ans d'expérience en gestion de réseaux sociaux" },
    { value: 6, suffix: "", label: "plateformes gérées au quotidien" },
    { value: 10, suffix: "+", label: "marques accompagnées" },
  ],
};

window.SKILLS = [
  {
    id: "cm",
    title: "Community Manager",
    tagline: "Des pages qui vivent et une audience qui répond.",
    icon: "community",
    intro:
      "Depuis plus de trois ans, je pilote la présence en ligne de marques sur Facebook, Instagram, TikTok, LinkedIn, YouTube et X. Ligne éditoriale, calendrier de publication, création des contenus, réponse aux abonnés et suivi des performances : je prends la page en main de bout en bout, avec un objectif clair, faire grandir l'engagement.",
    points: ["Stratégie et ligne éditoriale", "Calendrier de publication", "Gestion de la communauté", "Publicité en ligne", "Analyse de performance", "Veille médias"],
    blocks: [
      {
        type: "gallery",
        title: "Pages que je gère",
        compact: true,
        items: [
          { src: "media/cm/adec-page.webp", title: "ADEC SA — 20 K abonnés et 274 K vues de reels" },
          { src: "media/cm/pages-gerees.webp", title: "Pages gérées : Shiplog International, Mwiza, 37 12 Studio, JR Christ Music, O'djêguêli Pro, Église Vases d'honneur" },
        ],
      },
      {
        type: "clients",
        title: "Quelques marques que j'ai animées",
        items: [
          {
            name: "Ivoire Paintball Club",
            desc: "Identité de page affirmée : textures africaines, typographies brutes et photos terrain pour donner envie de venir jouer chaque semaine.",
            images: ["ipc-objectif", "media/cm/ipc-novembre-bleu.webp", "ipc-motivation", "ipc-week-end", "ipc-octobre", "ipc-defis", "ipc-team-vs"],
          },
          {
            name: "Finéo by ADEC",
            desc: "Deux ans de community management pour une néobanque : valeurs de marque, temps forts du mois et mise en avant de l'application. Page ADEC SA : 20 K abonnés et 274 K vues de reels.",
            images: ["fineo-novembre", "fineo-ambition", "fineo-octobre", "fineo-succes", "fineo-determination"],
          },
          {
            name: "Mwiza by O'Coquette",
            desc: "Lancement d'une marque de mode : nouvelle collection, mises en scène produit et offres promotionnelles.",
            images: ["mwiza-collection-blanche", "mwiza-polaroid", "mwiza-promo", "mwiza-septembre"],
          },
          {
            name: "Bhétégnoa Festival",
            desc: "Une série éditoriale pour expliquer le festival et fédérer la communauté autour de la culture bhété.",
            images: ["bhetegnoa-panel-day", "bhetegnoa-info"],
          },
        ],
      },
    ],
  },
  {
    id: "content",
    title: "Content Creator",
    tagline: "Des contenus pensés pour arrêter le scroll.",
    icon: "spark",
    intro:
      "Reels, stories, récaps d'événements, formats courts et rythmés : je crée des contenus taillés pour chaque réseau. De l'idée au montage final, je pense chaque seconde pour accrocher dès le premier plan et donner envie de rester jusqu'au bout.",
    points: ["Reels et TikTok", "Récaps d'événements", "Stories", "Motion design", "Sous-titres dynamiques", "Tendances"],
    blocks: [
      {
        type: "videos",
        title: "Formats réseaux sociaux",
        items: [
          { title: "Ivoire Paintball Club — Reel", client: "Ivoire Paintball Club", src: "media/videos/ipc-reel.mp4", poster: "media/posters/ipc-reel.jpg", vertical: true },
          { title: "Conspiration ou 1X ?", client: "Ivoire Paintball Club", src: "media/videos/ipc-conspiration.mp4", poster: "media/posters/ipc-conspiration.jpg", vertical: true },
          { title: "Excellent mois d'octobre", client: "Ivoire Paintball Club", src: "media/videos/ipc-octobre.mp4", poster: "media/posters/ipc-octobre.jpg", vertical: true },
          { title: "Recap SM Total", client: "Récap réseaux sociaux", ...drive("1RUWdYsb7WKmbI43SDuckEKhoHSLSi1og") },
        ],
      },
      {
        type: "gallery",
        title: "Visuels pour les réseaux sociaux",
        items: [
          { src: "media/content/yms-creativite.webp", title: "YMS — « La créativité dort chez nous »" },
          { src: "media/content/nobody-ever.webp", title: "Nobody Ever — Motion Production" },
          { src: "media/content/lyrkyae-mai.webp", title: "Lyrkyae — Excellent mois de mai" },
          { src: "media/content/holy-touch-cinema.webp", title: "Holy Touch — Aimes-tu le cinéma ?" },
          { src: "media/content/speakup-reprise.webp", title: "Speak'Up Toastmasters Club — Reprise des activités" },
          { src: "media/content/ipc-team-1x-conspiration.webp", title: "Ivoire Paintball Club — Team 1X vs Conspiration" },
          { src: "media/content/ipc-week-end-equipe.webp", title: "Ivoire Paintball Club — Excellent week-end" },
          { src: "media/content/mwiza-premiere-collection.webp", title: "Mwiza — Première collection" },
          { src: "media/content/fineo-enthousiasme.webp", title: "Finéo — Enthousiasme" },
          { src: "media/content/queen-body-ouverture.webp", title: "Queen Body — Ouverture au Plateau" },
          { src: "media/content/bhetegnoa-qui-travaille.webp", title: "Bhétégnoa — Bon à savoir" },
          { src: "media/content/ipc-lundi.webp", title: "Ivoire Paintball Club — C'est lundi" },
          { src: "media/content/mwiza-polaroid-bleu.webp", title: "Mwiza — Chemise bleue" },
          { src: "media/content/top-cabine-violet.webp", title: "Top Cabine — Disponible 24h/24" },
          { src: "media/content/fineo-inclusion.webp", title: "Finéo — Inclusion financière" },
          { src: "media/content/ipc-defis-potes.webp", title: "Ivoire Paintball Club — Défie tes potes" },
          { src: "media/content/mwiza-chemise-pagne.webp", title: "Mwiza — Pour se reposer, faut être frais" },
          { src: "media/content/bhetegnoa-adherer.webp", title: "Bhétégnoa — Pourquoi adhérer ?" },
          { src: "media/content/mwiza-promo-beige.webp", title: "Mwiza — Offre spéciale" },
        ],
      },
    ],
  },
  {
    id: "design",
    title: "Infographiste",
    tagline: "Des visuels qui imposent une marque.",
    icon: "pen",
    intro:
      "Affiches, flyers, dépliants, pochettes, logos et visuels pour les réseaux : je construis des images qui racontent une marque au premier regard. Hiérarchie claire, couleurs maîtrisées et un vrai sens du détail, pour des supports aussi efficaces sur un écran que sur papier.",
    points: ["Affiches et flyers", "Dépliants", "Pochettes d'album", "Logos", "Visuels réseaux sociaux", "Cartes d'anniversaire"],
    blocks: [
      {
        type: "gallery",
        title: "Sélection de créations",
        items: [
          { src: "queen-body-depliant", title: "Queen Body — Dépliant", wide: true },
          { src: "queen-body-pause-beaute", title: "Queen Body — Pause beauté" },
          { src: "bhetegnoa-affiche", title: "Bhétégnoa Festival — Affiche" },
          { src: "media/design/deliii-logo-vert.webp", title: "Deliii — Logo, version verte" },
          { src: "media/design/deliii-charte.webp", title: "Deliii — Charte graphique : logos, couleurs, typographies et inspiration" },
          { src: "jr-christ-single", title: "JR Christ — « Je vois la distinction »" },
          { src: "queen-body-avant-apres", title: "Queen Body — C'est l'heure de votre pause" },
          { src: "anniv-anne-esther", title: "Anniversaire — Anne-Esther Zagbayou" },
          { src: "media/design/deliii-logo-orange.webp", title: "Deliii — Logo, version orange" },
          { src: "queen-body-flyer", title: "Queen Body — Flyer recto verso", wide: true },
          { src: "bhetegnoa-grande-verite", title: "Bhétégnoa — L'heure de la grande vérité" },
          { src: "mwiza-nouvelle-collection", title: "Mwiza — Nouvelle collection" },
          { src: "media/design/deliii-logo-clair.webp", title: "Deliii — Logo, version claire" },
          { src: "queen-body-services", title: "Queen Body — Nos services" },
          { src: "jr-christ-cover", title: "JR Christ — Pochette" },
          { src: "anniv-emilienne", title: "Anniversaire — Emilienne Leussa" },
          { src: "top-cabine-bonus", title: "Top Cabine — C'est mardi, y'a bonus" },
          { src: "qtentik-saveur-logo", title: "Qtentik Saveur — Logo", wide: true },
        ],
      },
    ],
  },
  {
    id: "video",
    title: "Vidéographe",
    tagline: "Prise de vue, montage, étalonnage.",
    icon: "camera",
    intro:
      "Caméra en main ou devant la timeline, je donne du rythme et de l'émotion à vos images. Publicités, interviews, récaps d'événements et contenus institutionnels : je filme, je monte et j'étalonne pour livrer des vidéos propres, lisibles et qui servent votre message.",
    points: ["Prise de vue", "Montage vidéo", "Étalonnage", "Interviews", "Publicités", "Couverture d'événements"],
    blocks: [
      {
        type: "videos",
        title: "Réalisations",
        items: [
          { title: "Les Cours Thémis", client: "Publicité", ...drive("1Bn1EoaggG8Fg9vbITRJwiHzic15sk1rV") },
          { title: "AGC — 40 jours", client: "Assemblée Grâce Confondante", src: "media/videos/agc-40-jours.mp4", poster: "media/posters/agc-40-jours.jpg" },
          { title: "Recap Event", client: "Couverture d'événement", ...drive("1xSpXjlVhfKTDc1RfPdocz7GNOmwhc_ME") },
          { title: "Interview", client: "Interview", ...drive("1m79HkdGqK82OLIUnkkHkbwc3xAYUq2gs") },
          { title: "Le Brunch des femmes épanouies", client: "Intro événement", src: "media/videos/brunch-intro.mp4", poster: "media/posters/brunch-intro.jpg" },
          { title: "Di-M — Clip visualizer", client: "Artiste gospel urbain", ...drive("1iRq15x4rV6zFpHyrxPZrkt4zHLcxGFTZ") },
          { title: "Projet 1031", client: "Réalisation", ...drive("1gEYuMerkT85jaI4ZZ9IPrtK1POM41197") },
        ],
      },
    ],
  },
  {
    id: "code",
    title: "Vibe codeur",
    tagline: "Des idées transformées en applications.",
    icon: "code",
    intro:
      "Je conçois des sites et des applications web en m'appuyant sur l'intelligence artificielle : une marketplace de services, un jeu en ligne, le site d'une entreprise de fret, une bibliothèque numérique… Je pars d'un besoin concret, je définis le parcours et l'identité visuelle, puis je pilote le développement jusqu'à un site en ligne, testé et utilisable. Ce portfolio en est d'ailleurs un exemple.",
    points: ["Applications web", "Sites vitrines", "PWA mobile", "Identité et parcours", "Développement assisté par IA", "Mise en ligne"],
    blocks: [
      {
        type: "projects",
        title: "Projets",
        items: [
          {
            name: "Kliiine",
            kind: "Application web (PWA)",
            desc: "Marketplace qui met en relation clients et prestataires de nettoyage, d'hygiène et d'entretien en Côte d'Ivoire : recherche sur carte, demandes de devis, avis vérifiés, abonnements prestataires, paiements et régie publicitaire.",
            tags: ["Next.js", "Supabase", "PWA", "Cartographie"],
            url: "https://kliiine.vercel.app",
            logo: "media/projects/kliiine-logo.png",
          },
          {
            name: "MAM — Moi Au Moins",
            kind: "Jeu en ligne",
            desc: "Jeu en ligne à partager entre amis, collègues et en famille. Une application web conçue et mise en ligne de bout en bout, de l'idée au déploiement.",
            tags: ["Next.js", "Supabase"],
            url: "https://moi-au-moins-mu.vercel.app",
            image: "media/projects/mam.webp",
          },
          {
            name: "Shiplog International",
            kind: "Site d'entreprise",
            desc: "Site d'une entreprise de fret qui achemine des denrées alimentaires d'Abidjan vers le Canada : présentation des services, suivi de colis, tarifs, liste des produits, avis clients et espace de connexion.",
            tags: ["Site vitrine", "Suivi de colis", "Espace client"],
            image: "media/projects/shiplog.webp",
          },
          {
            name: "LivroTech",
            kind: "Bibliothèque en ligne",
            desc: "Bibliothèque numérique qui donne accès à tous les ouvrages que l'on souhaite : recherche par livre, auteur ou sujet, catalogue, favoris et panier.",
            tags: ["Catalogue", "Recherche", "Panier"],
            image: "media/projects/livrotech.webp",
          },
          {
            name: "Ce portfolio",
            logo: "media/projects/yms-logo.webp",
            light: true,
            kind: "Site vitrine interactif",
            desc: "Motion design, sons d'interface et galeries interactives : un site pensé comme une expérience, pour présenter mon travail.",
            tags: ["HTML", "CSS", "JavaScript", "Web Audio"],
          },
        ],
      },
    ],
  },
  {
    id: "ai",
    title: "Créateur vidéo IA",
    tagline: "L'IA au service d'images impossibles à tourner.",
    icon: "ai",
    intro:
      "Je crée des vidéos et des visuels générés par intelligence artificielle : personnages réalistes, avatars qui parlent, scènes publicitaires. Cela permet de produire vite, sans tournage, des contenus crédibles et à l'image de votre marque.",
    points: ["Vidéos générées par IA", "Avatars parlants", "Publicités IA", "Images IA réalistes", "Prompting avancé"],
    blocks: [
      {
        type: "videos",
        title: "Créations IA",
        items: [
          { title: "Queen Body — Spot IA", client: "Queen Body", src: "media/videos/queen-body-ia.mp4", poster: "media/posters/queen-body-ia.jpg", vertical: true },
          { title: "Queen Body — Avatar parlant", client: "Queen Body", src: "media/videos/femme-ia.mp4", poster: "media/posters/femme-ia.jpg", vertical: true },
        ],
      },
    ],
  },
];

window.TIMELINE = [
  { period: "Avril 2025 — aujourd'hui", role: "Community Manager & créateur de contenu", org: "Freelance", text: "Création de contenu, montage vidéo, gestion de pages et infographie pour plusieurs marques." },
  { period: "Mai 2023 — Avril 2025", role: "Community Manager", org: "ADEC SA (Finéo)", text: "Gestion des réseaux sociaux (Facebook, Instagram, X, LinkedIn, YouTube, TikTok), création de contenus vidéo et visuels, veille médias et hausse de l'engagement." },
  { period: "Juin — Septembre 2023", role: "Chargé Back Office Digital", org: "ADEC SA", text: "Gestion des réclamations et de la base clients, création de contenus pour le département commercial." },
  { period: "Mai 2022 — Mai 2023", role: "Stagiaire Back Office Digital", org: "ADEC SA", text: "Suivi des réclamations, gestion clientèle et WhatsApp Banking." },
];

window.EDUCATION = [
  { year: "2024", title: "Certification Community Management", org: "D-Classroom" },
  { year: "2021 — 2022", title: "BTS Communication & Ressources Humaines", org: "Institut des Hautes Études et du Management Samuel Ouly" },
  { year: "2019", title: "Baccalauréat littéraire", org: "Lycée Tiapani Dominique" },
];

window.TOOLS = ["CapCut Pro", "Canva Pro", "Adobe Express", "Lightroom", "ProPresenter", "Outils d'IA générative"];

window.LANGUAGES = [
  { name: "Français", level: "Natif", value: 100 },
  { name: "Anglais", level: "Intermédiaire", value: 55 },
];
