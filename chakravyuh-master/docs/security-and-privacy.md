# Security & Privacy

This dashboard surfaces sensitive operational intelligence. Follow these controls:

## Data Handling
- Minimize PII in the UI; prefer pseudonymous IDs
- Display only operationally necessary fields
- Implement role-based access (RBAC) for pages and components

## Transport
- HTTPS everywhere
- Quantum-secured alert channel for integrity and non-repudiation (tamper-evident signatures)
- Validate signatures server-side before emitting to UI

## Storage
- Avoid client-side persistent storage for sensitive data
- If caching, encrypt at rest and set short TTLs

## Browser Security
- Set CSP: disallow inline scripts; allow only required origins
- Use `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`
- SameSite=strict cookies; secure and HttpOnly

## Observability
- Audit log all admin actions (exports, settings changes)
- Telemetry must not include sensitive payloads

## Incident Response
- Prominent alerting and escalation channels
- Runbooks for fraud spikes, data exposure, or channel anomalies

## Future Hardening
- SSO + MFA for analysts
- Private network ingress for API gateway
- Confidential computing for ML scoring if supported 