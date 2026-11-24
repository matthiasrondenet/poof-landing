import type { Localized } from './types.ts';

interface DeleteCopy {
  documentTitle: string;
  description: string;
  eyebrow: string;
  title: string;
  lead: string;
  inAppKicker: string;
  inAppTitle: string;
  inAppSteps: string[];
  inAppNote: string;
  emailKicker: string;
  emailTitle: string;
  emailText: string;
  copy: string;
  copied: string;
  template: string;
  emailNote: string;
  deletedTitle: string;
  deleted: string[];
  keptTitle: string;
  kept: string[];
  closing: string;
}

export const deleteAccount: Localized<DeleteCopy> = {
  en: {
    documentTitle: 'Delete your account — Poof!',
    description: 'How to delete your Poof! account and what happens to your data.',
    eyebrow: 'Account & data',
    title: 'Delete your Poof! account',
    lead: 'A parent can delete the account and its data at any time, from the app or by writing to us.',
    inAppKicker: 'Option 1',
    inAppTitle: 'In the app',
    inAppSteps: [
      'Open Poof! and go to the Settings tab. A small grown-up check opens first.',
      'While signed in, tap “Delete account”.',
      'Read the confirmation screen, then confirm with the red button.',
    ],
    inAppNote:
      'The app signs out and goes back to using the phone without an account. The pages saved on the phone stay.',
    emailKicker: 'Option 2',
    emailTitle: 'By email',
    emailText:
      'No access to the app any more? Write to us from the email address of the account, and we delete it for you.',
    copy: 'Copy address',
    copied: 'Copied ✓',
    template: 'Subject: Delete my Poof! account\nPlease delete my account and its data.',
    emailNote:
      'We may ask a question only the account owner can answer. We confirm by email and finish within 30 days.',
    deletedTitle: 'What gets deleted',
    deleted: [
      'The account at Auth0: email and login details',
      'The token wallet of the account, with its balance',
      'The history of the account’s token movements',
      'The account’s stored answers on our server',
    ],
    keptTitle: 'What is not affected',
    kept: [
      'Pages saved on the phone and the parent PIN: they never left the device',
      'Prompts: they were never linked to an account, so none can be tied to yours',
      'The tokens of the phone itself when used without an account',
    ],
    closing:
      'Remaining tokens are lost and cannot be given back. We keep no copy or hash of the email. Signing up again later starts a brand new account with new welcome tokens. Details are in the privacy policy.',
  },
  fr: {
    documentTitle: 'Supprimer votre compte — Poof!',
    description: 'Comment supprimer votre compte Poof! et ce qui arrive à vos données.',
    eyebrow: 'Compte et données',
    title: 'Supprimer votre compte Poof!',
    lead: 'Un parent peut supprimer le compte et ses données à tout moment, depuis l’app ou en nous écrivant.',
    inAppKicker: 'Option 1',
    inAppTitle: 'Dans l’app',
    inAppSteps: [
      'Ouvrez Poof! et allez dans l’onglet Réglages. Une petite vérification d’adulte s’ouvre d’abord.',
      'Une fois connecté, touchez « Supprimer le compte ».',
      'Lisez l’écran de confirmation, puis validez avec le bouton rouge.',
    ],
    inAppNote:
      'L’app se déconnecte et revient à l’utilisation du téléphone sans compte. Les pages enregistrées sur le téléphone restent.',
    emailKicker: 'Option 2',
    emailTitle: 'Par e-mail',
    emailText:
      'Vous n’avez plus accès à l’app ? Écrivez-nous depuis l’adresse e-mail du compte, et nous le supprimons pour vous.',
    copy: 'Copier l’adresse',
    copied: 'Copiée ✓',
    template: 'Objet : Supprimer mon compte Poof!\nMerci de supprimer mon compte et ses données.',
    emailNote:
      'Nous pouvons poser une question que seul le propriétaire du compte peut résoudre. Nous confirmons par e-mail et terminons sous 30 jours.',
    deletedTitle: 'Ce qui est supprimé',
    deleted: [
      'Le compte chez Auth0 : e-mail et informations de connexion',
      'Le porte-jetons du compte, avec son solde',
      'L’historique des mouvements de jetons du compte',
      'Les réponses du compte gardées sur notre serveur',
    ],
    keptTitle: 'Ce qui n’est pas touché',
    kept: [
      'Les pages enregistrées sur le téléphone et le code parent : ils n’ont jamais quitté l’appareil',
      'Les demandes : elles n’ont jamais été liées à un compte, aucune ne peut donc être rattachée au vôtre',
      'Les jetons du téléphone lui-même quand il est utilisé sans compte',
    ],
    closing:
      'Les jetons restants sont perdus et ne peuvent pas être rendus. Nous ne gardons aucune copie ni empreinte de l’e-mail. Créer un compte plus tard repart de zéro avec de nouveaux jetons de bienvenue. Le détail est dans la politique de confidentialité.',
  },
};
