import type { DocCopy, Localized } from './types.ts';

export const terms: Localized<DocCopy> = {
  en: {
    documentTitle: 'Terms of use — Poof!',
    description: 'The rules for using Poof!, the coloring page app for kids and their families.',
    eyebrow: 'Legal',
    title: 'Terms of use',
    lead: 'The rules for using Poof!, written to be read by a parent.',
    tocLabel: 'On this page',
    updated: 'Last updated',
    blocks: [
      {
        id: 'agreement',
        title: 'Who these terms are for',
        paragraphs: [
          'These terms are a contract between you and YASD, the publisher of Poof!. Poof! is meant for children using it with a parent or guardian nearby. By using the app, the parent or guardian accepts these terms for themselves and for the child.',
        ],
      },
      {
        id: 'use',
        title: 'Using Poof!',
        items: [
          [{ strong: "What it does" }, " — Poof! turns an idea, spoken or typed, into coloring pages. You can save them on the device and print them for personal, non-commercial use."],
          [{ strong: "What not to ask" }, " — Do not try to make violent, sexual, hateful or otherwise harmful pictures, or pictures of real people meant to mock or harm them. Ideas are checked, and blocked ones are not drawn."],
          [{ strong: "Fair use" }, " — Do not try to get around the limits, the checks or the token system, overload the service, or use bots."],
        ],
      },
      {
        id: 'tokens',
        title: 'Tokens',
        items: [
          [{ strong: "Cost" }, " — Each coloring page uses one token. A token is returned if a page could not be created."],
          [{ strong: "Free tokens" }, " — A new device gets a few free tokens, and a new account gets welcome tokens. We may change these amounts."],
          [{ strong: "No cash value" }, " — Tokens cannot be exchanged, transferred or sold, and they are not money. Nothing in the app is sold for real money today. If that changes, the prices and the rules will be shown clearly, behind the parent gate, before any purchase."],
        ],
      },
      {
        id: 'content',
        title: 'The pictures',
        paragraphs: [
          'Coloring pages are drawn by AI image services from the idea you give. They can be surprising and are not guaranteed to be accurate, original or free of mistakes, even with our checks. A parent should look at a page before a child colors it.',
          'You may use the pages you create for your own personal use, at home or in class. The app, its design, its code and its mascot belong to YASD.',
        ],
      },
      {
        id: 'accounts',
        title: 'Accounts and the parent gate',
        paragraphs: [
          'An account is optional and for adults. Keep your sign-in details and your parent PIN private: whoever has them can act as the parent. You can delete your account at any time from the app or from the “Delete your account” page of this website.',
        ],
      },
      {
        id: 'service',
        title: 'The service',
        paragraphs: [
          'Poof! depends on third-party services, so it can be slow or unavailable at times. We may change, pause or stop it, and we give notice in the app when a change affects you in a way that matters. We may restrict access when someone seriously or repeatedly breaks these terms.',
        ],
      },
      {
        id: 'liability',
        title: 'Our responsibility',
        paragraphs: [
          'We provide Poof! with reasonable care but “as is”. As far as the law allows, we are not liable for indirect losses, or for what happens from the use of a generated picture. Nothing in these terms limits rights you cannot lose under the law, including those of consumers.',
        ],
      },
      {
        id: 'law',
        title: 'Law and disputes',
        paragraphs: [
          'These terms are governed by French law. Residents of the European Union keep the mandatory protections of their own country. Please write to hello@yasd.io first so we can try to sort things out.',
        ],
      },
    ],
  },
  fr: {
    documentTitle: 'Conditions d’utilisation — Poof!',
    description:
      'Les règles d’utilisation de Poof!, l’application de coloriages pour les enfants et leur famille.',
    eyebrow: 'Mentions légales',
    title: 'Conditions d’utilisation',
    lead: 'Les règles d’utilisation de Poof!, écrites pour être lues par un parent.',
    tocLabel: 'Sur cette page',
    updated: 'Dernière mise à jour',
    blocks: [
      {
        id: 'agreement',
        title: 'À qui s’adressent ces conditions',
        paragraphs: [
          'Ces conditions forment un contrat entre vous et YASD, l’éditeur de Poof!. Poof! est faite pour des enfants qui l’utilisent avec un parent ou un tuteur à proximité. En utilisant l’application, le parent ou tuteur accepte ces conditions pour lui-même et pour l’enfant.',
        ],
      },
      {
        id: 'use',
        title: 'Utiliser Poof!',
        items: [
          [{ strong: "Ce qu’elle fait" }, " — Poof! transforme une idée, dite ou écrite, en coloriages. Vous pouvez les enregistrer sur l’appareil et les imprimer pour un usage personnel et non commercial."],
          [{ strong: "Ce qu’il ne faut pas demander" }, " — N’essayez pas de créer des images violentes, sexuelles, haineuses ou nuisibles, ni des images de personnes réelles destinées à se moquer d’elles ou leur nuire. Les idées sont vérifiées, et celles qui sont bloquées ne sont pas dessinées."],
          [{ strong: "Usage loyal" }, " — Ne cherchez pas à contourner les limites, les vérifications ou le système de jetons, à surcharger le service ou à utiliser des robots."],
        ],
      },
      {
        id: 'tokens',
        title: 'Jetons',
        items: [
          [{ strong: "Coût" }, " — Chaque coloriage utilise un jeton. Un jeton est rendu si une page n’a pas pu être créée."],
          [{ strong: "Jetons gratuits" }, " — Un nouvel appareil reçoit quelques jetons gratuits, et un nouveau compte des jetons de bienvenue. Nous pouvons modifier ces quantités."],
          [{ strong: "Sans valeur monétaire" }, " — Les jetons ne sont ni échangeables, ni transférables, ni vendables, et ce n’est pas de l’argent. Rien n’est vendu contre de l’argent réel dans l’application aujourd’hui. Si cela change, les prix et les règles seront affichés clairement, derrière le contrôle parental, avant tout achat."],
        ],
      },
      {
        id: 'content',
        title: 'Les images',
        paragraphs: [
          'Les coloriages sont dessinés par des services d’images par IA à partir de l’idée donnée. Ils peuvent surprendre et rien ne garantit qu’ils soient exacts, originaux ou sans défaut, même avec nos vérifications. Un parent devrait regarder une page avant que l’enfant la colorie.',
          'Vous pouvez utiliser les pages que vous créez pour un usage personnel, à la maison ou en classe. L’application, son design, son code et sa mascotte appartiennent à YASD.',
        ],
      },
      {
        id: 'accounts',
        title: 'Comptes et contrôle parental',
        paragraphs: [
          'Un compte est facultatif et réservé aux adultes. Gardez vos informations de connexion et votre code parent secrets : celui qui les possède peut agir comme le parent. Vous pouvez supprimer votre compte à tout moment depuis l’application ou depuis la page « Supprimer votre compte » de ce site.',
        ],
      },
      {
        id: 'service',
        title: 'Le service',
        paragraphs: [
          'Poof! dépend de services tiers, elle peut donc être lente ou indisponible par moments. Nous pouvons la modifier, la suspendre ou l’arrêter, et nous prévenons dans l’application quand un changement vous touche de façon importante. Nous pouvons restreindre l’accès quand quelqu’un enfreint ces conditions de façon grave ou répétée.',
        ],
      },
      {
        id: 'liability',
        title: 'Notre responsabilité',
        paragraphs: [
          'Nous fournissons Poof! avec un soin raisonnable, mais « en l’état ». Dans la mesure permise par la loi, nous ne sommes pas responsables des pertes indirectes, ni de ce qui résulte de l’usage d’une image générée. Rien dans ces conditions ne limite les droits que la loi ne permet pas de perdre, notamment ceux des consommateurs.',
        ],
      },
      {
        id: 'law',
        title: 'Droit applicable et litiges',
        paragraphs: [
          'Ces conditions sont régies par le droit français. Les résidents de l’Union européenne gardent les protections impératives de leur pays. Écrivez d’abord à hello@yasd.io pour que nous essayions de régler les choses.',
        ],
      },
    ],
  },
};
