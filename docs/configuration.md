# Configuration MIRAPD

Les paramètres sont centralisés dans **`config.js`**, chargé avant `script.js`.

## Numéro WhatsApp de démonstration

Le numéro de démonstration fourni pour cette phase reste conservé dans `whatsappNumber`, mais son affichage est désactivé par défaut. La valeur ci-dessous est un exemple masqué, pas une valeur à copier :

```js
whatsappNumber: "225XXXXXXXXXX",
demoContactEnabled: false
```

Pour une démonstration explicitement autorisée avant l'échéance, `demoContactEnabled` peut être réglé temporairement sur `true`. Le numéro réel déjà présent dans le fichier est visible dans le JavaScript livré au navigateur : `config.js` n'est pas un emplacement secret. L'interface indique alors clairement « démonstration temporaire » et précise que le numéro n'est pas un canal institutionnel permanent. Remettre ce paramètre à `false` avant tout déploiement public ordinaire. Vérifier également que la présence du numéro de démonstration dans le code source public est volontaire.

## Destination officielle après échéance

Le CTA après le 1er janvier 2027 UTC est indépendant du numéro de démonstration. Il reste masqué tant qu'une destination officielle distincte n'a pas été fournie et validée :

```js
officialWhatsappNumber: "",
officialContactValidated: false
```

Après validation humaine, renseigner le numéro officiel au format international (chiffres uniquement) et mettre `officialContactValidated` à `true`. Ne jamais utiliser le simple contrôle syntaxique du numéro comme preuve de validation officielle. Sans ces deux conditions, aucun CTA de contact n'est affiché après l'échéance.

## URL canonique

Le domaine de production confirmé est `https://mirapd.netlify.app`. Il est renseigné dans `siteUrl` et dans les métadonnées HTML initiales de `index.html`. Ne pas remplacer cette valeur par une URL de prévisualisation.

## Image sociale

Aucune image Open Graph n'est configurée tant qu'un visuel officiel n'a pas été fourni et validé.

## Vérifications avant publication

- [ ] Laisser `demoContactEnabled: false` en production.
- [ ] Ne renseigner `officialWhatsappNumber` et activer `officialContactValidated` qu'après validation humaine documentée.
- [ ] Tester le CTA sur un appareil réel après déploiement.
- [x] Dérogation du responsable au test lecteur d'écran consignée le 17/12/2026 ; S2-T01 reste partiel et l'issue #2 reste ouverte.
- [ ] Réaliser ultérieurement un test lecteur d'écran pour lever la réserve.
- [ ] Vérifier le HTML initial et les aperçus sociaux sur la cible déployée.
