# Sprint 2 — Dossier de préparation à la clôture

Date de préparation : 17 décembre 2026  
Branche : `dev_sprint_2`  
Branche de référence : `main`  
Responsable de décision : responsable MI-RAP-D

## 1. Objet et statut

Ce document prépare la revue de clôture. Il ne constitue pas un audit indépendant, une validation de mise en production, ni une autorisation de fusion.

**Statut : clôture en attente de réaudit final et de décision humaine.**

## 2. État Git constaté

- La branche `dev_sprint_2` est en avance de 40 commits sur `main`, sans retard.
- Le point de divergence / base de comparaison reste le commit de Sprint 1 `76bafbaee4b0c9ddf64b8a878f9693940e8852fc`.
- Les changements restent dans les huit fichiers suivants : `README.md`, `config.js`, `docs/audit-prompt-sprint-2.md`, `docs/configuration.md`, `docs/sprint-2-acceptance-criteria.md`, `index.html`, `script.js`, `style.css`.
- Aucun changement de `main`, aucune fusion et aucun déploiement n'ont été effectués dans cette préparation.
- Aucun workflow CI ni statut de contrôle n'est associé au commit vérifié à ce stade.

## 3. Matrice de clôture provisoire

| Tâche | État provisoire | Éléments et réserves |
|---|---|---|
| S2-T01 — Lien d'évitement | **Partiel** | Un audit précédent a vérifié le parcours clavier Chromium. Test lecteur d'écran abandonné par décision du responsable le 17/12/2026. Issue #2 maintenue ouverte. |
| S2-T02 — Partage de page | **À réauditer** | Code de partage natif, WhatsApp et fallback présent. Les scénarios testés sur un commit antérieur doivent être rejoués sur le HEAD final. |
| S2-T03 — Contact communauté | **Partiel / à réauditer** | Contact de démonstration désactivé par défaut. CTA post-échéance exige validation explicite et numéro distinct. Vérifier en exécution les états avant/après échéance. |
| S2-T04 — Genèse 2:2 | **À réauditer** | Actions copier/partager présentes ; refaire les tests clipboard et partage sur le HEAD final. |
| S2-T05 — Après échéance | **Code présent, régression à confirmer** | Le compte à rebours conserve la cible UTC du 01/01/2027 à 00:00. Rejouer les cas limite sur le HEAD final. |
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
