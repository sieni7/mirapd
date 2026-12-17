# Configuration de la démonstration MI-RAP-D

Les paramètres de démonstration sont centralisés dans **`config.js`**, à la racine du projet. Ce fichier est chargé avant `script.js`.

## 1. Numéro WhatsApp temporaire

Dans `config.js`, le numéro WhatsApp temporaire fourni et autorisé pour cette démonstration est déjà renseigné. Pour le remplacer, modifier la valeur de `whatsappNumber` :

```js
whatsappNumber: "225XXXXXXXXXX"
```

Règles :
- format international ;
- chiffres uniquement ;
- inclure l'indicatif pays (225 pour la Côte d'Ivoire) ;
- ne pas mettre le signe `+`, espaces, parenthèses ou tirets.

Le CTA « Nous contacter sur WhatsApp » n'est affiché que si le numéro passe la validation de format (8 à 15 chiffres). Le lien utilise `https://wa.me/` et un message prérempli ; aucun message n'est envoyé automatiquement.

Pour remplacer le numéro lorsque la communauté aura un canal officiel, modifier uniquement `whatsappNumber` dans `config.js`. Pour retirer le CTA, laisser la valeur vide.

## 2. URL canonique de production

Le domaine de production confirmé est `https://mirapd.netlify.app`. Cette valeur est renseignée dans `config.js` et les métadonnées `canonical` / `og:url` sont également présentes directement dans `index.html` afin d'être lisibles par les robots d'indexation et de partage social.

```js
siteUrl: "https://mirapd.netlify.app"
```

Ne pas y mettre une URL de déploiement de prévisualisation. Cette valeur alimente les actions de partage de page ; les métadonnées `canonical` et `og:url` sont inscrites directement dans le HTML initial.

## 3. Image de partage social

Aucune image Open Graph n'est configurée tant qu'une image officielle MI-RAP-D n'a pas été fournie et validée. Ne pas remplacer cette absence par un logo ou visuel non approuvé.

## Paramètres à finaliser avant publication

- [x] Numéro WhatsApp de démonstration fourni et configuré ; vérifier le lien sur un appareil réel.
- [x] Domaine de production confirmé ; partage de la page et URL canonique configurés.
- [ ] Valider une image Open Graph officielle, si souhaitée.
- [ ] Tester les liens sur mobile et ordinateur après déploiement.
