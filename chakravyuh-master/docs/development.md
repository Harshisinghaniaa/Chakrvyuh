# Development & Ops

## Setup
- Node 20+
- Install deps: `npm i`
- Run dev: `npm run dev`
- Build: `npm run build` → Start: `npm start`

## Scripts
- `dev`: Next.js dev with Turbopack
- `build`: Next.js build with Turbopack
- `start`: Serve production build
- `lint`: Run ESLint

## Structure
- `src/app` — Next.js App Router pages and layouts
- `src/components` — UI components (header, sidebar, charts, table, alerts)
- `src/components/ui` — Primitive building blocks
- `src/lib` — Static data and utilities

## Styling
- Tailwind CSS v4 with CSS variables in `globals.css`
- Dark theme enforced at root; colors mapped from design tokens

## Charts
- Recharts; always wrap in `ResponsiveContainer`
- Colors must align with palette

## Animations
- Framer Motion; keep durations short; avoid distracting motions

## Quality
- TypeScript strict where possible
- ESLint configured via Next
- Prefer small, composable components

## Deployment
- Build artifact via `next build`
- Set `NEXT_TELEMETRY_DISABLED=1` if needed
- Enable caching for static assets; ensure correct headers for security 