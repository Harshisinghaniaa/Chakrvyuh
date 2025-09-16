# Data Models

Current implementation uses mock data in `src/lib/data.ts`. Replace with live API responses when backend is ready.

## Transactions
```ts
interface TransactionItem {
  id: string;
  userId: string;
  amount: number; // INR
  mode: 'UPI ID' | 'QR Code' | 'Phone Number';
  location: string; // city, state
  riskScore: number; // 0-100
  status: 'Flagged' | 'Under Review' | 'Safe';
  timestamp: string; // ISO or relative
}
```

## Alerts
```ts
interface AlertItem {
  id: string;
  title: string;
  description: string;
  timestamp: string; // e.g., '2m ago' or ISO
}
```

## Charts
- `trends`: `{ name: string; transactions: number; fraud: number }[]`
- `accuracy`: `{ name: string; accuracy: number }[]`
- `suspiciousVsNormal`: `{ name: string; normal: number; suspicious: number }[]`
- `fraudPatterns`: `{ name: string; phishing: number; upi_mule: number; qr_spoof: number }[]`
- `riskDistribution`: `{ name: 'Low'|'Medium'|'High'|'Critical'; value: number }[]`

## Future API Contracts (proposed)
- GET `/metrics/summary` → KPI cards
- GET `/charts/trends` → time series datasets
- GET `/transactions?limit=50&cursor=...` → paginated transactions
- GET `/alerts?limit=20` and WS `/alerts/stream` → alerts feed

Responses should include server timestamps and stable IDs; use cursor-based pagination for tables and lists. 