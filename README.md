# Hlou Lawahedh · Pâtisserie fine

Boutique responsive en français pour préparer des demandes de commande et de devis sur WhatsApp à Béni Khalled.

## Démarrage

Node.js 22 ou supérieur suffit. Le site utilise des modules JavaScript natifs, sans dépendance à installer.

- `npm start` démarre le serveur de développement à l’adresse http://127.0.0.1:4173.
- `npm test` vérifie les filtres, les coffrets, le panier, les dates et les demandes WhatsApp.
- En production, publier le contenu de `dist/` sur un hébergement statique avec HTTPS. Aucun build requis.

## Parcours

- La vitrine animée présente quatre créations. Un appui sur la photo en détail permet de zoomer et de parcourir l’image au doigt. Les transitions respectent les préférences de réduction des animations. La boutique propose huit fiches, une recherche sans distinction d’accents et des filtres par catégorie.
- Un panier accepte plusieurs lignes et un coffret personnalisé modifiable. Seules les pâtisseries individuelles entrent dans le coffret. Le client choisit les pièces ou complète automatiquement les emplacements libres. Il peut souhaiter un ruban champagne, rose ou prune, sous réserve de disponibilité. Un second appui sur la couleur annule cette préférence.
- La demande événementielle est indépendante du panier. Elle précise notamment l’occasion, le nombre de personnes, le budget, le lieu et la date.
- Le client choisit un retrait ou demande une livraison, vérifie son texte et ouvre WhatsApp. Il doit appuyer sur Envoyer. La pâtisserie confirme ensuite les prix, les disponibilités et les modalités.
- Le navigateur stocke seulement les quantités, la composition du coffret et la préférence de ruban dans localStorage. Les formulaires restent en mémoire pendant la visite. Le lien WhatsApp contient les renseignements saisis et les transmet à WhatsApp quand le client l’ouvre. Aucun paiement, enregistrement de commande en base de données ou envoi automatique.

## Configuration et vérifications avant lancement commercial

1. Valider auprès de la maison les noms, compositions, allergènes, unités et formats proposés dans `dist/catalog.js`. Les coffrets de 6, 12 et 24 pièces sont proposés sur demande. Les visuels et la signature sont des illustrations générées à partir des références fournies.
2. Vérifier le destinataire et les liens publics dans `dist/order.js` et `dist/index.html`. Le numéro configuré est le +216 22 634 998. Le lien de carte ouvre une recherche Google Maps.
3. Remplacer si nécessaire les illustrations dans `dist/assets/`. Chaque fichier de collection contient quatre images carrées disposées sur deux lignes. Conserver l’ordre des identifiants pour la compatibilité du panier local.

Les licences des polices DM Sans, Cormorant Garamond et DejaVu Sans sont fournies avec les fichiers de polices.
