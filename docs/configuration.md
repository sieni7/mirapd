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

Le champ `siteUrl` est actuellement laissé vide car le domaine public définitif n'a pas encore été communiqué. Tant qu'il est vide, les boutons de partage de la page restent masqués et aucune URL canonique / `og:url` n'est publiée. Renseigner ce champ uniquement après confirmation du domaine de production :

```js
siteUrl: "https://votre-domaine-officiel.example"
```

Ne pas y mettre une URL de déploiement de prévisualisation. Une fois le domaine de production confirmé, cette valeur servira aux actions de partage et aux métadonnées `canonical` / Open Graph.

## 3. Image de partage social

Aucune image Open Graph n'est configurée tant qu'une image officielle MI-RAP-D n'a pas été fournie et validée. Ne pas remplacer cette absence par un logo ou visuel non approuvé.

## Paramètres à finaliser avant publication

- [x] Numéro WhatsApp de démonstration fourni et configuré ; vérifier le lien sur un appareil réel.
- [ ] Confirmer le domaine de production et renseigner `siteUrl` ; cela débloquera le partage de la page et l'URL canonique.
- [ ] Valider une image Open Graph officielle, si souhaitée.
- [ ] Tester les liens sur mobile et ordinateur après déploiement.
