import type { DocCopy, Localized } from './types.ts';

export const privacy: Localized<DocCopy> = {
  en: {
    documentTitle: 'Privacy policy — Poof!',
    description: 'What data Poof! collects, why, who receives it and how a parent stays in control.',
    eyebrow: 'Legal',
    title: 'Privacy policy',
    lead: 'Poof! turns a spoken or typed idea into a coloring page for children. We collect as little as we can. Here is exactly what, why, and who sees it.',
    tocLabel: 'On this page',
    updated: 'Last updated',
    tldr: {
      id: 'summary',
      title: 'The short version',
      items: [
        'The app asks for no name, age or photo of your child. An account is optional and only for parents.',
        'Voice recognition runs on the phone. The audio is never sent to us or to anyone else.',
        'No ads, no analytics, no advertising id, and we never sell data.',
        'A parent can delete the account and its data at any time.',
      ],
    },
    blocks: [
      {
        id: 'who',
        title: 'Who we are',
        paragraphs: [
          'Poof! is published by YASD, which is responsible for the personal data handled through the app and this website. You can reach us at hello@yasd.io.',
          'This policy covers the Poof! app on Android and this website.',
        ],
      },
      {
        id: 'collect',
        title: 'What our server keeps',
        paragraphs: ['This is everything our server stores when the app is used, and for how long.'],
        table: {
          head: ['Data', 'What it is and why', 'Kept for'],
          rows: [
            [
              'Prompts',
              'The prompt text, the name of the image provider that drew the page and the time, kept for moderation and diagnostics. They have no link to any account: the account identifier is not stored with them, and the links stored by earlier versions were erased.',
              'Until we purge them manually. There is no automatic purge and no fixed period.',
            ],
            [
              'Anonymous device id',
              'Without an account, the app sends a random identifier created on the device. It is not an advertising id and it is not linked to the phone. It identifies the token wallet of the device and gives it its free trial tokens.',
              'As long as the wallet exists',
            ],
            [
              'Account identifier',
              'When a parent signs in, we receive an identifier from Auth0. It identifies the token wallet of the account, with its welcome tokens. It is not stored with prompts.',
              'Until the account is deleted',
            ],
            [
              'Token history',
              'Each coloring page costs one token. We keep the wallet and a history of token movements (free tokens granted, tokens used, tokens given back after a failed creation), each with its time. It is not linked to the prompts.',
              'With the wallet',
            ],
            [
              'Network address',
              'We never store the IP address. To limit how many free trials one network can get per day, the server stores only a keyed hash of the address and the day, with a counter.',
              '2 days',
            ],
            [
              'Last answer',
              'The server keeps the answer to a creation, with its images, so that a retry (for example after a network drop) gets the same answer and is not charged twice.',
              'Up to 24 hours',
            ],
          ],
        },
        after: [
          'Prompt check: before a coloring page is drawn, the prompt text is checked by OpenAI’s moderation service. If that check cannot run, nothing is drawn and no token is used.',
        ],
      },
      {
        id: 'device',
        title: 'What stays on the device',
        items: [
          [{ strong: "History" }, " — The history of coloring pages and the parent PIN stay on the device. We never receive them."],
          [{ strong: "Voice" }, " — Voice recognition runs on the device. The audio is not sent to us or to anyone else."],
          [{ strong: "Biometrics" }, " — Biometric unlock is handled by the phone. The app never sees fingerprint or face data."],
          [{ strong: "Two small settings" }, " — The language chosen in Settings (English or French; until a parent picks one, the app follows the phone’s language) and a flag saying that the welcome slides were shown. Neither is sent to us."],
        ],
      },
      {
        id: 'accounts',
        title: 'Accounts',
        paragraphs: [
          'An account is optional and only meant for parents. Sign-in is handled by Auth0 and is only reachable after the parent gate. Auth0 receives the parent’s email and login details. We receive an account identifier, which identifies the token wallet of the account (with its welcome tokens). We do not store it with prompts.',
        ],
      },
      {
        id: 'deletion',
        title: 'Deleting your account',
        paragraphs: [
          'A parent can delete the account from the app: Settings, Delete account, after the parent gate and a confirmation screen. You can also ask us from the web page below.',
        ],
        items: [
          [{ strong: "Deleted" }, " — The account at Auth0 (email and login details), the account’s token wallet with its balance, its history of token movements and its stored answers on our server."],
          [{ strong: "Lost" }, " — Remaining tokens are lost and cannot be given back."],
          [{ strong: "Not affected" }, " — The coloring pages saved on the device and the parent PIN stay on the device. They were never sent to us. Prompts were never linked to the account, so there is nothing to delete there. The tokens of the device itself (without an account) are not affected."],
          [{ strong: "No copy" }, " — We keep no copy and no hash of the email or of the account identifier. If you sign up again later, you start with a new account and new welcome tokens, without any of the old data, even with the same email or Google account."],
          [{ strong: "If it fails" }, " — If the deletion cannot be completed at Auth0, nothing is deleted and the app asks to try again."],
        ],
        after: ['See also: the “Delete your account” page of this website.'],
      },
      {
        id: 'providers',
        title: 'Service providers',
        paragraphs: ['These services receive data to run the app:'],
        items: [
          [{ strong: "Auth0" }, " — Sign-in (parents only), and deletion of the account when a parent asks for it."],
          [{ strong: "Replicate, OpenAI and Google Gemini" }, " — The prompt text, to draw the coloring page. OpenAI also checks each prompt and each generated image (moderation), without any device or account identifier."],
          [{ strong: "Railway" }, " — Hosts our server and database. It sees request data such as the IP address and the anonymous device id."],
          [{ strong: "Google Play" }, " — Crash reports collected by Android, outside the app."],
        ],
      },
      {
        id: 'tracking',
        title: 'No tracking',
        paragraphs: [
          'The app contains no analytics, no ads and no advertising id. We never sell personal data.',
        ],
      },
      {
        id: 'children',
        title: 'Children',
        paragraphs: [
          'Poof! is made for children using it with a parent nearby. The adult actions (settings, sign-in, account deletion, links out) are behind a parent gate. We do not ask a child for a name, an email, a phone number or a location.',
        ],
      },
      {
        id: 'rights',
        title: 'Your rights',
        paragraphs: [
          'Under the GDPR and similar laws you can ask to access, correct or delete your data, and to object to or limit how it is used. Because prompts are not linked to a person, we may not be able to find the ones you wrote. Write to hello@yasd.io and we answer within one month. You can also complain to your data protection authority (in France, the CNIL).',
        ],
      },
      {
        id: 'changes',
        title: 'Changes',
        paragraphs: [
          'If this policy changes in a way that matters, we update the date at the top of this page and, when the change affects what we collect, say so in the app.',
        ],
      },
    ],
  },
  fr: {
    documentTitle: 'Politique de confidentialité — Poof!',
    description:
      'Quelles données Poof! collecte, pourquoi, qui les reçoit et comment un parent garde la main.',
    eyebrow: 'Mentions légales',
    title: 'Politique de confidentialité',
    lead: 'Poof! transforme une idée dite ou écrite en coloriage pour les enfants. Nous collectons le moins de données possible. Voici précisément quoi, pourquoi, et qui les voit.',
    tocLabel: 'Sur cette page',
    updated: 'Dernière mise à jour',
    tldr: {
      id: 'summary',
      title: 'La version courte',
      items: [
        'L’app ne demande ni nom, ni âge, ni photo de votre enfant. Un compte est facultatif et réservé aux parents.',
        'La reconnaissance vocale tourne sur le téléphone. Le son n’est jamais envoyé ni à nous ni à personne d’autre.',
        'Pas de publicité, pas d’outil d’analyse, pas d’identifiant publicitaire, et nous ne vendons jamais de données.',
        'Un parent peut supprimer le compte et ses données à tout moment.',
      ],
    },
    blocks: [
      {
        id: 'who',
        title: 'Qui sommes-nous',
        paragraphs: [
          'Poof! est publiée par YASD, responsable des données personnelles traitées via l’application et ce site. Vous pouvez nous écrire à hello@yasd.io.',
          'Cette politique couvre l’application Poof! sur Android et ce site.',
        ],
      },
      {
        id: 'collect',
        title: 'Ce que garde notre serveur',
        paragraphs: [
          'Voici tout ce que notre serveur enregistre quand l’application est utilisée, et pendant combien de temps.',
        ],
        table: {
          head: ['Donnée', 'Ce que c’est et pourquoi', 'Conservée'],
          rows: [
            [
              'Demandes (prompts)',
              'Le texte de la demande, le nom du service qui a dessiné la page et l’heure, gardés pour la modération et le diagnostic. Ils n’ont aucun lien avec un compte : l’identifiant de compte n’est pas enregistré avec eux, et les liens enregistrés par les versions précédentes ont été effacés.',
              'Jusqu’à une purge manuelle de notre part. Pas de purge automatique ni de durée fixe.',
            ],
            [
              'Identifiant anonyme de l’appareil',
              'Sans compte, l’application envoie un identifiant aléatoire créé sur l’appareil. Ce n’est pas un identifiant publicitaire et il n’est pas lié au téléphone. Il identifie le porte-jetons de l’appareil et lui donne ses jetons d’essai gratuits.',
              'Tant que le porte-jetons existe',
            ],
            [
              'Identifiant de compte',
              'Quand un parent se connecte, nous recevons un identifiant d’Auth0. Il identifie le porte-jetons du compte, avec ses jetons de bienvenue. Il n’est pas enregistré avec les demandes.',
              'Jusqu’à la suppression du compte',
            ],
            [
              'Historique des jetons',
              'Chaque coloriage coûte un jeton. Nous gardons le porte-jetons et l’historique des mouvements de jetons (jetons gratuits accordés, jetons utilisés, jetons rendus après un échec), chacun avec son heure. Il n’est pas lié aux demandes.',
              'Avec le porte-jetons',
            ],
            [
              'Adresse réseau',
              'Nous n’enregistrons jamais l’adresse IP. Pour limiter le nombre d’essais gratuits par réseau et par jour, le serveur garde seulement une empreinte (hash) à clé de l’adresse et du jour, avec un compteur.',
              '2 jours',
            ],
            [
              'Dernière réponse',
              'Le serveur garde la réponse à une création, images comprises, pour qu’une nouvelle tentative (par exemple après une coupure réseau) reçoive la même réponse sans être débitée deux fois.',
              'Jusqu’à 24 heures',
            ],
          ],
        },
        after: [
          'Vérification de la demande : avant de dessiner un coloriage, le texte de la demande est vérifié par le service de modération d’OpenAI. Si cette vérification ne peut pas avoir lieu, rien n’est dessiné et aucun jeton n’est utilisé.',
        ],
      },
      {
        id: 'device',
        title: 'Ce qui reste sur l’appareil',
        items: [
          [{ strong: "Historique" }, " — L’historique des coloriages et le code parent restent sur l’appareil. Nous ne les recevons jamais."],
          [{ strong: "Voix" }, " — La reconnaissance vocale fonctionne sur l’appareil. Le son n’est envoyé ni à nous ni à personne d’autre."],
          [{ strong: "Biométrie" }, " — Le déverrouillage biométrique est géré par le téléphone. L’application ne voit jamais les empreintes ni le visage."],
          [{ strong: "Deux petits réglages" }, " — La langue choisie dans les Réglages (anglais ou français ; tant qu’aucun parent n’en a choisi une, l’application suit la langue du téléphone) et une indication que les écrans d’accueil ont été vus. Aucun des deux ne nous est envoyé."],
        ],
      },
      {
        id: 'accounts',
        title: 'Comptes',
        paragraphs: [
          'Un compte est facultatif et réservé aux parents. La connexion passe par Auth0 et n’est accessible qu’après le contrôle parental. Auth0 reçoit l’adresse e-mail et les informations de connexion du parent. Nous recevons un identifiant de compte, qui identifie le porte-jetons du compte (avec ses jetons de bienvenue). Nous ne l’enregistrons pas avec les demandes.',
        ],
      },
      {
        id: 'deletion',
        title: 'Supprimer votre compte',
        paragraphs: [
          'Un parent peut supprimer le compte depuis l’application : Réglages, Supprimer le compte, après le contrôle parental et un écran de confirmation. Vous pouvez aussi nous le demander depuis la page web ci-dessous.',
        ],
        items: [
          [{ strong: "Supprimé" }, " — Le compte chez Auth0 (e-mail et informations de connexion), le porte-jetons du compte avec son solde, l’historique de ses mouvements de jetons et ses réponses gardées sur notre serveur."],
          [{ strong: "Perdu" }, " — Les jetons restants sont perdus et ne peuvent pas être rendus."],
          [{ strong: "Non touché" }, " — Les coloriages enregistrés sur l’appareil et le code parent restent sur l’appareil. Ils ne nous ont jamais été envoyés. Les demandes n’ont jamais été liées au compte, il n’y a donc rien à supprimer de ce côté. Les jetons de l’appareil lui-même (sans compte) ne sont pas touchés."],
          [{ strong: "Aucune copie" }, " — Nous ne gardons aucune copie ni empreinte de l’e-mail ou de l’identifiant de compte. Si vous créez de nouveau un compte plus tard, vous repartez avec un nouveau compte et de nouveaux jetons de bienvenue, sans aucune des anciennes données, même avec le même e-mail ou le même compte Google."],
          [{ strong: "En cas d’échec" }, " — Si la suppression ne peut pas aboutir chez Auth0, rien n’est supprimé et l’application propose de réessayer."],
        ],
        after: ['Voir aussi : la page « Supprimer votre compte » de ce site.'],
      },
      {
        id: 'providers',
        title: 'Prestataires',
        paragraphs: ['Ces services reçoivent des données pour faire fonctionner l’application :'],
        items: [
          [{ strong: "Auth0" }, " — Connexion (parents uniquement), et suppression du compte quand un parent la demande."],
          [{ strong: "Replicate, OpenAI et Google Gemini" }, " — Le texte de la demande, pour dessiner le coloriage. OpenAI vérifie aussi chaque demande et chaque image générée (modération), sans identifiant d’appareil ni de compte."],
          [{ strong: "Railway" }, " — Héberge notre serveur et notre base de données. Il voit les données des requêtes comme l’adresse IP et l’identifiant anonyme de l’appareil."],
          [{ strong: "Google Play" }, " — Rapports de plantage collectés par Android, en dehors de l’application."],
        ],
      },
      {
        id: 'tracking',
        title: 'Aucun suivi',
        paragraphs: [
          'L’application ne contient ni outil d’analyse, ni publicité, ni identifiant publicitaire. Nous ne vendons jamais de données personnelles.',
        ],
      },
      {
        id: 'children',
        title: 'Enfants',
        paragraphs: [
          'Poof! est faite pour des enfants qui l’utilisent avec un parent à proximité. Les actions d’adulte (réglages, connexion, suppression du compte, liens externes) passent par un contrôle parental. Nous ne demandons à un enfant ni nom, ni e-mail, ni numéro de téléphone, ni position.',
        ],
      },
      {
        id: 'rights',
        title: 'Vos droits',
        paragraphs: [
          'Selon le RGPD et les lois comparables, vous pouvez demander l’accès à vos données, leur rectification ou leur suppression, et vous opposer à leur usage ou le limiter. Comme les demandes ne sont pas liées à une personne, nous ne pourrons peut-être pas retrouver celles que vous avez écrites. Écrivez à hello@yasd.io, nous répondons sous un mois. Vous pouvez aussi saisir votre autorité de protection des données (en France, la CNIL).',
        ],
      },
      {
        id: 'changes',
        title: 'Modifications',
        paragraphs: [
          'Si cette politique change de façon importante, nous mettons à jour la date en haut de cette page et, quand le changement touche ce que nous collectons, nous le disons dans l’application.',
        ],
      },
    ],
  },
};
