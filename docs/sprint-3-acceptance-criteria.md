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
- [x] Effectuer une recette visuelle sur desktop et mobile (recette navigateur réalisée le 18/12/2026 ; voir bilan).

### S3-T03 — Composition typographique 2027
- [x] Ajouter le fichier `assets/images/vision-2027.png` à la branche `dev_sprint_3` (commit de transfert : `1a3d1e5`).
- [x] Intégrer la composition au hero et remplacer les titres provisoires redondants.
- [x] Fournir un texte alternatif descriptif et conserver le titre principal sémantique.
- [x] Ajouter des règles responsive dédiées à l'image.
- [x] Contrôler le rendu visuel de la composition dans le navigateur. Le fallback est corrigé dans `a6caa88` et son masquage CSS effectif dans `ac44de8`. Le réaudit a reproduit l'échec précoce et contrôlé le canal alpha du PNG.

### S3-T04 — Finitions du hero et responsive
- [x] Vérifier visuellement les largeurs 320, 375, 768, 1024 et 1440 px (aucun débordement, texte coupé ou bouton inaccessible signalé).
- [x] Ajouter des garde-fous CSS contre les débordements et contraintes de largeur.
- [x] Conserver la prise en compte de prefers-reduced-motion.
- [x] Vérifier visuellement la hiérarchie des titres et la lisibilité des textes.

### S3-T05 — Progression du compte à rebours
- [x] Ajouter une indication visuelle de progression vers le 1er janvier 2027.
- [x] Définir une formule documentée et stable. Réserve F1 corrigée dans `2a42310` ; tests temporels et cohérence ARIA PASS au réaudit indépendant.
- [x] Gérer proprement l'état après échéance.
- [x] Respecter le contraste et les technologies d'assistance.

### S3-T06 — Action communautaire flottante
- [ ] N'ajouter l'action que si son utilité est confirmée et sa destination configurée.
- [ ] Ne jamais exposer un numéro de démonstration comme canal officiel.
- [ ] Vérifier clavier, focus, mobile et absence de masquage du contenu.
- Cette tâche peut être écartée si elle dégrade l'expérience ou si aucune destination officielle n'est validée.

### S3-T07 — Performance et robustesse
- [x] Supprimer la dépendance aux polices Google distantes ; utiliser les polices de repli système.
- [ ] Vérifier le poids des images (dimensions intrinsèques 1672 × 941 déclarées dans le HTML ; poids non mesuré).
- [x] Contrôler les erreurs JavaScript dans la console du navigateur : aucune erreur rouge après rechargement ; contrôle exhaustif réseau/ressources manquantes non réalisé.
- [x] Préserver le fonctionnement statique sans étape de compilation.

### S3-T08 — QR code de diffusion
- [x] Générer un QR code vectoriel pointant vers https://mirapd.netlify.app.
- [x] Vérifier la destination inscrite dans le QR vectoriel et scanner le QR imprimé avec un téléphone : destination MIRAPD atteinte.
- [x] Prévoir une zone de silence et un contraste suffisant.
- [x] Documenter les consignes d'impression et tester le scan sur appareil physique après impression.
- Le QR code ne vaut pas validation du déploiement ou de la destination de production.

### S3-T09 — Recette et non-régression
- [x] Vérifier le partage du verset (repli presse-papiers confirmé par le message « verset copié ») et le partage de la page (fenêtre native Windows affichée avec titre et URL attendus). Le compte à rebours et tous les CTA conditionnels ne sont pas exhaustivement testés.
- [x] Vérifier la navigation clavier et le focus visible (contour visible avec Tab). Réduction des animations non testée.
- [x] Tester les formats responsive 320, 375, 768, 1024 et 1440 px.
- [x] Consigner les contrôles statiques effectués et les tests non exécutés (voir bilan ci-dessous).

### S3-T10 — Documentation et clôture
- [x] Mettre à jour README et guide QR selon les preuves réellement disponibles.
- [x] Produire / réconcilier le rapport de clôture avec commits, résultats du réaudit, limites et réserves.
- [x] Soumettre les corrections à un nouvel audit indépendant en lecture seule : réaudit du 18/12/2026, verdict GO WITH RESERVES sur le HEAD `ac44de8`.
- [ ] Attendre la décision explicite du responsable avant toute fusion ou publication.

## Ordre d'exécution
S3-T01, S3-T02, S3-T04, S3-T05, S3-T07, S3-T08, S3-T09, S3-T10. S3-T03 dépend du fichier PNG. S3-T06 est conditionnelle à une destination officielle validée.

## Définition de terminé
Une tâche est terminée uniquement si ses critères sont vérifiés, son changement est commité avec un message Conventional Commit et les éventuelles limites sont documentées. Aucun statut de test ne doit être déclaré sans preuve.


## Bilan de recette navigateur et physique — 18 décembre 2026

### Tests validés avec l'utilisateur
- [x] Chargement de la page en local via serveur HTTP.
- [x] Inspection visuelle desktop et mobile : identité graphique, composition 2027, bloc Genèse 2:2 et hiérarchie générale jugés satisfaisants.
- [x] Responsive vérifié dans Chrome à 320, 375, 768, 1024 et 1440 px ; l'utilisateur confirme un rendu propre, sans défaut visible signalé.
- [x] « Copier le verset » : fonctionnement confirmé.
- [x] « Partager le verset » : le navigateur a affiché la confirmation « verset copié » ; le mécanisme de repli presse-papiers fonctionne. Le partage natif du verset n'a pas été observé.
- [x] « Partager cette page » : fenêtre de partage native Windows affichée ; titre « MIRAPD | 2027, l'année des résultats hors normes » et URL https://mirapd.netlify.app/ visibles. Le lancement effectif d'une application tierce n'a pas été vérifié.
- [x] Navigation clavier : contour de focus visible lors de l'utilisation de Tab.
- [x] QR code imprimé : scan par téléphone confirmé et ouverture du site MIRAPD.
- [x] Console Chrome : aucune erreur rouge signalée après rechargement.

### Réserves non levées / limites de couverture
- [ ] Safari et Firefox non testés ; recette effectuée dans Chrome sous Windows.
- [ ] TalkBack et lecteurs d'écran non testés. TalkBack a été explicitement écarté par décision de l'utilisateur ; cette dérogation ne constitue pas une validation d'accessibilité par lecteur d'écran.
- [ ] prefers-reduced-motion non testé en situation réelle.
- [ ] Partage natif du verset non observé : seul le repli de copie a été confirmé.
- [ ] Le partage de la page a ouvert la feuille native Windows, mais le transfert vers WhatsApp, Outlook, Gmail ou une autre application n'a pas été testé de bout en bout.
- [ ] Le poids des images, les performances mesurées, l'onglet Réseau et l'absence de ressources manquantes n'ont pas fait l'objet d'une vérification complète.
- [ ] Le rendu de transparence du PNG et le scénario de repli après échec de chargement n'ont pas été provoqués/testés séparément.
- [ ] Le numéro WhatsApp officiel reste absent et non validé ; le numéro de démonstration reste désactivé. Les parcours nécessitant un contact institutionnel officiel ne sont donc pas validés.
- [ ] Les tests physiques ont porté sur le scan du QR imprimé ; ils ne constituent pas une matrice exhaustive de téléphones et navigateurs.

### Verdict de recette
**S3-T09 : VALIDÉE AVEC RÉSERVES DOCUMENTÉES**, pour les parcours et environnements effectivement testés ci-dessus. Ce verdict ne vaut ni certification d'accessibilité complète, ni validation multi-navigateurs, ni validation du canal WhatsApp officiel.

La recette utilisateur et le réaudit indépendant sont consignés séparément. Le réaudit indépendant du HEAD `ac44de8` a rendu le verdict GO WITH RESERVES ; les réserves et éléments non testés restent explicitement listés.

Aucune fusion vers `main`, aucune publication et aucun déploiement ne sont autorisés par ce rapport. La décision finale appartient au responsable humain.


## Correctifs issus de l'audit indépendant — F1 à F4

L'audit indépendant du HEAD `be6aebaaf15537975e2855d2d0f1a8a29b9a6a9c` a rendu le verdict **GO WITH RESERVES** et identifié quatre défauts. Les corrections suivantes sont intégrées sur `dev_sprint_3` et ont été testées par l'auditeur indépendant sur le HEAD `ac44de8c387f72f08f21e2538803a28486b48647`.

| ID | Défaut | Correction intégrée | Commit | Validation d'exécution |
|---|---|---|---|---|
| F1 | Progression à 100 % avant l'échéance | Arrondi inférieur et plafond à 99 % tant que `now < target`; 100 % uniquement si `now >= target` | `2a42310` | PASS — horloge simulée : 0 %, 99 %, 99 %, 100 %, 100 % ; largeur, texte et ARIA concordants |
| F2 | Fallback absent si le PNG échoue avant le script | Gestionnaire `error`, contrôle de `complete` / `naturalWidth` et règle CSS `[hidden]` pour masquer réellement l'image | `a6caa88`, `ac44de8` | PASS — échec précoce reproduit avec script retardé ; image masquée et fallback visible |
| F3 | Ancien statut après annulation d'un partage | Effacement du statut au début des tentatives de partage du verset et de la page | `673c673` | PASS — simulation contrôlée de succès puis `AbortError` sur les deux boutons ; statut vide après annulation |
| F4 | Requête favicon en 404 | Ajout de `favicon.svg` à la racine et déclaration `rel=icon` dans `index.html` | `a1e348e`, `2411cc2` | PASS — déclaration confirmée et réponse HTTP 200 sur clone local ; aucun 404 favicon observé |

### Résultats du réaudit indépendant — 18 décembre 2026
- [x] F1 : horloge simulée avant le début de période, à une date avant échéance, juste avant l'échéance et exactement à `2027-01-01T00:00:00Z`. Valeurs observées : 0, 99, 99, 100 et 100 %.
- [x] F1 : cohérence entre largeur visuelle, texte et `aria-valuenow` vérifiée par l'auditeur.
- [x] F2 : PNG bloqué avant l'exécution du script, avec script retardé ; fallback visible et image masquée après ajout de la règle CSS `[hidden]`.
- [x] F2 : chargement normal du PNG vérifié ; image visible et fallback masqué.
- [x] F3 : simulation contrôlée de succès puis annulation (`AbortError`) pour le partage du verset et de la page ; aucun ancien message ne persiste.
- [x] F3 : comportement du repli presse-papiers vérifié sur les parcours couverts ; autres erreurs et transfert externe réel restent hors couverture.
- [x] F4 : déclaration `favicon.svg` et réponse HTTP 200 confirmées sur clone local ; aucun 404 favicon observé.
- [x] Contrôles statiques : `node --check script.js`, `node --check config.js` et `git diff --check` sur l'arbre propre du clone audité — PASS.
- [x] Responsive Chromium 320, 375, 768, 1024 et 1440 px, focus clavier, reduced-motion par émulation et parcours essentiels — PASS dans les limites détaillées au rapport.

Les résultats Playwright/Chromium ci-dessus sont les preuves exécutées par l'auditeur. Les observations de scan QR A4, de feuille de partage Windows et de rendu visuel restent identifiées séparément comme recette utilisateur rapportée.
