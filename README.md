# MIRAPD — Vision 2027

<p align="center">
  <strong>2027, l'année des résultats hors normes</strong><br>
  Landing page statique, responsive et accessible au clavier pour présenter la vision MIRAPD.
</p>

<p align="center">
  <a href="https://mirapd.netlify.app/">Site de démonstration</a> ·
  <a href="https://github.com/sieni7/mirapd/tree/dev_sprint_3/docs">Documentation</a> ·
  <a href="https://github.com/sieni7/mirapd/issues">Suivi GitHub</a>
</p>

---

## État du projet

| Périmètre | État |
|---|---|
| Sprint 1 — Excellence visuelle | Terminé, audité **GO WITH RESERVES** et fusionné dans `main` |
| Sprint 2 — Engagement et partage | Terminé, audité **GO WITH RESERVES** et fusionné dans `main` |
| Sprint 3 — Finition et préparation à la diffusion | **GO WITH RESERVES** après réaudit indépendant du 18 décembre 2026 |

**Branche de travail du Sprint 3 :** `dev_sprint_3`

**HEAD réaudité :** [`ac44de8`](https://github.com/sieni7/mirapd/commit/ac44de8c387f72f08f21e2538803a28486b48647)

Les corrections F1 à F4 ont été vérifiées par l'auditeur dans Chromium sur ce HEAD. La réconciliation documentaire en cours constitue un commit ultérieur et n'est pas incluse dans le périmètre de ce réaudit.

### Résultat du Sprint 3

- **F1 — Progression annuelle :** PASS. La progression reste plafonnée à 99 % avant l'échéance et atteint 100 % à minuit UTC.
- **F2 — Image de vision :** PASS. Le fallback textuel apparaît même si le PNG échoue avant l'exécution du script ; l'image en échec est effectivement masquée.
- **F3 — Annulation du partage :** PASS en simulation contrôlée pour le partage du verset et de la page.
- **F4 — Favicon :** PASS sur clone local. Le SVG déclaré répond HTTP 200.

Le verdict indépendant reste **GO WITH RESERVES**. Les réserves non levées sont notamment la compatibilité Safari/Firefox, les lecteurs d'écran, le partage système réel, les mesures de performance et le décodage QR indépendant. Le détail et les preuves figurent dans le [rapport de clôture](docs/sprint-3-closure-report.md).

> [!IMPORTANT]
> **Aucune fusion vers `main`, publication ou déploiement du Sprint 3 n'est autorisé par ce verdict.** Toute promotion exige une décision explicite du responsable humain.

## Présentation

MIRAPD est une page web statique construite sans framework ni étape de compilation. Elle présente la vision 2027, un compte à rebours UTC jusqu'au 1er janvier 2027 à 00:00, le passage biblique Genèse 2:2 et des fonctions de copie et de partage.

### Fonctionnalités

- Identité visuelle bleu profond, bleu royal, or et ivoire.
- Composition graphique 2027 dans le hero, avec texte alternatif et fallback.
- Mise en page responsive.
- Compte à rebours et progression annuelle avec état post-échéance.
- Copie du verset et partage de la page avec mécanismes de repli.
- QR code vectoriel pointant vers le site de démonstration.
- Favicon SVG et métadonnées SEO / Open Graph / Twitter-X.
- Configuration conditionnelle des CTA WhatsApp.

## Démarrage local

Aucune installation de dépendances n'est nécessaire.

Avec Python :

```bash
python -m http.server 8000
```

Ouvrir ensuite [http://localhost:8000](http://localhost:8000).

Avec Node.js, un serveur statique équivalent peut être utilisé. Ne pas ouvrir directement le fichier HTML en `file://` pour les tests de partage, de presse-papiers et de ressources.

## Structure du dépôt

| Chemin | Rôle |
|---|---|
| `index.html` | Structure et contenu de la page |
| `style.css` | Charte graphique et responsive |
| `script.js` | Compte à rebours, progression, copie, partage et CTA |
| `config.js` | Paramètres de contact et URL du site |
| `assets/images/` | Composition 2027 et QR code |
| `favicon.svg` | Icône du site |
| `docs/` | Critères, audits, configuration, QR code et rapports |

### Documentation utile

- [Critères d'acceptation Sprint 3](docs/sprint-3-acceptance-criteria.md)
- [Rapport de clôture Sprint 3](docs/sprint-3-closure-report.md)
- [Prompt d'audit indépendant Sprint 3](docs/audit-prompt-sprint-3.md)
- [Guide de configuration](docs/configuration.md)
- [Guide du QR code](docs/qr-code.md)

## Configuration des contacts

Les paramètres sont centralisés dans `config.js`. Le contact de démonstration est désactivé par défaut ; le canal officiel reste vide et non validé. Aucun CTA institutionnel ne doit être activé sans validation humaine documentée.

**Attention :** `config.js` est livré au navigateur et son contenu est publiquement lisible. Ne jamais y placer de secret. Le numéro de démonstration qui y est configuré n'est pas un canal officiel ; vérifier que sa présence dans le code client est souhaitée avant toute diffusion publique.

Consulter [docs/configuration.md](docs/configuration.md) avant toute modification.

## Validation connue

| Contrôle | Résultat |
|---|---|
| F1 à F4 | PASS sur les scénarios ciblés de l'auditeur, Chromium / clone local |
| `node --check script.js` | PASS |
| `node --check config.js` | PASS |
| `git diff --check` sur l'arbre propre du clone audité | PASS |
| Responsive Chromium 320, 375, 768, 1024 et 1440 px | PASS pour le débordement horizontal |
| Navigation clavier et lien d'évitement | PASS pour les points contrôlés |
| `prefers-reduced-motion` | PASS par émulation Chromium |
| Safari / Firefox | NOT TESTED |
| TalkBack / lecteurs d'écran | NOT TESTED — dérogation TalkBack explicitement demandée |
| Partage natif vers une application tierce | NOT TESTED de bout en bout |
| Décodage QR indépendant | NOT TESTED ; scan A4 rapporté par l'utilisateur |

Les tests détaillés, les limites et les réserves sont consignés dans le [rapport de clôture](docs/sprint-3-closure-report.md). Les observations de recette utilisateur sont explicitement distinguées des vérifications indépendantes.

## Déploiement

Le projet ne nécessite ni serveur applicatif ni commande de build.

- **Netlify :** publier la racine du dépôt, sans commande de build.
- **GitHub Pages :** si cette cible est retenue, configurer explicitement la branche et le dossier de publication.

La configuration de production et les aperçus sociaux doivent être revérifiés sur l'hébergement cible avant toute publication. Le présent réaudit a été réalisé sur un clone local et ne constitue pas une recette de production.

## Processus de contribution et de livraison

1. Décomposer le travail en tâches atomiques et critères vérifiables.
2. Créer une branche dédiée ; ne pas développer directement sur `main`.
3. Réaliser les tâches avec des commits [Conventional Commits](https://www.conventionalcommits.org/).
4. Exécuter les contrôles techniques, responsive, clavier et non-régression.
5. Soumettre le résultat à un audit indépendant en lecture seule.
6. Documenter les preuves, le verdict et les réserves.
7. Attendre la décision explicite du responsable avant toute fusion ou publication.

**Principe de gouvernance :** « L'IA propose, les contrôles vérifient, l'humain décide. »

## Prérequis de validation institutionnelle

Ne pas inventer ni publier :
- numéro WhatsApp ou coordonnées non fournis / non validés ;
- lien de groupe ou de communauté ;
- formulaire ou compte de réseau social ;
- logo ou image institutionnelle ;
- formulation institutionnelle ou biblique non approuvée.

Toute destination de CTA, image sociale et formulation engageant le ministère doit être fournie ou validée par le responsable compétent.
