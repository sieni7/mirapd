# Sprint 3 — Finition visuelle et préparation à la diffusion

## Objectif
Amener la landing MIRAPD à un niveau de finition cohérent avec la nouvelle identité visuelle, lisible sur mobile et prête pour une diffusion contrôlée. Le sprint reste isolé sur `dev_sprint_3`.

## Gouvernance et périmètre
- L'IA propose, les contrôles vérifient, l'humain décide.
- Aucun commit sur `main`, aucune fusion et aucun déploiement sans autorisation explicite.
- Ne pas inventer de logo officiel, de coordonnées, de lien communautaire ou de contenu institutionnel.
- Conserver le compte à rebours cible du 01/01/2027 à 00:00 UTC.
- Le numéro WhatsApp de démonstration demeure soumis à la configuration existante et ne doit pas devenir une destination officielle.

## Tâches et critères d'acceptation

### S3-T01 — Inventaire des ressources et état initial
- [x] Recenser les ressources présentes et absentes.
- [x] Confirmer le point de départ Git et les fichiers modifiés.
- [x] Documenter les dépendances bloquantes, notamment le PNG typographique 2027.

### S3-T02 — Nouvelle charte graphique
- [x] Appliquer la palette bleu royal, or et ivoire.
- [x] Harmoniser les composants principaux et le bloc Genèse 2:2.
- [ ] Effectuer une recette visuelle sur desktop et mobile.

### S3-T03 — Composition typographique 2027
- [x] Ajouter le fichier `assets/images/vision-2027.png` à la branche `dev_sprint_3` (commit de transfert : `1a3d1e5`).
- [x] Intégrer la composition au hero et remplacer les titres provisoires redondants.
- [x] Fournir un texte alternatif descriptif et conserver le titre principal sémantique.
- [x] Ajouter des règles responsive dédiées à l'image.
- [ ] Contrôler le rendu visuel, la transparence effective et le repli en cas d'échec de chargement dans un navigateur.

### S3-T04 — Finitions du hero et responsive
- [ ] Vérifier visuellement les largeurs 320, 375, 768, 1024 et 1440 px (règles de protection responsive ajoutées, recette navigateur encore à exécuter).
- [x] Ajouter des garde-fous CSS contre les débordements et contraintes de largeur.
- [x] Conserver la prise en compte de prefers-reduced-motion.
- [ ] Vérifier visuellement la hiérarchie des titres et la lisibilité des textes.

### S3-T05 — Progression du compte à rebours
- [x] Ajouter une indication visuelle de progression vers le 1er janvier 2027.
- [x] Définir une formule documentée et stable, sans présenter une progression trompeuse.
- [x] Gérer proprement l'état après échéance.
- [x] Respecter le contraste et les technologies d'assistance.

### S3-T06 — Action communautaire flottante
- [ ] N'ajouter l'action que si son utilité est confirmée et sa destination configurée.
- [ ] Ne jamais exposer un numéro de démonstration comme canal officiel.
- [ ] Vérifier clavier, focus, mobile et absence de masquage du contenu.
- Cette tâche peut être écartée si elle dégrade l'expérience ou si aucune destination officielle n'est validée.

### S3-T07 — Performance et robustesse
- [x] Supprimer la dépendance aux polices Google distantes ; utiliser les polices de repli système.
- [ ] Vérifier le poids des images et les dimensions explicites (dimensions intrinsèques 1672 × 941 déclarées dans le HTML ; poids du fichier à mesurer).
- [ ] Contrôler les erreurs console et les ressources manquantes dans un navigateur.
- [x] Préserver le fonctionnement statique sans étape de compilation.

### S3-T08 — QR code de diffusion
- [x] Générer un QR code vectoriel pointant vers https://mirapd.netlify.app.
- [x] Vérifier la destination inscrite dans le QR vectoriel ; lisibilité physique à confirmer.
- [x] Prévoir une zone de silence et un contraste suffisant.
- [ ] Documenter les consignes d'impression et tester le scan sur appareil physique avant impression.
- Le QR code ne vaut pas validation du déploiement ou de la destination de production.

### S3-T09 — Recette et non-régression
- [ ] Vérifier le compte à rebours, le partage, le verset et les CTA conditionnels.
- [ ] Vérifier navigation clavier, focus visible et réduction des animations.
- [ ] Tester les principaux formats responsive.
- [x] Consigner les contrôles statiques effectués et les tests non exécutés (voir bilan ci-dessous).

### S3-T10 — Documentation et clôture
- [ ] Mettre à jour README et guide de configuration si nécessaire.
- [ ] Produire le rapport de clôture avec commits, tests, réserves et verdict.
- [ ] Soumettre à un audit indépendant en lecture seule.
- [ ] Attendre la décision explicite du responsable avant toute fusion ou publication.

## Ordre d'exécution
S3-T01, S3-T02, S3-T04, S3-T05, S3-T07, S3-T08, S3-T09, S3-T10. S3-T03 dépend du fichier PNG. S3-T06 est conditionnelle à une destination officielle validée.

## Définition de terminé
Une tâche est terminée uniquement si ses critères sont vérifiés, son changement est commité avec un message Conventional Commit et les éventuelles limites sont documentées. Aucun statut de test ne doit être déclaré sans preuve.


## Bilan de recette partielle — 18 décembre 2026

### Contrôles statiques effectués
- [x] Vérification du code source du compte à rebours : cible `2027-01-01T00:00:00+00:00` et calcul de progression entre les bornes UTC 2026/2027.
- [x] Vérification de la configuration WhatsApp : numéro de démonstration désactivé, numéro officiel vide et non validé.
- [x] Vérification des conditions d'affichage des panneaux de partage et de contact dans le code.
- [x] Harmonisation du nom MIRAPD dans les métadonnées et les textes de partage ; retrait du slogan des métadonnées.
- [x] Ajout d'un repli textuel si l'image de vision ne se charge pas et déclaration de ses dimensions intrinsèques (1672 × 941).
- [x] Vérification de la présence du QR vectoriel et de sa destination documentée.

### Contrôles non exécutés
- [ ] Rendu réel dans un navigateur et inspection de l'image/transparence.
- [ ] Tailles 320, 375, 768, 1024 et 1440 px ; vérification des débordements.
- [ ] Parcours clavier réel, focus et préférence de réduction des animations.
- [ ] Tests navigateur du compte à rebours, du partage natif, du presse-papiers et du CTA.
- [ ] Erreurs console, réseau, poids réel des images et performance.
- [ ] Scan QR sur téléphone et épreuve d'impression.

**Statut S3-T09 : PARTIEL — non validé.** Les contrôles de source ne remplacent pas une recette navigateur ou appareil physique. Aucun GO de recette n'est prononcé à ce stade.
