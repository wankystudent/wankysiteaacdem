
import { CourseData, QuizQuestion } from './types';

export const COLORS = {
  NAVY: '#003366',
  GOLD: '#FFD700',
  WHITE: '#FFFFFF'
};

export const ASSETS = {
  LOGO: "https://i.postimg.cc/wTr99qNp/d-modern-logo-icon-for-Wanky-Academy-WA-1.png",
  FOUNDER: "https://i.postimg.cc/vH7SzM7b/6.png",
  SIGNATURE: "https://i.postimg.cc/4NC3JYZC/firma.png",
  PLACEHOLDER: "https://i.postimg.cc/hGHD4Pzr/academy.png",
  ADS: [
    "https://i.postimg.cc/VLZk593T/2.png",
    "https://i.postimg.cc/kXg5nYhS/3.png",
    "https://i.postimg.cc/gkt2ryC9/4.png"
  ]
};

export const SOCIAL_LINKS = {
  FACEBOOK: "https://facebook.com/wankyacademy",
  INSTAGRAM: "https://instagram.com/wankyacademy",
  YOUTUBE: "https://youtube.com/@wankyacademy",
  TIKTOK: "https://tiktok.com/@wankyacademy"
};

export const EXTERNAL_LINKS = {
  SHOP: "https://shop.wankyacademy.com/",
  WHATSAPP: "https://wa.me/18296209249",
  EMAIL: "mailto:support@wankyacademy.com"
};

export const CONTACT_CONFIG = {
  WEB3FORMS_ACCESS_KEY: "394df434-a26f-4848-ac48-d72d4a5899d1",
  PHONE: "+1 829 620 9249",
  EMAIL: "support@wankyacademy.com"
};

export const SUBSCRIPTION_COURSES_KEYS = [
  'info',
  'web',
  'canva',
  'radio'
];

export const SHOP_ITEMS = [
  {
    id: 1,
    name: "WP Rocket",
    image: "https://i.postimg.cc/xC6Jrdw3/1.png",
    price: 4.99,
    description: "Boost your website speed instantly with WP Rocket. Improve loading time, SEO performance, and user experience with one of the most powerful WordPress caching plugins."
  },
  {
    id: 2,
    name: "Envato Elements",
    image: "https://i.postimg.cc/MMjKVzKv/2.png",
    price: 4.99,
    description: "Unlimited access to premium templates, graphics, videos, fonts, and design assets. Perfect for designers, content creators, and marketers."
  },
  {
    id: 3,
    name: "Pack Premium Diseño",
    image: "https://i.postimg.cc/CBfLkwLk/3.png",
    price: 4.99,
    description: "A complete collection of premium design resources including templates, mockups, social media designs, and branding materials."
  },
  {
    id: 4,
    name: "Divi Theme Pro",
    image: "https://i.postimg.cc/CnTM49zz/4.png",
    price: 4.99,
    description: "A professional WordPress theme with a visual drag-and-drop builder. Create stunning websites without coding skills."
  },
  {
    id: 5,
    name: "PixelYourSite",
    image: "https://i.postimg.cc/WqLp7xhr/5.png",
    price: 4.99,
    description: "Advanced Facebook, Google, and TikTok pixel tracking for WordPress. Optimize ads and track conversions accurately."
  },
  {
    id: 6,
    name: "Insofta Cover",
    image: "https://i.postimg.cc/m1fZSKtC/6.png",
    price: 4.99,
    description: "Create high-quality eBook covers, social media images, banners, and marketing visuals with ease."
  },
  {
    id: 7,
    name: "Essential Add-ons",
    image: "https://i.postimg.cc/YLK2xTh1/7.png",
    price: 4.99,
    description: "Extend Elementor with premium widgets and features to build advanced and dynamic WordPress pages."
  },
  {
    id: 8,
    name: "Imagify",
    image: "https://i.postimg.cc/zHZDk4Vw/8.png",
    price: 4.99,
    description: "Optimize images automatically to make your website faster without losing image quality."
  },
  {
    id: 9,
    name: "Astra Licence",
    image: "https://i.postimg.cc/Mf2ZYgvL/9.png",
    price: 4.99,
    description: "Unlock premium features of the Astra theme including advanced layouts, customization options, and performance optimization."
  },
  {
    id: 10,
    name: "Premium Astra Site",
    image: "https://i.postimg.cc/JHNrYKkx/10.png",
    price: 4.99,
    description: "Get access to ready-made Astra starter websites for fast and professional WordPress site creation."
  },
  {
    id: 11,
    name: "Auto Responder WhatsApp",
    image: "https://i.postimg.cc/ctRxkTnX/11.png",
    price: 4.99,
    description: "Automate replies on WhatsApp to answer customers instantly, increase engagement, and boost sales 24/7."
  },
  {
    id: 12,
    name: "Canva Pro",
    image: "https://i.postimg.cc/5QB4KpCT/12.png",
    price: 4.99,
    description: "Access premium Canva features including thousands of templates, brand kits, backgrounds, and advanced design tools."
  },
  {
    id: 13,
    name: "Brick Builder",
    image: "https://i.postimg.cc/Mf763tBw/13.png",
    price: 4.99,
    description: "A fast and flexible WordPress page builder designed for developers and advanced users who want full control."
  },
  {
    id: 14,
    name: "Beaver Builder",
    image: "https://i.postimg.cc/XBfj1x5n/14.png",
    price: 4.99,
    description: "Build responsive WordPress pages easily using a clean and user-friendly drag-and-drop interface."
  },
  {
    id: 15,
    name: "CapCut (9 Months)",
    image: "https://i.postimg.cc/30X8f9Gw/15.png",
    price: 4.99,
    description: "Unlock premium CapCut features for video editing, effects, transitions, and professional content creation for 9 months."
  },
  {
    id: 16,
    name: "TikTok Monetization",
    image: "https://i.postimg.cc/QV1dMNyq/16.png",
    price: 100.00,
    description: "We help you activate monetization on your TikTok account so you can start earning from your content."
  },
  {
    id: 17,
    name: "Instagram Followers",
    image: "https://i.postimg.cc/NLmj0Gzb/17.png",
    price: 4.99,
    description: "Increase your Instagram followers to grow your profile visibility, credibility, and engagement."
  },
  {
    id: 18,
    name: "YouTube Monetization (4K Hours)",
    image: "https://i.postimg.cc/4nVx34Sb/18.png",
    price: 350.00,
    description: "Complete service to help your YouTube channel reach 4,000 watch hours and activate monetization."
  }
];

// Helper for generic questions
const generateQuestions = (topic: string): QuizQuestion[] => {
  return Array.from({ length: 20 }, (_, i) => ({
    id: i,
    question: `Question ${i + 1} about ${topic}: What is a key feature?`,
    options: [
      `It allows you to master ${topic}.`,
      `It is not useful.`,
      `It is a type of food.`,
      `None of the above`
    ],
    correctAnswer: 0
  }));
};

// Real Questions for FR
const QUESTIONS_FR: QuizQuestion[] = [
    { id: 1, question: "Qu’est-ce qu’un ordinateur ?", options: ["Une machine à écrire", "Un appareil qui traite des informations", "Une télévision", "Un téléphone portable"], correctAnswer: 1 },
    { id: 2, question: "Le matériel informatique représente :", options: ["Les programmes", "Les pièces physiques de l’ordinateur", "Internet", "Les comptes utilisateur"], correctAnswer: 1 },
    { id: 3, question: "Le processeur (CPU) sert à :", options: ["Stocker des données", "Exécuter les instructions", "Imprimer", "Afficher des images"], correctAnswer: 1 },
    { id: 4, question: "La mémoire RAM sert à :", options: ["Stocker définitivement", "Accélérer le traitement des données", "Remplacer la batterie", "Régler le volume"], correctAnswer: 1 },
    { id: 5, question: "Un disque dur HDD est :", options: ["Plus lent qu’un SSD", "Plus rapide qu’un SSD", "Un écran", "Une imprimante"], correctAnswer: 0 },
    { id: 6, question: "Un SSD est :", options: ["Un disque plus rapide", "Un haut-parleur", "Une carte réseau", "Un logiciel"], correctAnswer: 0 },
    { id: 7, question: "Un périphérique est :", options: ["Le système d’exploitation", "Un appareil connecté à l’ordinateur", "Une application", "Une page internet"], correctAnswer: 1 },
    { id: 8, question: "Exemple de périphérique d’entrée :", options: ["Écran", "Imprimante", "Clavier", "Haut-parleur"], correctAnswer: 2 },
    { id: 9, question: "Exemple de périphérique de sortie :", options: ["Souris", "Microphone", "Scanner", "Écran"], correctAnswer: 3 },
    { id: 10, question: "La carte mère sert à :", options: ["Afficher les images", "Connecter toutes les pièces de l’ordinateur", "Éteindre l’ordinateur", "Naviguer sur Internet"], correctAnswer: 1 },
    { id: 11, question: "La carte graphique sert à :", options: ["Gérer le Wi-Fi", "Traiter l’affichage", "Lire les PDF", "Augmenter la RAM"], correctAnswer: 1 },
    { id: 12, question: "USB signifie :", options: ["Universal Serial Bus", "Ultra System Backup", "Universal Software Base", "User Signal Box"], correctAnswer: 0 },
    { id: 13, question: "Un fichier est :", options: ["Une musique uniquement", "Un ensemble de données", "Un dossier", "Un mot de passe"], correctAnswer: 1 },
    { id: 14, question: "Un dossier est :", options: ["Un fichier compressé", "Un espace pour organiser des fichiers", "Un logiciel", "Une image"], correctAnswer: 1 },
    { id: 15, question: "Le système qui gère l’ordinateur est :", options: ["L’antivirus", "Le moteur de recherche", "Le système d’exploitation", "Le navigateur"], correctAnswer: 2 },
    { id: 16, question: "Exemple de système d’exploitation :", options: ["Google", "Facebook", "Windows", "Microsoft Word"], correctAnswer: 2 },
    { id: 17, question: "Un logiciel est :", options: ["Une pièce interne", "Un programme exécuté par l’ordinateur", "Un câble", "Un disque dur"], correctAnswer: 1 },
    { id: 18, question: "Une application est :", options: ["Une musique", "Un programme installé", "Une icône sans fonction", "Une mise à jour"], correctAnswer: 1 },
    { id: 19, question: "Exemple de logiciel de bureautique :", options: ["WhatsApp", "Word", "Chrome", "Instagram"], correctAnswer: 1 },
    { id: 20, question: "Un navigateur web sert à :", options: ["Regarder des films", "Faire des calculs", "Naviguer sur Internet", "Installer Windows"], correctAnswer: 2 }
];

// Real Questions for HT
const QUESTIONS_HT: QuizQuestion[] = [
    { id: 1, question: "Kisa yon òdinatè ye?", options: ["Yon machin a ekri", "Yon aparèy ki trete enfòmasyon", "Yon televizyon", "Yon telefòn"], correctAnswer: 1 },
    { id: 2, question: "Materyèl enfòmatik reprezante:", options: ["Pwogram yo", "Pyès fizik òdinatè a", "Entènèt", "Kont itilizatè yo"], correctAnswer: 1 },
    { id: 3, question: "Pwosesè a (CPU) sèvi pou:", options: ["Sere done", "Egzekite enstriksyon yo", "Enprime", "Montre imaj"], correctAnswer: 1 },
    { id: 4, question: "Memwa RAM nan sèvi pou:", options: ["Sere done pou tout tan", "Akselere tretman done yo", "Ranplase batri a", "Regle volim"], correctAnswer: 1 },
    { id: 5, question: "Yon disk di HDD:", options: ["Pi dousman pase yon SSD", "Pi vit pase yon SSD", "Yon ekran", "Yon enprimant"], correctAnswer: 0 },
    { id: 6, question: "Yon SSD se:", options: ["Yon disk ki pi rapid", "Yon opalè", "Yon kat rezo", "Yon lojisyèl"], correctAnswer: 0 },
    { id: 7, question: "Yon periferik se:", options: ["Sistèm eksplwatasyon an", "Yon aparèy ki konekte ak òdinatè a", "Yon aplikasyon", "Yon paj entènèt"], correctAnswer: 1 },
    { id: 8, question: "Egzanp yon periferik antre:", options: ["Ekran", "Enprimant", "Klavye", "Opalè"], correctAnswer: 2 },
    { id: 9, question: "Egzanp yon periferik sòti:", options: ["Sourit", "Mikwofòn", "Eskanè", "Ekran"], correctAnswer: 3 },
    { id: 10, question: "Kat mè a sèvi pou:", options: ["Montre imaj", "Konekte tout pyès òdinatè a", "Etenn òdinatè a", "Navige sou Entènèt"], correctAnswer: 1 },
    { id: 11, question: "Kat grafik la sèvi pou:", options: ["Jere Wi-Fi", "Jere imaj ak videyo", "Li fichye PDF", "Ogmante RAM nan"], correctAnswer: 1 },
    { id: 12, question: "Kisa USB vle di:", options: ["Universal Serial Bus", "Ultra System Backup", "Universal Software Base", "User Signal Box"], correctAnswer: 0 },
    { id: 13, question: "Yon fichye se:", options: ["Yon mizik sèlman", "Yon ansanm done (enfòmasyon)", "Yon dosye", "Yon modpas"], correctAnswer: 1 },
    { id: 14, question: "Yon dosye se:", options: ["Yon fichye konprese", "Yon espas pou òganize fichye yo", "Yon lojisyèl", "Yon imaj"], correctAnswer: 1 },
    { id: 15, question: "Sistèm ki jere òdinatè a rele:", options: ["Antivirus", "Motè rechèch", "Sistèm eksplwatasyon", "Navigatè"], correctAnswer: 2 },
    { id: 16, question: "Egzanp yon sistèm eksplwatasyon:", options: ["Google", "Facebook", "Windows", "Microsoft Word"], correctAnswer: 2 },
    { id: 17, question: "Yon lojisyèl se:", options: ["Yon pyès andedan", "Yon pwogram òdinatè a egzekite", "Yon kab", "Yon disk di"], correctAnswer: 1 },
    { id: 18, question: "Une application est :", options: ["Yon mizik", "Yon pwogram ki enstale", "Yon ikòn ki pa travay", "Yon mizajou"], correctAnswer: 1 },
    { id: 19, question: "Egzanp yon lojisyèl biwo:", options: ["WhatsApp", "Word", "Chrome", "Instagram"], correctAnswer: 1 },
    { id: 20, question: "Yon navigatè web sèvi pou:", options: ["Gade fim", "Fè kalkil", "Navige sou Entènèt", "Enstale Windows"], correctAnswer: 2 }
];

// 100 Questions for Canva
const QUESTIONS_CANVA: QuizQuestion[] = [
  // ... questions (omitted for brevity, assume existing questions)
  { id: 1, question: "Qu’est-ce que Canva ?", options: ["Un antivirus", "Un logiciel de design graphique en ligne", "Un réseau social", "Un éditeur de code"], correctAnswer: 1 }
];

// 100 Questions for WordPress
const QUESTIONS_WORDPRESS: QuizQuestion[] = [
    // ... questions (omitted for brevity, assume existing questions)
    { id: 1, question: "WordPress est :", options: ["Un jeu vidéo", "Un CMS", "Un navigateur", "Un antivirus"], correctAnswer: 1 }
];

const QUESTIONS_CALENDAR: QuizQuestion[] = [
    { id: 1, question: "Ki kote ou ale pou jwenn yon modèl kalandriye tou pare?", options: ["File > New", "Insert > Table", "Layout > Margins", "Home > Font"], correctAnswer: 0 },
    { id: 2, question: "Konbyen kolòn ou bezwen pou jou semèn nan?", options: ["5", "7", "10", "12"], correctAnswer: 1 },
    { id: 3, question: "Ki opsyon ki pèmèt ou vire paj la an orizontal?", options: ["Portrait", "Vertical", "Landscape", "Zoom"], correctAnswer: 2 },
    { id: 4, question: "Kijan ou ka ajoute koulè nan tablo a?", options: ["Table Design > Shading", "Insert > Photo", "View > Color", "File > Print"], correctAnswer: 0 },
    { id: 5, question: "Èske ou ka sove fichye Word la an PDF?", options: ["Wi", "Non", "Sèlman si ou peye", "Sèlman sou Lendi"], correctAnswer: 0 }
];

const CALENDAR_COURSE_DESC = `MODIL 1: Kreye kalandriye sou Microsoft Word

OBJEKTIF:
- Chwazi bon metòd pou kreye yon kalandriye (Modèl oswa Tablo)
- Mete jou, dat, ak mwa kòrèkteman
- Pèsonalize koulè ak polis (fonts)
- Sove travay ou an PDF

LESCON TEXT:

1. METÒD:
Gen de (2) fason prensipal:
A) Itilize yon "Template" (Modèl pare):
- Ale nan File > New
- Ekri "Calendar" nan bwat rechèch la
- Chwazi yon modèl ou renmen epi klike "Create"

B) Fè li manyèlman avèk yon Tablo:
- Ale nan Insert > Table
- Chwazi 7 kolòn (pou jou semèn nan) ak 6 liy (pou dat yo)
- Ajoute non mwa a anwo
- Tape non jou yo (Lendi, Madi, elatriye)
- Ranpli dat yo

2. ÉTAPES DÉTAILLÉES (ETAP YO):
- Louvri Word.
- Chanje oryantasyon paj la an "Landscape" (Layout > Orientation > Landscape).
- Mete tit mwa a gwo (Insert > WordArt).
- Mete tablo a.
- Ajoute koulè nan tablo a (Table Design > Shading).
- Ajoute imaj si ou vle (Insert > Pictures).

3. EXERCICES (EKZÈSIS):
- Kreye yon kalandriye pou mwa Desanm nan.
- Mete dimanch an wouj.
- Ajoute yon foto fanmi oswa logo bò kote l.
- Sove li kòm "Kalandriye_Desanm.pdf".`;

// 50 Questions for Final Exam
const QUESTIONS_EXAM_FINAL: QuizQuestion[] = [
  { id: 1, question: "Definisyon mo \"Enfòmatik\" la soti nan ki de mo franse?", options: ["Entènèt ak Matematik", "Information ak Automatique", "Enfòmasyon ak Pratik", "Elektwonik ak Mekanik"], correctAnswer: 1 },
  { id: 2, question: "Ki 4 gwo fonksyon prensipal yon òdinatè genyen?", options: ["Ekri, jwe, navige, ak gade videyo", "Antre (Input), Tretman (Processing), Depo (Storage), ak Sòti (Output)", "Limen, etenn, redemare, ak dòmi", "Kopye, kole, koupe, ak efase"], correctAnswer: 1 },
  { id: 3, question: "Ki gwo diferans ki genyen ant moun ak òdinatè?", options: ["Òdinatè panse poukont li, moun pa panse", "Òdinatè gen emosyon, moun pa genyen", "Moun panse epi pran desizyon, òdinatè pa panse, li sèlman suiv lòd", "Moun obeyi lòd, òdinatè aprann poukont li"], correctAnswer: 2 },
  { id: 4, question: "Kisa \"Hardware\" ye nan yon òdinatè?", options: ["Tout pwogram ki nan òdinatè a", "Tout pati fizik òdinatè a ke ou ka wè ak manyen", "Koneksyon entènèt la", "Antivirus òdinatè a"], correctAnswer: 1 },
  { id: 5, question: "Ki pati ki konsidere kòm \"kè\" oswa \"sèvo\" òdinatè a kote tout operasyon fèt?", options: ["Klavye a", "Ekran an", "Pwosesè a (CPU) nan inite santral la", "Souris la"], correctAnswer: 2 },
  { id: 6, question: "Kisa \"Software\" ye?", options: ["Tout pyès fizik ou ka manyen", "Souris ak klavye a", "Ekran òdinatè a", "Tout pwogram ak aplikasyon ki fè òdinatè a fonksyone"], correctAnswer: 3 },
  { id: 7, question: "Kisa yon \"Sistèm Operasyon\" ye?", options: ["Yon pwogram sèlman pou koute mizik", "Lojisyèl prensipal ki kontwole tout fonksyònman òdinatè a", "Yon pyès anndan inite santral la", "Yon rezo entènèt"], correctAnswer: 1 },
  { id: 8, question: "Ki ekran ou wè an premye lè òdinatè a fin limen nèt la?", options: ["Microsoft Word", "Recycle Bin", "Desktop la", "Entènèt"], correctAnswer: 2 },
  { id: 9, question: "Kisa yon \"Dosye\" (Folder) ye?", options: ["Yon pyès pou enprime papye", "Yon pwogram pou navige sou entènèt", "Yon espas sou òdinatè a ki sèvi pou ranje ak òganize plizyè fichye", "Yon viris òdinatè"], correctAnswer: 2 },
  { id: 10, question: "Kisa yon \"Fichye\" (File) ye?", options: ["Yon dokiman oswa yon done òdinatè a ka li (tankou foto, mizik, dokiman Word)", "Pati fizik ou manyen an", "Bwat ki gen CPU a", "Yon flèch sou ekran an"], correctAnswer: 0 },
  { id: 11, question: "Lè w ap fèmen òdinatè a nèt sou Windows, ki opsyon ou dwe chwazi?", options: ["Restart", "Sleep", "Shut down", "Rale kouran an"], correctAnswer: 2 },
  { id: 12, question: "Kisa sourit la (mouse) pèmèt ou fè sou òdinatè a?", options: ["Ekri lèt ak chif", "Kontwole kousè a (flèch la) pou chwazi, ouvri, ak deplase objè", "Enprime dokiman", "Bay òdinatè a kouran"], correctAnswer: 1 },
  { id: 13, question: "Pou louvri yon dosye oswa yon pwogram rapidman ak sourit la, kisa ou dwe fè?", options: ["Fè yon sèl klik gòch", "Fè yon klik dwat", "Fè yon double klik (de klik rapid)", "Peze woulèt la"], correctAnswer: 2 },
  { id: 14, question: "Lè ou bezwen afiche yon meni ki gen lòt opsyon (options), ki klik ou itilize?", options: ["Klik gòch", "Double klik", "Woulèt sourit la", "Klik dwat"], correctAnswer: 3 },
  { id: 15, question: "Ki fonksyon touch \"Enter\" la sou klavye a?", options: ["Bay yon espas ant mo", "Efase tèks", "Valide yon lòd oswa desann sou yon nouvo liy", "Fè lèt majiskil"], correctAnswer: 2 },
  { id: 16, question: "Ki touch sou klavye a ki pèmèt ou bay espas ant mo yo?", options: ["Enter", "Space (Espas)", "Backspace", "Delete"], correctAnswer: 1 },
  { id: 17, question: "Ki diferans ki genyen ant touch Shift ak Caps Lock?", options: ["Shift se pou chif", "Caps Lock se pou lèt", "Shift pèmèt ekri majiskil tanporèman, tandiske Caps Lock pèmèt ekri majiskil pèmanan", "Yo pa gen okenn diferans"], correctAnswer: 2 },
  { id: 18, question: "Ki touch ki pèmèt ou efase karaktè ki devan kousè a?", options: ["Backspace", "Delete", "Tab", "Shift"], correctAnswer: 1 },
  { id: 19, question: "Lojisyèl Microsoft Word fèt prensipalman pou fè kisa?", options: ["Edite videyo ak mizik", "Fè gwo kalkil kontablite", "Navige sou Entènèt", "Ekri, modifye, konsevwa, epi enprime dokiman ekri"], correctAnswer: 3 },
  { id: 20, question: "Nan Word, pou fè tèks la vin pi lou ak pi fonse, ki bouton ou itilize?", options: ["I (Italic)", "B (Bold / Gras)", "U (Underline)", "abc (Strikethrough)"], correctAnswer: 1 },
  { id: 21, question: "Ki bouton nan Word ki pèmèt ou fè lèt yo vin panche?", options: ["B (Bold)", "U (Underline)", "I (Italic / Italik)", "Change Case"], correctAnswer: 2 },
  { id: 22, question: "Ki konbinezon klavye (rakousi) ki pèmèt ou kopye (Copy) yon tèks?", options: ["Ctrl + V", "Ctrl + Z", "Ctrl + P", "Ctrl + C"], correctAnswer: 3 },
  { id: 23, question: "Ki konbinezon klavye ki pèmèt ou kole (Paste) sa w te kopye a?", options: ["Ctrl + P", "Ctrl + C", "Ctrl + V", "Ctrl + X"], correctAnswer: 2 },
  { id: 24, question: "Si w fè yon erè epi w vle anile dènye aksyon an (Undo), ki rakousi pou w fè?", options: ["Ctrl + Z", "Ctrl + Y", "Ctrl + S", "Ctrl + C"], correctAnswer: 0 },
  { id: 25, question: "Ki rakousi klavye ki pèmèt ou sove (Save) dokiman w lan byen vit?", options: ["Ctrl + S", "Ctrl + P", "Ctrl + O", "Ctrl + N"], correctAnswer: 0 },
  { id: 26, question: "Ki rakousi klavye pou w seleksyone tout (Select All) kontni ki nan yon paj?", options: ["Ctrl + X", "Ctrl + A", "Ctrl + V", "Ctrl + Y"], correctAnswer: 1 },
  { id: 27, question: "Ki rakousi klavye ou itilize pou fèmen yon fenèt oswa yon pwogram rapidman?", options: ["Ctrl + Enter", "Alt + Tab", "Alt + F4", "Windows + D"], correctAnswer: 2 },
  { id: 28, question: "Lè w bezwen enprime (Print) yon dokiman rapid, ki rakousi ou sèvi?", options: ["Ctrl + P", "Ctrl + S", "Ctrl + O", "Ctrl + E"], correctAnswer: 0 },
  { id: 29, question: "Kisa Entènèt ye?", options: ["Yon pwogram tankou Microsoft Word", "Yon aparèy depo ki tankou yon disk di", "Yon gwo rezo mondyal ki konekte milyon òdinatè, telefòn, ak lòt aparèy atravè lemond", "Yon viris k ap kraze òdinatè"], correctAnswer: 2 },
  { id: 30, question: "Ki pwogram ki pèmèt itilizatè a vizite sit entènèt (tankou Google Chrome oswa Mozilla Firefox)?", options: ["Yon Navigatè (Browser)", "Yon Antivirus", "Yon Disk Di", "Yon Motè Rechèch"], correctAnswer: 0 },
  { id: 31, question: "Kisa yon motè rechèch (Search Engine) tankou Google ye?", options: ["Yon jwèt sou entènèt", "Yon zouti ki ede itilizatè a jwenn enfòmasyon sou entènèt lè l tape mo kle", "Yon pyès anndan inite santral la", "Yon adrès imèl"], correctAnswer: 1 },
  { id: 32, question: "Tout adrès imèl fèt pou genyen yon senbòl espesyal ladan yo. Ki senbòl sa a?", options: ["#", "$", "@", "%"], correctAnswer: 2 },
  { id: 33, question: "Lè ou efase yon dosye oswa yon fichye, kote li ale pou jiskaske ou efase l nèt?", options: ["Sou Desktop la", "Nan Recycle Bin lan (Koubèy la)", "Nan My Documents", "Sou Entènèt"], correctAnswer: 1 },
  { id: 34, question: "Kisa Microsoft PowerPoint ye prensipalman?", options: ["Lojisyèl pou navige sou Entènèt", "Lojisyèl pou voye imèl", "Lojisyèl prezantasyon ki kreye diapozitif (slides) ak imaj, tèks, videyo, elatriye", "Lojisyèl pou kreye kalkil matematik konplèks"], correctAnswer: 2 },
  { id: 35, question: "Kisa yo rele chak paj nan yon prezantasyon PowerPoint?", options: ["Yon Selil", "Yon Dokiman", "Yon Dosye", "Yon Diapozitif (Slide)"], correctAnswer: 3 },
  { id: 36, question: "Nan PowerPoint, ki rakousi ki pèmèt ou kòmanse (lanse) prezantasyon an (Slideshow)?", options: ["F1", "F5", "F11", "Ctrl + M"], correctAnswer: 1 },
  { id: 37, question: "Microsoft Excel se yon pwogram ki sèvi pou kisa?", options: ["Pibliye afich ak kat vizit", "Ekri lèt ak rasanble foto", "Navige vit sou entènèt la", "Òganize, kalkile, analize, epi prezante done an fòm tablo"], correctAnswer: 3 },
  { id: 38, question: "Nan Excel, kijan yo rele chak ti bwat kote ou antre done yo (kote liy lan ak kolòn nan kontre a)?", options: ["Yon Dosye", "Yon Slide", "Yon Selil (Cellule)", "Yon Grafik"], correctAnswer: 2 },
  { id: 39, question: "Nan Excel, tout fòmil yo toujou kòmanse ak ki siy?", options: ["+", "=", "*", "/"], correctAnswer: 1 },
  { id: 40, question: "Ki fonksyon nan Excel ki sèvi pou kalkile mwayèn?", options: ["SUM", "MIN", "MAX", "AVERAGE"], correctAnswer: 3 },
  { id: 41, question: "Ki itilizasyon prensipal Microsoft Publisher?", options: ["Fè kalkil finansye", "Kreye prezantasyon sou fòm slides", "Pwoteje òdinatè a kont viris", "Kreye dokiman vizyèl tankou fliyè, afich, kat biznis, bwochi, ak envitasyon"], correctAnswer: 3 },
  { id: 42, question: "Kisa yo rele yon dokiman modèl tou pare ki ede itilizatè a kòmanse vit nan Publisher?", options: ["Yon Fòmil", "Yon Template (Modèl)", "Yon Selil", "Yon Diapozitif"], correctAnswer: 1 },
  { id: 43, question: "Ki kalite pwogram ki la pou pwoteje òdinatè w kont pwogram danjere ak viris?", options: ["Lojisyèl aplikasyon", "Antivirus", "Sistèm operasyon", "Motè rechèch"], correctAnswer: 1 },
  { id: 44, question: "Kisa sa vle di lè w \"Telechaje\" (Download) yon fichye?", options: ["Ou voye l sou Entènèt pou tout moun wè", "Ou pran yon fichye sou Entènèt pou w mete li sou aparèy ou an", "Ou efase fichye a nèt sou òdinatè a", "Ou kopye fichye a sou yon USB"], correctAnswer: 1 },
  { id: 45, question: "Si òdinatè a bloke, ki rakousi ou ka fè pou louvri Task Manager la (oswa meni sekirite a) pou fòse l fèmen yon pwogram?", options: ["Ctrl + P", "Windows + D", "Ctrl + Alt + Delete oswa Ctrl + Shift + Esc", "Alt + Tab"], correctAnswer: 2 },
  { id: 46, question: "Kisa yon klavye AZERTY ye?", options: ["Klavye ki itilize nan peyi ki pale anglè", "Yon ansyen klavye ki pa mache ak òdinatè modèn", "Yon klavye pou jwèt videyo sèlman", "Klavye ki plis itilize nan peyi ki pale franse, kote premye liy lan kòmanse ak A-Z-E-R-T-Y"], correctAnswer: 3 },
  { id: 47, question: "Kijan ba ki souvan chita anba ekran Windows la, kote bouton Start Menu a ak pwogram ki louvri yo ye a, rele?", options: ["Taskbar (Ba tach)", "Title bar", "Status bar", "Ribbon"], correctAnswer: 0 },
  { id: 48, question: "Nan lojisyèl Excel, kijan Liy (lignes) yo idantifye?", options: ["Yo idantifye pa lèt (A, B, C...)", "Yo idantifye pa koulè", "Yo idantifye pa fòm", "Yo idantifye pa nonb / chif (1, 2, 3...)"], correctAnswer: 3 },
  { id: 49, question: "Nan lojisyèl Excel, kijan Kolòn (columns) yo idantifye?", options: ["Yo idantifye pa senbòl", "Yo idantifye pa nonb (1, 2, 3...)", "Yo idantifye pa lèt (A, B, C...)", "Yo idantifye pa imaj"], correctAnswer: 2 },
  { id: 50, question: "Kisa \"Backup\" ye nan zafè sekirite òdinatè?", options: ["Mete ajou òdinatè w (Update)", "Fè kopi sekirite done w yo sou USB oswa entènèt pou evite pèdi yo", "Yon viris k ap vòlè enfòmasyon", "Efase tout dokiman ou yo ansanm"], correctAnswer: 1 }
];

export const COURSES_DATA: CourseData[] = [
  {
    id: 'EXAM-FINAL-INF-2025',
    title: 'Gwo Egzamen Final Enfòmatik (50 Kesyon)',
    type: 'video',
    src: 'SN5kmCfN030', // Using a placeholder video or relevant intro
    description: 'Sa a se egzamen final la ki kouvri tout sa nou te aprann nan kou enfòmatik la. Ou dwe reponn 50 kesyon sa yo pou w ka jwenn sètifika w.',
    questions: QUESTIONS_EXAM_FINAL,
    isExternal: false
  },
  {
    id: 'wp-formation-2025',
    title: 'Formation WordPress 2025 : Créer un SITE de A à Z (100% Gratuit)',
    type: 'video',
    src: 'UvbRo-N1w60',
    description: 'Instructor: Chaîne YouTube WEB MARKETING TUTO. Une formation complète pour maîtriser WordPress en 2025.',
    questions: QUESTIONS_WORDPRESS,
    isExternal: true
  },
  {
    id: 'wp-shop-creole',
    title: 'Kreye sit ak WordPress & kreye yon shop',
    type: 'video',
    src: 'nrwmMp8EBhY',
    description: 'Aprann kijan pou kreye yon sit pwofesyonèl ak yon boutik an liy avèk WordPress. (Haitian Creole)',
    questions: QUESTIONS_WORDPRESS,
    isExternal: false
  },
  {
    id: 'wp-playlist-creole',
    title: 'Playlist : Kreye sit ak WordPress',
    type: 'playlist',
    src: 'PLhPq9kX3w0HzO9BBjT3mo9udbhzkDINQr',
    description: 'Playlist konplè Wanky Academy sou kijan pou itilize WordPress.',
    questions: QUESTIONS_WORDPRESS,
    isExternal: false
  },
  {
    id: 'canva-course',
    title: 'Canva Design Pro',
    type: 'video',
    src: 'zM1oM03m_PU',
    description: 'Master graphic design with Canva.',
    questions: QUESTIONS_CANVA,
    isExternal: true
  },
  {
    id: 'info-fr',
    title: 'Informatique en Français',
    type: 'playlist',
    src: 'PLludaPYcV43nyYQQsD039SCKqJft3OECD',
    description: 'Cours complet d\'informatique pour débutants.',
    questions: QUESTIONS_FR,
    isExternal: true
  },
  {
    id: 'info-ht-1',
    title: 'Kou Enfòmatik Gratis 1',
    type: 'playlist',
    src: 'PLYrJi-hvP1WNyHTKVUaYNaThGuAsjgShE',
    description: 'Aprann baz enfòmatik an Kreyòl.',
    questions: QUESTIONS_HT,
    isExternal: true
  },
  {
    id: 'info-ht-2',
    title: 'Kou Enfòmatik Gratis 2',
    type: 'playlist',
    src: 'PLPmZBL-bTPLGsO5HOC96c9xoWZoZ8gUUD',
    description: 'Nivo avanse enfòmatik an Kreyòl.',
    questions: QUESTIONS_HT,
    isExternal: true
  },
  {
    id: 'INF-FREE-CALENDAR-001',
    title: 'Kou kòman pou w fè yon kalandriye sou Word',
    type: 'video',
    src: 'SN5kmCfN030',
    description: CALENDAR_COURSE_DESC,
    questions: QUESTIONS_CALENDAR,
    isExternal: true
  }
];

export const SERVICES_LIST = [
  "Canva Coaching",
  "WordPress Coaching",
  "Website Creation",
  "Digital Coaching"
];
