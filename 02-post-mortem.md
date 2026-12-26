# Safe-Link · Retour d’expérience

**Le résultat le plus utile est le parcours que l’équipe a rendu visible.** Le rapport explique pourquoi un témoin et un professionnel auraient besoin de niveaux d’accès différents. Les écrans permettent d’examiner cette idée. La rapidité d’intervention en situation réelle reste inconnue.

## Ce qui a changé pendant le projet

Le point de départ était une fiche consultable grâce à un support passif. La volonté de détecter une chute et de déclencher une alerte a ajouté une contrainte d’alimentation. L’équipe a conservé le NFC passif pour l’identification et proposé une partie active pour les capteurs. Le journal de mars évoque ensuite une batterie emboîtable pour limiter les interférences. Aucun relevé radio ne permet de quantifier ce choix.

Le site, la CAO et le spot répondent à trois questions différentes : quelle forme donner au produit, comment l’expliquer et dans quelle situation l’utiliser ? Une démonstration convaincante peut faire oublier la différence entre le scénario filmé et le mécanisme implémenté.

## Pourquoi la description du produit varie-t-elle ?

1. Le README de l’application présente encore un bracelet passif.
2. Le rapport ajoute des fonctions qui nécessitent une alimentation.
3. Le site décrit selon les sections la partie passive seule ou l’ensemble hybride.
4. Le code de démonstration produit le même résultat à l’écran sans capteur.
5. Les livrables consultés ne partagent pas de tableau de validation reliant chaque fonction à un essai.

**Cause probable de l’écart documentaire.** Les choix matériels ont évolué alors que les supports de communication et le logiciel avançaient en parallèle. La chronologie permet d’expliquer cette divergence sans conclure que les choix matériels ont échoué.

## Analyse des modes de défaillance (AMDEC)

| Situation | Conséquence | Contrôle à prévoir |
|---|---|---|
| Le délai du scan expire sans bracelet | Le visiteur croit que la puce a été lue. | Afficher « simulation » avant le scan et conserver un essai sans support. |
| Deux champs quelconques débloquent la fiche | L’écran donne l’impression qu’une identité a été vérifiée. | Utiliser exclusivement des profils fictifs et documenter le refus d’accès avant toute intégration réelle. |
| Les médias sont absents après clonage | La page compile mais perd sa démonstration visuelle. | Vérifier les quatre chemins publiés et les ouvrir depuis un clone propre. |
| Un participant essaie un bouton d’appel | Le téléphone peut proposer un vrai appel. | Écarter les appels du scénario de présentation. |
| La détection active est présentée comme acquise | Le public peut attribuer au produit une capacité non vérifiée. | Montrer séparément les maquettes, les simulations et les résultats de mesure. |

## Ce qu’on réutilise

- **Avant la CAO**, choisir une fonction qui doit rester disponible quand la batterie est vide et écrire le test associé.
- **Avant la présentation**, relier chaque phrase importante à une preuve : capture, fonction du code, mesure ou hypothèse explicitement annoncée.
- **Avant le gel**, confier le dossier à une autre personne et lui demander de lancer les deux démos. Le premier obstacle qu’elle rencontre devient la première correction documentaire.

Le registre et les pièces consultées ne démontrent ni certification, ni essai utilisateur encadré, ni efficacité clinique. Aucun résultat de ce type ne doit être déduit de la compilation.

[Plan global](README.md) · [Journal de bord](03-journal-de-bord.md)
