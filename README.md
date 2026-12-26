# Safe-Link · Plan global et décision produit

**Vision 2026 · 04 · Projet étudiant clos avec preuves de conception et de démonstration logicielle.**

Une personne fait un malaise et ne peut pas répondre. Comment aider le témoin à retrouver rapidement un contact et une fiche utile, tout en réservant les informations détaillées à une personne habilitée ? Le projet propose un bracelet, une application et un site de présentation. Le code retrouvé permet de montrer le parcours sur des données fictives.

[Retour d’expérience](02-post-mortem.md) · [Journal de bord](03-journal-de-bord.md)

## Démarrage rapide

Ce dépôt contient **l’application Expo**. [Voir le site de présentation](https://github.com/notmillions/SafeLink-website-). Depuis la racine du clone, avec Node.js 22 et npm :

```sh
npm ci
npx tsc --noEmit
npx expo export --platform web
```

Le résultat se trouve dans `dist/`. Pour explorer les écrans, lancer `npx expo start --web` et suivre l’adresse affichée. Les données sont fictives. Les boutons d’appel peuvent ouvrir le composeur du téléphone.

## Décision de clôture

Pour rejouer la démonstration, retenir **un scan simulé, une fiche d’urgence fictive et un espace professionnel simulé**. Le rapport décrit une architecture hybride. Le scénario logiciel peut être montré sans matériel. Ce choix de présentation évite d’attribuer au bracelet les actions que l’application réalise avec une minuterie.

Le registre demande une démo et une décision produit. Les exports web ont été produits. La revue interactive du parcours, la validation matérielle et les essais avec des utilisateurs restent à documenter.

## PRD · Qui fait quoi ?

| Personne | Besoin | Parcours disponible | Comment vérifier la démo |
|---|---|---|---|
| Témoin | Trouver les informations prioritaires. | Accueil, scan simulé, fiche d’urgence. | Vérifier que la fiche fictive s’ouvre sans saisir de données personnelles. |
| Porteur | Comprendre quelles informations sont visibles. | Espace personnel, confidentialité et historique. | Comparer les rubriques visibles sur la fiche et dans l’espace personnel. |
| Professionnel | Accéder au détail du dossier. | Formulaire professionnel et écran protégé. | Vérifier que les champs vides bloquent le parcours et que des valeurs fictives ouvrent la simulation. |
| Visiteur du site | Comprendre le bracelet et ses limites. | Vue 3D, présentation de l’application, essayage visuel et vidéos. | Vérifier le chargement du modèle et des trois vidéos après une installation propre. |

Le coach IA illustre une extension du projet. Les messages et les recommandations sont prédéfinis. L’application ne doit pas servir à établir un diagnostic ni à traiter de vraies données de santé.

## Architecture · Ce qui a été conçu et ce qui tourne

**Concept du rapport, pages 10 et 16–19.** Une puce NFC passive assure l’identification. Un module actif alimenté par batterie porte les capteurs et le bouton SOS. Le téléphone peut relayer les alertes et la localisation. Le rapport prévoit une séparation entre les données accessibles en urgence et les informations médicales détaillées.

**Application.** React Native, Expo 55 et TypeScript. Le navigateur définit 15 écrans. Les données de démonstration alimentent la fiche, le journal des accès et le coach. Le délai de scan est de 1,8 seconde. Le formulaire professionnel attend 1,2 seconde après la saisie de deux champs non vides. Ces délais viennent du code. Ils ne mesurent ni une lecture radio ni une vérification d’identité.

**Site.** Next.js 14.2.5 exporte un site statique. Le rendu 3D charge le modèle GLB au format web. Le site et l’application sont deux démonstrateurs distincts. Aucune liaison de bout en bout avec un bracelet réel ou une base clinique n’a été établie.

## Rejouer la démonstration

Sur deux copies de travail, utiliser Node.js et npm. Pour l’application, lancer `npm ci`, puis `npx expo start --web` depuis la racine de SafeLink_app. Pour le site, vérifier la présence des médias décrits dans le journal, puis lancer `npm ci` et `npm run build` dans SafeLink_website. Servir le répertoire `out/` sur une adresse locale.

Montrer la forme du bracelet sur le site. Dans l’application, lancer le scan simulé, ouvrir la fiche et comparer les accès. **Ne pas appuyer sur les boutons d’appel** : la fiche peut ouvrir le composeur téléphonique de l’appareil. Terminer en montrant que l’espace professionnel accepte des identifiants fictifs.

## Feuille de route conditionnelle

| Sprint proposé | Question à trancher | Preuve attendue |
|---|---|---|
| 1 · Démo reproductible | Une autre personne peut-elle rejouer le scénario ? | Deux installations propres, médias présents et déroulé commenté sans données personnelles. |
| 2 · Faisabilité matérielle | Le support passif reste-t-il lisible avec et sans alimentation du module actif ? | Mesures sur matériel identifié, échecs compris. |
| 3 · Accès et usage | Qui peut consulter quoi et dans quelles conditions ? | Revue des accès et de la confidentialité, puis essai encadré sur des profils fictifs. |

Le projet reste clos. Toute reprise suppose une nouvelle décision et un périmètre d’essai défini avec les personnes concernées.
