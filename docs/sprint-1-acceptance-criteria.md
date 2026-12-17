# Sprint 1 — Tâches et critères d'acceptation

Branche : `dev_sprint_1`  
Référence : `main`  
Objectif : améliorer l'expérience visuelle et mobile sans modifier le contenu institutionnel non validé.

## S1-T01 — Préparation technique
- Confirmer la structure statique et les fichiers de référence.
- Préserver `main` et travailler uniquement sur `dev_sprint_1`.
- Vérifier les dépendances : aucune chaîne de build n'est nécessaire.
- Critères : fichiers source identifiés, périmètre consigné, aucune modification de production.

## S1-T02 — Enrichissement du fond visuel
- Renforcer la profondeur du fond bleu nuit avec des lumières diffuses et une texture CSS légère.
- Garder les ornements décoratifs non intrusifs et masqués aux technologies d'assistance.
- Critères : contraste du contenu préservé, pas d'image lourde ni de débordement horizontal.

## S1-T03 — Hiérarchie typographique
- Clarifier l'échelle des titres, le slogan et les textes secondaires.
- Prévoir des tailles fluides et des retours à la ligne adaptés aux petits écrans.
- Critères : titre principal dominant, thème lisible à 320 px, textes secondaires non tassés.

## S1-T04 — Modernisation du compteur
- Présenter chaque unité dans un bloc visuel distinct.
- Stabiliser les chiffres avec des chiffres tabulaires et des libellés lisibles.
- Critères : quatre unités visibles sur petit mobile, aucun débordement, valeurs calculées inchangées.

## S1-T05 — Célébration à minuit
- Afficher un état de bienvenue une seule fois lorsque l'échéance est atteinte.
- Gérer l'état post-échéance sans valeurs négatives ni insertion répétée.
- Critères : date cible exacte `2027-01-01T00:00:00+00:00`, message unique, intervalle arrêté.

## S1-T06 — Présentation du verset
- Donner au verset une présentation éditoriale plus lisible et distincte.
- Conserver la référence Genèse 2:2 et le texte existant.
- Critères : texte inchangé, référence clairement identifiable, mise en page responsive.

## S1-T07 — Optimisation de l'en-tête mobile
- Améliorer l'alignement et la flexibilité du mot-symbole et de la mention de vision.
- Éviter les collisions aux largeurs étroites.
- Critères : en-tête lisible à 320 px et sur desktop, zones de lien accessibles.

## S1-T08 — Accessibilité mobile
- Renforcer les styles de focus clavier, les contrastes et la réduction des animations.
- Vérifier les noms accessibles et les éléments décoratifs.
- Critères : focus visible, animations désactivables, structure sémantique conservée.

## Contrôles de fin de sprint
- Vérification syntaxique et inspection des changements.
- Tests du compte à rebours aux instants avant, à et après l'échéance si environnement de test disponible.
- Vérifications responsive et accessibilité dans un navigateur si disponible.
- Audit indépendant selon `docs/audit-prompt-sprint-1.md`.

## Hors périmètre
Aucun WhatsApp, formulaire, partage social, logo définitif, favicon, QR code, changement de contenu doctrinal ou fusion vers `main`.
