# VYBE — Production Deployment & Operations Guide

## 1. Project Overview

**VYBE — Discover. Experience. Remember.** is a React + Vite event discovery, ticket pricing, and booking platform featuring a two-layer architecture:
- **Layer 1 (Public Website):** Public landing page (`/`), About (`/about`), Contact (`/contact`), Authentication (`/login`, `/register`, `/forgot-password`), and custom 404 handling.
- **Layer 2 (Private Member Platform):** Protected routes under `/app/*` including Member Dashboard, Event Discovery & Categories, Event Details & Tiered Ticket Pricing, Simulated/API Booking Checkout, My Bookings, Digital Tickets, Saved Events, and Profile Management.

The frontend is backend-independent and operates in two environment-controlled modes:
- **Mode A (`VITE_ENABLE_SEED_DATA=true`):** Uses centralized seed data (`src/data/`) and browser `localStorage` for offline/frontend-only previews.
- **Mode B (`VITE_ENABLE_SEED_DATA=false`):** Connects strictly to your REST backend API via `VITE_API_BASE_URL` with zero fake records.

---

## 2. Technology Stack and Detected Versions

| Layer | Technology | Version |
| :--- | :--- | :--- |
| UI Framework | React & React DOM | `18.3.1` |
| Build Tool | Vite (`@vitejs/plugin-react`) | `7.3.8` (`plugin-react 4.7.0`) |
| Routing | React Router DOM | `7.18.7` |
| Styling | Tailwind CSS, PostCSS, Autoprefixer | `3.4.19`, `8.5.34`, `10.7.1` |
| Motion & Scroll | Framer Motion, GSAP (`ScrollTrigger`) | `11.18.2`, `3.15.1` |
| Icons | Lucide React | `0.460.0` |
| Hosting Target | Vercel (Static SPA with `vercel.json` rewrites) | — |

---

## 3. System Requirements

- **Node.js:** `>= 18.0.0` (verified on `v24.21.0`; Vercel default Node 20/22 LTS supported)
- **Package Manager:** `npm` (`>= 9.x`; verified on `11.19.0`)
- **Git:** `>= 2.30`
- **Browser Support:** Modern Evergreen Browsers (Chrome, Edge, Firefox, Safari)

---

## 4. Project Folder Structure

```text
VYBE/
├── .env.example                 # Template for safe frontend env variables
├── .gitignore                   # Excludes node_modules, dist, .env*, logs
├── deployment.md                # This deployment & operations guide
├── index.html                   # App entry HTML + Google Fonts
├── package.json                 # Dependencies, engines, and npm scripts
├── postcss.config.js            # PostCSS pipeline
├── tailwind.config.js           # Sonnix-inspired color & font tokens
├── vercel.json                  # SPA fallback rewrites for client routes
├── vite.config.js               # Production chunking & build settings
├── tests/
│   └── vybe.test.mjs            # Node test suite for config, services & seed modes
└── src/
    ├── App.jsx                  # ErrorBoundary, lazy routes & route guards
    ├── main.jsx                 # React root mount
    ├── config/
    │   └── api.js               # Centralized API_CONFIG, API_ENDPOINTS & seed toggle
    ├── context/
    │   ├── AuthContext.jsx      # Auth state & 401 session expiration handling
    │   └── AppDataContext.jsx   # Events, categories, bookings & toast state
    ├── data/                    # Mode A seed datasets (never imported directly by UI)
    │   ├── categories.js
    │   ├── events.js
    │   ├── experiences.js
    │   ├── seedBookings.js
    │   └── testimonials.js
    ├── services/                # Dual-mode API/Seed service layer
    │   ├── api.js
    │   ├── apiClient.js         # Fetch wrapper: timeout, auth header, FormData, CORS errors
    │   ├── authService.js
    │   ├── bookingService.js
    │   ├── categoryService.js
    │   ├── eventService.js
    │   └── userService.js
    ├── components/              # Reusable UI, Navbar, Footer, EventCard, ErrorBoundary
    ├── layouts/                 # PublicLayout & AppLayout
    ├── pages/                   # Public, Auth, Private App & NotFound pages
    ├── styles/                  # CSS variables (:root) & Tailwind directives
    └── utils/                   # Currency/date formatters & motion presets
```

---

## 5. Installation Instructions

Clone the repository and install dependencies using the lockfile:

```bash
git clone https://github.com/adityasutar106/VYBE.git
cd VYBE
npm ci
```

For fresh local development when modifying `package.json`, use `npm install`.

---

## 6. Local Development Setup

1. Copy `.env.example` to `.env` (optional—defaults work out of the box in Seed Mode):

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Start the Vite development server:

   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.
4. Run unit/service tests anytime:

   ```bash
   npm test
   ```

---

## 7. Environment Variables Explanation

All browser-exposed variables in Vite **must** start with `VITE_`:

| Variable | Default | Purpose |
| :--- | :--- | :--- |
| `VITE_ENABLE_SEED_DATA` | `true` | Switches between Mode A (`true`, local seed data) and Mode B (`false`, live backend API). |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | Base URL for all backend REST requests when `VITE_ENABLE_SEED_DATA=false`. |
| `VITE_API_TIMEOUT_MS` | `10000` | Request timeout in milliseconds before aborting and displaying a timeout message. |

> **Security Rule:** Never store database passwords, JWT signing secrets, or private API keys in `VITE_*` variables. They are bundled into client-side JavaScript and visible to anyone inspecting the browser.

---

## 8. Seed Data Enable / Disable Instructions

All seed data toggling is controlled centrally in `src/config/api.js` via `VITE_ENABLE_SEED_DATA`.

### Enable Seed Data (Mode A — Frontend Preview / Demo)
In `.env` or Vercel Environment Variables:
```env
VITE_ENABLE_SEED_DATA=true
```
- Loads sample events, categories, demo account (`aditya@vybe.demo`), and mock bookings.
- Persists simulated bookings, saved events, and profile edits in browser `localStorage`.

### Disable Seed Data (Mode B — Live Backend Mode)
In `.env` or Vercel Environment Variables:
```env
VITE_ENABLE_SEED_DATA=false
VITE_API_BASE_URL=https://api.yourdomain.com/api
```
- All UI components fetch strictly from your backend via `src/services/apiClient.js`.
- Zero fake events, fake categories, or fake bookings appear.
- Empty database responses render clean empty states, and network/server errors display retryable `ApiErrorState` banners.

---

## 9. API Backend Configuration

Your future backend (Node/Express, Django, Laravel, Spring Boot, etc.) should implement or map to the endpoints defined in `src/config/api.js`:

- `GET /events` (supports query params: `query`, `location`, `dateFilter`, `category`, `maxPrice`, `sortBy`)
- `GET /events/:id`
- `GET /categories`
- `GET /venues`
- `POST /auth/login` (expects `{ user, token }` or `{ user, accessToken }`)
- `POST /auth/register`
- `POST /auth/forgot-password`
- `GET /bookings`
- `POST /bookings`
- `GET /bookings/:id`
- `PATCH /bookings/:id/cancel`
- `GET /users/profile`
- `PUT /users/profile`
- `GET /users/saved-events`
- `POST /users/saved-events`

To rename any route, edit `API_ENDPOINTS` in `src/config/api.js` without touching any React page or component. Your backend must also enable **CORS** for your Vercel domain (e.g., `https://your-vybe-app.vercel.app`).

---

## 10. Production Build Instructions

Build and preview the exact production bundle locally before deploying:

```bash
npm run build
npm run preview
```

- **Build output directory:** `dist/`
- **SPA routing check:** Visit `http://localhost:4173/app/discover` directly to confirm Vite preview works cleanly.

---

## 11. Vercel Account Setup

1. Go to [https://vercel.com](https://vercel.com) and click **Sign Up** (or **Log In**).
2. Choose **Continue with GitHub** so Vercel can access your repositories and trigger automatic deployments on push.

---

## 12. GitHub Repository Setup

1. Log in to [https://github.com](https://github.com).
2. Verify your repository exists at `https://github.com/adityasutar106/VYBE` (or create a new repository if migrating).
3. Ensure `.gitignore` is committed so `node_modules/`, `dist/`, and `.env` files are never uploaded.

---

## 13. Pushing the Project to GitHub

Stage, verify (confirm no `.env` file is staged), commit, and push to `main`:

```bash
git status
git add .
git commit -m "Prepare VYBE frontend for production and Vercel deployment"
git push origin main
```

If setting up a brand-new remote repository:

```bash
git init
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git add .
git commit -m "Initial production-ready VYBE commit"
git push -u origin main
```

---

## 14. Connecting GitHub with Vercel

1. Log into the **Vercel Dashboard** and click **Add New... → Project**.
2. Click **Import** next to your `VYBE` GitHub repository.
3. Authorize Vercel repository permissions if prompted.

---

## 15. Configuring Vercel Project Settings

Vercel auto-detects **Vite**. Confirm these exact settings in the import screen:

- **Framework Preset:** `Vite`
- **Root Directory:** `./` (leave default)
- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Install Command:** `npm install` (or `npm ci`)
- **Node.js Version:** `20.x` or `22.x` (in Project Settings → General)

`vercel.json` is already included at the project root so direct visits and browser refreshes on nested routes (e.g., `/about`, `/login`, `/app/discover`, `/app/events/evt-01`) rewrite cleanly to `/index.html`.

---

## 16. Configuring Production Environment Variables

In Vercel → **Project Settings → Environment Variables**, add:

| Name | Value (Frontend Preview) | Value (With Live Backend) |
| :--- | :--- | :--- |
| `VITE_ENABLE_SEED_DATA` | `true` | `false` |
| `VITE_API_BASE_URL` | `http://localhost:8000/api` | `https://api.yourdomain.com/api` |
| `VITE_API_TIMEOUT_MS` | `10000` | `10000` |

Select **Production**, **Preview**, and **Development** scopes as needed. Remember: Vite injects `VITE_*` variables at **build time**, so redeploy after changing them.

---

## 17. Deploying the Project

1. Click **Deploy** in Vercel.
2. Wait for the build logs to complete (`vite build` → `dist/` uploaded).
3. Click the generated `.vercel.app` URL to open your live site.

---

## 18. Testing the Deployed Application

After deployment, verify:
1. `/` loads the Opening Intro (once per session), Hero, Upcoming Events, Categories, How VYBE Works, Why Choose VYBE, CTA, and Footer.
2. Refreshing directly on `/about`, `/contact`, `/login`, and `/app/discover` does **not** return a Vercel 404.
3. Visiting an invalid route such as `/non-existent-page` renders the custom VYBE **404 Not Found** page with working **Go Back** and **Return to Homepage** buttons.
4. Clicking **Fill Demo** → **Sign In to Platform** opens `/app` Dashboard, `/app/discover` filters work, `/app/events/evt-01` tier pricing updates dynamically, and `/app/booking` generates a simulated booking visible in `/app/my-bookings` and `/app/tickets`.
5. Inspect desktop (`1440px`), tablet (`768px`), and mobile (`390px`) layouts in DevTools for zero horizontal overflow or console errors.

---

## 19. Custom Domain Configuration

1. In Vercel, open your project → **Settings → Domains**.
2. Enter your custom domain (e.g., `vybe.events`) and click **Add**.
3. Add the `A` record (`76.76.21.21`) or `CNAME` (`cname.vercel-dns.com`) shown by Vercel at your DNS provider.
4. Vercel automatically provisions an SSL/TLS certificate once DNS propagates.

---

## 20. Troubleshooting Common Deployment Errors

- **404 on page refresh on `/app/discover`:** Confirm `vercel.json` is at the repository root with `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`.
- **Blank white page after build:** Check Browser Console for missing `VITE_*` env vars or run `npm run build && npm run preview` locally to reproduce.
- **Backend calls failing on live site (CORS error):** Configure `Access-Control-Allow-Origin` on your backend to allow your exact `.vercel.app` and custom domains, and ensure `VITE_API_BASE_URL` uses `https://` (mixed `http://` content is blocked on HTTPS sites).
- **Environment variable changes not taking effect:** Trigger a fresh **Redeploy** in Vercel so Vite rebuilds with the updated `VITE_*` values.

---

## 21. How to Update the Project After Deployment

1. Make changes locally in your code editor.
2. Test locally with `npm test` and `npm run build`.
3. Commit and push to GitHub:

   ```bash
   git add .
   git commit -m "Update frontend functionality"
   git push origin main
   ```

---

## 22. How to Redeploy New Changes

- **Automatic Redeploy:** Pushing to `main` automatically triggers a Production deployment on Vercel.
- **Preview Deployments:** Pushing to any feature branch (e.g., `git checkout -b feature/new-filters && git push origin feature/new-filters`) creates an isolated Vercel Preview URL for testing before merging into `main`.
- **Manual Redeploy:** In Vercel → **Deployments**, open the `...` menu on any deployment and click **Redeploy**.

---

## 23. How to Configure a Future Backend

1. Deploy your REST API (e.g., Node.js + MySQL on Railway, Render, Fly.io, or AWS).
2. Enable HTTPS and CORS for your Vercel frontend origin.
3. Update `VITE_ENABLE_SEED_DATA=false` and `VITE_API_BASE_URL=https://your-api-domain.com/api` in Vercel **Environment Variables**.
4. Adjust any endpoint path differences in `src/config/api.js` (`API_ENDPOINTS`).
5. Trigger a Vercel redeploy. No UI page rewrites are required.

---

## 24. Rollback Instructions

If a new deployment introduces a regression:
1. Open the **Vercel Dashboard → Deployments**.
2. Locate the last known healthy Production deployment.
3. Click the `...` menu → **Instant Rollback** (or **Promote to Production**).
4. Traffic switches immediately back to the previous build without waiting for a rebuild.
5. For Git history rollback: `git revert <commit-hash> && git push origin main`.

---

## 25. Production Maintenance Checklist

- [ ] Run `npm audit` monthly and patch security advisories promptly.
- [ ] Keep `VITE_ENABLE_SEED_DATA=false` in production once your live backend is connected.
- [ ] Verify SSL certificates and custom domain renewals stay active in Vercel.
- [ ] Monitor Vercel Web Analytics / Runtime Logs and browser console for unexpected errors.
- [ ] Never commit `.env` or secret credentials to GitHub.
