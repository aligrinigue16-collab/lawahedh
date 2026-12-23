# Hlou Lawahedh · Pâtisserie fine

Boutique responsive en français et en arabe pour préparer des demandes de commande et de devis sur WhatsApp à Béni Khalled.

## Démarrage

Node.js 22 ou supérieur suffit. Le site utilise des modules JavaScript natifs, sans dépendance à installer.

- `npm start` démarre le serveur de développement à l’adresse http://127.0.0.1:4173.
- `npm test` vérifie les filtres, les coffrets, le panier, les dates et les demandes WhatsApp.
- En production, publier le contenu de `dist/` sur un hébergement statique avec HTTPS. Aucun build requis.

## Parcours

- La vitrine animée présente quatre créations. Un appui sur la photo en détail permet de zoomer et de parcourir l’image au doigt. Les transitions respectent les préférences de réduction des animations. La boutique propose huit fiches, une recherche sans distinction d’accents et des filtres par catégorie.
- Un panier accepte plusieurs lignes et un coffret personnalisé modifiable. Seules les pâtisseries individuelles entrent dans le coffret. Le client choisit les pièces ou complète automatiquement les emplacements libres. Il peut souhaiter un ruban champagne, rose ou prune, sous réserve de disponibilité. Un second appui sur la couleur annule cette préférence.
- La demande événementielle est indépendante du panier. Elle précise notamment l’occasion, le nombre de personnes, le budget, la présentation, le thème, le lieu et la date.
- Le client choisit un retrait ou demande une livraison, vérifie son texte et ouvre WhatsApp. Il doit appuyer sur Envoyer. La pâtisserie confirme ensuite les prix, les disponibilités et les modalités.
- Le navigateur stocke les favoris, les quantités, la composition du coffret, le texte de la carte et le choix du ruban dans localStorage. Vider le panier retire les informations du coffret de cet appareil. Les formulaires restent en mémoire pendant la visite. Le lien WhatsApp contient les renseignements saisis et les transmet à WhatsApp quand le client l’ouvre. Aucun paiement, enregistrement de commande en base de données ou envoi automatique.

## Configuration et vérifications avant lancement commercial

1. Valider auprès de la maison les noms, compositions, allergènes, unités et formats proposés dans `dist/catalog.js`. Les coffrets de 6, 12 et 24 pièces sont proposés sur demande. Les visuels de produits du catalogue et la signature sont des illustrations générées à partir des références fournies.
2. Vérifier le destinataire et les liens publics dans `dist/order.js` et `dist/index.html`. Le numéro configuré est le +216 22 634 998. Le lien de carte ouvre une recherche Google Maps.
3. Remplacer si nécessaire les illustrations dans `dist/assets/`. Chaque fichier de collection contient quatre images carrées disposées sur deux lignes. Conserver l’ordre des identifiants pour la compatibilité du panier local.

Les licences des polices DM Sans, Cormorant Garamond et DejaVu Sans sont fournies avec les fichiers de polices.

## Version 6

- Le lien de langue ouvre la boutique en français ou en arabe avec `?lang=ar`. Les messages suivent la langue choisie. Les références commerciales restent en français.
- L’introduction ne joue qu’une fois par session. Un appui ou le clavier permet de la passer.
- Sur la baklawa, « Vue 3D » ouvre un modèle illustratif de quatre couches. Faites glisser pour le tourner ou utilisez les flèches au clavier. Le curseur sépare les couches. Un rendu CSS 3D prend le relais si WebGL est indisponible.
- Pour un coffret, touchez une pâtisserie ou glissez-la dans une case libre. Fermez la boîte en choisissant « Emballer mon coffret ». La carte facultative accepte jusqu’à 120 caractères. La pâtisserie reçoit les quantités par produit et les préférences de présentation. La position de chaque pièce est conservée dans la boutique uniquement.
- Les images de collection ont une grille de 2 × 2, `bonbons.webp` une grille de 3 × 2 et `layers.webp` une grille de 2 × 2 pour les textures. Confirmer le modèle, les rubans et le service de carte avec la maison avant lancement.

## Histoire

Le lien `#histoire` ouvre les trois chapitres en français ou en tunisien avec `?lang=ar#histoire`. Utiliser les numéros, les flèches du clavier ou un geste horizontal sur la photo. Les trois photos viennent des captures Instagram fournies. Le texte éditorial est distinct de la citation de Madame Lawahedh.

Les commentaires de `#instagram` sont des transcriptions statiques. Chaque identifiant renvoie au profil de la personne. Pour les mettre à jour, modifier les citations et liens dans `dist/index.html`.
