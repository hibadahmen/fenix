# Schéma de données — Fenix Boutique

> Contrat de données officiel du projet Fenix Tunisie (e-commerce).
> Sert de **source de vérité** pour générer les tables Supabase / le schéma Prisma.
> Complète [cahierCharge.md](cahierCharge.md) (le « quoi ») et [charteAgents.md](charteAgents.md) (le « comment »).

**Statut :** v1 — validé pour implémentation
**Cible technique :** PostgreSQL (Supabase) ou Prisma. i18n **FR / AR / EN**. Paiement branché plus tard (panier d'abord).

---

## 0. Conventions transverses (à respecter par tous les agents)

- **Champs multilingues** (`name`, `description`, `customization_guide`…) : stockés en **JSON `{ fr, ar, en }`** (ou colonnes dédiées `name_fr/name_ar/name_en`). Choix recommandé : **JSONB** pour rester flexible.
- **Clés primaires** : `id` en **UUID** (`gen_random_uuid()`), jamais d'auto-incrément exposé.
- **Horodatage** : `created_at` + `updated_at` (timestamptz) sur toutes les tables.
- **Argent** : stocké en **entier (millimes)** ou `numeric(10,2)` — JAMAIS en `float`. Devise : **TND (DT)**.
- **Snapshots** : les commandes **figent** les données (prix, variante, remise) → l'historique reste intact même si le catalogue change. ⚠️ Règle d'or anti-destruction (cf. charte §0.1).
- **Slugs** : uniques, indexés, en minuscules.
- **Soft delete** : préférer `is_active = false` à la suppression physique (préserve l'historique).
- **Sécurité** : Row Level Security (RLS) Supabase activée ; un `customer` ne voit que ses propres `Order`/`Address`.

---

## 1. `Category` — Catégories hiérarchiques

```
Category
├── id                UUID  (PK)
├── name              JSON  { fr, ar, en }
├── slug              string (unique, indexé)
├── parent_id         UUID  (FK → Category.id, NULL = racine)
├── image             string (URL)
├── is_active         bool   (défaut true)
├── created_at        timestamptz
└── updated_at        timestamptz
```

- `parent_id NULL` = catégorie **racine** ; sinon **sous-catégorie**.
- Exemple : Cadeaux (`parent_id: null`) → Carnets (`parent_id: cadeaux.id`).
- **Un seul niveau de récursion** suffit pour ce business (pas d'arbre profond).
- **Index** : `slug`, `parent_id`.

---

## 2. `Product` — Fiche catalogue

```
Product
├── id                    UUID  (PK)
├── name                  JSON  { fr, ar, en }
├── description           JSON  { fr, ar, en }
├── slug                  string (unique, indexé)
├── category_id           UUID  (FK → Category.id)
├── images                string[]  (liste d'URLs)
├── is_customizable       bool   ← clé du business
├── customization_guide   JSON  { fr, ar, en }  (affiché si is_customizable)
├── is_active             bool
├── created_at            timestamptz
└── updated_at            timestamptz
```

- `is_customizable` pilote l'affichage du formulaire de personnalisation côté boutique.
- `customization_guide` : texte explicatif montré au client (ex. « envoyez votre logo en PNG »).
- **Index** : `slug`, `category_id`, `is_active`.

---

## 3. `ProductVariant` — Unité vendable (SKU)

```
ProductVariant
├── id                  UUID  (PK)
├── product_id          UUID  (FK → Product.id)
├── sku                 string (unique)
├── price               int/numeric  (TND)
├── compare_at_price    int/numeric  (prix barré soldes, nullable)
├── stock_quantity      int   (NULL = sur commande pure, pas de gestion de stock)
├── attributes          JSON  { "taille": "A5", "couleur": "bleu" }
├── is_active           bool
├── created_at          timestamptz
└── updated_at          timestamptz
```

- Un `Product` a 1..N `ProductVariant`. C'est la variante qu'on ajoute au panier.
- `stock_quantity NULL` = produit fabriqué à la commande (pas de décrément de stock).
- `attributes` (JSONB) = combinaison libre d'options → flexible sans changer le schéma.
- **Index** : `product_id`, `sku`.

---

## 4. `Order` + `OrderItem` — La commande (cœur métier)

> C'est ici que la **personnalisation** entre en jeu — la décision la plus importante du schéma.

```
Order
├── id                  UUID  (PK)
├── user_id             UUID  (FK → User.id)
├── status              enum  ← pending | confirmed | in_production | shipped | delivered | cancelled
├── shipping_address    JSON  (snapshot de l'adresse au moment de la commande)
├── subtotal            int/numeric
├── discount_amount     int/numeric  (snapshot — voir règle d'or §5)
├── total_amount        int/numeric
├── discount_code_id    UUID  (FK → Discount.id, nullable)
├── created_at          timestamptz
└── updated_at          timestamptz
```

```
OrderItem
├── id                    UUID  (PK)
├── order_id              UUID  (FK → Order.id)
├── variant_id            UUID  (FK → ProductVariant.id)
├── quantity              int
├── unit_price            int/numeric  (snapshot prix au moment de l'achat)
├── variant_snapshot      JSON  (snapshot nom + attributs de la variante)
└── customization_data    JSON  { "texte": "Nour", "photo_url": "...", "notes": "..." }
```

- 💡 **`customization_data` est le champ clé.** Il stocke tout ce que le client fournit pour sa commande personnalisée. Côté admin, on voit exactement quoi fabriquer pour chaque item.
- **Snapshots obligatoires** (`shipping_address`, `unit_price`, `variant_snapshot`, `discount_amount`) : la commande reste lisible même si produit/prix/adresse changent ensuite.
- **`status`** : machine à états (voir §9).
- **Index** : `user_id`, `status`, `created_at`.

---

## 5. `Discount` — Codes promo

```
Discount
├── id                UUID  (PK)
├── code              string (unique, ex. "FENIX20")
├── type              enum  ← percentage | fixed_amount
├── value             int/numeric  (20 = 20% ou 5 = 5 DT)
├── min_order_amount  int/numeric  (montant minimum pour activer)
├── max_uses          int   (NULL = illimité)
├── used_count        int   (défaut 0)
├── expires_at        timestamptz (nullable)
├── is_active         bool
├── created_at        timestamptz
└── updated_at        timestamptz
```

> ⚠️ **Règle d'or :** à la validation d'une commande, on **copie** le `discount_amount` calculé dans `Order`. Si le code promo est supprimé/modifié plus tard, **l'historique reste intact**. (Cohérent avec charte §0.1 — ne jamais casser l'existant.)

- **Index** : `code`, `is_active`.

---

## 6. `User` + `Address`

```
User
├── id            UUID  (PK)
├── email         string (unique)
├── full_name     string
├── phone         string
├── role          enum  ← customer | admin
├── created_at    timestamptz
└── updated_at    timestamptz
```

```
Address
├── id              UUID  (PK)
├── user_id         UUID  (FK → User.id)
├── label           string ("Maison", "Bureau")
├── full_address    string
├── city            string
├── wilaya          string (région/gouvernorat)
├── is_default      bool
├── country         string (défaut "Tunisie")
├── created_at      timestamptz
└── updated_at      timestamptz
```

- Auth via Supabase Auth / NextAuth ; `User.id` aligné sur l'`id` du fournisseur d'auth.
- `role` pilote l'accès admin (back-office).
- **Index** : `email`, `user_id`.

---

## 7. `Delivery` — Livraison

```
Delivery
├── id                UUID  (PK)
├── order_id          UUID  (FK → Order.id, 1:1)
├── status            enum  ← preparing | dispatched | in_transit | delivered
├── carrier           string (transporteur)
├── tracking_number   string (nullable)
├── estimated_date    date   (nullable)
├── notes             string (usage interne admin)
├── created_at        timestamptz
└── updated_at        timestamptz
```

- **Index** : `order_id`.

---

## 8. Suivi client — décision produit

**Pas de tracking temps réel** (complexe et inutile à ce stade). À la place :

- Page **« Mes commandes »** avec statut lisible : *« En cours de fabrication »*, *« Expédiée »*, *« Livrée »*.
- À chaque changement de statut côté admin → **email automatique** au client.
- Si numéro de tracking transporteur dispo → affiché en texte + lien vers le site du transporteur.

> 80 % de la satisfaction client pour 20 % de la complexité.

---

## 9. Machines à états (enums)

**`Order.status`** :
```
pending → confirmed → in_production → shipped → delivered
   └──────────────── cancelled (depuis tout état non livré)
```

**`Delivery.status`** :
```
preparing → dispatched → in_transit → delivered
```

> À implémenter comme `enum` Postgres (ou type union TypeScript côté app). Transitions validées côté logique métier, pas en libre écriture.

---

## 10. Carte des relations

```
Category (hiérarchique, self-FK parent_id)
    └── Product (is_customizable)
          └── ProductVariant
                    └── OrderItem
                          ├── customization_data   ← la magie
                          └── Order
                                ├── User → Address
                                ├── Discount
                                └── Delivery
```

| Relation | Cardinalité |
|---|---|
| Category → Category (parent) | 1 → N (auto-référence, 1 niveau) |
| Category → Product | 1 → N |
| Product → ProductVariant | 1 → N |
| ProductVariant → OrderItem | 1 → N |
| Order → OrderItem | 1 → N |
| User → Order | 1 → N |
| User → Address | 1 → N |
| Discount → Order | 1 → N |
| Order → Delivery | 1 → 1 |

---

## 11. Analyse & garde-fous (revue d'architecte)

**Points forts du schéma**
- Snapshots systématiques (prix, variante, remise, adresse) → historique inaltérable.
- `customization_data` en JSON → couvre tous les cas de personnalisation sans migration.
- Hiérarchie de catégories volontairement plate (1 niveau) → simple et suffisante.
- Soft delete (`is_active`) → respecte la règle anti-destruction de la charte.

**Recommandations d'implémentation**
- **JSONB** pour les champs i18n et `attributes`/`customization_data` (requêtable + flexible).
- **RLS Supabase** : `customer` restreint à ses `Order`/`Address`/`OrderItem` ; `admin` accès complet.
- **Contraintes** : FK avec `ON DELETE RESTRICT` sur les données historiques (Order/OrderItem) pour ne jamais perdre une commande ; `ON DELETE CASCADE` uniquement sur les sous-objets non historiques (ex. variantes d'un produit non commandé).
- **Validation argent** : type `numeric(10,2)` ou entier en millimes, contrainte `>= 0`.
- **Index** déjà listés par table — ajouter index composite `Order(user_id, created_at)` pour la page « Mes commandes ».
- **`updated_at`** : trigger Postgres `set updated_at = now()` sur UPDATE.

**Évolutions futures possibles (couches additives, sans casser)**
- Table `Payment` (quand le paiement sera branché) reliée à `Order`.
- Table `Review` reliée à `Product` + `User` (avis clients déjà prévus dans le cahier des charges).
- Table `Wishlist` / `Cart` persistant si besoin (sinon panier en état client).

---

## 12. Prochaine étape
Donner ce fichier à l'agent d'implémentation pour générer :
1. le **schéma Prisma** (`schema.prisma`) **ou** les **migrations SQL Supabase**,
2. les **types TypeScript** dérivés (`src/types/`),
3. les **policies RLS**.

> Ce fichier est le **contrat**. Toute évolution du modèle passe d'abord par une mise à jour ici.
