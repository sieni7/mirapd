# Rapport de suivi et de clôture — Sprint 3 MIRAPD

**Dépôt :** `sieni7/mirapd`  
**Branche :** `dev_sprint_3`  
**Date de recette utilisateur initiale :** 18 décembre 2026  
**Audit indépendant initial :** GO WITH RESERVES  
**État après corrections :** correctifs F1 à F4 intégrés ; tests de non-régression et nouvel audit en attente

## 1. Objectif du sprint

Finaliser l'identité visuelle de la landing MIRAPD, renforcer son adaptation responsive, préparer les supports de diffusion (dont le QR code), améliorer la robustesse et documenter la configuration et les contrôles.

Le sprint reste isolé sur `dev_sprint_3`. Ce rapport ne constitue pas une autorisation de fusion, de publication ou de déploiement.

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

Limites : le partage natif du verset n'a pas été observé ; le transfert du partage de page vers une application tierce n'a pas été testé de bout en bout. Ces résultats restent des observations de recette utilisateur et non des preuves indépendantes de l'auditeur.

## 4. Audit indépendant initial

L'audit indépendant réalisé sur le HEAD `be6aebaaf15537975e2855d2d0f1a8a29b9a6a9c` a rendu le verdict **GO WITH RESERVES** et identifié quatre défauts :

| ID | Constat initial | Gravité | État |
|---|---|---|---|
| F1 | Progression affichant 100 % près de 44 heures avant l'échéance | Majeure | Correctif intégré ; test en attente |
| F2 | Fallback de l'image 2027 non affiché si le PNG échoue avant le chargement du script | Majeure | Correctif intégré ; test en attente |
| F3 | Ancien message « Partage lancé » conservé après annulation | Mineure | Correctif intégré ; test en attente |
| F4 | Requête navigateur vers `/favicon.ico` en 404 | Mineure | Favicon SVG ajouté ; test réseau en attente |

Le verdict GO WITH RESERVES porte sur l'ancien HEAD audité. Il ne constitue pas un verdict sur le code corrigé.

## 5. Traçabilité des corrections

| Correction | Commit(s) | Résumé |
|---|---|---|
| F1 | `2a42310` | Progression plafonnée à 99 % avant l'échéance ; 100 % uniquement à partir de l'échéance |
| F2 | `a6caa88` | Gestion de l'échec d'image précoce après contrôle de `complete` et `naturalWidth` |
| F3 | `673c673` | Réinitialisation des statuts de partage au début de chaque tentative |
| F4 | `a1e348e`, `2411cc2` | Ajout du favicon SVG et déclaration explicite dans `index.html` |

**Important :** les corrections sont présentes dans la branche, mais aucun résultat de test d'exécution n'est encore consigné. Le statut est donc « intégré — à vérifier », et non « validé ».

## 6. Tests de non-régression restant à exécuter

- [ ] F1 : simuler des instants avant échéance et exactement à `2027-01-01T00:00:00Z` ; vérifier 99 % maximum avant et exactement 100 % à l'échéance.
- [ ] F1 : vérifier cohérence entre largeur de barre, texte et `aria-valuenow`.
- [ ] F2 : provoquer un échec du PNG avant l'exécution de `script.js` ; confirmer que le fallback apparaît.
- [ ] F2 : confirmer le rendu normal lorsque le PNG est disponible.
- [ ] F3 : tester succès puis annulation `AbortError` pour le partage du verset et de la page.
- [ ] F3 : confirmer qu'aucun ancien message de succès ne persiste après annulation.
- [ ] F4 : vérifier `favicon.svg` en HTTP 200, l'icône dans l'onglet et l'absence de 404 favicon.
- [ ] Exécuter `node --check script.js`, `node --check config.js` et `git diff --check` dans un clone à jour.
- [ ] Rejouer les contrôles responsive et les parcours essentiels de non-régression.

Aucune de ces cases ne doit être cochée sur la seule base de l'inspection du code ou de la présence d'un commit.

## 7. Réserves résiduelles

1. Safari et Firefox non testés.
2. TalkBack et lecteurs d'écran non testés ; TalkBack a été explicitement écarté par l'utilisateur. Cette dérogation n'est pas une validation d'accessibilité complète.
3. `prefers-reduced-motion` non testé en situation réelle.
4. Partage natif du verset non observé ; seul le repli de copie a été rapporté.
5. Transfert du partage de page vers une application tierce non testé de bout en bout.
6. Poids des images, mesures de performance et inventaire exhaustif des ressources non vérifiés.
7. Transparence effective du PNG non contrôlée séparément.
8. Numéro WhatsApp officiel absent et non validé ; numéro de démonstration désactivé.
9. QR physique testé sur une recette utilisateur A4 ; matrice multi-appareils et support final de diffusion non testés. Décodage indépendant du SVG non reproduit dans le présent cycle.
10. Les tests d'exécution des corrections F1 à F4 restent à effectuer.

## 8. Décision et gouvernance

La règle du projet demeure : **« L'IA propose, les contrôles vérifient, l'humain décide. »**

- Branche de travail : `dev_sprint_3`.
- `main` n'a pas été modifiée par ce cycle de correction.
- Aucune fusion, publication ou déploiement n'a été effectué.
- Le sprint ne doit pas être présenté comme prêt à fusionner avant les tests de non-régression et un nouvel audit indépendant.
- Toute promotion vers la production exige une décision explicite du responsable humain.

## 9. Références

- Critères d'acceptation : [docs/sprint-3-acceptance-criteria.md](sprint-3-acceptance-criteria.md)
- Prompt d'audit : [docs/audit-prompt-sprint-3.md](audit-prompt-sprint-3.md)
- Guide QR code : [docs/qr-code.md](qr-code.md)
- Site de démonstration : https://mirapd.netlify.app
