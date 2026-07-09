# Sarja Web (سرجة)

Arabic-first RTL frontend for the Sarja car and real estate listings platform.

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Router** — client routing
- **TanStack Query** — server state / data fetching
- **React Hook Form + Zod** — forms and validation
- **React Helmet Async** — per-page SEO metadata
- **Axios** — HTTP client (mock-ready API layer)
- **Lucide React** — icons
- **clsx + tailwind-merge** — conditional class names

## Getting started

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

Other scripts:

```bash
npm run build    # production build
npm run preview  # preview production build
npm run lint     # oxlint
```

Copy `.env.example` to `.env` and set:

- `VITE_API_BASE_URL` — backend API (defaults to `/api`)
- `VITE_SITE_URL` — public site URL for canonical links and OG tags

## Folder structure

```
src/
├── app/                 # App shell: providers, router
├── components/
│   ├── layout/          # Header, Footer, RootLayout
│   ├── seo/             # Seo, JsonLd components
│   └── ui/              # Reusable UI primitives (Button, Container, …)
├── constants/           # Routes, SEO config, listing categories
├── context/             # React context (AuthContext)
├── features/            # Domain modules — one folder per feature area
│   ├── admin/
│   ├── auth/
│   ├── cars/
│   ├── landing/
│   ├── misc/
│   ├── real-estate/
│   └── user/
├── hooks/               # Shared hooks (barrel re-exports)
├── lib/                 # cn(), query client
├── services/api/        # Axios client + API functions (auth, listings)
├── types/               # JSDoc type definitions
└── utils/               # Formatting helpers (price, date, WhatsApp)
```

Each feature folder typically contains:

- `pages/` — route-level page components
- `index.js` — barrel exports

Add feature-specific components, hooks, and schemas inside the relevant `features/*` folder as the app grows.

## Path aliases

Import with `@/` prefix (configured in `vite.config.js` and `jsconfig.json`):

```js
import { Button } from '@/components/ui'
import { ROUTES } from '@/constants/routes'
```

## Routes

| Path | Page |
|------|------|
| `/` | Landing |
| `/cars` | Cars list |
| `/cars/:id` | Car detail |
| `/cars/new` | Create car listing |
| `/real-estate` | Real estate list |
| `/real-estate/:id` | Real estate detail |
| `/real-estate/new` | Create real estate listing |
| `/login` | Login |
| `/signup` | Signup |
| `/dashboard` | User dashboard |
| `/admin` | Admin dashboard |

## Design tokens

Colors and font from `DESIGN.md` are defined in `src/index.css` via Tailwind v4 `@theme`:

- Gold: `gold-light`, `gold`
- Background: `surface`
- Dark palette: `dark`, `dark-800`, `dark-700`, `dark-600`
- Font: **Cairo** (loaded from Google Fonts)

Use Tailwind classes like `bg-surface`, `text-gold`, `bg-dark`.

## Responsive layout (300px – 4000px)

Mobile-first CSS utilities in `src/index.css`:

| Breakpoint | Width | Layout behavior |
|------------|-------|-----------------|
| Mobile | 300–767px | PDF-matched layouts; side drawer nav; single-column listings |
| Tablet (`md`) | 768px+ | Desktop header/footer; 2-column listing grids; carousel → grid |
| Desktop (`lg`) | 1024px+ | 3-column listings; admin sidebar; detail 2-column cards |
| Large (`xl`) | 1280px+ | 4-column carousels; wider hero |
| Ultra-wide | up to 4000px | `content-max` caps at 1800px, centered with fluid padding |

Key utilities: `content-max`, `content-narrow`, `listing-grid`, `carousel-grid`, `detail-grid`, `stat-grid`, `admin-layout`.

## RTL

The app is Arabic-first:

- `index.html` and `Seo` set `lang="ar"` and `dir="rtl"`
- **Cairo** font from Google Fonts (see `DESIGN.md`)
- Use logical spacing (`gap`, `ps`/`pe`, `ms`/`me`) — avoid hard-coded `left`/`right`
- `.icon-row` utility for RTL-safe icon + text rows
- Arabic formatting via `src/utils/`: `formatNumber`, `formatPrice`, `formatDate`, `formatDateTime` (`ar-SY` locale)

## SEO

SEO is built in from day one:

### Per-page metadata

Use the `<Seo />` component on every page:

```jsx
import { Seo } from '@/components/seo'
import { getRouteSeo } from '@/constants/seo'

const seo = getRouteSeo('cars')

export const CarsListPage = () => (
  <>
    <Seo {...seo} />
    {/* page content */}
  </>
)
```

Route-level Arabic titles and descriptions live in `src/constants/seo.js` (`ROUTE_SEO`). Override `title`, `description`, or `path` for dynamic pages (e.g. listing detail).

### What `Seo` sets

- `<title>` and meta description (Arabic)
- Canonical URL (`VITE_SITE_URL` + path)
- Open Graph and Twitter Card tags
- `noindex` for auth, dashboard, and admin routes
- Optional JSON-LD via `jsonLd` prop

### JSON-LD structured data

Helpers in `src/lib/jsonLd.js`:

- `buildOrganizationSchema()` — site identity
- `buildWebSiteSchema()` — site + search action
- `buildCarListingSchema(listing)` — Product schema for cars
- `buildRealEstateListingSchema(listing)` — RealEstateListing schema

### Static files

- `public/robots.txt` — crawl rules (update domain)
- `public/sitemap.xml` — static route skeleton; generate dynamic listing URLs at build or via backend

### URL conventions

- Public listing URLs: `/cars`, `/cars/:id`, `/real-estate`, `/real-estate/:id`
- Lowercase, hyphenated segments, English path segments (common for Arabic sites)
- Set `VITE_SITE_URL` in `.env` for production canonical/OG URLs

### Semantic HTML

- `header`, `nav` (with Arabic `aria-label`), `main`, `footer`, `section`, `article` for listing detail
- One `<h1>` per page via `PageHeader`

