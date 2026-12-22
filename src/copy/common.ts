import type { Localized } from './types.ts';

interface Common {
  skip: string;
  mainNav: string;
  switchLabel: string;
  navHow: string;
  navSafety: string;
  navFaq: string;
  badgeSoon: string;
  badgeLabel: string;
  getApp: string;
  notify: string;
  privacy: string;
  terms: string;
  deleteAccount: string;
  contact: string;
  footNote: string;
  legalNav: string;
  homeLabel: string;
  langGroup: string;
}

export const common: Localized<Common> = {
  en: {
    skip: 'Skip to content',
    mainNav: 'Main',
    switchLabel: 'Passer en français',
    navHow: 'How it works',
    navSafety: 'For parents',
    navFaq: 'FAQ',
    badgeSoon: 'Coming soon',
    badgeLabel: 'Android',
    getApp: 'Get the app',
    notify: 'Notify me',
    privacy: 'Privacy policy',
    terms: 'Terms of use',
    deleteAccount: 'Delete your account',
    contact: 'Contact',
    footNote: 'Made with care for kids and the grown-ups next to them.',
    legalNav: 'Legal',
    homeLabel: 'Poof! home',
    langGroup: 'Language',
  },
  fr: {
    skip: 'Aller au contenu',
    mainNav: 'Principale',
    switchLabel: 'Switch to English',
    navHow: 'Comment ça marche',
    navSafety: 'Pour les parents',
    navFaq: 'FAQ',
    badgeSoon: 'Bientôt',
    badgeLabel: 'Android',
    getApp: 'Obtenir l’app',
    notify: 'Me prévenir',
    privacy: 'Confidentialité',
    terms: 'Conditions d’utilisation',
    deleteAccount: 'Supprimer votre compte',
    contact: 'Contact',
    footNote: 'Conçue avec soin pour les enfants et les grands qui les accompagnent.',
    legalNav: 'Mentions légales',
    homeLabel: 'Accueil Poof!',
    langGroup: 'Langue',
  },
};
