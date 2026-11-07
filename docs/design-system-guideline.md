# Phone-Ecommerce — Design System & UI Guideline

> **Purpose:** This is the single source of truth for the look, motion, and components of the
> **Phone-Ecommerce** storefront (Vite + React + TypeScript + Tailwind CSS v4 + shadcn/ui + Lucide icons).
> When generating or editing UI for this project, **match this document exactly** so output stays consistent.
>
> Stack facts: React 18 + React Router (BrowserRouter), TanStack Query for data,
> Supabase for backend, `class-variance-authority` (cva) for variants, `tailwind-merge` via `cn()`,
> `lucide-react` icons, `@radix-ui` primitives.

---

## 1. Theme System (colors)

Theming lives entirely in **`src/index.css`** as CSS variables and is driven by **`src/contexts/ThemeContext.tsx`**.
There are **8 themes**: `light`, `dark`, `ocean`, `sunset`, `forest`, `purple`, `rose`, `cyberpunk`.

### 1.1 How themes are applied

- The theme class is set on `<html>` (`document.documentElement`). `ThemeContext` strips all theme classes then adds only the active one.
- `light` / `dark` set the class `light` / `dark` directly; the other six set `theme-ocean`, `theme-sunset`, `theme-forest`, `theme-purple`, `theme-rose`, `theme-cyberpunk`.
- The choice persists in `localStorage` under **`app-theme`**. Default = `light`.
- **Usage rule:** components must use the **semantic utility classes** (`bg-background`, `text-foreground`, `bg-card`, `text-muted-foreground`, `bg-primary`, `bg-accent`, `border-border`, `text-success`, `text-warning`, `text-destructive`, `text-offer`, …) — **never hard-code hex colors or Tailwind color palette classes** (e.g. `bg-white`, `text-gray-900`). This is what makes every theme work automatically.

### 1.2 Semantic token → Tailwind utility map

| CSS var | Utility example | Meaning |
|---|---|---|
| `--background` / `--foreground` | `bg-background`, `text-foreground` | Page background / base text |
| `--card` / `--card-foreground` | `bg-card`, `text-card-foreground` | Cards, panels, popovers |
| `--popover` | `bg-popover` | Dropdowns / menus |
| `--primary` / `--primary-foreground` | `bg-primary`, `text-primary-foreground` | Primary buttons, active nav, headlines emphasis |
| `--secondary` / `--secondary-foreground` | `bg-secondary`, `text-secondary-foreground` | Secondary surfaces, hover fills |
| `--muted` / `--muted-foreground` | `bg-muted`, `text-muted-foreground` | Placeholder, secondary text, skeleton |
| `--accent` / `--accent-foreground` | `bg-accent`, `text-accent-foreground` | Hover state on ghost/outline items |
| `--destructive` / `--destructive-foreground` | `bg-destructive`, `text-destructive-foreground` | Errors, destructive actions, "Out of Stock" |
| `--success` / `--success-foreground` | `bg-success`, `text-success` (soft: `bg-success/10`) | "In Stock" / confirmed states |
| `--warning` / `--warning-foreground` | `bg-warning`, `text-warning` (soft: `bg-warning/10`) | "Low Stock" / caution |
| `--offer` / `--offer-foreground` | `bg-offer`, `text-offer` | Deal/discount badges |
| `--border` | `border-border` | Borders, dividers |
| `--input` | `border-input`, `bg-input` | Input/field borders |
| `--ring` | `ring-ring` | Focus rings |
| `--radius` | `rounded-2xl` etc. | `0.75rem` base, but cards use `rounded-2xl` (1rem) |

### 1.3 Theme-by-theme values (summary)

| Token | Light | Dark | Ocean | Sunset | Forest | Purple | Rose | Cyberpunk |
|---|---|---|---|---|---|---|---|---|
| background | 0 0% 100% | 0 0% 6% | 200 25% 97% | 20 30% 97% | 140 25% 97% | 270 25% 97% | 350 30% 97% | 280 8% 8% |
| foreground | 0 0% 8% | 0 0% 96% | 200 50% 10% | 20 50% 10% | 140 50% 10% | 270 50% 10% | 350 50% 10% | 280 5% 96% |
| primary | 0 0% 8% | 0 0% 96% | 200 95% 45% | 340 85% 60% | 145 63% 42% | 270 70% 55% | 340 75% 65% | 315 100% 60% |
| accent | 0 0% 96% | 0 0% 14% | 180 60% 50% | 25 95% 55% | 160 50% 45% | 290 60% 60% | 25 70% 70% | 45 100% 60% |
| muted-foreground | 0 0% 45% | 0 0% 60% | 200 30% 45% | 20 30% 45% | 140 30% 45% | 270 30% 45% | 350 30% 45% | 280 5% 65% |
| border | 0 0% 90% | 0 0% 18% | 200 20% 85% | 20 20% 85% | 140 20% 85% | 270 20% 85% | 350 20% 85% | 280 10% 20% |

> **Note:** the six non-light/dark themes are single-color-scheme (they define only one set of tokens).
> `light`/`dark` pair as the two "mode" themes. Favorite brand accent = **indigo/violet** family (see Primary values).

### 1.4 Premium effects

| Token | Light | Dark |
|---|---|---|
| `--glass-bg` | `0 0% 100% / 0.8` | `0 0% 10% / 0.8` |
| `--shadow-soft` | `0 4px 30px rgba(0,0,0,.05)` | `0 4px 30px rgba(0,0,0,.3)` |
| `--shadow-medium` | `0 8px 40px rgba(0,0,0,.08)` | `0 8px 40px rgba(0,0,0,.4)` |
| `--shadow-large` | `0 20px 60px rgba(0,0,0,.1)` | `0 20px 60px rgba(0,0,0,.5)` |
| `--shadow-glow` | `0 0 60px rgba(0,0,0,.06)` | — |

Utility classes: `.shadow-soft`, `.shadow-medium`, `.shadow-large`, `.shadow-glow` (component layer).

- `.glass` → `bg-white/80 backdrop-blur-xl border border-white/20`
- `.glass-dark` → `bg-black/80 backdrop-blur-xl border border-white/10`
- `.text-gradient` → gradient text from `foreground` → `muted-foreground` (used for hero "Perfect Phone").
- `--gradient-hero` → `hsl(0 0% 98%) → hsl(0 0% 100%)`; `--gradient-card` → `145deg` white→98%; `--gradient-dark` → `8%→12%`.

---

## 2. Typography

- **Font:** Inter (Google Fonts, weights 300–800). Loaded via `@import` at the top of `index.css`.
- Body base: `font-sans antialiased`, with `font-feature-settings: "cv02","cv03","cv04","cv11"`.
- Scale (used via default Tailwind sizes):
  - Hero `h1`: `text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1]`
  - Section headings: `text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight`
  - Product name (card): `text-base sm:text-lg font-semibold`
  - Price (card): `text-lg sm:text-xl font-bold`; (detail): `text-3xl sm:text-4xl font-bold`
  - Labels/small: `text-sm` / `text-xs font-medium uppercase tracking-wider` (e.g. brand label)
  - Muted body: `text-sm md:text-base text-muted-foreground leading-relaxed`
- `scroll-behavior: smooth` on `html`.

---

## 3. Motion & Animation

All keyframes and animation utility classes are defined in `src/index.css`.
**Golden rules (PRD §7):** animate **only `transform` and `opacity`**; durations **150–400ms**; **ease-out**; respect `prefers-reduced-motion` (movement → simple fade); no animation blocks click/scroll.

### 3.1 Reusable animation classes

| Class | Effect | Duration |
|---|---|---|
| `animate-fade-in` | opacity 0→1 | 0.6s ease-out |
| `animate-fade-in-up` | fade + translateY(30px)→0 | 0.6s ease-out |
| `animate-fade-in-down` | fade + translateY(-30px)→0 | 0.6s ease-out |
| `animate-scale-in` | scale 0.95→1 + fade | 0.5s ease-out |
| `animate-slide-in-right` | translateX(30px)→0 + fade | 0.5s ease-out |
| `animate-slide-in-left` | translateX(-30px)→0 + fade | 0.5s ease-out |
| `animate-float` | translateY 0→-10px→0 | 6s ease-in-out infinite |
| `animate-pulse-slow` | pulse (opacity) | 3s infinite (hero blobs) |
| `animate-bounce` | bounce (scroll indicator) | default |
| `animate-pulse` | base pulse | default (skeleton) |

### 3.2 Stagger pattern

Staggered entrance uses a **wrapper div** with `animate-fade-in-up opacity-0` and an inline `style={{ animationDelay: `${index * 0.1}s` }}`.
Predefined delay helpers also exist: `.stagger-1` … `.stagger-6` (0.1s→0.6s) — used directly on the animated element.

### 3.3 Hover / interaction

| Class | Effect |
|---|---|
| `.hover-lift` | `transition-all` + `-translate-y-1` + `shadow-medium` on hover |
| `.hover-scale` | `transition-transform` + `scale-[1.02]` on hover |
| `group-hover:scale-105` | image zoom inside a `group` card (transition `duration-500`) |
| `.hover:gap-2` | arrow icon nudges right on "View All" links |

Interactive **Card variants** also encode hover motion (see Card below). Buttons encode press feedback: `hover:scale-[1.02] active:scale-[0.98]`.

### 3.4 Focus & transition defaults

- Buttons/links: `transition-all duration-300 ease-out` (base in button variant).
- Navbar: `transition-all duration-300`; when scrolled adds `bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-soft` (sticky blur).
- `fade-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2` on interactive elements.

### 3.5 Reduced motion

`prefers-reduced-motion: no-preference` gates the `logo-spin` demo in `App.css` (legacy Vite file, not part of the UI).
When building new motion, replace movement with a simple opacity fade under `prefers-reduced-motion`.

---

## 4. Core UI Components (`src/components/ui/*`)

All are shadcn/ui-style primitives built on Radix + `cva`. Variants below are the ones the app actually uses.

### 4.1 Button (`button.tsx`)
- Base: `rounded-full text-sm font-medium transition-all duration-300 ease-out` + focus ring.
- **Variants:** `default` (bg-primary), `destructive`, `outline` (border-input, hover:bg-accent), `secondary`, `ghost` (hover:bg-accent), `link`, `hero` (bg-primary + shadow-md, hover:shadow-lg), `hero-outline` (border-2 border-foreground/20, hover:bg-foreground hover:text-background), `glass` (backdrop-blur), `success`.

  - Hover/scaling apply to `default/destructive/secondary/hero/success`: `hover:bg-*/90 hover:scale-[1.02] active:scale-[0.98]`.
- **Sizes:** `default` h-10 px-6; `sm` h-9 px-4; `lg` h-12 px-8 text-base; `xl` h-14 px-10 text-lg; `icon` h-10 w-10; `icon-sm` h-8 w-8; `icon-lg` h-12 w-12.
- Icons inside buttons: `[&_svg]:size-4` + `gap-2`.

### 4.2 Card (`card.tsx`)
- Base: `rounded-2xl text-card-foreground transition-all duration-300`.
- **Variants:**
  - `default` — `bg-card border border-border shadow-sm`
  - `elevated` — `bg-card shadow-md hover:shadow-lg`
  - `glass` — `bg-card/80 backdrop-blur-xl border border-border/50`
  - `interactive` — `bg-card border border-border hover:-translate-y-1 hover:shadow-lg cursor-pointer`
  - `product` — `bg-card border border-border/50 hover:border-border hover:shadow-lg group cursor-pointer`
  - `featured` — `bg-secondary border-none shadow-lg`
- Subcomponents: `CardHeader` (p-6 flex-col gap), `CardTitle` (`text-xl font-semibold tracking-tight`), `CardDescription` (`text-sm text-muted-foreground`), `CardContent` (`p-6 pt-0`), `CardFooter`.

### 4.3 Badge (`badge.tsx`)
- Base: `inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium`.
- **Variants:** `default` (bg-primary), `secondary`, `destructive`, `outline` (text-foreground border-border), `success` (bg-success), `warning` (bg-warning), `offer` (bg-offer), `glass` (backdrop-blur), `available` (`bg-success/10 text-success`), `out-of-stock` (`bg-destructive/10 text-destructive`), `limited` (`bg-warning/10 text-warning`).
- **Stock badges:** in-stock → `available`; limited → `limited`; out-of-stock → `out-of-stock`. (Soft-tint variants.)

### 4.4 Skeleton (`skeleton.tsx`)
- `<div className="animate-pulse rounded-md bg-muted" />`. Used for card grids, detail page, stats.

### 4.5 Tabs (`tabs.tsx`)
- Used on detail page: `TabsList` `grid w-full grid-cols-3 lg:w-auto`; `TabsTrigger`; `TabsContent`.

### 4.6 Other shadcn primitives available
`alert-dialog`, `aspect-ratio`, `avatar`, `breadcrumb`, `calendar`, `carousel`, `checkbox`, `collapsible`, `command`, `context-menu`, `dialog`, `drawer`, `dropdown-menu`, `form`, `hover-card`, `input`, `label`, `menubar`, `navigation-menu`, `pagination`, `popover`, `progress`, `radio-group`, `resizable`, `scroll-area`, `select`, `separator`, `sheet`, `sidebar`, `slider`, `sonner`, `switch`, `table`, `textarea`, `toast`/`toaster`, `toggle`, `toggle-group`, `tooltip`, and `image-upload.tsx`. Toasts are rendered via both `Toaster` (radix) and `Sonner` (next to it) in `App.tsx`.

---

## 5. Layout Components

### 5.1 Layout (`layout/Layout.tsx`)
- Wrapper: `min-h-screen flex flex-col`.
- `<Navbar />` → `<main className="flex-1 pt-16 sm:pt-20">` → optional `<Footer />`.

### 5.2 Navbar (`layout/Navbar.tsx`)
- **Sticky** header (`fixed top-0 z-50`), height `h-16 sm:h-20`.
- On scroll (`scrollY > 20`): `bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-soft`; otherwise transparent.
- Logo "MobileHub": `text-xl sm:text-2xl font-bold tracking-tight hover:opacity-80`.
- Desktop nav links (Home/Brands/Deals/Offers): pill `rounded-full`; active = `bg-primary text-primary-foreground`; inactive = `text-muted-foreground hover:text-foreground hover:bg-secondary`.
- Actions: ghost icon `Search`, ghost icon `Settings` → `/settings`, and (admin) `Admin Panel` outline button.
- Mobile: hamburger toggles a collapsible panel (`max-h-0 ↔ max-h-80`, `ease-out-expo`, 300ms). Mobile links are stacked `rounded-xl`.

### 5.3 Footer (`layout/Footer.tsx`)
- `bg-secondary/50 border-t border-border`, `py-12 sm:py-16`.
- 4-column grid (Brand + Shop/Brands/Support), footer link style: `text-sm text-muted-foreground hover:text-foreground transition-colors`.
- Bottom bar: `border-t border-border`, copyright left, Privacy/Terms right.

### 5.4 AdminHeader (`layout/AdminHeader.tsx`)
- `bg-background border-b border-border sticky top-0 z-50`, `h-16`.
- Left: `LayoutDashboard` icon + bold title. Right: "View Store" ghost, Settings icon ghost, Dashboard outline button.

---

## 6. Home / Customer Components

### 6.1 Page composition (`pages/Index.tsx`)
`HeroSection → BrandsSection → FeaturedSection → DealsSection → NewArrivalsSection` inside `<Layout>`.

### 6.2 HeroSection (`home/HeroSection.tsx`)
- `relative min-h-[90vh] flex items-center justify-center ... bg-gradient-to-b from-secondary/50 to-background`.
- Background: two blurred pulsing blobs (`bg-primary/5` / `bg-primary/3`, `blur-3xl`, `animate-pulse-slow`).
- Content: `Badge variant="glass"` ("New Collection Available" + Sparkles), H1 with `.text-gradient` span, subheadline, CTAs (`Button variant="hero" size="xl"` + `hero-outline`), and a 3-column stats row.
- Bottom scroll indicator: bouncing rounded pill with pulsing dot.
- Animation: `animate-fade-in-down` (badge), `animate-fade-in-up opacity-0` + `stagger-1..4` (headline/sub/CTA/stats).

### 6.3 BrandsSection (`home/BrandsSection.tsx`)
- `py-16 sm:py-24`; header + grid `grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4`.
- Each brand: `Card variant="interactive"` centered, logo (img or emoji fallback "📱"), name, `N phones`.
- Staggered `animate-fade-in-up opacity-0` (0.1s each).

### 6.4 Featured / Deals / NewArrivals sections
All follow the same pattern:
- Section class `py-16 sm:py-24` (`bg-secondary/30` for Featured/NewArrivals; plain for Deals).
- Header: left icon tile (`w-12 h-12 rounded-2xl bg-primary/10` / `bg-offer/10`, Lucide icon `text-primary`/`text-offer`) + title + muted subtitle; right "View All" link (`text-sm font-medium flex items-center gap-1 hover:gap-2`).
- Loading: 3–4 `Skeleton className="h-96"` cards.
- Grids: Featured `lg:grid-cols-3`, Deals/NewArrivals `lg:grid-cols-4`. Each card wrapped in `animate-fade-in-up opacity-0` div with `animationDelay: index*0.1s`.

### 6.5 PhoneCard (`shared/PhoneCard.tsx`)
- Wrapped in `<Link to={`/phone/${id}`}>` around `Card variant="product"` + `overflow-hidden h-full`.
- Image: `relative aspect-square bg-secondary/50`, `<img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">`.
- Badges top-left: `New` (`variant="default"`), discount `-N%` (`variant="offer"`).
- Content `p-4 sm:p-5`: brand (`text-xs uppercase tracking-wider text-muted-foreground`), name (`font-semibold text-base sm:text-lg group-hover:text-primary transition-colors`), specs line (`text-sm text-muted-foreground`, e.g. "128GB • 8GB RAM"), price row: bold `₹` price + line-through `original_price` + stock Badge (`available`/`limited`/`out-of-stock`).

### 6.6 PhoneDetailPage (`pages/PhoneDetailPage.tsx`)
- **Breadcrumb**: muted links + `ChevronLeft rotate-180` separators.
- **Gallery**: main `aspect-square bg-secondary/50 rounded-3xl overflow-hidden` image with `animate-fade-in`; thumbnails row (`w-20 h-20 rounded-xl`, active `border-primary`, else `border-transparent hover:border-border`).
- **Info column**: badges (New / deal), brand label, H1; price row; quick-spec tiles (`bg-secondary/50 rounded-xl p-4`); description; `Separator`; Key Highlights list (green `Check` + muted text); trust badges row (3 icons in `w-10 h-10 bg-secondary rounded-full`).
- **Tabs**: Full Specifications / Description / Key Features. Specs grouped by category, each in `Card className="p-6 shadow-soft"` with icon tile + spec rows (`flex justify-between border-b border-border last:border-0`). Empty states handled gracefully.

---

## 7. Admin Components

### 7.1 AdminLogin (`pages/admin/AdminLogin.tsx`)
- Route `/admin/login` (public). Unauthenticated admin routes redirect here via `ProtectedAdminRoute` in `App.tsx`.

### 7.2 AdminDashboard (`pages/admin/AdminDashboard.tsx`)
- Background `min-h-screen bg-secondary/30`.
- Sticky header (same pattern as AdminHeader) with Logout.
- **Stat cards**: grid `lg:grid-cols-4`, `Card variant="elevated"`, `CardTitle` muted small + icon, big value, `text-xs text-muted-foreground` change. Staggered 0.1s.
- **Quick actions**: `Card variant="interactive"` with colored icon tile (`w-12 h-12 rounded-xl` + `bg-primary`/`bg-secondary` variants).
- **Recent products**: list rows `hover:bg-secondary/50 transition-colors`, thumbnail `w-12 h-12 rounded-lg`, green/gray status dot (`bg-success`/`bg-muted`).

### 7.3 AdminProductForm / AdminProducts / AdminBrands / AdminOffers / AdminSettings
- All under `/admin/*` guarded routes. Use the shared `Card`, `Button`, `Badge`, `Skeleton`, tables, and form primitives above. `image-upload.tsx` handles image upload.

---

## 8. Data & State conventions

- **Data fetching:** TanStack Query hooks in `src/hooks/` (`useProducts`, `useProduct`, `useBrands`, `useBrand`, `useOffers`, `useFeaturedProducts`, `useNewProducts`, `useDealProducts`). Loading = `Skeleton`; empty = friendly muted message; error handled via toasts.
- **Auth:** `src/contexts/AuthContext.tsx` exposes `{ user, isAdmin, isLoading, signOut }`. Admin gating via `ProtectedAdminRoute`.
- **Theming:** `useTheme()` from `ThemeContext` returns `{ theme, setTheme, themes }`. Theme switcher UI lives in `/settings` (`pages/Settings.tsx`) with preview swatches (`border-2` card, active = `border-primary ring-2 ring-primary/20`).
- **Routing:** `App.tsx` — customer routes (`/`, `/brands`, `/brand/:brandId`, `/phone/:phoneId`, `/deals`, `/offers`, `/settings`) + admin routes (login + guarded dashboard/products/brands/offers/settings) + `NotFound`.

---

## 9. "Must-match" checklist for generated UI

1. Use **semantic tokens only** — no hard-coded hex / Tailwind palette classes (`bg-white`, `text-gray-800`, `border-gray-200` are forbidden).
2. Rounded radii: cards `rounded-2xl`, buttons/badges/pills `rounded-full`, small tiles `rounded-lg`/`rounded-xl`, detail main image `rounded-3xl`.
3. Motion: `animate-fade-in-up opacity-0` + stagger via `animationDelay: index*0.1s` for list entrances; `transition-all duration-300 ease-out` for interactive; hover `scale-[1.02]` / `active:scale-[0.98]` on primary buttons.
4. Stock wording: **"In Stock" / "Limited Stock" / "Out of Stock"** → `available`/`limited`/`out-of-stock` badge variants.
5. Currency: INR, `₹` + `toLocaleString("en-IN")`; strikethrough `original_price`.
6. Icons: **Lucide** only (`lucide-react`), `w-5 h-5` inside 40px icon tiles (`w-10 h-10 rounded-full bg-secondary` or `w-12 h-12 rounded-2xl bg-primary/10`).
7. Loading: `Skeleton` (`animate-pulse bg-muted rounded-md`), never blank screens.
8. Empty states: friendly, centered, muted, usually with a clear next-action button.
9. Mobile-first: grid breakpoints `sm: / lg:`; container `container mx-auto px-4 sm:px-6`.
10. Titles: `tracking-tight`; muted body text `text-muted-foreground`.
