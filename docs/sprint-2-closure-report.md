# Sprint 2 — Dossier de préparation à la clôture

- Date de mise à jour : 18 décembre 2026
- Branche : `dev_sprint_2`
- Branche de référence : `main`
- Responsable de décision : responsable MI-RAP-D

## 1. Objet et statut

Ce document prépare la revue de clôture. Il ne constitue pas un audit indépendant, une validation de mise en production, ni une autorisation de fusion.

**Statut : GO WITH RESERVES — réaudit indépendant favorable sur le commit `ce426197b7dba84b7459a49db87722c7b219691d`, sous réserve des points documentés ci-dessous et d'une décision humaine distincte pour la clôture, la fusion et le déploiement.**

## 2. État Git constaté

- Au HEAD audité `7ea427c503bce6a6f788aacc845fde7b923cb95c`, `dev_sprint_2` était en avance de 44 commits sur `main`, sans retard, avec neuf fichiers modifiés.
- Le point de divergence / base de comparaison reste le commit de Sprint 1 `76bafbaee4b0c9ddf64b8a878f9693940e8852fc`.
- Après le correctif S2-FIX-01 (`266ca4ad509b23c4c24c852d1e85a2ccb1d8ea2d`), la branche était en avance de 45 commits et le diff portait toujours sur neuf fichiers : `README.md`, `config.js`, `docs/audit-prompt-sprint-2.md`, `docs/configuration.md`, `docs/sprint-2-acceptance-criteria.md`, `docs/sprint-2-closure-report.md`, `index.html`, `script.js`, `style.css`.
- Repères historiques : `266ca4ad…` correspond à 45 commits d'avance, `ce426197…` à 46 et le HEAD documentaire `570f971dba18936ecbb78eea819f86658afe3f77` à 47 commits d'avance sur `main` (comparaison vérifiée le 18/12/2026). Ces compteurs décrivent chacun leur SHA et ne constituent pas une valeur dynamique pour les commits ultérieurs.
- Aucun changement de `main`, aucune fusion et aucun déploiement n'ont été effectués.

## 3. Matrice de clôture provisoire

| Tâche | État provisoire | Éléments et réserves |
|---|---|---|
| S2-T01 — Lien d'évitement | **Partiel** | Un audit précédent a vérifié le parcours clavier Chromium. Test lecteur d'écran abandonné par décision du responsable le 17/12/2026. Issue #2 maintenue ouverte. |
| S2-T02 — Partage de page | **Partiel** | Tests navigateur favorables sur les scénarios simulés ; le partage avec une application externe réelle n'a pas été vérifié. |
| S2-T03 — Contact communauté | **Partiel** | Les règles de destination sont vérifiées en navigateur ; aucun numéro officiel n'est configuré. |
| S2-T04 — Genèse 2:2 | **Partiel** | Scénarios contrôlés de copie/partage réussis ; permissions réelles du presse-papiers et intégration avec une application externe non vérifiées. |
| S2-T05 — Après échéance | **Satisfait dans les scénarios navigateur testés** | La transition à minuit sans rechargement a été vérifiée dans Chromium ; destination officielle affichée uniquement si validée et distincte, sinon CTA masqué. |
| S2-T06 — Métadonnées sociales | **Partiel** | Métadonnées présentes dans le HTML initial. Pas d'image sociale officielle. La production avait été observée sur l'ancien Sprint 1 lors de l'audit précédent ; vérifier le déploiement cible après publication autorisée. |

## 4. Réserves à conserver

1. **Accessibilité lecteur d'écran** : test non réalisé par dérogation. Ne pas annoncer de conformité complète. Garder l'issue https://github.com/sieni7/mirapd/issues/2 ouverte.
2. **Audit final (historique, résolu avec réserves)** : le rapport NO GO concernait un commit antérieur aux corrections. Cette demande de réaudit a été satisfaite par le réaudit indépendant de Manus AI sur `ce426197…`, qui a conclu **GO WITH RESERVES** le 17/12/2026. Le commit documentaire `570f971…` n'a modifié que ce dossier ; il n'a pas changé le code audité. Les réserves restantes sont détaillées à la section 9.
3. **Production Netlify** : le dernier audit a constaté que `https://mirapd.netlify.app` servait encore l'ancienne version Sprint 1. Ne pas annoncer Sprint 2 comme publié tant qu'un déploiement contrôlé n'a pas été vérifié.
4. **Image Open Graph** : aucune image officielle validée n'a été fournie ; ne pas en inventer.
5. **Destination institutionnelle** : aucun numéro officiel post-échéance n'est configuré. Le contact de démonstration reste désactivé par défaut.

## 5. Contrôles à effectuer pour la clôture

- [x] Réaudit indépendant en lecture seule du commit applicatif `ce426197b7dba84b7459a49db87722c7b219691d` : verdict **GO WITH RESERVES**. Le HEAD documentaire ultérieur `570f971…` ne modifie que le dossier de clôture.
- [x] Scénarios Web Share et Clipboard examinés ; tests d'intégration avec applications externes et permissions système non réalisés.
- [x] Scénarios du compte à rebours avant, à et après l'échéance, y compris transition sans rechargement, vérifiés en Chromium.
- [x] Masquage par défaut du CTA et conditions de destination officielle distincte vérifiés.
- [x] HTML initial, métadonnées canonical / Open Graph et liens de partage examinés ; image sociale officielle toujours absente.
- [x] Responsive vérifié aux largeurs 320, 375, 768, 1024, 1280 px et autres tailles du protocole ; aucun débordement horizontal signalé.
- [x] Domaine de production examiné : `https://mirapd.netlify.app` sert encore Sprint 1 ; aucune publication Sprint 2 n'est annoncée.
- [x] Verdict indépendant reçu : **GO WITH RESERVES**. Conserver le rapport d'audit comme pièce justificative.
- [ ] Décision finale du responsable sur la clôture technique, séparément de la fusion et du déploiement.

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

Ces trois scénarios ont été exécutés dans un harness JavaScript avec DOM et horloge simulés ; pris isolément, ils ne constituaient ni un test Chromium/Playwright ni un audit indépendant. Cette réserve a ensuite été levée sur le plan de la reproduction Chromium par le réaudit indépendant du 17/12/2026 sur `ce426197…`, qui a confirmé la transition à l'échéance sans rechargement. Les autres limites de couverture restent applicables.

### S2-FIX-02 — Cohérence des chiffres Git

Le présent dossier corrige l'écart documentaire. Les chiffres sont désormais rattachés à des SHA précis afin d'éviter une valeur auto-référentielle qui changerait à chaque commit documentaire.

## 9. Résultat du réaudit indépendant

Le réaudit indépendant de Manus AI sur le HEAD `ce426197b7dba84b7459a49db87722c7b219691d` conclut **GO WITH RESERVES**. Aucun défaut critique ou majeur n'a été reproduit dans les contrôles exécutés. Le correctif S2-FIX-01 est confirmé dans les scénarios Chromium, notamment lors du passage à l'échéance sans rechargement.

Réserves maintenues :
- S2-T01 reste partiel : le test TalkBack / lecteur d'écran a été explicitement abandonné par dérogation ; l'issue #2 reste ouverte. Aucune conformité complète aux lecteurs d'écran ne doit être annoncée.
- S2-T02 : partage externe réel non testé ; les scénarios Web Share restent simulés.
- S2-T03 : aucun numéro officiel n'est configuré ; le numéro de démonstration reste désactivé par défaut.
- S2-T06 : aucune image sociale officielle validée n'est disponible.
- La production `https://mirapd.netlify.app` sert encore Sprint 1 ; Sprint 2 n'est pas publié.
- Les permissions réelles du presse-papiers, les applications de partage externes, Safari/Firefox et les appareils physiques ne font pas partie des vérifications confirmées.

Le rapport d'audit donne un verdict technique favorable avec réserves ; il ne vaut pas décision de clôture institutionnelle. Aucune fusion dans `main`, aucun déploiement et aucune modification de configuration de production ne sont autorisés par ce dossier. La décision reste humaine.

## 10. Principe de gouvernance

**« L'IA propose, les contrôles vérifient, l'humain décide. »**

L'assistance de l'IA et les résultats des contrôles éclairent la décision ; ils ne se substituent jamais à l'approbation explicite du responsable humain. La validation technique, la clôture du Sprint 2, la fusion vers `main` et le déploiement en production demeurent quatre décisions distinctes.
