# Dashboard administrateur e-commerce

## Structure des pages

- `/{locale}/admin` : dashboard principal avec navigation laterale, header, notifications, profil administrateur et mode clair/sombre.
- Sections internes : dashboard, produits, commandes, stock, clients, categories et marques, paiements, promotions, avis, rapports, administrateurs, parametres.
- API REST : `/api/admin/{resource}` et `/api/admin/{resource}/{id}`.

## Architecture des dossiers

- `src/app/[locale]/admin/page.tsx` : entree de la page admin.
- `src/components/admin/AdminDashboard.tsx` : interface interactive complete.
- `src/data/admin.ts` : donnees de demonstration, roles et permissions.
- `src/types/admin.ts` : modeles TypeScript du domaine e-commerce.
- `src/lib/admin-store.ts` : store memoire pour les routes API.
- `src/app/api/admin/[resource]/route.ts` : `GET` liste et `POST` creation.
- `src/app/api/admin/[resource]/[id]/route.ts` : `PATCH` modification et `DELETE` suppression.

## Routes API CRUD

- `GET /api/admin/products?q=&status=` : liste, recherche et filtre.
- `POST /api/admin/products` : creation produit.
- `PATCH /api/admin/products/{id}` : modification produit.
- `DELETE /api/admin/products/{id}` : suppression produit.
- Meme contrat pour `orders`, `stock`, `customers`, `categories`, `brands`, `payments`, `promotions`, `reviews`, `admins`.

## Permissions

- `super_admin` : acces total.
- `product_manager` : dashboard, produits, stock, catalogue, promotions, rapports.
- `order_manager` : dashboard, commandes, stock, paiements, rapports.
- `support_agent` : dashboard, clients, commandes, avis.

## Securite et donnees

Le store actuel est volontairement en memoire pour livrer une interface executable sans dependance externe. Pour la production :

- proteger `/admin` avec session serveur et 2FA ;
- verifier chaque route API avec RBAC ;
- valider les payloads avec un schema serveur ;
- journaliser les operations sensibles ;
- stocker les images via un service objet ;
- generer les factures PDF cote serveur ;
- envoyer les notifications via file d'attente.
