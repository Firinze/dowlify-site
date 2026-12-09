export interface ReleaseEntry {
  slug: string;
  version: string;
  date: string;
  channel: "Stable" | "Bêta";
  platform: string;
  fileName: string;
  sizeDisplay: string;
  sizeBytes: string;
  downloadUrl: string;
  sha256: string;
  summary: string;
  added: string[];
  improved: string[];
  fixed: string[];
}

export const LATEST_MANIFEST_URL =
  "https://github.com/Firinze/dowlify-site/releases/latest/download/latest.json";

export const RELEASES: ReleaseEntry[] = [
  {
    slug: "1-1-1",
    version: "1.1.1",
    date: "9 décembre 2026",
    channel: "Stable",
    platform: "Windows 11 et Windows 10 (64 bits)",
    fileName: "DowlifySetup_1.1.1_x64.exe",
    sizeDisplay: "25,35 Mo",
    sizeBytes: "26 582 016 octets",
    downloadUrl:
      "https://github.com/Firinze/dowlify-site/releases/download/v1.1.1/DowlifySetup_1.1.1_x64.exe",
    sha256: "cabc52f3212ffb187ad446f8e76242276295a6290b54827f8f4bbfb993dd88c7",
    summary:
      "Correctif ciblé sur le téléchargement des flux adaptatifs HLS et DASH : routage garanti vers le moteur HLS/DASH même lorsque l'extension transmet un flux extrait par défaut, détection de secours par type de contenu et affichage exact de la taille écrite sur disque.",
    added: [],
    improved: [
      "Détection de secours par en-tête HTTP Content-Type (mpegurl et dash+xml) lors de la sonde afin de prendre en charge les manifestes adaptatifs sans extension dans l'adresse.",
      "Propagation explicite du type de flux (HLS, DASH ou direct) entre l'extracteur natif, l'extension Microsoft Edge et Google Chrome 1.1.1 et le moteur de téléchargement.",
    ],
    fixed: [
      "Correction d'une régression de la 1.1.0 qui téléchargeait uniquement le fichier d'index .m3u8 (~30 Ko) au lieu de la vidéo complète sur certains lecteurs intégrés (ex. Anime-Sama).",
      "Synchronisation de la taille finale enregistrée avec la taille réelle du fichier assemblé sur le disque à la fin du téléchargement.",
    ],
  },
  {
    slug: "1-1-0",
    version: "1.1.0",
    date: "6 décembre 2026",
    channel: "Stable",
    platform: "Windows 11 et Windows 10 (64 bits)",
    fileName: "DowlifySetup_1.1.0_x64.exe",
    sizeDisplay: "25,35 Mo",
    sizeBytes: "26 583 552 octets",
    downloadUrl:
      "https://github.com/Firinze/dowlify-site/releases/download/v1.1.0/DowlifySetup_1.1.0_x64.exe",
    sha256: "2edc9f73617c46f2a50a42e0a259065b3ff0a47100c0adadfb6171ca00a4cc68",
    summary:
      "Mise à jour majeure de détection média, de lecture et de stabilité : prise en charge native des flux adaptatifs HLS et DASH avec assemblage vidéo/audio MP4 sans ré-encodage, nettoyage complet des doublons dans l'extension Edge et Chrome, sélecteur de langue audio, fenêtres contextuelles non bloquantes et ouverture silencieuse des fichiers.",
    added: [
      "Détection et téléchargement natifs en Rust des flux adaptatifs HLS (y compris AES-128 standard avec clé publique) et DASH VOD, avec assemblage vidéo et audio MP4 sans ré-encodage.",
      "Sélecteur de langue audio directement dans le menu flottant de l'extension lorsque plusieurs pistes audio sont proposées.",
      "Page d'options dédiée dans l'extension Microsoft Edge et Google Chrome 1.1.0 pour gérer la liste des sites exclus du panneau média.",
      "Messages dédiés dans le catalogue multilingue pour les contenus protégés par DRM et les flux en direct continus (sans aucun contournement).",
    ],
    improved: [
      "Nettoyage complet de la détection média dans l'extension : suppression des doublons de segments, seuils internes vidéo et audio, récupération du vrai titre de page dans les lecteurs intégrés et filtrage des requêtes de préchargement.",
      "Repli automatique des en-têtes HTTP (Referer, Origin, cookies) côté moteur HLS et extension afin d'éviter les refus HTTP 403 sur les serveurs de diffusion tiers.",
      "Exécution asynchrone des commandes de l'application pour garantir la réactivité permanente des fenêtres de téléchargement et de confirmation.",
    ],
    fixed: [
      "Correction du gel (« ne répond pas ») pouvant survenir sur la fenêtre contextuelle de progression lors d'un échec ou d'une interaction rapide.",
      "Correction du bouton « Reprendre » après un échec de téléchargement dans la fenêtre contextuelle.",
      "Suppression de l'apparition fugitive d'une fenêtre de terminal lors des actions « Ouvrir » et « Ouvrir le dossier » grâce à l'appel natif Win32 ShellExecuteW et CREATE_NO_WINDOW.",
      "Correction de l'assemblage HLS avec piste audio compagnon (erreur d'accès fichier à 100 % et descripteur audio MP4 esds pour une lecture sonore fiable dans tous les lecteurs).",
    ],
  },
  {
    slug: "1-0-1",
    version: "1.0.1",
    date: "26 novembre 2026",
    channel: "Stable",
    platform: "Windows 11 et Windows 10 (64 bits)",
    fileName: "DowlifySetup_1.0.1_x64.exe",
    sizeDisplay: "25,08 Mo",
    sizeBytes: "26 301 440 octets",
    downloadUrl:
      "https://github.com/Firinze/dowlify-site/releases/download/v1.0.1/DowlifySetup_1.0.1_x64.exe",
    sha256: "30f83a860feeb8b39f4cad8a9a7cd47ad9a6e589cd041a68886225122ac3d968",
    summary:
      "Correctif de stabilité et de détection : achèvement fiable des fichiers sans support Range (audio Pixabay), routage complet des liens magnet et .torrent, bouton audio dédié dans l'extension, et alertes de mise à jour en arrière-plan.",
    added: [
      "Bouton flottant Dowlify sur les balises audio visibles et sur les lecteurs audio JavaScript (ex. Pixabay) dans l'extension Edge et Chrome 1.0.1, avec détection du format réel (MP3, WAV, M4A, OGG, FLAC, AAC, OPUS).",
    ],
    improved: [
      "Vérification native des mises à jour en arrière-plan toutes les 2 heures (même fenêtre réduite dans la zone de notification) et au retour au premier plan ou à la reconnexion réseau.",
      "Bandeau de rappel persistant en haut de l'application et entrée « Mise à jour disponible » dans le menu de l'icône Windows lorsqu'une nouvelle version attend.",
      "Pré-remplissage immédiat du nom d'affichage (dn) d'un lien magnet pendant la récupération des fichiers P2P dans Ajouter un téléchargement.",
      "Bouton « Réessayer » affiché directement en cas d'échec d'analyse torrent et prise en charge des liens magnet:? par le détecteur de presse-papiers.",
      "Reprise automatique propre depuis l'octet 0 lorsqu'un serveur sans Range répond HTTP 200 OK sur un transfert interrompu.",
    ],
    fixed: [
      "Correction du décalage d'un octet dans le moteur mono-connexion sans support Range qui maintenait les fichiers audio Pixabay en attente (« Calcul… ») avant de les marquer en échec après 6 tentatives.",
      "Routage des liens magnet et des fichiers .torrent interceptés directement vers la fenêtre d'ajout Torrent au lieu de la fenêtre de confirmation HTTP.",
      "Transmission de l'argument magnet: ou .torrent à l'instance Dowlify déjà ouverte lorsqu'un lien est ouvert via le protocole Windows.",
      "Consommation automatique de la source torrent en attente au démarrage de l'application React et à la réception de l'événement open-torrent-source.",
    ],
  },
  {
    slug: "1-0-0",
    version: "1.0.0",
    date: "24 novembre 2026",
    channel: "Stable",
    platform: "Windows 11 et Windows 10 (64 bits)",
    fileName: "DowlifySetup_1.0.0_x64.exe",
    sizeDisplay: "25,06 Mo",
    sizeBytes: "26 273 280 octets",
    downloadUrl:
      "https://github.com/Firinze/dowlify-site/releases/download/v1.0.0/DowlifySetup_1.0.0_x64.exe",
    sha256: "73ecf4adc593f7034c55e25d361a1e3b21d87dce4fb1ec8f37f44ff3e39c391c",
    summary:
      "Première version stable pour Windows 64 bits accompagnée de l'extension officielle pour Microsoft Edge et Google Chrome.",
    added: [
      "Application de bureau Windows construite avec Tauri 2 et un moteur de téléchargement natif en Rust (Tokio et stockage SQLite local).",
      "Téléchargement segmenté adaptatif lorsque le serveur distant accepte les requêtes HTTP Range, avec reprise fiable après coupure réseau ou redémarrage.",
      "Interception optionnelle pour Microsoft Edge et Google Chrome via communication locale Native Messaging (mode « Demander » actif par défaut).",
      "Transition instantanée entre le dialogue de confirmation et la fenêtre de progression segmentée en réutilisant la fenêtre active.",
      "Classement automatique par catégories (Musique, Vidéos, Documents, Images, Archives, Logiciels, Torrents), files d'attente, planification nocturne et règles.",
      "Prise en charge BitTorrent isolée avec association système Windows désactivée par défaut.",
      "Contrôle automatique des mises à jour, notification Windows et vérification SHA-256 avant installation via DowlifySetup.",
    ],
    improved: [
      "Détection instantanée de la langue du système Windows via l'API native GetUserDefaultUILanguage().",
      "Localisation complète de l'interface et de l'extension en français, anglais, espagnol, allemand, portugais et arabe (avec prise en charge RTL).",
      "Alignement des débits, pourcentages et durées restantes en chiffres tabulaires sur les thèmes jour et sombre.",
    ],
    fixed: [
      "Suppression du délai d'ouverture à froid lors du passage de la confirmation de lien à la fenêtre de progression segmentée.",
      "Centralisation de la source unique de version entre l'application de bureau, le manifeste de mise à jour et l'installeur DowlifySetup.",
    ],
  },
];

export const LATEST_RELEASE = RELEASES[0];
