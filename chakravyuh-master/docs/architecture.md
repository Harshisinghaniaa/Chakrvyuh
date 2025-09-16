# Trinetra Architecture (End-to-End)

This document provides the full architecture for Trinetra — from user to UI, API gateway, streaming and ML services, graph analytics, alerting via a quantum-secured channel, and storage.

## 1) System Context
```mermaid
flowchart LR
  Analyst[Analyst / SOC]
  Admin[Admin]
  subgraph Client
    UI[Trinetra Dashboard (Next.js)]
  end
  subgraph Platform
    APIGW[API Gateway]
    AUTH[Auth (OIDC/JWT)]
    ALERTS[Alerts Service]
    SCORE[ML Scoring Service]
    GRAPH[Graph/Entity Service]
    QM[Quantum-Secured Channel]
    BUS[(Event Bus)]
    STORE[(Events Store)]
    CFG[(Config & Secrets)]
  end

  Analyst -- HTTPS --> UI
  Admin -- HTTPS --> UI
  UI -- REST/WS --> APIGW
  APIGW -- OIDC --> AUTH
  APIGW -- publish/subscribe --> BUS
  APIGW -- read --> STORE
  APIGW -- request --> ALERTS
  ALERTS -- verify --> QM
  SCORE -- consume --> BUS
  SCORE -- write --> STORE
  SCORE -- enrich --> GRAPH
  GRAPH -- read/write --> STORE
  CFG -.-> SCORE
  CFG -.-> APIGW
  CFG -.-> ALERTS
```

## 2) Container View (C4-ish)
```mermaid
flowchart TB
  subgraph WebApp[Web Application]
    App[Next.js App Router]
    Sidebar[Sidebar]
    Header[Header]
    KPI[Metric Cards]
    Charts[Charts (Recharts)]
    Table[Transactions Table]
    Alerts[Alerts Panel]
  end

  subgraph Backend[Backend Services]
    GATE[API Gateway]
    AUTH[Auth]
    SCORER[Scoring Workers]
    GRAPH[Graph Service]
    ALERTSVC[Alerts Service]
    QCHAN[Quantum Channel]
    BUS[(Event Bus)]
    DB[(Events/OLAP Store)]
    CACHE[(Redis Cache)]
  end

  App --> GATE
  Sidebar --> App
  Header --> App
  KPI --> App
  Charts --> App
  Table --> App
  Alerts --> App
  GATE --> AUTH
  GATE <--> CACHE
  GATE --> DB
  GATE -- stream --> BUS
  SCORER -- consume --> BUS
  SCORER --> DB
  SCORER --> GRAPH
  GRAPH --> DB
  ALERTSVC --> QCHAN
  GATE --> ALERTSVC
```

## 3) Component View (Dashboard)
```mermaid
flowchart LR
  Layout[Root + Dashboard Layout]
  Page[Dashboard Page]
  Header --> Page
  Sidebar --> Page
  KPICards[Cards: Total, Suspicious, Risk, Alerts] --> Page
  ChartCard[TransactionTrends + Accuracy] --> Page
  ChartsExtra[SuspiciousVsNormal, FraudPatterns, RiskDonut] --> Page
  AlertsPanel --> Page
  TransactionsTable --> Page
  Data[Data Providers (REST/WS)] --> Page

  Layout --> Page
```

Key source files:
- `src/app/dashboard/layout.tsx` — layout shell
- `src/app/dashboard/page.tsx` — composition root
- Components: `Header`, `Sidebar`, `ChartCard`, `ChartsExtra`, `TransactionsTable`, `AlertsPanel`
- Data (mock): `src/lib/data.ts` → replace with REST/WS

## 4) Data Flow (Events → Scores → UI)
```mermaid
flowchart LR
  Ingest[Payment/Signals Ingestion] --> BUS[(Event Bus)]
  BUS -->|batched/stream| SCORER[Scoring]
  SCORER -->|scores + labels| DB[(Events Store)]
  SCORER -->|entities| GRAPH[Graph]
  GRAPH -->|enriched context| DB
  DB -->|summaries| GATE[API Gateway]
  BUS -->|derived alerts| ALERTSVC[Alerts Service]
  ALERTSVC -->|sign & verify| QCHAN[Quantum Channel]
  QCHAN -->|verified alerts| GATE
  GATE -->|REST| UI[Dashboard]
  GATE -->|WebSocket| UI
```

UI consumption patterns:
- Metrics and historical charts via REST (server components or client fetch)
- Live alerts via WebSocket; optional live transaction deltas via WS/SSE

## 5) Alerting Sequence (Quantum-Secured)
```mermaid
sequenceDiagram
  participant ING as Ingestion
  participant SCO as Scoring
  participant ALT as Alerts Service
  participant QCH as Quantum Channel
  participant API as API Gateway
  participant UI as Dashboard

  ING->>SCO: Transaction/Signal Event
  SCO->>ALT: High-risk flag (payload)
  ALT->>QCH: Sign + publish alert
  QCH-->>ALT: Tamper-evident confirmation
  ALT-->>API: Verified alert
  API-->>UI: WS alert message
  UI->>UI: Render alert with timestamp/severity
```

## 6) Deployment Topology
```mermaid
flowchart TB
  subgraph Client Edge
    Browser[Browser]
    CDN[CDN/Edge]
  end
  subgraph App Tier
    Next[Next.js Server]
    APIGW[API Gateway]
  end
  subgraph Data & ML
    Bus[(Event Bus)]
    Scorers[Scoring Workers]
    GraphDB[(Graph DB)]
    Events[(Events/OLAP Store)]
    Cache[(Redis)]
    Alerts[Alerts Service]
    Quantum[Quantum Channel]
  end

  Browser --> CDN --> Next
  Next --> APIGW
  APIGW --> Events
  APIGW --> Cache
  APIGW --> Alerts
  Alerts --> Quantum
  Scorers --> Events
  Scorers --> GraphDB
  Bus --> Scorers
```

## 7) Security Overview
- Authentication: OIDC/JWT with short-lived access tokens; refresh via secure path
- Authorization: RBAC (analyst, lead, admin) enforced at API and UI route level
- Transport: TLS 1.2+; quantum-secured channel for integrity and non-repudiation of alerts
- Data: PII minimization, encryption at rest; tokenized identifiers where possible
- Browser: CSP, XFO, HSTS, Referrer-Policy, same-site secure cookies
- Services: mTLS, request signing, replay protection for ingestion

## 8) Observability & SLOs
- Tracing across ingestion → scoring → alerts → gateway
- Metrics: throughput, latency, FP/FN rates, drift, alert delivery SLOs
- Logs: structured, privacy-safe; audit logs for sensitive actions

## 9) Scalability
- Horizontal scaling of Next.js server, API gateway, scoring workers
- Event bus with DLQs and backpressure
- Canary deployments for model updates; feature flags for UI rollouts

## 10) Extensibility
- Plugin interface for new detectors (model registry)
- Additional channels (email/SMS/push) via Alerts Service adapters
- Multi-tenant support with per-tenant keys and quotas 