# Rapport de clôture — Sprint 3

**Projet :** MIRAPD  
**Dépôt :** `sieni7/mirapd`  
**Branche :** `dev_sprint_3`  
**Date de recette :** 18 décembre 2026  
**Statut :** prêt pour audit indépendant, avec réserves documentées

## 1. Objectif du sprint

Finaliser l'identité visuelle de la landing MIRAPD, renforcer son adaptation responsive, préparer les supports de diffusion (dont le QR code), améliorer la robustesse et documenter la configuration et les contrôles.

Le sprint reste isolé sur `dev_sprint_3`. Le présent rapport ne constitue pas une autorisation de fusion, de publication ou de déploiement.

## 2. Livrables réalisés

- Nouvelle palette bleu profond/bleu royal, or et ivoire, harmonisée sur les composants de la page.
- Intégration de la composition graphique « 2027 — L'ANNÉE DES RÉSULTATS HORS NORMES » dans le hero, avec texte alternatif, dimensions intrinsèques et repli textuel prévu.
- Mise en valeur du bloc biblique Genèse 2:2.
- Adaptations responsive et garde-fous contre les débordements.
- Barre de progression annuelle associée au compte à rebours du 1er janvier 2027 à 00:00 UTC.
- QR code vectoriel pointant vers https://mirapd.netlify.app et documentation d'impression.
- Polices système locales afin d'éviter une dépendance aux polices Google distantes.
- Harmonisation du nom MIRAPD et des métadonnées de partage.
- Configuration WhatsApp conservant le numéro de démonstration désactivé et le canal officiel vide/non validé.
- Documentation de sprint et critères d'acceptation mis à jour.

## 3. Résultats de recette utilisateur

Les contrôles suivants ont été réalisés avec l'utilisateur le 18 décembre 2026 :

| Contrôle | Résultat observé |
|---|---|
| Chargement local | Réussi |
| Rendu visuel desktop/mobile | Satisfaisant |
| Responsive Chrome : 320, 375, 768, 1024, 1440 px | Rendu jugé propre, aucun défaut visible signalé |
| Copier le verset | Fonctionnel |
| Partager le verset | Repli presse-papiers fonctionnel ; confirmation « verset copié » |
| Partager cette page | Feuille de partage native Windows affichée avec le titre et l'URL attendus |
| Navigation clavier | Contour de focus visible avec Tab |
| QR code imprimé | Scan par téléphone réussi ; site MIRAPD ouvert |
| Console Chrome | Aucune erreur rouge signalée après rechargement |

Limites d'interprétation : le partage natif du verset n'a pas été observé ; le repli de copie a fonctionné. Pour le partage de la page, l'ouverture de la feuille Windows a été constatée, mais le transfert vers une application tierce n'a pas été testé de bout en bout.

## 4. Réserves non levées

1. **Navigateurs :** Safari et Firefox non testés ; recette effectuée dans Chrome sous Windows.
2. **Technologies d'assistance :** TalkBack/lecteurs d'écran non testés. TalkBack a été explicitement écarté par l'utilisateur ; cette dérogation n'est pas une validation d'accessibilité complète.
3. **Mouvement :** préférence `prefers-reduced-motion` non testée en situation réelle.
4. **Partage :** partage natif du verset non confirmé ; intégration de bout en bout avec les applications tierces non vérifiée pour le partage de page.
5. **Performance et réseau :** poids des images, mesures de performance, onglet Réseau et inventaire complet des ressources non vérifiés.
6. **Image de vision :** transparence effective du PNG et comportement de repli après échec de chargement non provoqués séparément.
7. **Contact institutionnel :** numéro WhatsApp officiel toujours absent et non validé ; numéro de démonstration désactivé. Les parcours qui exigent un contact officiel ne sont pas validés.
8. **Appareils :** scan QR physique testé, mais pas de matrice exhaustive de téléphones et navigateurs.

Ces points sont des limites de couverture ou des prérequis métier documentés ; aucun défaut bloquant n'a été signalé pendant les tests effectivement réalisés.

## 5. Verdict de recette

**S3-T09 — VALIDÉE AVEC RÉSERVES DOCUMENTÉES**, dans les limites des environnements et parcours testés.

**Sprint 3 — PRÊT POUR AUDIT INDÉPENDANT.** L'auditeur doit examiner les livrables, les critères d'acceptation et chacune des réserves avant de rendre un verdict indépendant. Le présent rapport ne préjuge pas de ce verdict.

## 6. Gouvernance et décision

La règle du projet demeure : **« L'IA propose, les contrôles vérifient, l'humain décide. »**

- Branche de travail : `dev_sprint_3`.
- Aucune modification de `main` demandée ou autorisée.
- Aucune fusion, publication ou déploiement autorisé par ce rapport.
- Toute décision de clôture définitive et toute promotion vers la production restent soumises à l'approbation explicite du responsable humain.

## 7. Références

- Critères d'acceptation : [docs/sprint-3-acceptance-criteria.md](sprint-3-acceptance-criteria.md)
- Prompt d'audit : [docs/audit-prompt-sprint-3.md](audit-prompt-sprint-3.md)
- Guide QR code : [docs/qr-code.md](qr-code.md)
- Site de démonstration : https://mirapd.netlify.app
