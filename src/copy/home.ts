import type { Localized } from './types.ts';

interface Titled {
  title: string;
  text: string;
}

interface Step extends Titled {
  who: string;
}

interface Faq {
  question: string;
  answer: string;
}

export interface HomeCopy {
  documentTitle: string;
  description: string;
  chips: string[];
  heroA: string;
  heroPoof: string;
  heroB: string;
  lede: string;
  playSmall: string;
  playBig: string;
  platformNote: string;
  bubble: string;
  sheetLeft: string;
  sheetRight: string;
  sheetName: string;
  sheetAge: string;
  artLabel: string;
  crayonsLabel: string;
  crayonsGroup: string;
  crayonNames: string[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  steps: Step[];
  ideasEyebrow: string;
  ideasTitle: string;
  ideasSub: string;
  ideaMeta: string;
  ideas: string[];
  parentsEyebrow: string;
  parentsTitle: string;
  parentsSub: string;
  gateTitle: string;
  gateText: string;
  promises: Titled[];
  tokensEyebrow: string;
  tokensTitle: string;
  tokensSub: string;
  tokens: { big: string; unit: string; title: string; text: string }[];
  tokensFine: string;
  faqEyebrow: string;
  faqTitle: string;
  faqSub: string;
  faq: Faq[];
  finalTitle: string;
  finalText: string;
  menu: string;
  footTagline: string;
  footApp: string;
  footLegal: string;
  footContact: string;
  copy: string;
  copied: string;
}

export const home: Localized<HomeCopy> = {
  en: {
    documentTitle: 'Poof! — Say it. Color it.',
    description:
      'Poof! turns a spoken or typed idea into a printable coloring page for kids. Free to try on Android.',
    chips: ['For ages 3–7', 'Speak or type', 'No ads'],
    heroA: 'Say it.',
    heroPoof: 'Poof!',
    heroB: 'Color it.',
    lede: 'Your child says what they want to color. Poof draws two new coloring pages in seconds, ready to print.',
    playSmall: 'Coming soon on',
    playBig: 'Google Play',
    platformNote: 'Android first. No iPhone version yet.',
    bubble: '“A dinosaur with a party hat!”',
    sheetLeft: 'Poof! · page 24',
    sheetRight: 'A4 · print ready',
    sheetName: 'Name: ____________',
    sheetAge: 'Age: ___',
    artLabel: 'Line drawing of a dinosaur wearing a party hat. Tap a shape to color it.',
    crayonsLabel: 'Tap to color',
    crayonsGroup: 'Pick a crayon',
    crayonNames: ['Coral', 'Sun', 'Mint', 'Sky', 'Pink', 'Eraser'],
    howEyebrow: 'How it works',
    howTitle: 'Three steps from idea to fridge door',
    howSub: 'No setup for the fun part: your child says it, picks one, and the grown-up prints it.',
    steps: [
      {
        who: 'Child',
        title: 'Say it or type it',
        text: 'Tap the mic and say “a cat in a space suit”, or type it. Voice recognition runs on the phone itself.',
      },
      {
        who: 'Child',
        title: 'Pick a favorite',
        text: 'Poof draws two different pages. Your child chooses the one they like best.',
      },
      {
        who: 'Everyone',
        title: 'Print and color',
        text: 'Send it to your printer or save it. Every page stays in the gallery on the phone, ready to color again.',
      },
    ],
    ideasEyebrow: 'Anything they can imagine',
    ideasTitle: 'If they can say it, Poof can draw it',
    ideasSub: 'Simple, thick outlines sized for little hands and big crayons.',
    ideaMeta: 'Example prompt',
    ideas: [
      'a unicorn with a long mane',
      'a rocket flying between the stars',
      'a little fish blowing bubbles',
      'a castle with a flag on top',
    ],
    parentsEyebrow: 'For parents',
    parentsTitle: 'Built for kids, kept by grown-ups',
    parentsSub:
      'Poof gives your child one thing to do: make coloring pages. Settings, sign-in and anything that leaves the app stay with you.',
    gateTitle: 'The grown-up check',
    gateText: 'Before an adult action, Poof asks a question young kids can’t answer yet.',
    promises: [
      {
        title: 'Checked before drawing',
        text: 'Every idea and every picture goes through content moderation. If a check can’t run, nothing is drawn.',
      },
      {
        title: 'Adult actions are locked',
        text: 'Settings, sign-in, account deletion and links out are behind the grown-up check or a PIN.',
      },
      {
        title: 'No ads, no tracking',
        text: 'No ads, no analytics, no advertising id, and no chat. Saved pages stay on the phone.',
      },
      {
        title: 'Voice stays on the phone',
        text: 'Voice recognition runs on the device. The audio is never sent to us or to anyone else.',
      },
    ],
    tokensEyebrow: 'Tokens',
    tokensTitle: 'One token, one page',
    tokensSub: 'Poof is free to try. Each coloring page uses a token, and every token buys two drawings to choose from.',
    tokens: [
      {
        big: '1',
        unit: 'token',
        title: 'One coloring page',
        text: 'Two drawings to pick from, then save or print.',
      },
      {
        big: '↩',
        unit: '',
        title: 'Given back on failure',
        text: 'If a page can’t be made, the token comes back automatically.',
      },
      {
        big: '✓',
        unit: '',
        title: 'Free to try',
        text: 'A new phone starts with a few free tokens. Nothing is for sale in the app yet.',
      },
    ],
    tokensFine: 'Nothing is sold in the app today. If that changes, prices are shown behind the grown-up check.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Questions parents ask',
    faqSub: 'Can’t find yours? Write to us at the address in the footer.',
    faq: [
      {
        question: 'Does my child need to read or type?',
        answer:
          'Not necessarily. Where the phone supports it, there is a mic button: tap it and say the idea. Otherwise a grown-up can type it. Voice only shows up on Android 13 or newer with the language pack installed.',
      },
      {
        question: 'What ages is Poof for?',
        answer:
          'Poof is designed for young children, around 3 to 7, with a parent nearby. Older kids enjoy it too, but the drawings stay simple, with thick lines and big shapes.',
      },
      {
        question: 'Do I need a printer?',
        answer:
          'No. You can save pages on the phone and print them later, at home, at a library or at a print shop. Every page stays in the gallery.',
      },
      {
        question: 'What happens to my child’s voice?',
        answer:
          'Voice recognition runs on the phone itself. The audio is not sent to us or to anyone else, only the text of the idea is used to draw the page. The privacy policy has the full details.',
      },
      {
        question: 'What if Poof draws something odd?',
        answer:
          'It happens with magic. Your child gets two drawings for each token and can pick the better one. If a page can’t be made at all, the token is given back automatically.',
      },
      {
        question: 'Which languages does Poof understand?',
        answer: 'English and French. The app follows the phone’s language, and a parent can change it in Settings.',
      },
    ],
    finalTitle: 'What will they dream up first?',
    finalText: 'Poof is coming to Android. Questions in the meantime? Write to us.',
    menu: 'Menu',
    footTagline: 'Magic coloring pages for kids, made in France.',
    footApp: 'App',
    footLegal: 'Legal',
    footContact: 'Contact',
    copy: 'Copy',
    copied: 'Copied',
  },
  fr: {
    documentTitle: 'Poof! — Dis-le. Colorie-le.',
    description:
      'Poof! transforme une idée dite ou écrite en coloriage imprimable pour les enfants. À essayer gratuitement sur Android.',
    chips: ['De 3 à 7 ans', 'À dire ou à écrire', 'Sans publicité'],
    heroA: 'Dis-le.',
    heroPoof: 'Poof !',
    heroB: 'Colorie-le.',
    lede: 'Votre enfant dit ce qu’il veut colorier. Poof dessine deux nouveaux coloriages en quelques secondes, prêts à imprimer.',
    playSmall: 'Bientôt sur',
    playBig: 'Google Play',
    platformNote: 'Android d’abord. Pas encore de version iPhone.',
    bubble: '« Un dinosaure avec un chapeau de fête ! »',
    sheetLeft: 'Poof! · page 24',
    sheetRight: 'A4 · prêt à imprimer',
    sheetName: 'Prénom : ____________',
    sheetAge: 'Âge : ___',
    artLabel: 'Dessin au trait d’un dinosaure avec un chapeau de fête. Touchez une forme pour la colorier.',
    crayonsLabel: 'Touchez pour colorier',
    crayonsGroup: 'Choisir un crayon',
    crayonNames: ['Corail', 'Soleil', 'Menthe', 'Ciel', 'Rose', 'Gomme'],
    howEyebrow: 'Comment ça marche',
    howTitle: 'Trois étapes de l’idée à la porte du frigo',
    howSub: 'Rien à régler pour la partie amusante : l’enfant le dit, en choisit un, et l’adulte l’imprime.',
    steps: [
      {
        who: 'Enfant',
        title: 'Le dire ou l’écrire',
        text: 'Touchez le micro et dites « un chat en combinaison spatiale », ou écrivez-le. La reconnaissance vocale tourne sur le téléphone.',
      },
      {
        who: 'Enfant',
        title: 'Choisir un préféré',
        text: 'Poof dessine deux pages différentes. Votre enfant choisit celle qu’il préfère.',
      },
      {
        who: 'Tout le monde',
        title: 'Imprimer et colorier',
        text: 'Envoyez-la à l’imprimante ou enregistrez-la. Chaque page reste dans la galerie du téléphone, prête à être recoloriée.',
      },
    ],
    ideasEyebrow: 'Tout ce qu’ils imaginent',
    ideasTitle: 'S’ils peuvent le dire, Poof peut le dessiner',
    ideasSub: 'Des contours simples et épais, faits pour les petites mains et les gros crayons.',
    ideaMeta: 'Exemple de demande',
    ideas: [
      'une licorne avec une longue crinière',
      'une fusée qui vole entre les étoiles',
      'un petit poisson qui fait des bulles',
      'un château avec un drapeau en haut',
    ],
    parentsEyebrow: 'Pour les parents',
    parentsTitle: 'Pensée pour les enfants, tenue par les adultes',
    parentsSub:
      'Poof donne une seule chose à faire à votre enfant : créer des coloriages. Les réglages, la connexion et tout ce qui sort de l’app restent pour vous.',
    gateTitle: 'Le contrôle parental',
    gateText: 'Avant une action d’adulte, Poof pose une question à laquelle les petits ne savent pas encore répondre.',
    promises: [
      {
        title: 'Vérifié avant de dessiner',
        text: 'Chaque idée et chaque image passent par une modération. Si une vérification ne peut pas avoir lieu, rien n’est dessiné.',
      },
      {
        title: 'Les actions d’adulte sont verrouillées',
        text: 'Les réglages, la connexion, la suppression du compte et les liens externes passent par le contrôle parental ou un code PIN.',
      },
      {
        title: 'Sans pub, sans suivi',
        text: 'Pas de publicité, pas d’outil d’analyse, pas d’identifiant publicitaire, pas de chat. Les pages enregistrées restent sur le téléphone.',
      },
      {
        title: 'La voix reste sur le téléphone',
        text: 'La reconnaissance vocale tourne sur l’appareil. Le son n’est jamais envoyé ni à nous ni à personne d’autre.',
      },
    ],
    tokensEyebrow: 'Jetons',
    tokensTitle: 'Un jeton, une page',
    tokensSub:
      'Poof s’essaie gratuitement. Chaque coloriage utilise un jeton, et chaque jeton offre deux dessins au choix.',
    tokens: [
      {
        big: '1',
        unit: 'jeton',
        title: 'Un coloriage',
        text: 'Deux dessins à choisir, puis on enregistre ou on imprime.',
      },
      {
        big: '↩',
        unit: '',
        title: 'Rendu en cas d’échec',
        text: 'Si une page ne peut pas être créée, le jeton revient automatiquement.',
      },
      {
        big: '✓',
        unit: '',
        title: 'Gratuit pour essayer',
        text: 'Un nouveau téléphone démarre avec quelques jetons offerts. Rien n’est en vente dans l’app pour l’instant.',
      },
    ],
    tokensFine:
      'Rien n’est vendu dans l’app aujourd’hui. Si cela change, les prix seront affichés derrière le contrôle parental.',
    faqEyebrow: 'FAQ',
    faqTitle: 'Les questions des parents',
    faqSub: 'Vous ne trouvez pas la vôtre ? Écrivez-nous à l’adresse en bas de page.',
    faq: [
      {
        question: 'Mon enfant doit-il savoir lire ou écrire ?',
        answer:
          'Pas forcément. Quand le téléphone le permet, un bouton micro est là : on le touche et on dit l’idée. Sinon, un adulte peut l’écrire. La voix n’apparaît que sur Android 13 ou plus récent avec le pack de langue installé.',
      },
      {
        question: 'Pour quel âge est Poof ?',
        answer:
          'Poof est pensée pour les jeunes enfants, autour de 3 à 7 ans, avec un parent à proximité. Les plus grands aiment aussi, mais les dessins restent simples, avec des traits épais et de grandes formes.',
      },
      {
        question: 'Faut-il une imprimante ?',
        answer:
          'Non. Vous pouvez enregistrer les pages sur le téléphone et les imprimer plus tard, à la maison, à la bibliothèque ou chez un imprimeur. Chaque page reste dans la galerie.',
      },
      {
        question: 'Que devient la voix de mon enfant ?',
        answer:
          'La reconnaissance vocale tourne sur le téléphone. Le son n’est envoyé ni à nous ni à personne d’autre : seul le texte de l’idée sert à dessiner la page. La politique de confidentialité donne tous les détails.',
      },
      {
        question: 'Et si Poof dessine quelque chose de bizarre ?',
        answer:
          'Ça arrive, c’est de la magie. Votre enfant reçoit deux dessins par jeton et peut choisir le meilleur. Si une page ne peut pas être créée du tout, le jeton est rendu automatiquement.',
      },
      {
        question: 'Quelles langues Poof comprend-elle ?',
        answer:
          'Le français et l’anglais. L’app suit la langue du téléphone, et un parent peut la changer dans les Réglages.',
      },
    ],
    finalTitle: 'Qu’imagineront-ils en premier ?',
    finalText: 'Poof arrive sur Android. Une question en attendant ? Écrivez-nous.',
    menu: 'Menu',
    footTagline: 'Des coloriages magiques pour les enfants, faits en France.',
    footApp: 'L’app',
    footLegal: 'Mentions légales',
    footContact: 'Contact',
    copy: 'Copier',
    copied: 'Copié',
  },
};
