# TODO — landing Poof!

Reste à faire après la review UI/UX.

## Preuve du produit

- [ ] Remplacer les 4 exemples dessinés à la main (`src/components/Sprite.tsx`) par 3 ou 4 coloriages réellement générés par l'app.
- [ ] Ajouter des captures de l'app.
- [ ] Si possible, ajouter une photo d'une page coloriée (sur un frigo, par exemple).

## Collecte d'e-mails (« Me prévenir »)

- [ ] Vérifier que la politique de confidentialité (`src/copy/privacy.ts`) couvre les adresses reçues par e-mail. Si elle change, mettre à jour aussi `poof/docs/PRIVACY.md` et `poof/docs/DATA-FLOWS.md`.
- [ ] N'utiliser ces adresses que pour annoncer la sortie, comme la page le promet.

## Partage

- [ ] Créer une image de partage 1200×630 et la mettre dans `og:image` (les 4 fichiers `index.html`).

## Vérifications

- [ ] Tester sur un vrai téléphone Android.
- [ ] Tester dans Safari.
- [ ] Tester avec un lecteur d'écran (coloriage, menu, contrôle parental).
- [ ] Revoir la marge de la feuille du hero sur mobile (dernier ajustement vérifié seulement par le build).
- [ ] Relire le rendu de la page des conditions d'utilisation, qui n'a pas été affichée pendant la review.

## Longueur sur mobile

- [ ] Raccourcir encore la page (environ 7 800 px à 390 px de large).

## Avant la mise en ligne

- [ ] Faire relire la politique de confidentialité et les conditions par un juriste (ce sont des brouillons).
- [ ] Définir `VITE_PLAY_URL` au build quand la fiche Play existe (les boutons « Me prévenir » disparaissent alors).
- [ ] Vérifier `SUPPORT_EMAIL` et `LAST_UPDATED` dans `src/constants.ts`.
- [ ] Dans l'app, définir `EXPO_PUBLIC_PRIVACY_URL` et `EXPO_PUBLIC_TERMS_URL`.
- [ ] Dans la Play Console, renseigner `/privacy/` et `/delete-account/`.
