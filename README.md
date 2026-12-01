# FleetPro

A dispatcher dashboard for logistics companies. Track shipments and drivers, manage them (create, edit, delete), see in-transit routes on a map, and watch shipment statuses update in real time. Available in Uzbek, Russian, and English.

**Live demo:** https://fleetpro-topaz.vercel.app

## Features

- Responsive layout (mobile and desktop) with a collapsible mobile menu
- Multilingual UI (Uzbek, Russian, English) with react-i18next; the language choice is saved in the browser
- KPI cards: total, in transit, delivered, and delayed shipments
- Shipments table with sorting and pagination (TanStack Table)
- Search by ID, driver, or route (works with translated names), plus a status filter
- Create, edit, and delete shipments: validated form (React Hook Form + Zod), city selection from a list, and a confirmation dialog before deleting
- Drivers page with status and active shipment count
- Interactive map (Leaflet): city markers sized by shipment count and routes for in-transit shipments
- Simulated real-time updates: shipment statuses change automatically through a fake WebSocket server
- Data fetching and caching with loading and error states (TanStack Query)
- Empty states and a custom 404 page
- Shipments persist in the browser (localStorage)
- Client-side routing (React Router)
- Accessible UI: semantic HTML, keyboard navigation, visible focus states, ARIA attributes, translated labels

## Tech stack

React, Vite, Tailwind CSS, React Router, TanStack Query, TanStack Table, React Hook Form, Zod, Leaflet, react-i18next

## Getting started

```bash
git clone https://github.com/oromova/fleetpro.git
cd fleetpro
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Project structure

```
src/
  api/          fake API and fake WebSocket (simulated backend)
  components/   reusable UI components
  pages/        Dashboard, Shipments, Drivers, Map, and Not Found pages
  data/         mock data and city coordinates
  i18n/         i18next setup and translations (uz, ru, en)
```

## Notes

There is no real backend. The API layer in `src/api` simulates network delay and a WebSocket connection, and data is stored in `localStorage`, so each visitor sees their own data. Replacing it with a real API only requires changing the files in that folder.

City and driver names are translated through a dictionary in the language files. A real backend would return localized names itself.

## Roadmap

- [ ] Tests (Vitest, React Testing Library)
- [ ] Choose drivers from a list in the shipment form
- [ ] Real backend
- [ ] Next.js version (App Router) in a separate project

## Workflow

The project follows a GitFlow-style process: feature branches are merged into `develop` through pull requests, and `main` holds the stable, deployed version.

![Dashboard](docs/dashboard.png)

## Screenshots

| Shipments | Drivers | Map 
|---|---|
| ![Shipments](docs/shipments.png) | ![Drivers](docs/drivers.png) | ![Map](docs/map.png) |

<img src="docs/mobile.png" alt="Mobile view" width="300" />