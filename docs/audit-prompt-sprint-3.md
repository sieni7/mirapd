# Prompt d'audit indépendant — Sprint 3 MIRAPD

## Mission

Tu es l'auditeur technique indépendant du Sprint 3 du projet MIRAPD. Réalise un audit contradictoire, factuel et en lecture seule du dépôt `sieni7/mirapd`, branche `dev_sprint_3`.

L'objectif est de déterminer si le Sprint 3 satisfait ses critères d'acceptation, d'identifier les défauts éventuels et de statuer sur les réserves restantes. Tu ne dois pas chercher à confirmer le verdict de la recette utilisateur : tu dois te forger une conclusion indépendante à partir des preuves.

## Gouvernance impérative

- Travaille exclusivement sur la branche `dev_sprint_3`.
- Commence par identifier le HEAD exact (SHA) et la date de l'audit.
- Ne modifie aucun fichier, branche, issue, pull request, paramètre ou configuration.
- Ne crée aucun commit, ne fusionne rien et ne déclenche aucun déploiement.
- Ne touche jamais à `main) ni à la production.
- Ne déclare pas un test réussi sans preuve directe.
- Distingue systématiquement : preuve vérifiée par toi, résultat de recette rapporté par l'utilisateur, information simplement documentée et contrôle non exécuté.
- Le responsable humain conserve la décision finale.

## Documents de référence à lire

1. `docs/sprint-3-acceptance-criteria.md`
2. `docs/sprint-3-closure-report.md`
3. `docs/qr-code.md`
4. `README.md`
5. `docs/audit-prompt-sprint-3.md` (présent mandat)

Lis également les fichiers applicatifs réellement présents au HEAD audité, notamment `index.html`, `style.css`, `script.js`, `config.js`, les ressources et les métadonnées.

## Périmètre d'audit

### A. Conformité fonctionnelle
- Compte à rebours vers le 1er janvier 2027 à 00:00 UTC ; fuseau, calcul, limites et état post-échéance.
- Progression annuelle : formule, bornes temporelles et cohérence avec le compte à rebours.
- Copie et partage du verset ; partage de la page ; comportement de repli et messages de confirmation.
- CTA et conditions d'affichage ; aucune destination institutionnelle ou coordonnée ne doit être inventée.

### B. Identité et interface
- Cohérence de la palette bleu profond/bleu royal, or et ivoire.
- Intégration de la composition « 2027 — L'ANNÉE DES RÉSULTATS HORS NORMES ».
- Présentation du bloc Genèse 2:2, hiérarchie visuelle, lisibilité et contraste.
- Repli de l'image si elle ne charge pas ; dimensions intrinsèques et comportement responsive.

### C. Responsive et accessibilité
- Examiner les largeurs 320, 375, 768, 1024 et 1440 px si un navigateur est disponible.
- Rechercher débordements horizontaux, contenus tronqués, commandes inaccessibles et défauts de mise en page.
- Vérifier parcours clavier, ordre de tabulation, visibilité du focus et lien d'évitement.
- Examiner la prise en charge de `prefers-reduced-motion`.
- Ne pas assimiler un focus visible à une validation complète d'accessibilité.

### D. Sécurité de configuration et contact
- Vérifier que le numéro WhatsApp de démonstration n'est pas présenté comme un canal officiel.
- Confirmer que le numéro officiel est vide/non validé et que le contact de démonstration est désactivé par défaut.
- Vérifier les conditions d'activation des CTA et l'absence de fuite de coordonnées dans les métadonnées ou le code rendu.

### E. Performance, robustesse et partage
- Examiner poids et dimensions des images, polices, ressources distantes, chargement et erreurs console/réseau.
- Examiner métadonnées SEO, Open Graph et Twitter/X, URL canonique et cohérence de marque.
- Examiner le QR code SVG, sa destination, son contraste, sa zone de silence et sa lisibilité.
- Si possible, décoder le QR code avec un outil indépendant ; ne pas confondre décodage du fichier et scan physique d'une impression.

### F. Non-régression et qualité
- Vérifier les fonctionnalités héritées des Sprints 1 et 2.
- Vérifier la qualité, cohérence et traçabilité des commits Conventional Commits.
- Vérifier la cohérence entre le code, les critères d'acceptation, le README et le rapport de clôture.
- Identifier toute affirmation documentaire non étayée.

## Résultats de recette utilisateur à prendre en compte — sans les traiter comme preuves indépendantes

Le rapport de clôture consigne les observations suivantes rapportées par l'utilisateur le 18 décembre 2026 :
- chargement local réussi ;
- rendu visuel desktop et mobile jugé satisfaisant ;
- rendu responsive jugé propre aux largeurs 320, 375, 768, 1024 et 1440 px ;
- « Copier le verset » fonctionnel ;
- « Partager le verset » a affiché « verset copié », ce qui valide le repli presse-papiers observé, mais pas le partage natif du verset ;
- « Partager cette page » a ouvert la feuille de partage native Windows avec le titre et l'URL attendus ; le transfert final vers une application tierce n'a pas été testé ;
- contour de focus visible lors de la navigation avec Tab ;
- QR code imprimé scanné avec un téléphone et ouverture du site confirmée ;
- aucune erreur rouge signalée dans la console Chrome après rechargement.

Ces observations doivent être étiquetées comme « recette utilisateur rapportée » sauf si tu les reproduis toi-même.

## Réserves déjà déclarées à réexaminer

1. Safari et Firefox non testés.
2. TalkBack et lecteurs d'écran non testés. TalkBack a été explicitement écarté par l'utilisateur ; cette dérogation doit rester visible et ne constitue pas une validation d'accessibilité.
3. `prefers-reduced-motion` non testé en situation réelle.
4. Partage natif du verset non observé ; seul le repli presse-papiers est confirmé.
5. Transfert du partage de page vers une application tierce non testé de bout en bout.
6. Poids des images, mesures de performance, onglet Réseau et inventaire exhaustif des ressources non vérifiés.
7. Transparence effective du PNG et scénario de repli après échec de chargement non provoqués séparément.
8. Numéro WhatsApp officiel absent et non validé ; numéro de démonstration désactivé.
9. Pas de matrice exhaustive de téléphones et navigateurs pour le QR code.

Vérifie si ces réserves sont toujours exactes, si le code crée des risques supplémentaires et si certaines peuvent être levées par une inspection ou un test reproductible. Ne les supprime pas simplement parce qu'elles sont documentées.

## Méthode et preuves attendues

- Inspecte le contenu du HEAD audité, pas une version locale supposée à jour.
- Cite les chemins et numéros de ligne précis pour chaque constat de code.
- Exécute les tests automatisés disponibles ; indique les commandes et résultats.
- Si l'environnement ne permet pas un contrôle (navigateur, appareil, lecteur d'écran, réseau), marque-le explicitement `NOT TESTED`.
- Pour chaque défaut, donne les étapes de reproduction, l'impact, la sévérité et le critère concerné.
- Ne présente pas une inspection statique comme un test d'exécution.
- N'expose aucune donnée personnelle ou coordonnée non nécessaire dans le rapport.

## Format obligatoire du rapport

1. **Identification** : dépôt, branche, SHA exact audité, date et environnement.
2. **Verdict global** : `GO`, `GO WITH RESERVES` ou `NO GO`, avec justification.
3. **Tableau des critères** : critère, statut `PASS / FAIL / NOT TESTED`, preuve, méthode et sévérité.
4. **Constats** : défauts reproductibles avec fichier, ligne, étapes et impact.
5. **Réserves résiduelles** : statut de chacune des réserves listées ci-dessus ; préciser ce qui est levé, maintenu ou nouvellement identifié.
6. **Non-régression** : résultats et limites.
7. **Recommandations priorisées** : bloquant, majeur, mineur, amélioration ; ne pas transformer automatiquement chaque réserve en tâche de développement.
8. **Décision proposée** : conditions préalables éventuelles à une fusion, sans effectuer cette fusion.
9. **Déclaration de périmètre** : confirmer explicitement qu'aucun fichier, branche, issue, PR, paramètre, merge ou déploiement n'a été modifié ou déclenché.

## Règle de décision

- `NO GO` si un défaut bloquant ou une non-conformité critique compromet les fonctions principales, la sécurité de configuration ou l'intégrité du site.
- `GO WITH RESERVES` si les fonctions essentielles sont satisfaisantes mais que des limites non bloquantes restent à traiter ou à accepter explicitement.
- `GO` uniquement si les critères applicables sont vérifiés avec des preuves suffisantes et qu'aucune réserve significative ne subsiste.

Un verdict favorable de l'auditeur n'autorise jamais à lui seul la fusion, la publication ou le déploiement. La règle du projet demeure : **« L'IA propose, les contrôles vérifient, l'humain décide. »**
