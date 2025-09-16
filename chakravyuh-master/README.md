# Trinetra — AI-Powered Fraud Detection with Quantum-Secured Alerts

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=061A23)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-%20-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Recharts](https://img.shields.io/badge/Recharts-%20-22CCEE)](https://recharts.org)
[![Node.js >=20](https://img.shields.io/badge/Node.js-%3E%3D20-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://makeapullrequest.com)

A dark, cyber-themed SOC dashboard that visualizes real-time UPI fraud intelligence, combining AI-driven detection with a quantum-secured alert channel.

## Highlights
- Dark cyber UI with KPI cards, charts, alerts feed, and transaction table
- Smooth motion via Framer Motion, responsive charts with Recharts
- Themed palette: Background `#0D1117`, Panels `#1E293B`, Accent `#4A90E2`
- Ready to integrate with REST + WebSocket APIs

## Documentation
- Architecture (overview): `docs/architecture.md`
- Frontend Architecture: `docs/architecture-frontend.md`
- Backend Architecture: `docs/architecture-backend.md`
- Data Models: `docs/data-models.md`
- Development & Ops: `docs/development.md`
- Security & Privacy: `docs/security-and-privacy.md`

## Tech Stack
- Next.js 15 (App Router), React 19, TypeScript 5
- Tailwind CSS v4
- Framer Motion, Recharts, Lucide Icons

## Getting Started
1. Install dependencies
```bash
npm i
```
2. Run the development server
```bash
npm run dev
```
3. Open http://localhost:3000

### Available Scripts
- `npm run dev` — start dev server (Turbopack)
- `npm run build` — production build (Turbopack)
- `npm start` — serve production build
- `npm run lint` — run ESLint

## Project Structure
```
src/
  app/
    dashboard/
      layout.tsx     # Sidebar + content frame
      page.tsx       # KPIs, charts, alerts, transactions
    globals.css      # Tailwind v4 + theme tokens
    layout.tsx       # Root layout (dark theme)
  components/
    Header.tsx       # Gradient header
    Sidebar.tsx      # Dark navigation with active highlight
    ChartCard.tsx    # Trends & accuracy charts
    ChartsExtra.tsx  # Suspicious vs Normal, Patterns, Risk Donut
    TransactionsTable.tsx
    AlertsPanel.tsx
    ui/              # Card, Table, Button, etc.
  lib/
    data.ts          # Mock data (replace with APIs)
```

## Environment Variables (suggested)
- `NEXT_PUBLIC_API_BASE` — REST base URL
- `NEXT_PUBLIC_ALERTS_WS` — WebSocket URL for live alerts

## Security Notes
- Enforce OIDC/JWT on API; RBAC for analyst/admin roles
- Use quantum-secured channel for alert integrity
- Apply CSP, HSTS, and secure cookies in production

## License
Proprietary — for hackathon/demo use. Replace with your license as needed.
