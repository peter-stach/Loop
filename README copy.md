# LOOP — Loyalty-as-a-Service (frontend foundation)

Premium multi-tenant loyalty platform for European businesses. This repository contains the
first frontend foundation: a public website plus three role-based environments, all running on
realistic mock data.

| Environment     | Route        | Persona                                  |
| --------------- | ------------ | ---------------------------------------- |
| Public website  | `/`          | Prospective businesses                   |
| Demo sign-in    | `/login`     | Role switcher for all three environments |
| LOOP Admin      | `/admin`     | Marek Šimko, platform operator           |
| Business Portal | `/business`  | Jana Leitner, owner of Kaffee Morgenrot  |
| Customer Portal | `/customer`  | Lena Horváth, Gold member                |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

Use **Explore the live demo** on the homepage (or `/login`) and pick an environment. Inside the
app, the environment switcher in the top bar jumps between Admin, Business and Customer.

## Tech stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 ·
shadcn/ui (Radix) · Lucide icons · Sonner toasts. Charts are lightweight custom SVG/CSS components.

## Project structure

```
src/
├── app/
│   ├── (marketing)/        Landing page and legal page (shared header/footer)
│   ├── (auth)/             Demo login (role switcher) and business registration
│   ├── admin/              LOOP Admin: overview, businesses, approvals, customers,
│   │                       subscriptions, activity
│   ├── business/           Business Portal: overview, program & tiers, points & XP, rewards,
│   │                       customers (+ profile), transactions, locations, subscription, settings
│   ├── customer/           Customer Portal: home/wallet, rewards, activity, businesses, profile
│   ├── globals.css         Design tokens (light theme + dark-mode-ready variables)
│   └── layout.tsx          Fonts and global providers
├── components/
│   ├── ui/                 shadcn/ui primitives (lightly tuned to the LOOP look)
│   ├── shared/             Panel, Stat, StatusBadge, Toolbar, Pagination, Empty/Error states,
│   │                       SaveBar, ConfirmDialog, MembershipCard, …
│   ├── charts/             BarChart, AreaChart, DistributionBar
│   ├── shell/              Dashboard shell, sidebar, navigation config, environment switcher
│   ├── marketing/ admin/ business/ customer/ auth/   Feature components per area
│   └── brand/              Logo
├── hooks/                  usePagination, useDraft (settings forms with save/discard)
└── lib/
    ├── api/                Async data access layer — the only thing pages import data from
    ├── mock/               Mock datasets (deterministic, realistic European data)
    ├── types.ts            Domain types shared by API, mock data and UI
    ├── format.ts           EUR/number/date formatting (en-GB, Europe/Vienna)
    └── labels.ts           Status → label/tone mappings
```

### Connecting the FastAPI backend later

Pages are server components that call functions in `src/lib/api/*` and pass data to client
views. To go live, replace each function body with a `fetch` to the matching endpoint and keep
the return types from `src/lib/types.ts`. Client-side mutations (approve, redeem, save, …) are
currently local state with toast feedback — each is a single handler to swap for an API call.

### Design system

- One accent colour, **LOOP Ember** (`--brand`), used sparingly for the mark, active navigation,
  focus rings, progress and data. Everything else is a warm graphite neutral scale.
- All colours are CSS variables in `globals.css` with a mirrored `.dark` block, and the app is
  wrapped in `next-themes` with light as the default, so dark mode can be enabled later.
- Shared building blocks (`Panel`, `StatGrid`, `StatusBadge`, `Toolbar`, `EmptyState`) keep
  spacing, typography and states consistent across all environments.

## Out of scope for this phase

Real authentication, payments/PSP integrations, Apple/Google Wallet pass issuance and backend
business logic. The UI includes clearly labelled placeholders for these flows.
