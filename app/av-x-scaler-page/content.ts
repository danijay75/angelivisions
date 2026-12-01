import type { PageLocale } from "./locales"

type TitleParts = { pre: string; accent: string; post: string }

type FeatureCopy = { title: string; description: string }

type DownloadCopy = {
  title: string
  subtitle: string
  compatibility: string
  bullets: string[]
  cta: string
}

export type LandingContent = {
  lang: string
  meta: {
    title: string
    description: string
    keywords: string[]
  }
  nav: {
    features: string
    how: string
    downloads: string
    faq: string
    support: string
    download: string
    language: string
  }
  hero: {
    badge: string
    free: string
    kicker: string
    tagline: string
    title: TitleParts
    description: string
    ctaDownload: string
    ctaFeatures: string
    meta: [string, string, string]
  }
  mock: {
    aria: string
    title: string
    readyLabel: string
    columns: { file: string; res: string; codec: string; alpha: string; status: string }
    alphaYes: string
    alphaNo: string
    statusDone: string
    statusQueue: string
    scaleLabel: string
    codecLabel: string
    aiLabel: string
    aiNone: string
    aiBalanced: string
    slidersLabel: string
    sharpnessMedium: string
    exportCta: string
    footerNote: string
  }
  features: {
    eyebrow: string
    title: { pre: string; accent: string }
    description: string
    items: FeatureCopy[]
    highlights: FeatureCopy[]
  }
  steps: {
    eyebrow: string
    title: TitleParts
    description: string
    items: FeatureCopy[]
    noteLabel: string
    note: string
  }
  downloads: {
    eyebrow: string
    title: { pre: string; accent: string }
    description: string
    recommended: string
    windowsSetup: DownloadCopy
    windowsPortable: DownloadCopy
    macUniversal: DownloadCopy
    macNotice: string
    installWin: { title: string; steps: string[] }
    installMac: { title: string; steps: string[] }
    sizeWindowsSetup: string
    sizeWindowsPortable: string
    sizeMac: string
    freeLabel: string
    releaseNote: {
      eyebrow: string
      title: string
      description: string
      steps: string[]
      checksumsCta: string
      githubCta: string
    }
  }
  donation: {
    eyebrow: string
    titlePre: string
    titleAccent: string
    description: string
    cta: string
    back: string
    note: string
    qrTitle: string
    qrHint: string
    qrAlt: string
  }
  faq: {
    eyebrow: string
    title: { pre: string; accent: string }
    description: string
    items: { question: string; answer: string }[]
  }
  footer: {
    tagline: string
    description: string
    appColumn: string
    siteColumn: string
    contactColumn: string
    site: string
    legal: string
    privacy: string
    donate: string
    rights: string
    disclaimer: string
  }
}

const fr: LandingContent = {
  lang: "fr",
  meta: {
    title: "AV X-Scaler — Upscaler vidéo IA local & transcodeur Haute Qualité (Windows & macOS)",
    description:
      "Agrandissez et transcodez vos vidéos jusqu'en 4K/8K sans cloud : ProRes 4444, DNxHR, H.265 10-bit, couche alpha et super-résolution IA locale sur Windows et macOS.",
    keywords: [
      "AV X-Scaler",
      "upscaler vidéo IA",
      "super-résolution vidéo",
      "transcodeur ProRes",
      "DNxHR",
      "H.265 10-bit",
      "couche alpha vidéo",
      "ONNX",
      "Windows",
      "macOS",
      "Angeli Visions",
    ],
  },
  nav: {
    features: "Fonctionnalités",
    how: "Comment ça marche",
    downloads: "Téléchargements",
    faq: "FAQ",
    support: "Soutenir",
    download: "Télécharger",
    language: "Changer de langue",
  },
  hero: {
    badge: "Nouveau · Version 1.4",
    free: "Gratuit · 100 % local",
    kicker: "AV X-Scaler",
    tagline: "Agrandissez facilement toutes vos vidéos pour un rendu Très Haute Définition",
    title: {
      pre: "Agrandissez facilement toutes vos vidéos pour un rendu ",
      accent: "Très Haute Définition",
      post: "",
    },
    description:
      "AV X-Scaler réunit le changement d’échelle ×1 à ×4, la super-résolution neuronale ONNX à la demande et les codecs professionnels 8-bit et 10-bit dans une interface sombre épurée. Tous vos fichiers restent sur votre machine.",
    ctaDownload: "Télécharger gratuitement",
    ctaFeatures: "Découvrir les fonctionnalités",
    meta: ["Windows 10 et 11", "macOS Apple Silicon & Intel", "100 % local sans filigrane"],
  },
  mock: {
    aria:
      "Aperçu de l'interface d'AV X-Scaler v1.4 : liste des médias avec détection de couche alpha, choix du facteur d'échelle, codec ProRes ou H.265 10-bit et accélération IA locale.",
    title: "AV X-Scaler · v1.4",
    readyLabel: "Moteur matériel prêt",
    columns: {
      file: "Média",
      res: "Dimensions",
      codec: "Codec",
      alpha: "Couche alpha",
      status: "Statut",
    },
    alphaYes: "Oui",
    alphaNo: "-",
    statusDone: "100 % · Prêt",
    statusQueue: "En attente",
    scaleLabel: "Échelle",
    codecLabel: "Codec Master",
    aiLabel: "Amélioration IA",
    aiNone: "Aucun",
    aiBalanced: "Équilibré · RealPLKSR",
    slidersLabel: "Netteté",
    sharpnessMedium: "Moyen (0.35)",
    exportCta: "Exporter le lot (2)",
    footerNote: "Traitement 100 % local · Protection fermeture active",
  },
  features: {
    eyebrow: "Fonctionnalités",
    title: { pre: "Qualité Master, ", accent: "puissance locale" },
    description:
      "Conçu pour les monteurs, motion designers et créateurs : chaque réglage critique est clair, prévisible et exécuté hors ligne.",
    items: [
      {
        title: "Upscaling de précision ×1 à ×4",
        description:
          "Doublez, triplez ou quadruplez la définition de vos rushes sans déformation, tout en conservant le nombre d’images exact ou en ajustant la cadence.",
      },
      {
        title: "Amélioration IA locale à la demande",
        description:
          "Désactivée par défaut (« Aucun ») pour préserver l’image d’origine. Activez SPAN, RealPLKSR, Nomos ou votre propre modèle .onnx avec curseurs simplifiés Faible / Moyen / Fort.",
      },
      {
        title: "Codecs Haute Qualité 8-bit & 10-bit",
        description:
          "Exportez en Apple ProRes (Proxy à 4444), Avid DNxHR, DNxHD, H.264, H.265 ou AV1, avec piste audio intacte, supprimée ou transcodée en WAV 16/24-bit, ALAC, AAC ou MP3.",
      },
      {
        title: "Colonne & filtre Couche alpha",
        description:
          "Détecte automatiquement la transparence dès l’import (« Oui » / « - »), trie vos clips et filtre instantanément les médias avec canal alpha.",
      },
      {
        title: "Accélération GPU & repli intelligent",
        description:
          "Exploite NVIDIA NVENC, Intel QSV, AMD AMF, Apple VideoToolbox ainsi que DirectML et CoreML pour l’IA, avec bascule automatique sans erreur si un pilote limite un format.",
      },
      {
        title: "100 % local, gratuit et quadrilingue",
        description:
          "Zéro envoi vers un serveur externe, zéro abonnement, zéro télémétrie. Interface disponible en français, anglais, allemand et espagnol.",
      },
    ],
    highlights: [
      {
        title: "Aperçu & comparateur intégrés",
        description:
          "Lecture automatique en boucle, navigation image par image et bascule Source / Exporté directement dans l’application.",
      },
      {
        title: "Traitement par lots ordonné",
        description:
          "Importez dossiers ou fichiers par glisser-déposer, filtrez par résolution, codec ou alpha, et lancez la file séquentiellement.",
      },
      {
        title: "Protection anti-coupure",
        description:
          "Impossible de fermer l’application par erreur pendant un rendu : confirmation explicite avec arrêt propre des tâches.",
      },
      {
        title: "Vie privée & RGPD",
        description:
          "Conditions d’utilisation et notice RGPD claires au premier démarrage ; aucune donnée média ni statistique ne quitte votre ordinateur.",
      },
    ],
  },
  steps: {
    eyebrow: "Comment ça marche",
    title: { pre: "De la source au ", accent: "master 4K/8K ", post: "en 3 étapes" },
    description:
      "Aucun script ni ligne de commande : importez, réglez votre profil d’export et lancez la conversion.",
    items: [
      {
        title: "Importez vos vidéos",
        description:
          "Glissez-déposez vos clips dans AV X-Scaler. L’application génère la vignette, détecte dimensions, codec, fréquence, audio et présence d’une couche alpha.",
      },
      {
        title: "Choisissez échelle, codec et IA",
        description:
          "Sélectionnez ×1 à ×4, votre conteneur (.MOV ou .MP4), votre codec 8-bit/10-bit et, uniquement si souhaité, un modèle de super-résolution IA téléchargé au clic.",
      },
      {
        title: "Exportez en file sécurisée",
        description:
          "Suivez la progression vidéo par vidéo et comparez le résultat dans le lecteur intégré avec lecture image par image.",
      },
    ],
    noteLabel: "Bon à savoir :",
    note: "Par défaut à chaque ouverture, l’amélioration IA reste sur « Aucun » afin de garantir un transcodage fidèle et rapide tant que vous ne demandez pas de traitement neuronal.",
  },
  downloads: {
    eyebrow: "Téléchargements",
    title: { pre: "Télécharger ", accent: "AV X-Scaler" },
    description:
      "Gratuit, open source (licence MIT) et sans inscription. Choisissez le paquet correspondant à votre ordinateur.",
    recommended: "Recommandé pour cet appareil",
    windowsSetup: {
      title: "Windows — Installateur",
      subtitle: "Assistant d’installation complet (NSIS x64)",
      compatibility: "Windows 10 et Windows 11 (64 bits)",
      bullets: [
        "Raccourcis Bureau et menu Démarrer automatiques",
        "Accélération DirectML / NVENC / QSV / AMF",
        "Désinstallation propre via Windows",
      ],
      cta: "Télécharger l’installateur (.zip)",
    },
    windowsPortable: {
      title: "Windows — Version portable",
      subtitle: "Exécutable autonome sans installation",
      compatibility: "Windows 10 et Windows 11 (64 bits)",
      bullets: [
        "Se lance directement depuis un dossier ou une clé USB",
        "Mêmes fonctionnalités IA & codecs Haute Qualité",
        "Aucune modification de la base de registre",
      ],
      cta: "Télécharger la version portable (.zip)",
    },
    macUniversal: {
      title: "macOS — DMG Universel",
      subtitle: "Apple Silicon (M1–M4) & Mac Intel réunis",
      compatibility: "macOS 12 Monterey ou plus récent",
      bullets: [
        "Binaire universel natif arm64 + x86_64",
        "Apple VideoToolbox & accélération CoreML",
        "Installation par glisser-déposer dans Applications",
      ],
      cta: "Télécharger pour macOS (.dmg)",
    },
    macNotice:
      "Vous consultez cette page depuis un Mac : téléchargez le DMG Universel compatible Apple Silicon (M1/M2/M3/M4) et Mac Intel.",
    installWin: {
      title: "Installation rapide — Windows",
      steps: [
        "Téléchargez et décompressez l’archive .zip (installateur ou version portable), puis lancez l’exécutable .exe.",
        "Si Windows SmartScreen affiche un avertissement (exécutable non encore signé), cliquez sur « Informations complémentaires » puis « Exécuter quand même ».",
        "Acceptez la notice d’utilisation locale au premier lancement et importez votre premier média.",
      ],
    },
    installMac: {
      title: "Installation rapide — macOS",
      steps: [
        "Ouvrez le fichier AV-X-Scaler-1.4-macos-universal.dmg puis glissez AV X-Scaler dans le dossier Applications.",
        "Au premier lancement, si macOS affiche un avertissement développeur non vérifié : clic droit sur l’app → Ouvrir (ou Réglages Système → Confidentialité et sécurité → Ouvrir quand même).",
        "Acceptez les conditions locales et sélectionnez vos vidéos à agrandir ou transcoder.",
      ],
    },
    sizeWindowsSetup: "Archive .zip (installateur)",
    sizeWindowsPortable: "Archive .zip (portable)",
    sizeMac: "Universal .dmg",
    freeLabel: "gratuit · MIT",
    releaseNote: {
      eyebrow: "Transparence & intégrité",
      title: "Code source, notes de version et premier lancement",
      description:
        "AV X-Scaler est un logiciel gratuit publié sous licence MIT. Les modèles IA ONNX se téléchargent uniquement lorsque vous cliquez sur un préréglage IA dans l’interface.",
      steps: [
        "Tout le traitement vidéo et neuronal s’exécute localement sur votre carte graphique ou processeur.",
        "Aucune clé API ni création de compte n’est nécessaire.",
        "Les empreintes SHA-256 publiées permettent de vérifier l’intégrité de chaque téléchargement.",
      ],
      checksumsCta: "Empreintes SHA-256",
      githubCta: "Voir le dépôt sur GitHub",
    },
  },
  donation: {
    eyebrow: "Soutenir le projet",
    titlePre: "Un logiciel gratuit, soutenu par ",
    titleAccent: "vos dons",
    description:
      "AV X-Scaler est développé de manière indépendante et distribué gratuitement, sans publicité ni abonnement. Si l’outil vous fait gagner du temps en post-production, vous pouvez soutenir ses mises à jour.",
    cta: "Faire un don via PayPal",
    back: "Retour aux téléchargements",
    note: "Paiement sécurisé sur PayPal · Aucun compte Angeli Visions requis",
    qrTitle: "Scanner pour faire un don",
    qrHint: "Même QR code PayPal que dans l’application",
    qrAlt: "QR code PayPal pour soutenir AV X-Scaler et Angeli Visions",
  },
  faq: {
    eyebrow: "FAQ",
    title: { pre: "Questions ", accent: "fréquentes" },
    description: "Tout ce qu’il faut savoir avant d’intégrer AV X-Scaler dans votre flux vidéo.",
    items: [
      {
        question: "Mes vidéos sont-elles envoyées sur Internet pendant l’upscale ?",
        answer:
          "Non, jamais. L’analyse, l’upscaling, l’inférence IA ONNX et l’encodage s’exécutent à 100 % sur votre ordinateur. Seul le téléchargement initial d’un modèle IA utilise Internet, et uniquement quand vous cliquez dessus.",
      },
      {
        question: "Quelle différence entre l’upscaling classique et l’amélioration IA ?",
        answer:
          "En mode « Aucun » (actif par défaut), AV X-Scaler redimensionne et ré-encode rapidement sans inventer de textures. Les modes IA (SPAN, RealPLKSR, Nomos) appliquent une super-résolution neuronale image par image pour restaurer les détails fins.",
      },
      {
        question: "Puis-je conserver la transparence (couche alpha) de mes exports ?",
        answer:
          "Oui. AV X-Scaler détecte automatiquement les fichiers dotés d’une couche alpha (affichée dans la colonne dédiée) et propose des profils compatibles comme Apple ProRes 4444 pour préserver la transparence en montage ou compositing.",
      },
      {
        question: "Mon GPU intégré ou Apple Silicon est-il pris en charge ?",
        answer:
          "Oui. Sur Windows, l’application exploite DirectML ainsi que les encodeurs matériels NVIDIA NVENC, Intel Quick Sync et AMD AMF. Sur Mac, elle s’appuie sur Apple VideoToolbox et CoreML, avec repli CPU automatique si besoin.",
      },
      {
        question: "Que se passe-t-il si je ferme la fenêtre pendant une conversion longue ?",
        answer:
          "Une boîte de dialogue bloque la fermeture accidentelle et vous laisse le choix entre poursuivre l’export ou stopper proprement les processus en cours avant de quitter.",
      },
      {
        question: "AV X-Scaler est-il vraiment gratuit et sans filigrane ?",
        answer:
          "Oui. Toutes les résolutions, les codecs 10-bit et les exports par lots sont débloqués gratuitement sans filigrane ni limite de durée.",
      },
    ],
  },
  footer: {
    tagline: "Upscaler vidéo IA & transcodeur Haute Qualité",
    description:
      "Application gratuite Windows & macOS développée par Angeli Visions pour agrandir et transcoder vos vidéos localement.",
    appColumn: "Application",
    siteColumn: "Angeli Visions",
    contactColumn: "Contact & soutien",
    site: "Accueil du site",
    legal: "Mentions légales",
    privacy: "Confidentialité",
    donate: "Faire un don",
    rights: "Tous droits réservés.",
    disclaimer: "Windows et macOS sont des marques de leurs éditeurs respectifs.",
  },
}

const en: LandingContent = {
  lang: "en",
  meta: {
    title: "AV X-Scaler — Local AI Video Upscaler & High-Quality Transcoder (Windows & macOS)",
    description:
      "Upscale and transcode your videos up to 4K/8K offline with no cloud upload: ProRes 4444, DNxHR, H.265 10-bit, alpha channel detection and local ONNX AI super-resolution.",
    keywords: [
      "AV X-Scaler",
      "AI video upscaler",
      "local video super-resolution",
      "ProRes transcoder",
      "DNxHR",
      "H.265 10-bit",
      "alpha channel video",
      "ONNX",
      "Windows",
      "macOS",
      "Angeli Visions",
    ],
  },
  nav: {
    features: "Features",
    how: "How it works",
    downloads: "Downloads",
    faq: "FAQ",
    support: "Support",
    download: "Download",
    language: "Switch language",
  },
  hero: {
    badge: "New · Version 1.4",
    free: "Free · 100% local",
    kicker: "AV X-Scaler",
    tagline: "Easily upscale all your videos for an Ultra High Definition result",
    title: {
      pre: "Easily upscale all your videos for an ",
      accent: "Ultra High Definition",
      post: " result",
    },
    description:
      "AV X-Scaler combines ×1 to ×4 scaling, on-demand ONNX neural super-resolution and 8-bit / 10-bit mastering codecs inside a clean dark workspace. Every file stays on your machine.",
    ctaDownload: "Download for free",
    ctaFeatures: "Explore features",
    meta: ["Windows 10 & 11", "macOS Apple Silicon & Intel", "100% local, zero watermarks"],
  },
  mock: {
    aria:
      "AV X-Scaler v1.4 interface preview showing the media queue with alpha channel detection, scaling presets, ProRes or H.265 10-bit output and local AI options.",
    title: "AV X-Scaler · v1.4",
    readyLabel: "Hardware engine ready",
    columns: {
      file: "Media",
      res: "Dimensions",
      codec: "Codec",
      alpha: "Alpha channel",
      status: "Status",
    },
    alphaYes: "Yes",
    alphaNo: "-",
    statusDone: "100% · Ready",
    statusQueue: "Queued",
    scaleLabel: "Scale",
    codecLabel: "Master Codec",
    aiLabel: "AI Enhancement",
    aiNone: "None",
    aiBalanced: "Balanced · RealPLKSR",
    slidersLabel: "Sharpness",
    sharpnessMedium: "Medium (0.35)",
    exportCta: "Export queue (2)",
    footerNote: "100% local processing · Active render quit protection",
  },
  features: {
    eyebrow: "Features",
    title: { pre: "Mastering precision, ", accent: "local speed" },
    description:
      "Built for editors, motion designers and creators: clear controls, predictable results and offline execution.",
    items: [
      {
        title: "Precision ×1 to ×4 scaling",
        description:
          "Double, triple or quadruple clip resolution without distortion while preserving frame timing or converting frame rates cleanly.",
      },
      {
        title: "On-demand local AI super-resolution",
        description:
          "Defaults to None so source footage stays untouched unless requested. Enable SPAN, RealPLKSR, Nomos or custom .onnx models with intuitive Low / Medium / High sliders.",
      },
      {
        title: "8-bit & 10-bit High-Quality codecs",
        description:
          "Export to Apple ProRes (Proxy through 4444), Avid DNxHR, DNxHD, H.264, H.265 or AV1, with audio passthrough, removal or WAV 16/24-bit, ALAC, AAC and MP3 transcoding.",
      },
      {
        title: "Alpha channel column & filter",
        description:
          "Automatically checks transparency on import (“Yes” / “-”), sorts your queue and filters clips carrying an alpha channel in one click.",
      },
      {
        title: "GPU acceleration & automatic fallback",
        description:
          "Harnesses NVIDIA NVENC, Intel QSV, AMD AMF, Apple VideoToolbox plus DirectML and CoreML for AI inference, falling back seamlessly if needed.",
      },
      {
        title: "100% offline, free and 4 languages",
        description:
          "No cloud uploads, no subscriptions, no telemetry. Full UI in English, French, German and Spanish.",
      },
    ],
    highlights: [
      {
        title: "Built-in preview & comparator",
        description:
          "Auto-loop playback, frame-by-frame stepping and Source vs Exported toggle right inside the app.",
      },
      {
        title: "Ordered batch queue",
        description:
          "Drag and drop clips or folders, filter by resolution, codec or alpha and process batches unattended.",
      },
      {
        title: "Render quit protection",
        description:
          "Prevents accidental window closure during an active conversion and cleanly terminates workers if you choose to stop.",
      },
      {
        title: "Privacy & GDPR ready",
        description:
          "One-time startup terms acceptance and strict local execution — your media never leaves your drive.",
      },
    ],
  },
  steps: {
    eyebrow: "How it works",
    title: { pre: "From raw clip to ", accent: "4K/8K master ", post: "in 3 steps" },
    description:
      "No scripts or terminal commands: drop your footage, pick a high-quality profile and start exporting.",
    items: [
      {
        title: "Import your videos",
        description:
          "Drag files into AV X-Scaler. Thumbnails, dimensions, codec, audio format and alpha channel status appear automatically.",
      },
      {
        title: "Set scale, codec & optional AI",
        description:
          "Pick ×1 to ×4, .MOV or .MP4 container, 8-bit/10-bit codec and optionally click a neural model to download it once in the background.",
      },
      {
        title: "Export & inspect locally",
        description:
          "Track live per-clip progress and review the output frame by frame in the built-in player.",
      },
    ],
    noteLabel: "Good to know:",
    note: "AI enhancement always resets to “None” on startup so fast standard transcoding never runs heavy neural filtering unless you explicitly ask for it.",
  },
  downloads: {
    eyebrow: "Downloads",
    title: { pre: "Download ", accent: "AV X-Scaler" },
    description:
      "Free, MIT open-source and registration-free. Pick the package built for your operating system.",
    recommended: "Recommended for this device",
    windowsSetup: {
      title: "Windows — Installer",
      subtitle: "Guided desktop setup (NSIS x64)",
      compatibility: "Windows 10 & Windows 11 (64-bit)",
      bullets: [
        "Desktop & Start Menu shortcuts included",
        "DirectML / NVENC / QSV / AMF acceleration",
        "Clean Windows uninstaller",
      ],
      cta: "Download installer (.zip)",
    },
    windowsPortable: {
      title: "Windows — Portable",
      subtitle: "Standalone executable, zero install",
      compatibility: "Windows 10 & Windows 11 (64-bit)",
      bullets: [
        "Run directly from any folder or USB drive",
        "All high-quality codecs & local AI models included",
        "Leaves Windows registry untouched",
      ],
      cta: "Download portable (.zip)",
    },
    macUniversal: {
      title: "macOS — Universal DMG",
      subtitle: "Apple Silicon (M1–M4) & Intel Mac",
      compatibility: "macOS 12 Monterey or later",
      bullets: [
        "Native Universal binary (arm64 + x86_64)",
        "Apple VideoToolbox & CoreML acceleration",
        "Drag-and-drop install to Applications",
      ],
      cta: "Download for macOS (.dmg)",
    },
    macNotice:
      "You are visiting from a Mac: download the Universal DMG compatible with both Apple Silicon (M1–M4) and Intel Macs.",
    installWin: {
      title: "Quick install — Windows",
      steps: [
        "Download and extract the .zip archive (installer or portable build), then launch the .exe file.",
        "If Windows SmartScreen shows a warning on an unsigned build, click “More info” then “Run anyway”.",
        "Accept the local Terms notice on first launch and drop your first clip.",
      ],
    },
    installMac: {
      title: "Quick install — macOS",
      steps: [
        "Open AV-X-Scaler-1.4-macos-universal.dmg and drag AV X-Scaler into Applications.",
        "On first launch, if macOS shows an unidentified developer prompt: right-click the app → Open (or System Settings → Privacy & Security → Open Anyway).",
        "Accept the local terms notice and load your footage.",
      ],
    },
    sizeWindowsSetup: "Installer .zip",
    sizeWindowsPortable: "Portable .zip",
    sizeMac: "Universal .dmg",
    freeLabel: "free · MIT",
    releaseNote: {
      eyebrow: "Transparency & integrity",
      title: "Open source, releases & offline models",
      description:
        "AV X-Scaler is free software released under the MIT license. Neural ONNX models are downloaded only when you explicitly click an AI preset.",
      steps: [
        "All video encoding and AI inference happen locally on your GPU or CPU.",
        "No API keys, cloud credits or user accounts required.",
        "Published SHA-256 checksums let you verify the integrity of every download.",
      ],
      checksumsCta: "SHA-256 checksums",
      githubCta: "View repository on GitHub",
    },
  },
  donation: {
    eyebrow: "Support the project",
    titlePre: "Free software, powered by ",
    titleAccent: "your donations",
    description:
      "AV X-Scaler is independently built and offered free without ads or paywalls. If it saves you time in editing or grading, consider supporting future updates.",
    cta: "Donate via PayPal",
    back: "Back to downloads",
    note: "Secure PayPal checkout · No Angeli Visions account required",
    qrTitle: "Scan to donate",
    qrHint: "Same PayPal QR code shown inside the app",
    qrAlt: "PayPal QR code to support AV X-Scaler and Angeli Visions",
  },
  faq: {
    eyebrow: "FAQ",
    title: { pre: "Frequently asked ", accent: "questions" },
    description: "Everything you need to know before adding AV X-Scaler to your workflow.",
    items: [
      {
        question: "Are my video files uploaded to the cloud during upscaling?",
        answer:
          "Never. Inspection, upscaling, ONNX neural inference and encoding run 100% locally on your computer. Internet access is only used if you click to download an optional AI model.",
      },
      {
        question: "How is standard scaling different from AI enhancement?",
        answer:
          "In “None” mode (default), AV X-Scaler resizes and transcodes quickly without synthesizing artificial detail. AI presets (SPAN, RealPLKSR, Nomos) restore fine textures frame by frame.",
      },
      {
        question: "Does it preserve alpha channel transparency?",
        answer:
          "Yes. AV X-Scaler inspects transparency on import, highlights it in the Alpha channel column and supports alpha-capable output formats such as Apple ProRes 4444.",
      },
      {
        question: "Are integrated GPUs and Apple Silicon supported?",
        answer:
          "Yes. Windows builds support DirectML plus NVENC, Intel QSV and AMD AMF hardware encoders; macOS builds use Apple VideoToolbox and CoreML with automatic CPU fallback.",
      },
      {
        question: "What happens if I try closing the app mid-render?",
        answer:
          "A confirmation modal protects active exports so you can either keep converting or stop background workers cleanly before exiting.",
      },
      {
        question: "Is AV X-Scaler completely free with no watermarks?",
        answer:
          "Yes. Every resolution up to ×4, 10-bit mastering codecs and batch exports are unlocked free of charge without watermarks or time limits.",
      },
    ],
  },
  footer: {
    tagline: "Local AI video upscaler & High-Quality transcoder",
    description:
      "Free Windows & macOS desktop tool by Angeli Visions to upscale and transcode footage locally.",
    appColumn: "Application",
    siteColumn: "Angeli Visions",
    contactColumn: "Contact & support",
    site: "Main website",
    legal: "Legal notice",
    privacy: "Privacy policy",
    donate: "Donate",
    rights: "All rights reserved.",
    disclaimer: "Windows and macOS are trademarks of their respective owners.",
  },
}

const de: LandingContent = {
  lang: "de",
  meta: {
    title: "AV X-Scaler — Lokaler KI-Video-Upscaler & High-Quality-Transcoder (Windows & macOS)",
    description:
      "Videos lokal auf 4K/8K hochskalieren und transkodieren ohne Cloud: ProRes 4444, DNxHR, H.265 10-Bit, Alphakanal-Erkennung und ONNX-KI-Super-Resolution.",
    keywords: [
      "AV X-Scaler",
      "KI Video Upscaler",
      "Video hochskalieren lokal",
      "ProRes Transcoder",
      "DNxHR",
      "H.265 10-Bit",
      "Alphakanal Video",
      "ONNX",
      "Windows",
      "macOS",
      "Angeli Visions",
    ],
  },
  nav: {
    features: "Funktionen",
    how: "So funktioniert’s",
    downloads: "Downloads",
    faq: "FAQ",
    support: "Unterstützen",
    download: "Herunterladen",
    language: "Sprache wechseln",
  },
  hero: {
    badge: "Neu · Version 1.4",
    free: "Kostenlos · 100 % lokal",
    kicker: "AV X-Scaler",
    tagline: "Skalieren Sie alle Ihre Videos einfach für ein gestochen scharfes Ultra-HD-Ergebnis",
    title: {
      pre: "Skalieren Sie alle Ihre Videos einfach für ein ",
      accent: "Ultra-HD-Ergebnis",
      post: "",
    },
    description:
      "AV X-Scaler vereint Skalierung von ×1 bis ×4, optionale ONNX-KI-Super-Resolution sowie hochwertige 8-Bit- und 10-Bit-Codecs in einer klaren dunklen Oberfläche — komplett offline.",
    ctaDownload: "Kostenlos herunterladen",
    ctaFeatures: "Funktionen entdecken",
    meta: ["Windows 10 & 11", "macOS Apple Silicon & Intel", "100 % lokal ohne Wasserzeichen"],
  },
  mock: {
    aria:
      "Vorschau von AV X-Scaler v1.4 mit Medienliste, Alphakanal-Spalte, Skalierungsfaktor, ProRes- oder H.265-10-Bit-Codec und lokaler KI-Verarbeitung.",
    title: "AV X-Scaler · v1.4",
    readyLabel: "Hardware-Engine bereit",
    columns: {
      file: "Datei",
      res: "Auflösung",
      codec: "Codec",
      alpha: "Alphakanal",
      status: "Status",
    },
    alphaYes: "Ja",
    alphaNo: "-",
    statusDone: "100 % · Fertig",
    statusQueue: "Wartend",
    scaleLabel: "Faktor",
    codecLabel: "Master-Codec",
    aiLabel: "KI-Verbesserung",
    aiNone: "Keine",
    aiBalanced: "Ausgewogen · RealPLKSR",
    slidersLabel: "Schärfe",
    sharpnessMedium: "Mittel (0.35)",
    exportCta: "Stapel exportieren (2)",
    footerNote: "100 % lokale Verarbeitung · Beenden-Schutz aktiv",
  },
  features: {
    eyebrow: "Funktionen",
    title: { pre: "Master-Präzision, ", accent: "lokale Leistung" },
    description:
      "Für Cutter, Motion Designer und Kreative: präzise Parameter, volle Kontrolle und Offline-Betrieb.",
    items: [
      {
        title: "Präzise Skalierung ×1 bis ×4",
        description:
          "Verdoppeln, verdreifachen oder vervierfachen Sie die Videoauflösung verzerrungsfrei bei exakter Framerate oder sauberer Bildratenwandlung.",
      },
      {
        title: "Lokale KI-Super-Resolution auf Abruf",
        description:
          "Startet immer auf „Keine“, um Originalmaterial zu schützen. Aktivieren Sie bei Bedarf SPAN, RealPLKSR, Nomos oder eigene .onnx-Modelle mit einfachen Reglern (Schwach / Mittel / Stark).",
      },
      {
        title: "Hochwertige 8-Bit- & 10-Bit-Codecs",
        description:
          "Export in Apple ProRes (Proxy bis 4444), Avid DNxHR, DNxHD, H.264, H.265 oder AV1 — Audio unverändert übernehmen, entfernen oder in WAV 16/24-Bit, ALAC, AAC bzw. MP3 wandeln.",
      },
      {
        title: "Alphakanal-Spalte & Filter",
        description:
          "Erkennt Transparenz direkt beim Laden („Ja“ / „-“), sortiert die Liste und filtert gezielt nach Clips mit Alphakanal.",
      },
      {
        title: "GPU-Beschleunigung & Fallback",
        description:
          "Nutzt NVIDIA NVENC, Intel QSV, AMD AMF, Apple VideoToolbox sowie DirectML und CoreML für KI-Inferenz inklusive automatischem CPU-Fallback.",
      },
      {
        title: "100 % offline, kostenlos & 4 Sprachen",
        description:
          "Kein Cloud-Upload, kein Abo, keine Telemetrie. Vollständig auf Deutsch, Französisch, Englisch und Spanisch.",
      },
    ],
    highlights: [
      {
        title: "Integrierte Vorschau",
        description:
          "Automatische Endlosschleife, Einzelbild-Stepping und direkter Quelle-/Export-Vergleich im Player.",
      },
      {
        title: "Geordnete Stapelverarbeitung",
        description:
          "Clips per Drag-and-drop importieren, filtern und nacheinander automatisch exportieren.",
      },
      {
        title: "Schutz vor versehentlichem Schließen",
        description:
          "Warnt beim Schließen während eines Exports und beendet aktive Prozesse sauber auf Wunsch.",
      },
      {
        title: "Datenschutz & DSGVO",
        description:
          "Einmalige Zustimmung beim Start, strikt lokale Verarbeitung — keine Mediendaten verlassen Ihren Rechner.",
      },
    ],
  },
  steps: {
    eyebrow: "So funktioniert’s",
    title: { pre: "Vom Rohclip zum ", accent: "4K/8K-Master ", post: "in 3 Schritten" },
    description:
      "Ohne Skripte oder Kommandozeile: Clips laden, Profil wählen und Export starten.",
    items: [
      {
        title: "Medien importieren",
        description:
          "Videos in AV X-Scaler ziehen. Vorschaubild, Auflösung, Codec, Audio und Alphakanal werden sofort ermittelt.",
      },
      {
        title: "Faktor, Codec & KI wählen",
        description:
          "×1 bis ×4, .MOV oder .MP4, 8-Bit/10-Bit-Codec festlegen und nur bei Bedarf ein KI-Modell per Klick laden.",
      },
      {
        title: "Sicher exportieren & prüfen",
        description:
          "Fortschritt pro Datei verfolgen und das Ergebnis Bild für Bild im integrierten Player vergleichen.",
      },
    ],
    noteLabel: "Gut zu wissen:",
    note: "Die KI-Verbesserung bleibt bei jedem Start auf „Keine“, damit schnelle Standard-Transkodierungen nie ungewollt Rechenzeit beanspruchen.",
  },
  downloads: {
    eyebrow: "Downloads",
    title: { pre: "AV X-Scaler ", accent: "herunterladen" },
    description:
      "Kostenlos, Open Source (MIT-Lizenz) und ohne Registrierung. Wählen Sie das passende Paket für Ihr System.",
    recommended: "Empfohlen für dieses Gerät",
    windowsSetup: {
      title: "Windows — Installer",
      subtitle: "Geführte Installation (NSIS x64)",
      compatibility: "Windows 10 & Windows 11 (64-Bit)",
      bullets: [
        "Desktop- & Startmenü-Verknüpfungen inklusive",
        "DirectML / NVENC / QSV / AMF Unterstützung",
        "Saubere Deinstallation über Windows",
      ],
      cta: "Installer laden (.zip)",
    },
    windowsPortable: {
      title: "Windows — Portable",
      subtitle: "Eigenständige Anwendung ohne Installation",
      compatibility: "Windows 10 & Windows 11 (64-Bit)",
      bullets: [
        "Direkt aus jedem Ordner oder vom USB-Stick starten",
        "Alle hochwertigen Codecs & lokalen KI-Modelle",
        "Keine Einträge in der Windows-Registry",
      ],
      cta: "Portable laden (.zip)",
    },
    macUniversal: {
      title: "macOS — Universal DMG",
      subtitle: "Apple Silicon (M1–M4) & Intel-Mac",
      compatibility: "macOS 12 Monterey oder neuer",
      bullets: [
        "Natives Universal-Binary (arm64 + x86_64)",
        "Apple VideoToolbox & CoreML Beschleunigung",
        "Einfach in den Programme-Ordner ziehen",
      ],
      cta: "Für macOS laden (.dmg)",
    },
    macNotice:
      "Sie besuchen diese Seite mit einem Mac: Laden Sie das Universal-DMG für Apple Silicon (M1–M4) und Intel-Macs.",
    installWin: {
      title: "Schnellinstallation — Windows",
      steps: [
        "Laden und entpacken Sie das .zip-Archiv (Installer oder Portable) und starten Sie die .exe-Datei.",
        "Falls Windows SmartScreen bei unsignierten Builds warnt: „Weitere Informationen“ → „Trotzdem ausführen“ wählen.",
        "Lokale Nutzungsbedingungen einmalig bestätigen und Videos importieren.",
      ],
    },
    installMac: {
      title: "Schnellinstallation — macOS",
      steps: [
        "Öffnen Sie AV-X-Scaler-1.4-macos-universal.dmg und ziehen Sie AV X-Scaler in „Programme“.",
        "Beim ersten Start bei Gatekeeper-Meldung: Rechtsklick auf die App → Öffnen (oder Systemeinstellungen → Datenschutz & Sicherheit → Dennoch öffnen).",
        "Lokale Bedingungen bestätigen und Videoclips importieren.",
      ],
    },
    sizeWindowsSetup: "Installer .zip",
    sizeWindowsPortable: "Portable .zip",
    sizeMac: "Universal .dmg",
    freeLabel: "kostenlos · MIT",
    releaseNote: {
      eyebrow: "Transparenz & Sicherheit",
      title: "Quellcode, Releases & Offline-Modelle",
      description:
        "AV X-Scaler steht kostenlos unter der MIT-Lizenz. ONNX-Modelle werden ausschließlich beim aktiven Klick auf ein KI-Preset geladen.",
      steps: [
        "Sämtliche Video- und KI-Berechnungen laufen lokal auf GPU oder CPU.",
        "Keine API-Schlüssel und kein Benutzerkonto erforderlich.",
        "Veröffentlichte SHA-256-Prüfsummen ermöglichen die Integritätsprüfung jedes Downloads.",
      ],
      checksumsCta: "SHA-256-Prüfsummen",
      githubCta: "Repository auf GitHub ansehen",
    },
  },
  donation: {
    eyebrow: "Projekt unterstützen",
    titlePre: "Kostenlose Software, getragen von ",
    titleAccent: "Ihren Spenden",
    description:
      "AV X-Scaler wird unabhängig entwickelt und kostenlos ohne Werbung oder Abo bereitgestellt. Wenn Ihnen das Tool bei der Postproduktion hilft, freuen wir uns über Ihre Unterstützung.",
    cta: "Über PayPal spenden",
    back: "Zurück zu den Downloads",
    note: "Sichere Zahlung über PayPal · Kein Angeli Visions Konto nötig",
    qrTitle: "Zum Spenden scannen",
    qrHint: "Derselbe PayPal-QR-Code wie in der App",
    qrAlt: "PayPal-QR-Code zur Unterstützung von AV X-Scaler und Angeli Visions",
  },
  faq: {
    eyebrow: "FAQ",
    title: { pre: "Häufige ", accent: "Fragen" },
    description: "Alles Wichtige vor dem Einsatz von AV X-Scaler in Ihrem Workflow.",
    items: [
      {
        question: "Werden meine Videos beim Hochskalieren hochgeladen?",
        answer:
          "Nein, niemals. Analyse, Skalierung, ONNX-KI und Encodierung laufen zu 100 % lokal auf Ihrem Computer.",
      },
      {
        question: "Was unterscheidet Standard-Skalierung von der KI-Verbesserung?",
        answer:
          "Im Standardmodus „Keine“ wird schnell ohne künstliche Texturen skaliert und transkodiert. Die KI-Modelle (SPAN, RealPLKSR, Nomos) rekonstruieren feine Details Bild für Bild.",
      },
      {
        question: "Bleibt ein vorhandener Alphakanal erhalten?",
        answer:
          "Ja. AV X-Scaler erkennt Transparenz automatisch, zeigt sie in der Alphakanal-Spalte an und unterstützt Ausgabeprofile wie Apple ProRes 4444.",
      },
      {
        question: "Werden integrierte GPUs und Apple Silicon unterstützt?",
        answer:
          "Ja. Unter Windows werden DirectML, NVIDIA NVENC, Intel QSV und AMD AMF genutzt; unter macOS Apple VideoToolbox und CoreML mit automatischem CPU-Fallback.",
      },
      {
        question: "Was passiert beim Schließen während einer laufenden Konvertierung?",
        answer:
          "Ein Bestätigungsdialog schützt laufende Exporte und erlaubt das Weiterführen oder das saubere Beenden aller aktiven Prozesse.",
      },
      {
        question: "Ist AV X-Scaler wirklich kostenlos und ohne Wasserzeichen?",
        answer:
          "Ja. Alle Auflösungen bis ×4, 10-Bit-Codecs und Stapel-Exporte sind dauerhaft kostenlos und ohne Wasserzeichen nutzbar.",
      },
    ],
  },
  footer: {
    tagline: "Lokaler KI-Video-Upscaler & High-Quality-Transcoder",
    description:
      "Kostenlose Desktop-App für Windows & macOS von Angeli Visions für lokale Video-Skalierung und Transcodierung.",
    appColumn: "Anwendung",
    siteColumn: "Angeli Visions",
    contactColumn: "Kontakt & Hilfe",
    site: "Hauptseite",
    legal: "Impressum",
    privacy: "Datenschutz",
    donate: "Spenden",
    rights: "Alle Rechte vorbehalten.",
    disclaimer: "Windows und macOS sind Marken ihrer jeweiligen Eigentümer.",
  },
}

const es: LandingContent = {
  lang: "es",
  meta: {
    title: "AV X-Scaler — Escalador de vídeo IA local y transcodificador de Alta Calidad (Windows & macOS)",
    description:
      "Escala y transcodifica tus vídeos hasta 4K/8K sin subir nada a la nube: ProRes 4444, DNxHR, H.265 10 bits, detección de canal alfa y superresolución IA local.",
    keywords: [
      "AV X-Scaler",
      "escalador vídeo IA",
      "superresolución vídeo local",
      "transcodificador ProRes",
      "DNxHR",
      "H.265 10 bits",
      "canal alfa vídeo",
      "ONNX",
      "Windows",
      "macOS",
      "Angeli Visions",
    ],
  },
  nav: {
    features: "Funciones",
    how: "Cómo funciona",
    downloads: "Descargas",
    faq: "FAQ",
    support: "Apoyar",
    download: "Descargar",
    language: "Cambiar idioma",
  },
  hero: {
    badge: "Nuevo · Versión 1.4",
    free: "Gratis · 100 % local",
    kicker: "AV X-Scaler",
    tagline: "Agranda fácilmente todos tus vídeos para un resultado en Muy Alta Definición",
    title: {
      pre: "Agranda fácilmente todos tus vídeos para un resultado en ",
      accent: "Muy Alta Definición",
      post: "",
    },
    description:
      "AV X-Scaler reúne escalado ×1 a ×4, superresolución neuronal ONNX bajo demanda y códecs profesionales de 8 y 10 bits en una interfaz oscura y clara. Todos tus archivos permanecen en tu equipo.",
    ctaDownload: "Descargar gratis",
    ctaFeatures: "Ver funciones",
    meta: ["Windows 10 y 11", "macOS Apple Silicon e Intel", "100 % local sin marcas de agua"],
  },
  mock: {
    aria:
      "Vista previa de AV X-Scaler v1.4 con lista de medios, columna Canal alfa, factor de escala, códec ProRes o H.265 10 bits y aceleración IA local.",
    title: "AV X-Scaler · v1.4",
    readyLabel: "Motor hardware listo",
    columns: {
      file: "Archivo",
      res: "Dimensiones",
      codec: "Códec",
      alpha: "Canal alfa",
      status: "Estado",
    },
    alphaYes: "Sí",
    alphaNo: "-",
    statusDone: "100 % · Listo",
    statusQueue: "En cola",
    scaleLabel: "Escala",
    codecLabel: "Códec Máster",
    aiLabel: "Mejora IA",
    aiNone: "Ninguno",
    aiBalanced: "Equilibrado · RealPLKSR",
    slidersLabel: "Nitidez",
    sharpnessMedium: "Medio (0.35)",
    exportCta: "Exportar lote (2)",
    footerNote: "Proceso 100 % local · Protección ante cierre activa",
  },
  features: {
    eyebrow: "Funciones",
    title: { pre: "Precisión Máster, ", accent: "potencia local" },
    description:
      "Diseñado para editores, motion designers y creadores: controles claros, resultados predecibles y ejecución sin conexión.",
    items: [
      {
        title: "Escalado de precisión ×1 a ×4",
        description:
          "Duplica, triplica o cuadruplica la resolución sin deformaciones, manteniendo los fotogramas exactos o convirtiendo la tasa de FPS con limpieza.",
      },
      {
        title: "Mejora IA local bajo demanda",
        description:
          "Inicia siempre en «Ninguno» para respetar el original. Activa SPAN, RealPLKSR, Nomos o un modelo .onnx propio con controles claros Bajo / Medio / Alto.",
      },
      {
        title: "Códecs de Alta Calidad en 8 y 10 bits",
        description:
          "Exporta en Apple ProRes (Proxy hasta 4444), Avid DNxHR, DNxHD, H.264, H.265 o AV1, manteniendo, quitando o transcodificando audio a WAV 16/24 bits, ALAC, AAC o MP3.",
      },
      {
        title: "Columna y filtro Canal alfa",
        description:
          "Detecta transparencia automáticamente al importar («Sí» / «-»), ordena la lista y filtra vídeos con canal alfa en un clic.",
      },
      {
        title: "Aceleración GPU con respaldo automático",
        description:
          "Aprovecha NVIDIA NVENC, Intel QSV, AMD AMF, Apple VideoToolbox además de DirectML y CoreML para IA, cambiando a CPU automáticamente si hace falta.",
      },
      {
        title: "100 % local, gratis y en 4 idiomas",
        description:
          "Sin subidas a la nube, sin suscripciones ni telemetría. Disponible en español, francés, inglés y alemán.",
      },
    ],
    highlights: [
      {
        title: "Previsualización integrada",
        description:
          "Reproducción en bucle, avance fotograma a fotograma y comparativa Original / Exportado dentro de la app.",
      },
      {
        title: "Cola por lotes ordenada",
        description:
          "Arrastra archivos o carpetas, filtra por resolución, códec o alfa y procesa el lote en secuencia.",
      },
      {
        title: "Protección frente a cierres",
        description:
          "Evita cerrar la aplicación por error durante un render y detiene los procesos de forma limpia si decides salir.",
      },
      {
        title: "Privacidad y RGPD",
        description:
          "Aceptación única al inicio y ejecución estrictamente local: tus archivos nunca salen de tu disco.",
      },
    ],
  },
  steps: {
    eyebrow: "Cómo funciona",
    title: { pre: "Del archivo bruto al ", accent: "máster 4K/8K ", post: "en 3 pasos" },
    description:
      "Sin scripts ni línea de comandos: importa tus clips, elige tu perfil de alta calidad y exporta.",
    items: [
      {
        title: "Importa tus vídeos",
        description:
          "Arrastra tus archivos a AV X-Scaler. Se generan miniaturas y se detectan resolución, códec, audio y canal alfa.",
      },
      {
        title: "Configura escala, códec e IA opcional",
        description:
          "Elige ×1 a ×4, contenedor .MOV o .MP4, códec de 8 o 10 bits y descarga un modelo IA con un clic solo cuando lo necesites.",
      },
      {
        title: "Exporta y verifica en local",
        description:
          "Sigue el progreso de cada clip y revisa el resultado fotograma a fotograma en el reproductor integrado.",
      },
    ],
    noteLabel: "Importante:",
    note: "La mejora IA siempre arranca en «Ninguno» al abrir el software para no aplicar filtros pesados cuando solo buscas una transcodificación rápida.",
  },
  downloads: {
    eyebrow: "Descargas",
    title: { pre: "Descargar ", accent: "AV X-Scaler" },
    description:
      "Gratuito, código abierto (licencia MIT) y sin registro. Elige el paquete adecuado para tu ordenador.",
    recommended: "Recomendado para este equipo",
    windowsSetup: {
      title: "Windows — Instalador",
      subtitle: "Asistente completo de instalación (NSIS x64)",
      compatibility: "Windows 10 y Windows 11 (64 bits)",
      bullets: [
        "Accesos directos en Escritorio y Menú Inicio",
        "Aceleración DirectML / NVENC / QSV / AMF",
        "Desinstalación limpia desde Windows",
      ],
      cta: "Descargar instalador (.zip)",
    },
    windowsPortable: {
      title: "Windows — Portable",
      subtitle: "Ejecutable autónomo sin instalación",
      compatibility: "Windows 10 y Windows 11 (64 bits)",
      bullets: [
        "Ejecuta desde cualquier carpeta o memoria USB",
        "Mismos códecs de alta calidad y modelos IA locales",
        "Sin cambios en el registro de Windows",
      ],
      cta: "Descargar versión portable (.zip)",
    },
    macUniversal: {
      title: "macOS — DMG Universal",
      subtitle: "Apple Silicon (M1–M4) y Mac Intel juntos",
      compatibility: "macOS 12 Monterey o posterior",
      bullets: [
        "Binario universal nativo arm64 + x86_64",
        "Aceleración Apple VideoToolbox y CoreML",
        "Arrastra a Aplicaciones para instalar",
      ],
      cta: "Descargar para macOS (.dmg)",
    },
    macNotice:
      "Navegas desde un Mac: descarga el DMG Universal compatible tanto con Apple Silicon (M1–M4) como con Mac Intel.",
    installWin: {
      title: "Instalación rápida — Windows",
      steps: [
        "Descarga y descomprime el archivo .zip (instalador o versión portable) y ejecuta el fichero .exe.",
        "Si Windows SmartScreen muestra un aviso en versiones sin firma, pulsa «Más información» y luego «Ejecutar de todas formas».",
        "Acepta los términos locales en el primer arranque e importa tus vídeos.",
      ],
    },
    installMac: {
      title: "Instalación rápida — macOS",
      steps: [
        "Abre AV-X-Scaler-1.4-macos-universal.dmg y arrastra AV X-Scaler a Aplicaciones.",
        "En el primer inicio, si macOS avisa sobre desarrollador no verificado: clic derecho → Abrir (o Ajustes del Sistema → Privacidad y seguridad → Abrir de todos modos).",
        "Acepta los términos locales y carga tus vídeos.",
      ],
    },
    sizeWindowsSetup: "Instalador .zip",
    sizeWindowsPortable: "Portable .zip",
    sizeMac: "Universal .dmg",
    freeLabel: "gratis · MIT",
    releaseNote: {
      eyebrow: "Transparencia e integridad",
      title: "Código abierto, versiones y modelos locales",
      description:
        "AV X-Scaler es software gratuito bajo licencia MIT. Los modelos ONNX solo se descargan cuando pulsas un ajuste IA en la aplicación.",
      steps: [
        "Todo el procesado de vídeo y la inferencia neuronal se ejecutan localmente en tu GPU o CPU.",
        "No requiere claves API ni creación de cuenta.",
        "Las sumas SHA-256 publicadas permiten verificar la integridad de cada descarga.",
      ],
      checksumsCta: "Sumas SHA-256",
      githubCta: "Ver repositorio en GitHub",
    },
  },
  donation: {
    eyebrow: "Apoyar el proyecto",
    titlePre: "Software gratuito, impulsado por ",
    titleAccent: "tus donaciones",
    description:
      "AV X-Scaler se desarrolla de forma independiente y se ofrece gratis, sin anuncios ni suscripciones. Si te ahorra tiempo en posproducción, puedes apoyar futuras mejoras.",
    cta: "Donar con PayPal",
    back: "Volver a descargas",
    note: "Pago seguro mediante PayPal · Sin necesidad de cuenta Angeli Visions",
    qrTitle: "Escanea para donar",
    qrHint: "Mismo código QR PayPal incluido en la app",
    qrAlt: "Código QR PayPal para apoyar AV X-Scaler y Angeli Visions",
  },
  faq: {
    eyebrow: "FAQ",
    title: { pre: "Preguntas ", accent: "frecuentes" },
    description: "Todo lo necesario antes de integrar AV X-Scaler en tu flujo de trabajo.",
    items: [
      {
        question: "¿Se suben mis vídeos a Internet durante el escalado?",
        answer:
          "No, nunca. El análisis, el escalado, la inferencia IA ONNX y la codificación funcionan 100 % en local en tu equipo.",
      },
      {
        question: "¿Qué diferencia hay entre escalado estándar y mejora IA?",
        answer:
          "En modo «Ninguno» (por defecto), AV X-Scaler escala y transcodifica rápido sin inventar texturas. Los modelos IA (SPAN, RealPLKSR, Nomos) restauran detalles finos fotograma a fotograma.",
      },
      {
        question: "¿Mantiene la transparencia (canal alfa)?",
        answer:
          "Sí. AV X-Scaler detecta el canal alfa al cargar el clip, lo muestra en su columna dedicada y permite exportar en formatos compatibles como Apple ProRes 4444.",
      },
      {
        question: "¿Es compatible con GPU integrada y Apple Silicon?",
        answer:
          "Sí. En Windows usa DirectML junto con NVENC, Intel QSV y AMD AMF; en Mac usa Apple VideoToolbox y CoreML con respaldo automático a CPU.",
      },
      {
        question: "¿Qué ocurre si intento cerrar durante una conversión larga?",
        answer:
          "Un diálogo de confirmación protege el proceso activo para que puedas continuar o detener correctamente las tareas antes de salir.",
      },
      {
        question: "¿AV X-Scaler es realmente gratuito y sin marcas de agua?",
        answer:
          "Sí. Todas las resoluciones hasta ×4, códecs de 10 bits y exportaciones por lotes están disponibles gratis y sin marcas de agua.",
      },
    ],
  },
  footer: {
    tagline: "Escalador de vídeo IA local y transcodificador de Alta Calidad",
    description:
      "Aplicación gratuita para Windows y macOS creada por Angeli Visions para escalar y transcodificar vídeo en local.",
    appColumn: "Aplicación",
    siteColumn: "Angeli Visions",
    contactColumn: "Contacto y apoyo",
    site: "Web principal",
    legal: "Aviso legal",
    privacy: "Privacidad",
    donate: "Hacer un donativo",
    rights: "Todos los derechos reservados.",
    disclaimer: "Windows y macOS son marcas registradas de sus respectivos propietarios.",
  },
}

export const landingContent: Record<PageLocale, LandingContent> = { fr, en, de, es }
