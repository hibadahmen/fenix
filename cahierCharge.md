# Cahier des charges — Fenix Tunisie

> Site vitrine & e-commerce **ultra premium** et **modulaire** pour la marque Fenix Tunisie
> (cadeaux personnalisés, pins, mugs/gourdes, produits solidaires Palestine).

**Statut :** v1 — à valider
**Objectif clé :** une base où chaque page, chaque bloc et chaque fonctionnalité est une **brique réutilisable**. On doit pouvoir **dupliquer une page**, **ajouter une nouvelle couche de fonctionnalité** ou **rebrander** sans rien casser.

---

## 1. Analyse de l'existant

### 1.1 Ce qui existe aujourd'hui
- **Stack :** HTML statique + Bootstrap 5.3 (CDN), CSS écrit en `<style>` inline dans chaque page.
- **6 pages :**
  | Fichier | Rôle |
  |---|---|
  | `page0.html` | Connexion (« We Stand With Palestine ») |
  | `page1.html` | Accueil / Home |
  | `page2.html` | Cadeaux personnalisés (gifts) |
  | `page3.html` | Pins personnalisés |
  | `page4.html` | Produits Palestine |
  | `page5.html` | Avis clients |
- **Langues :** interface FR + contenus en Arabe (RTL).
- **Commandes :** redirection vers Facebook (`facebook.com/fenixpal`), pas de panier réel.
- **Médias :** nombreuses images aux noms cryptiques (`447523367_...n.jpg`), logos, icônes réseaux.
- **Identité visuelle détectée :** rouge `#890509` / `#680307`, vert `#016515`, encre `#161616`, or `#ffcc00`, papier `#ffffff`.

### 1.2 Problèmes qui empêchent la modularité (à corriger)
- ❌ CSS dupliqué et inline dans chaque page → toute évolution doit être copiée 6 fois.
- ❌ Navbar / footer réécrits différemment sur chaque page (incohérences).
- ❌ Noms de classes aléatoires (`btnnn`, `aaa`, `roo`) → impossible à maintenir.
- ❌ Aucune source de vérité pour les couleurs, typo, espacements (design tokens).
- ❌ Pas de séparation contenu / structure / style.
- ❌ Médias non optimisés ni nommés logiquement.

---

## 2. Objectifs & principes directeurs

### 2.1 Objectifs
1. **Premium :** rendu haut de gamme (typographie soignée, animations subtiles, micro-interactions, cohérence pixel-perfect, responsive impeccable).
2. **Modulaire :** architecture en briques indépendantes et composables.
3. **Réutilisable / Scalable :** dupliquer une page ou ajouter une fonctionnalité = quelques minutes, zéro régression.
4. **Évolutif :** prêt à passer de la vitrine au vrai e-commerce (panier, paiement) sans refonte.

### 2.2 Principes de conception (non négociables)
- **Single Source of Truth :** une seule définition par couleur, espacement, typo, ombre, rayon (design tokens).
- **DRY (Don't Repeat Yourself) :** header, footer, cartes, boutons = composants uniques inclus partout.
- **Atomic Design :** atomes → molécules → organismes → templates → pages.
- **Découplage contenu / présentation :** le contenu (produits, avis, textes) vit dans des **données** (JSON/Markdown/CMS), pas dans le HTML en dur.
- **Convention de nommage stricte :** BEM ou utilitaires, jamais de classes « inventées ».
- **Mobile-first** puis montée en charge vers desktop.
- **Accessibilité & i18n by design** (FR / Arabe RTL).

---

## 3. Architecture technique

### 3.1 Choix du socle technique — ✅ DÉCIDÉ : Option B (E-commerce complet)

**Socle retenu : Next.js (App Router) + TypeScript + Tailwind CSS.**

| Couche | Technologie retenue |
|---|---|
| Framework | **Next.js 14+ (App Router, React Server Components)** |
| Langage | **TypeScript** (strict) |
| Styles | **Tailwind CSS** + design tokens (CSS variables / config Tailwind) |
| Composants UI | Bibliothèque interne (Atomic Design) + **shadcn/ui** comme base accessible |
| Contenu / CMS | **CMS headless** (Sanity recommandé, ou Strapi) — à confirmer |
| Données | TypeScript + couche d'accès (au début : fichiers/Mock, puis CMS/DB) |
| Panier | État client (Zustand/Context) + persistance |
| Paiement | **Stripe** (international) et/ou **Konnect / Flouci** (Tunisie) — à confirmer |
| i18n | **next-intl** (ou next-i18next) — FR + Arabe RTL |
| Auth | NextAuth/Auth.js (Phase 2-3) |
| Tests | Vitest/Jest + Testing Library + Playwright (e2e) |
| Qualité | ESLint + Prettier + Stylelint + Husky (hooks) |
| Hébergement | **Vercel** (natif Next.js) — à confirmer |

> Justification : Next.js couvre la vitrine premium ET l'e-commerce réel (panier, paiement, back-office) sans refonte, avec un excellent SEO (SSR/SSG), des composants réutilisables et un support i18n/RTL solide.

*(Option A — site statique Astro/Vite — écartée car un e-commerce réel est visé.)*

### 3.2 Arborescence cible du projet (Next.js App Router)
```
fenix/
├─ public/                      # médias optimisés, favicons, fonts locales
│  └─ media/products/...
├─ src/
│  ├─ app/                      # App Router (routes = assemblage de sections)
│  │  ├─ [locale]/              # i18n : fr / ar (RTL)
│  │  │  ├─ layout.tsx          # layout racine (Navbar + Footer)
│  │  │  ├─ page.tsx            # Accueil
│  │  │  ├─ gifts/page.tsx
│  │  │  ├─ pins/page.tsx
│  │  │  ├─ palestine/page.tsx
│  │  │  ├─ reviews/page.tsx
│  │  │  ├─ cart/page.tsx       # panier
│  │  │  └─ login/page.tsx
│  │  ├─ api/                   # routes API (commande, paiement, avis...)
│  │  └─ globals.css            # import tokens + base Tailwind
│  ├─ styles/
│  │  ├─ tokens.css             # SOURCE UNIQUE : couleurs, typo, espacements
│  │  └─ base.css               # reset + styles globaux
│  ├─ components/
│  │  ├─ ui/                    # atomes (Button, Badge, Input...) + shadcn/ui
│  │  ├─ Navbar/
│  │  ├─ Footer/
│  │  ├─ ProductCard/
│  │  ├─ Carousel/
│  │  ├─ ReviewCard/
│  │  └─ SectionHeader/
│  ├─ sections/                 # organismes assemblés (Hero, Gallery, CTA...)
│  ├─ lib/                      # utils, accès données, client CMS, panier
│  ├─ store/                    # état global (panier — Zustand)
│  ├─ data/                     # CONTENU découplé (avant CMS)
│  │  ├─ products.ts            # typé (avant migration CMS)
│  │  ├─ reviews.ts
│  │  ├─ navigation.ts
│  │  └─ site.ts                # nom, contacts, réseaux, langues
│  ├─ types/                    # types TypeScript partagés
│  └─ i18n/
│     ├─ fr.json
│     └─ ar.json
├─ tailwind.config.ts           # tokens → thème Tailwind
├─ tsconfig.json
├─ cahierCharge.md
├─ charteAgents.md
└─ README.md
```

### 3.3 Règle d'or de la modularité
> Une **page** ne contient **aucun style ni aucun contenu en dur** : elle se contente d'**assembler des sections**, qui assemblent des **composants**, qui consomment des **tokens** et des **données**.
> Conséquence : dupliquer une page = copier un fichier de 20 lignes. Ajouter une fonctionnalité = ajouter un composant, sans toucher aux autres.

---

## 4. Système de design (Design System)

### 4.1 Design tokens (source unique de vérité)
À centraliser dans `tokens.css` (CSS variables) :

```css
:root {
  /* Couleurs marque */
  --fenix-red:        #890509;
  --fenix-red-dark:   #680307;
  --fenix-green:      #016515;
  --fenix-gold:       #ffcc00;
  --fenix-ink:        #161616;
  --fenix-paper:      #ffffff;
  --fenix-muted:      #f5f1ed;

  /* Sémantique (premium = on ne réutilise jamais une couleur brute directement) */
  --color-primary:    var(--fenix-red);
  --color-accent:     var(--fenix-gold);
  --color-success:    var(--fenix-green);
  --color-bg:         var(--fenix-paper);
  --color-text:       var(--fenix-ink);

  /* Typographie */
  --font-display:     "Georgia", "Times New Roman", serif;
  --font-body:        "Inter", system-ui, sans-serif;
  --font-arabic:      "Tajawal", "Cairo", sans-serif; /* RTL premium */

  /* Échelle d'espacement (4px base) */
  --space-1: .25rem; --space-2: .5rem; --space-3: 1rem;
  --space-4: 1.5rem; --space-5: 2rem;  --space-6: 3rem;

  /* Rayons, ombres, transitions */
  --radius-sm: 8px; --radius-md: 14px; --radius-pill: 999px;
  --shadow-md: 0 12px 30px rgba(0,0,0,.16);
  --shadow-lg: 0 24px 70px rgba(0,0,0,.28);
  --ease: .25s ease;
}
```
> **Mode sombre** prévu via un second set de variables (`[data-theme="dark"]`) — couche additive, ne casse rien.

### 4.2 Échelle typographique
- Titres display (serif) avec `clamp()` pour un responsive fluide.
- Corps de texte (sans-serif) lisible (1.6–1.8 line-height).
- Police arabe dédiée pour les contenus RTL.

### 4.3 Composants UI premium attendus
- Boutons (primaire, secondaire, fantôme, état hover/focus/disabled).
- Cartes produit (image, titre, description, CTA, badge promo).
- Carrousels accessibles.
- Badges « Solidarité Palestine », « Nouveau », « Best-seller ».
- Micro-interactions : hover élévation, fondu au scroll (reveal on scroll), transitions douces.
- États de chargement (skeletons) pour le futur e-commerce.

---

## 5. Composants & sections (catalogue de briques)

### 5.1 Composants globaux (présents partout, définis une seule fois)
- **Navbar** : logo, liens (Accueil, Cadeaux, Pins, Palestine, Avis, Connexion), sélecteur de langue FR/AR, bouton panier (futur), responsive burger.
- **Footer** : logo, mini-description, liens, réseaux sociaux (Facebook, Instagram, e-mail), mentions, drapeau Palestine.
- **Bouton « Commander »** : configurable (Facebook / WhatsApp / formulaire / panier) via une seule prop.

### 5.2 Sections réutilisables (organismes)
- **Hero** (slogan, logo, image de fond, CTA) — paramétrable par page.
- **Galerie produits** (grille de `ProductCard` alimentée par `products.json`).
- **Carousel produit**.
- **Bloc « À propos / valeurs »**.
- **Section avis clients** (grille de `ReviewCard` + note moyenne).
- **CTA solidarité Palestine**.
- **Bandeau réseaux sociaux**.

### 5.3 Pages (assemblages)
| Page | Sections assemblées |
|---|---|
| Accueil | Hero + Galerie/aperçu catégories + Avis + CTA |
| Cadeaux | Hero catégorie + Galerie produits + CTA |
| Pins | Hero catégorie + Galerie produits + CTA |
| Palestine | Hero solidaire + Galerie produits + CTA |
| Avis | Section avis (liste complète) + formulaire d'avis |
| Connexion | Hero marque + formulaire auth |

> Chaque catégorie de produits partage **le même template** : ajouter une nouvelle catégorie = créer un fichier de données + une page d'assemblage. Aucune duplication de code.

---

## 6. Données & contenu (découplage)

- **`products.json`** : `{ id, nom_fr, nom_ar, description_fr, description_ar, categorie, images[], prix?, badge?, lien_commande }`.
- **`reviews.json`** : `{ auteur, note, texte, date, avatar? }`.
- **`navigation.json`** : structure du menu (ajouter un lien = 1 ligne).
- **`site.json`** : nom de marque, contacts, réseaux, langues actives, canaux de commande.
- **i18n** : `fr.json` / `ar.json` / `en.json` pour tous les libellés d'interface.

> Avantage modularité : un non-développeur peut **ajouter un produit, un avis ou une page** en éditant un fichier de données, sans toucher au code.

---

## 7. Internationalisation & RTL
- Support **FR (LTR)**, **Arabe (RTL)** et **Anglais (LTR)** dès le départ.
- Bascule de `dir="rtl"` + police arabe automatique selon la langue.
- Tous les textes via la couche i18n (zéro texte en dur dans les composants).
- Layout **miroir** automatique en RTL (marges, alignements, carrousels).
- Routage localisé : `/[locale]/...` (`fr` par défaut, `ar`, `en`).

---

## 8. Fonctionnalités

### 8.1 Phase 1 — Vitrine premium (MVP)
- Toutes les pages ci-dessus, responsive et premium.
- Catalogue produits dynamique (depuis `products.json`).
- Avis clients + note moyenne.
- Commande via Facebook / WhatsApp (bouton configurable).
- Multi-langue FR/AR.
- SEO de base + Open Graph (partage réseaux soigné).

### 8.2 Phase 2 — Couches additives (sans rien casser)
- Filtres / recherche produits.
- Page détail produit.
- Formulaire d'avis avec modération.
- Newsletter.
- Authentification réelle (page Connexion fonctionnelle).

### 8.3 Phase 3 — E-commerce (optionnelle)
- Panier + commande en ligne.
- Paiement (Stripe / Konnect / Flouci — Tunisie).
- Espace client & historique.
- Back-office / CMS headless.

> Chaque phase est une **couche indépendante** : on l'ajoute sans modifier les couches précédentes (principe ouvert/fermé).

---

## 9. Exigences non fonctionnelles

### 9.1 Performance (premium = rapide)
- Score Lighthouse cible ≥ 90 (Perf / Accessibilité / SEO / Best Practices).
- Images optimisées (WebP/AVIF, `loading="lazy"`, dimensions fixées), renommées logiquement.
- CSS/JS minifiés, pas de CSS mort, polices auto-hébergées.

### 9.2 Accessibilité (WCAG AA)
- Contrastes conformes, navigation clavier, focus visible.
- `alt` pertinents, ARIA sur carrousels et menus, structure de titres logique.

### 9.3 SEO
- Balises meta, titres uniques par page, données structurées (Product, Review, Organization), sitemap, Open Graph + Twitter Card.

### 9.4 Compatibilité & responsive
- Mobile-first ; breakpoints cohérents (sm/md/lg/xl).
- Test sur Chrome, Firefox, Safari, Edge + mobiles.

### 9.5 Qualité de code & maintenabilité
- Convention de nommage stricte (BEM ou utilitaires) — **fin des classes aléatoires**.
- Linting / formatage (Prettier, Stylelint, ESLint si JS).
- Composants documentés (mini-storybook ou README par composant).
- Versionnage Git propre (branches, commits clairs).

---

## 10. Charte des médias
- Dossier `public/media/` organisé par catégorie.
- Renommage logique : `gift-mug-01.webp`, `pin-palestine-02.webp`, etc.
- Formats modernes + variantes responsive (`srcset`).
- Logos et favicons normalisés.

---

## 11. Livrables
1. Projet structuré selon l'arborescence §3.2.
2. Design system (`tokens.css` + composants documentés).
3. 6 pages premium responsives + multi-langue.
4. Fichiers de données peuplés (produits, avis, navigation).
5. README d'utilisation (« comment ajouter une page / un produit / une couche »).
6. Build optimisé prêt à déployer.

---

## 12. Critères d'acceptation (Definition of Done)
- [ ] Dupliquer une page = copier un fichier d'assemblage court, sans CSS ni contenu en dur.
- [ ] Ajouter un produit/avis = éditer un fichier de données uniquement.
- [ ] Ajouter une nouvelle couche (filtre, panier…) ne casse aucune page existante.
- [ ] Une seule source pour couleurs/typo/espacements (changer la marque = éditer les tokens).
- [ ] Header/footer définis une seule fois, identiques partout.
- [ ] Lighthouse ≥ 90, accessibilité AA, FR/AR fonctionnels.
- [ ] Rendu « premium » validé sur mobile et desktop.

---

## 13. Décisions actées

| # | Sujet | Décision |
|---|---|---|
| 1 | **Socle technique** | ✅ **Option B** — Next.js (App Router) + TypeScript + Tailwind. |
| 2 | **Contenu / CMS** | ✅ Démarrer en **fichiers TypeScript typés**, migration vers CMS headless plus tard. |
| 3 | **Paiement** | ⏳ **Décidé plus tard** — construire le **panier d'abord**, brancher le paiement (Stripe / Konnect / Flouci) ensuite. |
| 4 | **Langues** | ✅ **FR + Arabe (RTL) + Anglais** dès le départ. |
| 5 | **Emplacement code** | ✅ Nouveau projet **à la racine** ; ancien HTML archivé dans **`legacy/`**. |
| 6 | **Hébergement** | ⏳ Vercel pressenti — à confirmer au déploiement. |

> **Prochaine étape (après validation du plan d'init) :** initialiser le projet Next.js, mettre en place les design tokens + i18n (fr/ar/en), créer les premiers composants (Navbar, Footer, ProductCard), puis migrer la première page.
