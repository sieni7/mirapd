# QR code MIRAPD — consignes de diffusion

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
- [ ] Décodage indépendant du SVG exporté : non reproduit dans le présent cycle de vérification ; à confirmer par l'auditeur.
- [x] Test de scan sur appareil physique : recette utilisateur rapportée le 18/12/2026, le QR imprimé sur A4 a été scanné avec un téléphone et a ouvert le site MIRAPD.
- [x] Épreuve d'impression A4 : recette utilisateur rapportée comme satisfaisante le 18/12/2026.
- [ ] Essai multi-appareils / multi-navigateurs et sur le support final de diffusion (bâche ou autre) : non réalisé.

La génération du QR code ne constitue pas une validation de disponibilité de la page en production ni une autorisation de déploiement.
