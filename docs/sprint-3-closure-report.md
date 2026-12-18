# Rapport de clôture — Sprint 3 MIRAPD

**Dépôt :** `sieni7/mirapd`

**Branche :** `dev_sprint_3`

**Date de recette et du réaudit :** 18 décembre 2026

**Verdict indépendant :** **GO WITH RESERVES**

**HEAD audité :** [`ac44de8c387f72f08f21e2538803a28486b48647`](https://github.com/sieni7/mirapd/commit/ac44de8c387f72f08f21e2538803a28486b48647)

> Ce rapport consigne l'état du sprint et les preuves disponibles. Le verdict GO WITH RESERVES n'est ni une autorisation de fusion, ni une autorisation de publication ou de déploiement.

## 1. Objectif et périmètre

Finaliser l'identité visuelle de la landing MIRAPD, renforcer son adaptation responsive, préparer les supports de diffusion (dont le QR code), améliorer la robustesse et documenter la configuration et les contrôles.

Le sprint a été développé sur `dev_sprint_3`, sans modification de `main`. Le réaudit indépendant a été réalisé en lecture seule sur un clone local du HEAD indiqué ci-dessus.

## 2. Livrables réalisés

- Palette bleu profond/bleu royal, or et ivoire harmonisée.
- Composition « 2027 — L'ANNÉE DES RÉSULTATS HORS NORMES » intégrée au hero avec texte alternatif, dimensions intrinsèques et fallback textuel.
- Bloc biblique Genèse 2:2 mis en valeur.
- Adaptations responsive et garde-fous contre les débordements.
- Compte à rebours et progression annuelle vers le 1er janvier 2027 à 00:00 UTC.
- QR code vectoriel pointant vers https://mirapd.netlify.app et documentation d'impression.
- Polices système locales, sans dépendance aux polices Google distantes.
- Harmonisation du nom MIRAPD et des métadonnées de partage.
- Configuration WhatsApp avec numéro de démonstration désactivé et canal officiel vide/non validé.
- Favicon SVG cohérent avec la charte, déclaré dans le HTML.
- Corrections F1 à F4 vérifiées dans les scénarios ciblés du réaudit.

## 3. Recette utilisateur rapportée — 18 décembre 2026

| Contrôle | Résultat rapporté |
|---|---|
| Chargement local | Réussi |
| Rendu visuel desktop/mobile | Satisfaisant |
| Responsive Chrome : 320, 375, 768, 1024, 1440 px | Rendu jugé propre, aucun défaut visible signalé |
| Copier le verset | Fonctionnel |
| Partager le verset | Repli presse-papiers fonctionnel ; confirmation « verset copié » |
| Partager cette page | Feuille de partage native Windows affichée avec le titre et l'URL attendus |
| Navigation clavier | Contour de focus visible avec Tab |
| QR code imprimé sur A4 | Scan avec téléphone et ouverture du site rapportés comme réussis |
| Console Chrome | Aucune erreur rouge signalée après rechargement |

Ces observations sont des résultats de recette utilisateur. Elles ne sont pas présentées comme des preuves indépendantes de l'auditeur.

## 4. Réaudit indépendant

- **Branche auditée :** `dev_sprint_3`
- **SHA local et distant déclaré par l'auditeur :** `ac44de8c387f72f08f21e2538803a28486b48647`
- **Environnement :** Manus Sandbox, Ubuntu 24.04.5 LTS, Chromium 156.0.8078.129, Node.js 22.23.4, Playwright Python.
- **Méthode :** clone frais, inspection statique, tests navigateur et contrôles de syntaxe ; navigateur connecté au clone local, pas à la production.
- **Verdict :** **GO WITH RESERVES**.

### Résultats F1 à F4

| ID | Défaut initial | Correctif(s) | Résultat du réaudit |
|---|---|---|---|
| F1 | Progression affichant 100 % avant l'échéance | `2a42310` | **PASS** — 0 % avant période, 99 % avant échéance, 100 % à l'échéance et après ; largeur, texte et ARIA concordants |
| F2 | Fallback absent si le PNG échoue avant le script | `a6caa88`, `ac44de8` | **PASS** — échec PNG provoqué avant le script retardé ; image masquée et fallback visible. Chargement normal également vérifié |
| F3 | Ancien statut après annulation du partage | `673c673` | **PASS — simulation contrôlée** pour le partage du verset et de la page ; statut vidé après `AbortError` |
| F4 | Favicon en 404 | `a1e348e`, `2411cc2` | **PASS** — SVG déclaré et réponse HTTP 200 sur clone local ; aucun 404 favicon observé |

Le commit `ac44de8` complète le correctif F2 : la règle CSS `.vision-artwork[hidden] { display: none; }` garantit que la classe d'affichage ne neutralise pas l'attribut HTML `hidden`.

### Autres contrôles indépendants

| Contrôle | Résultat | Limite |
|---|---|---|
| Compte à rebours UTC et état post-échéance | PASS | Chromium uniquement |
| Copie du verset et mécanismes de repli | PASS | Couverture Chromium |
| CTA et configuration de contact | PASS pour l'état configuré | Numéro officiel absent ; numéro de démonstration lisible dans le code client |
| Identité graphique, Genèse 2:2 et PNG | PASS | Pas de revue multi-navigateurs |
| Responsive 320, 375, 768, 1024, 1440 px | PASS pour le débordement horizontal | Mesures DOM, pas matrice physique exhaustive |
| Navigation clavier et lien d'évitement | PASS pour les points contrôlés | Pas de validation lecteur d'écran |
| `prefers-reduced-motion` | PASS par émulation Chromium | Réglage système réel non testé |
| Favicon et ressources locales | PASS sur clone local | Production non testée |
| Métadonnées SEO / Open Graph / Twitter-X | PASS pour les métadonnées présentes | Pas d'image sociale officielle ni d'aperçu publié vérifié |
| QR : contraste et zone de silence | PASS statique | Décodage indépendant non reproduit |
| Non-régression Sprints 1 et 2 | PASS partiel | Pas de suite automatisée permanente dans le dépôt |

### Contrôles techniques exécutés

- `node --check script.js` — PASS.
- `node --check config.js` — PASS.
- `git diff --check` sur l'arbre de travail propre du clone audité — PASS.
- `git diff --check` sur l'intervalle historique — FAIL documentaire avant réconciliation : espaces finaux dans l'ancien rapport de clôture et ligne blanche finale supplémentaire dans les critères. Ces écarts sont traités dans le présent commit documentaire ; le code applicatif n'était pas concerné.

## 5. Réserves résiduelles

1. **Safari et Firefox :** non testés.
2. **TalkBack et lecteurs d'écran :** non testés. TalkBack a été explicitement écarté par l'utilisateur ; cette dérogation ne vaut pas validation d'accessibilité complète.
3. **`prefers-reduced-motion` :** émulation Chromium conforme ; réglage système réel non testé.
4. **Partage natif du verset :** payload et annulation simulés ; interface native réelle non testée.
5. **Partage de page :** feuille système ouverte en recette utilisateur, mais transfert vers une application tierce non testé de bout en bout.
6. **Performance :** PNG de 1 846 351 octets (1,76 MiB) ; pas de budget défini, de mesure LCP ni de profil de performance complet.
7. **Contact :** numéro WhatsApp officiel absent/non validé ; CTA désactivé. Le numéro de démonstration demeure lisible dans `config.js`, qui est un fichier public côté client ; cette exposition doit être assumée avant diffusion publique.
8. **QR :** scan A4 rapporté par l'utilisateur ; décodage indépendant et matrice multi-appareils non reproduits.
9. **Production :** le réaudit a porté sur un clone local ; aucune recette de production n'a été exécutée.

## 6. Réconciliation documentaire

Le présent cycle documentaire :
- ajoute `ac44de8` à la traçabilité de F2 ;
- consigne les résultats PASS F1 à F4 et les limites de méthode ;
- distingue le réaudit indépendant de la recette utilisateur ;
- actualise le README au format de présentation GitHub, avec état du projet, liens, démarrage local, structure, validation et gouvernance ;
- clarifie dans le guide de configuration que les valeurs d'exemple ne sont pas des coordonnées réelles et que `config.js` est lisible côté client ;
- corrige les espaces finaux et lignes blanches parasites signalés par l'auditeur.

Le réaudit indépendant s'applique au SHA `ac44de8c387f72f08f21e2538803a28486b48647`. Le commit documentaire qui suit ne doit pas être présenté comme ayant fait l'objet de ce même audit.

## 7. Décision et gouvernance

Le Sprint 3 est **clôturé avec réserves documentées**. La réconciliation documentaire est enregistrée dans le commit dédié indiqué dans l'historique Git ; elle ne modifie pas le verdict indépendant ni son SHA de référence.

- Branche de travail : `dev_sprint_3`.
- `main` n'a pas été modifiée par le Sprint 3.
- Aucune fusion, publication ou déploiement n'a été effectué.
- Les réserves ci-dessus restent visibles et ne sont pas considérées comme levées.
- Toute promotion vers la production exige une décision explicite du responsable humain.

**Principe de gouvernance :** « L'IA propose, les contrôles vérifient, l'humain décide. »

## 8. Références

- [Critères d'acceptation Sprint 3](sprint-3-acceptance-criteria.md)
- [Prompt d'audit Sprint 3](audit-prompt-sprint-3.md)
- [Guide de configuration](configuration.md)
- [Guide QR code](qr-code.md)
- [Réaudit indépendant — HEAD ac44de8](https://github.com/sieni7/mirapd/tree/ac44de8c387f72f08f21e2538803a28486b48647)
- [Commit F2 complémentaire ac44de8](https://github.com/sieni7/mirapd/commit/ac44de8c387f72f08f21e2538803a28486b48647)
