# Backend Architecture (Proposed)

The dashboard ships with mock data. This document outlines a production-ready backend for Trinetra.

## Services
- API Gateway: REST + WebSocket; authentication, rate limiting, request signing
- Scoring Service: ML fraud detection (online + batch)
- Graph Service: entity resolution, cluster detection (mule rings)
- Alerts Service: validates and publishes quantum-secured alerts
- Ingestion: payment events, device intel, carrier signals

## Data Stores
- Events Store (append-only): raw and enriched transactions
- Graph DB: relationships, clusters, campaign edges
- Cache: Redis for hot metrics and sessions
- Warehouse/Lake: historical analytics and model training

## Streaming
- Kafka/PubSub topics for events and alerts
- Exactly-once or idempotent processing required for alerting paths

## API Design
- REST for summaries and historical queries
- WebSocket/SSE for alerts and live transaction deltas

### Endpoints (suggested)
- GET `/v1/metrics/summary`
- GET `/v1/charts/trends`
- GET `/v1/transactions?limit=&cursor=&filters=...`
- GET `/v1/alerts?limit=...`
- WS `/v1/alerts/stream`

```mermaid
flowchart LR
  Ingest[Ingestion] --> Bus[(Event Bus)]
  Bus --> Score[Scoring]
  Score --> Alerts[Alerts Service]
  Alerts --> QM[Quantum Channel]
  QM --> API[API Gateway]
  API --> UI[Dashboard]
  Score --> Graph[Graph Service]
  Graph --> API
  Score --> Store[(Events Store)]
  Store --> API
```

## Security
- mTLS between services
- JWT/OIDC for user auth; RBAC (roles: analyst, lead, admin)
- Request signing and replay protection for ingestion endpoints
- Strict PII handling; keyed encryption for sensitive fields

## Observability
- Distributed tracing across ingestion → scoring → alerts
- Metrics for throughput, model latency, precision/recall, false positives
- Audit logs for admin operations

## Scaling
- Horizontally scale scoring workers and API
- Backpressure and DLQs on event pipelines
- Canary and blue/green deployments for model changes 