# Sprint 2 — Dossier de préparation à la clôture

Date de préparation : 17 décembre 2026  
Branche : `dev_sprint_2`  
Branche de référence : `main`  
Responsable de décision : responsable MI-RAP-D

## 1. Objet et statut

Ce document prépare la revue de clôture. Il ne constitue pas un audit indépendant, une validation de mise en production, ni une autorisation de fusion.

**Statut : clôture en attente de réaudit final et de décision humaine.**

## 2. État Git constaté

- Au HEAD audité `7ea427c503bce6a6f788aacc845fde7b923cb95c`, `dev_sprint_2` était en avance de 44 commits sur `main`, sans retard, avec neuf fichiers modifiés.
- Le point de divergence / base de comparaison reste le commit de Sprint 1 `76bafbaee4b0c9ddf64b8a878f9693940e8852fc`.
- Après le correctif S2-FIX-01 (`266ca4ad509b23c4c24c852d1e85a2ccb1d8ea2d`), la branche était en avance de 45 commits et le diff portait toujours sur neuf fichiers : `README.md`, `config.js`, `docs/audit-prompt-sprint-2.md`, `docs/configuration.md`, `docs/sprint-2-acceptance-criteria.md`, `docs/sprint-2-closure-report.md`, `index.html`, `script.js`, `style.css`.
- Ces chiffres sont explicitement rattachés aux SHA ci-dessus ; le présent commit documentaire les fera évoluer d'un commit supplémentaire.
- Aucun changement de `main`, aucune fusion et aucun déploiement n'ont été effectués.

## 3. Matrice de clôture provisoire

| Tâche | État provisoire | Éléments et réserves |
|---|---|---|
| S2-T01 — Lien d'évitement | **Partiel** | Un audit précédent a vérifié le parcours clavier Chromium. Test lecteur d'écran abandonné par décision du responsable le 17/12/2026. Issue #2 maintenue ouverte. |
| S2-T02 — Partage de page | **À réauditer** | Code de partage natif, WhatsApp et fallback présent. Les scénarios testés sur un commit antérieur doivent être rejoués sur le HEAD final. |
| S2-T03 — Contact communauté | **Partiel / à réauditer** | Contact de démonstration désactivé par défaut. CTA post-échéance exige validation explicite et numéro distinct. Vérifier en exécution les états avant/après échéance. |
| S2-T04 — Genèse 2:2 | **À réauditer** | Actions copier/partager présentes ; refaire les tests clipboard et partage sur le HEAD final. |
| S2-T05 — Après échéance | **Correction ajoutée, réaudit requis** | Le rendu du contact est recalculé à chaque tick ; le lien démo est retiré à l'échéance et le contact officiel n'apparaît que si distinct et validé. Trois scénarios de transition ont réussi dans un harness JavaScript avec DOM simulé ; une vérification indépendante reste nécessaire. |
| S2-T06 — Métadonnées sociales | **Partiel** | Métadonnées présentes dans le HTML initial. Pas d'image sociale officielle. La production avait été observée sur l'ancien Sprint 1 lors de l'audit précédent ; vérifier le déploiement cible après publication autorisée. |

## 4. Réserves à conserver

1. **Accessibilité lecteur d'écran** : test non réalisé par dérogation. Ne pas annoncer de conformité complète. Garder l'issue https://github.com/sieni7/mirapd/issues/2 ouverte.
2. **Audit final** : le rapport NO GO précédent concernait un commit antérieur aux corrections. Un audit indépendant en lecture seule doit examiner le HEAD final.
3. **Production Netlify** : le dernier audit a constaté que `https://mirapd.netlify.app` servait encore l'ancienne version Sprint 1. Ne pas annoncer Sprint 2 comme publié tant qu'un déploiement contrôlé n'a pas été vérifié.
4. **Image Open Graph** : aucune image officielle validée n'a été fournie ; ne pas en inventer.
5. **Destination institutionnelle** : aucun numéro officiel post-échéance n'est configuré. Le contact de démonstration reste désactivé par défaut.

## 5. Contrôles à effectuer pour la clôture

- [ ] Réaudit indépendant du HEAD final de `dev_sprint_2`, sans modification du dépôt.
- [ ] Rejouer les scénarios Web Share (disponible, indisponible, annulation, rejet) et Clipboard.
- [ ] Rejouer les scénarios compte à rebours avant, à et après l'échéance, puis après rechargement.
- [ ] Vérifier le masquage par défaut du CTA et les conditions de contact officiel distinct.
- [ ] Vérifier le HTML initial, les URL canonical / Open Graph et les liens de partage.
- [ ] Vérifier les largeurs responsive et les erreurs console sur le HEAD final.
- [ ] Vérifier l'état de la preview Netlify ; ne pas confondre preview de branche et domaine de production.
- [ ] Publier le rapport d'audit et obtenir le verdict.
- [ ] Présenter le bilan au responsable pour décision explicite.

## 6. Critère de décision

- Un verdict **GO WITH RESERVES** peut être envisagé si l'audit final ne relève aucun défaut bloquant et documente explicitement S2-T01 comme partiel.
- Un verdict **NO GO** impose de corriger les défauts majeurs avant de présenter une clôture.
- Même après un verdict favorable, la fusion dans `main` et le déploiement de production nécessitent une autorisation explicite distincte du responsable.

## 7. Décision humaine

- [ ] Clôture technique du Sprint 2 approuvée.
- [ ] Fusion vers `main` autorisée.
- [ ] Déploiement de production autorisé.

Aucune de ces décisions n'est présumée par ce dossier.


## 8. Suivi des corrections après le réaudit NO GO

### S2-FIX-01 — Réévaluation du CTA au passage à l'échéance

Commit : `266ca4ad509b23c4c24c852d1e85a2ccb1d8ea2d` — `fix(contact): refresh destination at countdown expiry`.

Le rendu du contact a été centralisé dans `renderContact(isPostExpiry)`. `updateCountdown()` appelle désormais cette fonction à chaque tick, avant le traitement de l'état de célébration. Le rendu masque d'abord le panneau et retire le lien précédent, puis n'affiche qu'une destination autorisée pour l'état temporel courant.

Contrôles exécutés après le commit :
- Compilation syntaxique JavaScript via `new Function(script.js)` : réussie.
- Passage avant échéance avec démo activée, numéro officiel distinct et validé : le lien passe du numéro démo au numéro officiel au tick d'échéance.
- Passage avant échéance avec démo activée et numéro officiel non validé : le lien est retiré et le panneau masqué après échéance.
- Passage avant échéance avec démo activée et numéro officiel identique au numéro démo : le lien est retiré et le panneau masqué après échéance.

Ces trois scénarios ont été exécutés dans un harness JavaScript avec DOM et horloge simulés. Il ne s'agit pas d'un test Chromium/Playwright ni d'un audit indépendant. S2-T05 ne doit donc pas être déclaré validé avant réexécution par l'auditeur sur le nouveau HEAD.

### S2-FIX-02 — Cohérence des chiffres Git

Le présent dossier corrige l'écart documentaire. Les chiffres sont désormais rattachés à des SHA précis afin d'éviter une valeur auto-référentielle qui changerait à chaque commit documentaire.

## 9. Statut après correction

Le verdict NO GO du réaudit reste le verdict historique sur le HEAD `7ea427c503bce6a6f788aacc845fde7b923cb95c`. Le correctif S2-FIX-01 est candidat à validation, mais attend un nouveau réaudit indépendant. S2-T01 demeure partiel conformément à la dérogation TalkBack ; l'issue #2 reste ouverte.

Aucune clôture définitive, fusion ou publication n'est autorisée par ce suivi. La décision reste humaine.
