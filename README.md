# MI-RAP-D — Vision 2027

Landing page statique et responsive présentant la vision « 2027, l'année des résultats hors normes », avec un compte à rebours en temps réel et des contenus destinés à faire connaître la vision du ministère.

## État du projet

- **Sprint 1 — Excellence visuelle :** terminé, audité avec le verdict indépendant **GO WITH RESERVES**, puis fusionné dans `main`.
- **Réserve héritée :** correction du focus du lien « Aller au contenu principal », suivie dans [l'issue #2](https://github.com/sieni7/mirapd/issues/2). Elle doit être vérifiée au Sprint 2 avant d'être considérée comme levée.
- **Sprint 2 — Engagement communautaire et partage :** clôturé avec réserves après audit indépendant GO WITH RESERVES et fusion autorisée dans `main`. Les tests lecteurs d'écran et certains tests sur appareils physiques restent non effectués.
- **Sprint 3 — Finition visuelle et préparation à la diffusion :** en cours sur `dev_sprint_3`. La palette bleu royal / or / ivoire est intégrée ; une progression annuelle accessible et un QR code vectoriel sont ajoutés ; les garde-fous responsive sont renforcés et les polices externes ont été retirées pour réduire les dépendances réseau. La composition typographique 2027 est présente dans `assets/images/vision-2027.png` et intégrée au hero sur `dev_sprint_3` ; la recette visuelle navigateur reste à effectuer. Aucun merge ni déploiement n'est autorisé sans décision explicite du responsable.

## Fichiers principaux

- `index.html` : contenu et structure de la page.
- `style.css` : identité visuelle responsive.
- `script.js` : compte à rebours, partage et activation conditionnelle du CTA WhatsApp.
- `config.js` : paramètres modifiables de la démonstration (numéro WhatsApp et URL de production).
- `docs/configuration.md` : guide pour modifier ces paramètres.
- `docs/sprint-1-acceptance-criteria.md` : tâches et critères du Sprint 1.
- `docs/audit-prompt-sprint-1.md` : consignes de l'audit indépendant du Sprint 1.
- `docs/sprint-2-acceptance-criteria.md` : tâches et critères d'acceptation du Sprint 2.
- `docs/audit-prompt-sprint-2.md` : consignes de l'audit indépendant du Sprint 2.
- `docs/sprint-3-acceptance-criteria.md` : tâches et critères d'acceptation du Sprint 3.
- `docs/audit-prompt-sprint-3.md` : consignes de l'audit indépendant du Sprint 3.
- `docs/qr-code.md` : destination et consignes de validation / impression du QR code.

## Déploiement

Le site ne nécessite ni serveur ni étape de compilation.

### Netlify

Importer le dépôt GitHub `sieni7/mirapd` dans Netlify. Laisser le répertoire de publication à la racine du dépôt et la commande de build vide.

### GitHub Pages

Dans les paramètres du dépôt, activer GitHub Pages depuis la branche `main` et le dossier `/ (root)`.

## Fuseau horaire

Le compte à rebours utilise la cible `2027-01-01T00:00:00+00:00`, soit minuit en UTC, correspondant à l'heure de Côte d'Ivoire.

## Processus de contribution et de livraison

1. Décomposer le sprint en tâches atomiques et critères vérifiables.
2. Travailler sur une branche dédiée (par exemple `dev_sprint_2`) ; ne pas développer directement sur `main`.
3. Réaliser les tâches une par une avec des commits Conventional Commits.
4. Exécuter les contrôles techniques, responsive, clavier et non-régression.
5. Soumettre la branche à un audit indépendant en lecture seule.
6. Documenter le verdict et les réserves.
7. La fusion dans `main` relève de la décision explicite du responsable du projet.

Principe de gouvernance : **l'IA propose, les contrôles vérifient, l'humain décide.**

## Prérequis de validation institutionnelle

Ne pas inventer ni publier :
- numéro WhatsApp ou coordonnées non fournis / non validés (exception : numéro explicitement fourni pour la démonstration temporaire) ;
- lien de groupe ou communauté ;
- formulaire ou compte de réseau social ;
- logo ou image institutionnelle ;
- formulation institutionnelle ou biblique non approuvée.

Toute destination de CTA, image sociale et formulation qui engage le ministère doit être fournie ou validée par le responsable compétent.

## Personnalisation à prévoir

- Ajouter le logo officiel de MI-RAP-D lorsqu'il sera validé.
- Remplacer le numéro WhatsApp temporaire par le canal officiel lorsqu'il sera disponible.
- Valider la formulation de la déclaration et les textes bibliques avant publication.
