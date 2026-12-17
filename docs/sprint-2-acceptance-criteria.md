# Sprint 2 — Engagement communautaire et partage

Branche de travail : `dev_sprint_2`
Branche de référence : `main`
Objectif : transformer la landing page en point d'entrée simple vers le partage de la vision MI-RAP-D, tout en corrigeant en priorité la réserve d'accessibilité du Sprint 1.

## Principes de réalisation

- L'IA propose, les contrôles vérifient, l'humain décide.
- Travailler exclusivement sur `dev_sprint_2`. Ne pas modifier `main` directement.
- Découper chaque tâche en changement atomique et produire des commits Conventional Commits.
- Ne jamais inventer de numéro WhatsApp, adresse, lien de communauté, compte social, logo ou texte institutionnel. Le numéro WhatsApp fourni pour la démonstration reste désactivé par défaut ; son activation temporaire exige un paramètre explicite et un libellé visible de démonstration.
- Toute coordonnée, destination de CTA, formulation institutionnelle et image sociale doit être fournie ou validée par le responsable du ministère. La validation d'une destination officielle est distincte de la validité syntaxique d'un numéro.
- En l'absence d'une destination officielle validée, documenter le blocage et ne pas publier de lien fictif.
- Préserver le compte à rebours, la date cible UTC, le contenu biblique existant et l'identité bleu nuit / or / ivoire.

## S2-T01 — Correction de la dette d'accessibilité : lien d'évitement (P0)

Issue de suivi : https://github.com/sieni7/mirapd/issues/2

- Faire pointer le lien « Aller au contenu principal » vers le conteneur principal.
- Rendre la cible focalisable programmatiquement sans l'ajouter à l'ordre normal de tabulation (par exemple `tabindex="-1"`).
- Garantir le transfert réel du focus après activation clavier.
- Préserver un indicateur de focus visible et une reprise logique de la tabulation.

Critères d'acceptation :
- Après Tab puis Entrée sur le lien d'évitement, `document.activeElement` correspond à la cible principale.
- La cible n'ajoute pas d'arrêt de tabulation avant activation du lien.
- Le focus est visible et la tabulation suivante suit l'ordre attendu.
- Le parcours clavier est vérifié dans Chromium et les résultats sont consignés.
- **Dérogation du responsable (17/12/2026)** : le test avec lecteur d'écran est volontairement abandonné pour permettre l'avancement du sprint. Il reste explicitement non vérifié ; S2-T01 demeure partiel et l'issue #2 reste ouverte.
- Aucun défaut console ou régression responsive n'est introduit.
- L'issue #2 reste ouverte jusqu'à preuve de validation complète.

## S2-T02 — Partage natif et partage WhatsApp

- Ajouter une action de partage adaptée aux appareils compatibles via l'API Web Share.
- Prévoir une solution de repli par copie du lien lorsque l'API n'est pas disponible ou que le partage natif échoue.
- Proposer un lien de partage WhatsApp avec un texte prérempli et une URL encodés correctement.
- Partager l'URL canonique réelle du site, jamais une URL de prévisualisation ou une adresse inventée.

Critères d'acceptation :
- Les actions sont accessibles au clavier et disposent de libellés explicites.
- Le partage natif n'est proposé que si l'API est disponible.
- Le fallback copie la bonne URL et fournit un retour accessible en cas de succès/échec.
- Le lien WhatsApp ouvre une destination correctement encodée, sans numéro de téléphone arbitraire.
- Aucun partage n'est déclenché automatiquement ; l'utilisateur confirme lui-même l'envoi.
- Les scénarios API disponible/indisponible et annulation sont testés.

## S2-T03 — Appel à l'action pour rejoindre ou contacter la communauté

- Ajouter un CTA clair, cohérent avec la mission MI-RAP-D et non intrusif.
- La destination officielle doit être fournie et validée par le responsable. Le numéro de démonstration est désactivé par défaut ; s'il est activé pour une prévisualisation explicitement autorisée, son caractère temporaire doit être indiqué dans l'interface.
- Le libellé doit décrire honnêtement l'action réalisée.

Critères d'acceptation :
- Le CTA et son texte sont approuvés avant publication. Le numéro WhatsApp temporaire est celui fourni explicitement par le responsable pour la démo ; il ne doit pas être présenté comme numéro institutionnel permanent.
- Le lien cible est officiel, vérifié, sécurisé (HTTPS si externe) et fonctionne.
- L'ouverture dans un nouvel onglet, si utilisée, est sécurisée et annoncée de manière appropriée.
- Aucun numéro, groupe, formulaire ou compte social n'est créé ou supposé par le développeur. Le numéro de démonstration fourni par le responsable constitue une exception explicite et temporaire.
- Si la destination n'est pas encore validée, le CTA reste non publié et le prérequis est consigné.

## S2-T04 — Action copier / partager Genèse 2:2

- Ajouter une action permettant de copier le texte biblique et sa référence, ou de les partager avec le lien de la page.
- Conserver exactement le texte et la référence déjà présents dans le projet ; toute modification éditoriale exige une validation humaine.

Critères d'acceptation :
- Le texte copié inclut la référence « Genèse 2:2 ».
- Le contenu source reste identique à la version approuvée.
- Le bouton est utilisable au clavier, correctement nommé et annonce son retour sans spammer les lecteurs d'écran.
- Le fallback fonctionne si l'API Clipboard n'est pas disponible ou refusée.
- Les caractères accentués, apostrophes et espaces sont préservés.

## S2-T05 — Expérience après l'échéance du compte à rebours

- Renforcer l'état affiché après le 1er janvier 2027 à 00:00 UTC afin que la page reste pertinente après la fin du compte à rebours.
- Conserver le comportement de célébration unique du Sprint 1.
- Présenter une suite utile (message de bienvenue, rappel de la vision et CTA validé) sans laisser croire que le compte à rebours est encore actif.

Critères d'acceptation :
- Avant l'échéance, le compte à rebours reste inchangé.
- À et après l'échéance, aucune valeur négative ni intervalle inutile ne subsiste.
- Le message post-échéance est stable au rechargement et ne se duplique pas.
- Toute nouvelle formulation institutionnelle est approuvée.
- Le CTA post-échéance n'apparaît que si une destination officielle distincte du numéro de démonstration est renseignée et si le paramètre explicite de validation officielle est activé.
- Les tests couvrent juste avant, à l'instant exact et après l'échéance, ainsi qu'un rechargement après échéance.

## S2-T06 — Métadonnées de partage social (Open Graph)

- Ajouter ou compléter les métadonnées HTML de titre, description, URL canonique et Open Graph.
- Ajouter les métadonnées Twitter/X compatibles lorsque pertinentes.
- Utiliser uniquement une image sociale officielle et validée ; ne pas fabriquer de logo ni d'identité institutionnelle.

Critères d'acceptation :
- Titre et description sont cohérents avec la vision approuvée et non trompeurs.
- URL canonique et URL Open Graph pointent vers le domaine de production confirmé.
- L'image sociale, si disponible, existe à l'URL indiquée, répond correctement et respecte les dimensions/formats recommandés.
- Les métadonnées essentielles restent présentes dans le HTML initial (pas injectées uniquement par JavaScript).
- Les aperçus sont vérifiés avec les outils disponibles ; toute limite de cache ou de crawler est documentée.
- Aucun lien de prévisualisation Netlify n'est utilisé comme URL canonique de production.

## Contrôles de fin de sprint

- Inspection du diff par rapport à `main` et vérification qu'aucun fichier hors périmètre n'est modifié.
- Contrôle syntaxique JavaScript et qualité du diff.
- Tests automatisés ou reproductibles des fonctions de partage, clipboard, compte à rebours et état post-échéance.
- Tests responsive au minimum à 320, 360, 390, 430, 768 et 1280 px.
- Vérification clavier complète.
- Test lecteur d'écran S2-T01 reporté par décision explicite du responsable le 17/12/2026 ; cette dérogation n'est pas une preuve de conformité et l'issue #2 reste ouverte.
- Vérification des métadonnées et des liens externes.
- Contrôle de l'absence d'erreurs console et de régressions du Sprint 1.
- Audit indépendant selon `docs/audit-prompt-sprint-2.md`.

## Prérequis humains à valider avant publication

- Destination officielle du CTA communauté/contact.
- Formulation finale du CTA et du message post-échéance.
- URL canonique du domaine de production : `https://mirapd.netlify.app` (confirmée et configurée).
- Image Open Graph officielle, si une image doit être publiée.

## Hors périmètre

- Création d'un système de compte ou d'authentification.
- Collecte de données personnelles, formulaire de collecte ou base de données.
- Analytics, pixels publicitaires ou suivi individuel.
- Création ou administration d'un groupe WhatsApp ou d'un réseau social.
- Modification doctrinale ou réécriture non validée des textes bibliques.
- Refonte complète de l'identité visuelle.
- Fusion vers `main` sans audit indépendant et décision explicite du responsable du projet.
