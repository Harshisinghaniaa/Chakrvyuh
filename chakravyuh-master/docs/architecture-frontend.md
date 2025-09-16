# Frontend Architecture (Dashboard)

Stack: Next.js 15 (App Router), React 19, Tailwind CSS v4, Recharts, Framer Motion, Lucide

## High-Level
```mermaid
flowchart TB
  subgraph Next.js App
    R[Root Layout]
    DL[Dashboard Layout]
    P[Dashboard Page]
    C[UI Components]
    D[Data Layer]
  end

  R --> DL --> P --> C
  C --> D
```

- Root layout applies dark theme and fonts
- Dashboard layout composes `Sidebar`, mobile header, and content
- Page aggregates KPI cards, charts, alerts, and transactions
- Components are client/interactive; data comes from providers

## Component Map
```mermaid
flowchart LR
  Header --> KPI[Metric Cards]
  KPI --> Charts[ChartCard + ChartsExtra]
  Charts --> Table[TransactionsTable]
  Charts --> Alerts[AlertsPanel]
```

Key files:
- `src/app/dashboard/layout.tsx` — page frame
- `src/app/dashboard/page.tsx` — composition root for modules
- `src/components/Sidebar.tsx` — navigation
- `src/components/Header.tsx` — gradient header
- `src/components/ChartCard.tsx`, `src/components/ChartsExtra.tsx`
- `src/components/TransactionsTable.tsx`
- `src/components/AlertsPanel.tsx`

## Data Layer
Current: `src/lib/data.ts` exports mock series and arrays. Replace with:
- `getServerSideProps` alternative is App Router `fetch()` in Server Components
- Client components use SWR/React Query or `useEffect`+`fetch` for deltas

Recommended shape:
```ts
// Example client hook for alerts (WS)
function useAlerts() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  useEffect(() => {
    const ws = new WebSocket(process.env.NEXT_PUBLIC_ALERTS_WS!);
    ws.onmessage = (e) => setAlerts((prev) => [JSON.parse(e.data), ...prev].slice(0, 100));
    return () => ws.close();
  }, []);
  return alerts;
}
```

## State & Interactivity
- Keep state local to components (filters, pagination)
- Lift only cross-cutting state (theme/tenant) to context

## Performance
- Use `ResponsiveContainer` for charts
- Prefer Server Components for static shells; keep charts as client components
- Stagger animations (Framer Motion) with small delays; avoid heavy layout thrash
- Code-split heavy modules if needed

## Theming
- Dark-first via `html.dark` and CSS variables in `globals.css`
- Palette baked into inline styles and Tailwind utilities

## Accessibility
- Focus rings, readable contrasts, semantic headings
- Table rows and chips include text labels in addition to color

## Deployment
- Static assets served by Next; edge caching for images/svg
- Environment variables for API base and WS URL: `NEXT_PUBLIC_API_BASE`, `NEXT_PUBLIC_ALERTS_WS` 