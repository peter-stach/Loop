# LOOP

LOOP is a frontend prototype of a loyalty platform for businesses and their customers. It includes a
public website and demo portals for platform administrators, businesses, and customers.

The application currently uses mock data. Authentication, registration, and in-app changes are
simulated; there is no connected backend or persistent database. Do not use the demo with real
customer data.

## Getting started

Requirements: Node.js 20.9 or newer and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required for
the current mock-data setup.

Other commands:

```bash
npm run lint    # Run ESLint
npm run build   # Create a production build
npm start       # Start the production build
```

## Explore the demo

Visit `/login` and select an environment. The form validates the email format and requires a
password of at least six characters, but does not authenticate either value. The environment
switcher also lets you move between portals.

| Area | Route | Features |
| --- | --- | --- |
| Website | `/` | Landing page, pricing, and product information |
| Registration | `/register` | Simulated business registration |
| Admin | `/admin` | Businesses, approvals, customers, subscriptions, and activity |
| Business | `/business` | Loyalty program, points, rewards, customers, transactions, locations, and settings |
| Customer | `/customer` | Membership cards, rewards, activity, businesses, and profile |

The website's `/legal` page contains legal information. Interactions such as saving settings or
redeeming rewards use client-side state and are not persisted to a backend.

## Tech stack

- Next.js 16 App Router and React 19
- TypeScript and Tailwind CSS 4
- shadcn/ui, Radix UI, Lucide icons, and Sonner
- Custom SVG/CSS charts

## Project structure

```text
src/
  app/          Website, authentication screens, and role-based routes
  components/   UI primitives, shared components, and portal-specific views
  hooks/        Reusable hooks
  lib/api/      Async data-access functions used by pages
  lib/mock/     Demo datasets
  lib/types.ts  Shared domain types
```

The API functions currently return mock data. See [the API layer notes](src/lib/api/README.md)
for the intended backend integration approach. Real authentication, payments, wallet pass issuance,
and backend business logic are not implemented.