# Safe-Link · Journal de bord et preuves

**Vision 2026 · ID 04 · Priorité P1 · Échéance proposée au registre : 20 décembre 2026.** La ligne associe le statut « clos avec preuves » à une action d’archivage encore à faire. La synthèse annuelle demandait de préciser la configuration montrée. Ce journal conserve cette distinction.

## Décisions retrouvées

| Période | Trace | Conséquence |
|---|---|---|
| 20–21 mars | Trois références de brevets servent de point de départ. Le groupe définit le scénario du témoin et du professionnel. | La fiche d’urgence précède l’accès aux informations détaillées. |
| 21–22 mars | Les fils sur la CAO et l’application répartissent le travail entre conception physique, écrans et présentation. | L’application se construit autour de profils fictifs. Le premier historique Git local comporte 15 écrans. |
| 22–25 mars | Le site complète l’application. Les échanges portent sur la page, le modèle 3D, le spot et la rédaction du rapport. | La page présente le produit. Le film illustre le scénario. La présence d’un scénario ne démontre pas son exécution matérielle. |
| 27–28 mars | Le groupe rapporte un arbitrage en faveur d’une batterie emboîtable pour éviter une interaction redoutée avec la radio. Le site évolue vers un thème clair et l’essayage visuel. | L’arbitrage énergétique reste une hypothèse à tester. Le site conserve des descriptions différentes du bracelet. |
| Septembre | Le registre référence un commit de tableau de bord de pilotage sur le dépôt historique SafeLinkwebsite. | Cette trace ne démontre aucune évolution du firmware ou de l’application. |
| Revue de clôture | Le rapport et les sources ont été comparés sur le Mac. | La référence proposée pour l’archive est le parcours logiciel simulé. Le matériel hybride reste documenté au stade de conception. |

## Pièces consultées

- Registre Vision 2026, ligne 04, et synthèse de clôture du 18 décembre. Les trois brevets cités page 23 sont US 5,659,741, US 2008/0213019 A1 et US 5,528,222. Ils sont repris comme références du rapport. Leur portée juridique reste hors de ce bilan.
- PDF de 55 pages conservé dans `Sources locales/`. Le sommaire et le rapport figurent aux pages 8 à 23. Les pages 34 à 38 donnent un déroulé oral. La page 53 reprend une autre formulation du concept. La version hybride des pages 10 et 17 sert de référence pour le bilan matériel.
- Application : commit local `3628980`, 22 mars. La configuration web de `app.json` ajoute Metro et l’export en page unique. Le dépôt local référence une adresse Git d’exemple.
- Site : commit local `e3cd41f`, 28 mars. L’origine enregistrée correspond à l’ancien dépôt SafeLinkwebsite. Les deux dépôts de clôture sont [le site](https://github.com/notmillions/SafeLink-website-) et [l’application](https://github.com/notmillions/SafeLink-app).
- Le registre mentionne huit scènes. Les fichiers vidéo retrouvés pour le site sont l’introduction, la séquence principale et la présentation de l’application. Le montage final en huit scènes reste à identifier. Le modèle web GLB a été retrouvé. Le fichier CAO natif reste à confirmer.

## Vérification des démos sur des copies temporaires

| Opération | Résultat |
|---|---|
| Application · installation propre et TypeScript | Installation depuis le verrou npm, puis contrôle TypeScript sans émission réussi. |
| Application · export web Expo | Réussi en mode hors ligne après installation. Un point d’entrée HTML et un paquet JavaScript ont été générés. |
| Site · compilation Next.js | Premier essai bloqué par le téléchargement de la police Inter. Compilation et export statique réussis après accès à Google Fonts. npm signale une vulnérabilité connue de la version de Next.js. Prévoir une mise à niveau avant remise en ligne. |
| Site · contrôle des médias | Les quatre ressources requises manquaient dans l’export des sources suivies. Une copie temporaire complétée avec les fichiers locaux a été vérifiée octet par octet. |
| Limites des contrôles | Aucun essai physique, appel téléphonique, test d’identité professionnelle ou test avec données patients. Le parcours dans le navigateur reste à valider visuellement. |

### Fichiers à conserver pour rejouer le site

Dans la copie de travail initiale, les chemins `public/models/modelv1.glb`, `public/videos/intro.mp4`, `public/videos/hero.mp4` et `public/videos/app.mp4` sont nécessaires. Le fichier d’exclusion ignore les deux dossiers. Le dossier généré `out2` contient des copies de vidéos. La copie destinée à GitHub inclut ces quatre fichiers et les portraits de l’équipe dans les sources.

## Publication de clôture

Les deux dépôts reprennent la version locale des sources dans un premier commit indépendant. Le site conserve les médias utilisés par ses composants. Les anciens exports, les caches, les fichiers de travail du groupe et les dépendances installées restent hors de la publication. Le rapport et les références privées des conversations restent dans l’archive locale.

## Grille Vision · 16 modules cognitifs

| Document | Travail effectué |
|---|---|
| Plan global | M01, M04 et M06 distinguent les attentes des utilisateurs. M03 et M08 relient chaque étape aux composants. M05 et M14 limitent la reprise aux essais qui conditionnent la décision. |
| Retour d’expérience | M02 confronte les promesses au code. M07 et M13 proposent une méthode transférable pour préparer la soutenance. M16 suit les effets de l’alimentation sur les fonctions et la communication. |
| Journal de bord | M09 recoupe le rapport et les fils. M10 et M12 vérifient les exports. M11 classe les preuves. M15 distingue les éléments clos des validations restantes. |

[Plan et décision](README.md) · [Retour d’expérience](02-post-mortem.md)
