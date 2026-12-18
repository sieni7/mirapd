# QR code MI-RAP-D — consignes de diffusion

## Fichier
`assets/images/qr-mirapd.svg`

## Destination encodée
`https://mirapd.netlify.app`

Le SVG contient un code QR noir bleu nuit sur fond blanc, avec une zone de silence intégrée (quatre modules). Il utilise une correction d'erreur de niveau M. Le code a été généré directement à partir de l'URL ci-dessus.

## Utilisation
- Conserver le fond blanc et la zone de silence autour du code.
- Ne pas étirer le SVG de façon non proportionnelle.
- Pour une bâche PVC, conserver un contraste élevé et éviter les textures, transparences ou effets décoratifs derrière le code.
- Prévoir une taille suffisante selon la distance de scan et la qualité d'impression.
- Ne pas imprimer en production avant un test de scan sur le fichier final imprimé, avec plusieurs téléphones et à la distance d'usage prévue.

## État de validation
- [x] URL de destination vérifiée dans les données de génération.
- [x] SVG vectoriel et zone de silence intégrée.
- [x] Décodage indépendant du SVG exporté : URL décodée exactement comme attendu avec un lecteur QR.
- [ ] Test de scan sur appareil physique.
- [ ] Épreuve d'impression sur le support final.

La génération du QR code ne constitue pas une validation de disponibilité de la page en production ni une autorisation de déploiement.
