# DriveOps Growth Console — Product Spec

**Version:** 1.0 — MVP Draft  
**Date:** 2026-05-20  
**Status:** Draft  
**Author:** Portfolio Case Study (fictional)

---

## Executive Summary

The DriveOps Growth Console is a specialized delivery operations platform designed to give operators, program managers, and compliance teams a unified control plane for high-stakes delivery workflows — healthcare specimen transport, large-order catering, and multi-stop pharmaceutical routes. The platform surfaces at-risk orders early with severity-tiered intervention paths, enforces Dasher eligibility through structured readiness gates, provides a composable workflow harness for new program types, and closes the feedback loop with operational and growth metrics. The MVP targets three markets, two partner tiers, and two specialized route types, with a path to durable platform scale by end of Year 1.

---

## Problem Statement

Specialized delivery programs — healthcare, catering, compliance-sensitive routes — operate without a unified control layer. Key failure modes today:

- At-risk orders are invisible until SLA breach — no early warning, no recommended actions.
- Dasher onboarding to specialized programs is unstructured — no eligibility gate, no compliance checklist, no audit trail.
- Partner SLA accountability is reactive — breaches are noticed after the fact, not prevented.
- Each new workflow type (new route, new partner tier) is built bespoke — there are no reusable primitives.
- Escalation paths are manual and tribal — no structured routing by severity or route type.

The result: higher defect rates, SLA penalties, compliance exposure, and operational toil on both the ops and engineering sides.

---

## Target Users

| User | Job | Primary Need |
|---|---|---|
| Ops Agents | Monitor live order queue, intervene on at-risk orders | Fast, action-oriented view with recommended next steps |
| Program Managers | Manage Dasher onboarding and readiness | Compliance status, manual review gate, certification tracking |
| Partner Account Managers | Monitor SLA health for assigned partners | Breach history, proactive alerts, remediation coordination |
| Compliance & Risk | Audit eligibility decisions, review event trails | Complete audit trail with actor, action, timestamp |
| Engineering & Platform Teams | Build new route type integrations | Clean API contracts, typed inputs/outputs, SLA documentation |
| Leadership | Executive program health view | On-time rate, defect rate, growth signal, partner SLA health |

---

## Jobs to Be Done

1. **When** I see an at-risk order, **I want** to understand severity and recommended action instantly, **so** I can intervene before SLA breach.
2. **When** onboarding a Dasher to a specialized program, **I want** to verify all eligibility gates are complete, **so** I don't assign an unqualified Dasher to a compliance-sensitive route.
3. **When** a partner SLA is trending toward breach, **I want** proactive notification and breach context, **so** I can communicate with the partner before they complain.
4. **When** building a new route type integration, **I want** to compose from existing workflow primitives, **so** I don't rebuild onboarding, escalation, and audit from scratch.
5. **When** reviewing a compliance incident, **I want** a complete audit trail with actor, action, and timestamp, **so** I can answer regulatory questions accurately.

---

## MVP Scope

### Phase 1 — Control (Weeks 1–8)
- At-risk order detection with severity scoring (deterministic rules, not ML)
- Recommended action surface per order type
- Partner SLA tracking for 2 enterprise tiers
- Dasher readiness checklist for healthcare + catering programs
- Manual review gate with audit record
- Escalation workflow with severity-based routing
- Audit event ledger for all state changes

### Phase 2 — Platform (Weeks 9–16)
- Workflow harness API with typed contracts
- Partner notification service (webhook + email)
- Metrics dashboard with weekly trend data
- Support tooling integration for escalation triage
- Route certification module

### Phase 3 — Scale (Weeks 17–24)
- ML-based risk scoring (replacing deterministic rules)
- Partner self-service SLA portal
- Real-time Dasher telemetry integration
- Multi-market and multi-region support
- Program growth analytics and cohort reporting

---

## Non-Goals (MVP)

- Consumer-facing app or Dasher-facing mobile experience changes
- Restaurant or merchant-side tooling
- Real-time GPS tracking UI (telemetry is consumed, not displayed in MVP)
- ML or predictive risk models in Phase 1
- Multi-region deployment in MVP
- Self-service partner configuration portal
- Financial or billing system integration

---

## User Journeys

### Ops Agent: Intervene on Critical Order
1. Agent opens Operations Dashboard
2. Critical order with 8-min window appears at top of at-risk queue
3. Agent reads severity, risk reason, and recommended action (Reassign Dasher)
4. Agent clicks action — system confirms and logs intervention
5. Audit event created; partner notification triggered automatically

### Program Manager: Certify a Dasher
1. PM opens Dasher Readiness dashboard
2. Identifies Dasher with low readiness and "In Training" status
3. Expands detail row — sees training complete, compliance in progress
4. Schedules compliance review via manual review gate
5. System records review request; Dasher status updates to Pending Review

### Engineer: Add a New Route Type
1. Engineer reviews Workflow Harness API docs
2. Identifies Validate Eligibility and Assign Route as composable steps
3. Implements new route type config with custom eligibility rules
4. Registers new route type — Onboard Dasher and Audit Event work without modification
5. Metrics and SLA tracking picked up automatically by platform layer

---

## Data Model (Core Entities)

```
Order {
  id, route_type, partner_id, dasher_id, status, severity,
  pickup_eta, dropoff_deadline, sla_at_risk, risk_reason,
  window_remaining_minutes, recommended_action
}

DasherProfile {
  id, name, market_id, status, specializations[],
  readiness_score, last_activity, completed_orders,
  checklist {
    training, healthcare_eligibility, catering_readiness,
    compliance, equipment, route_certification, manual_review
  }
}

Partner {
  id, name, contract_tier, sla_target,
  notification_config { webhook_url, email, sms },
  sla_history[]
}

WorkflowEvent {
  id, workflow_step_id, actor_id, entity_type, entity_id,
  action, payload, timestamp, audit_hash
}

EscalationTicket {
  id, order_id, severity, route_type, reason,
  assigned_agent_id, status, resolution_type,
  root_cause, created_at, resolved_at
}
```

---

## API Surface

| Method | Path | Description |
|---|---|---|
| POST | `/api/workflow/onboard-dasher` | Initialize Dasher profile and checklist |
| POST | `/api/workflow/validate-eligibility` | Run eligibility rule engine |
| POST | `/api/workflow/assign-route` | Match Dasher to order and lock assignment |
| GET | `/api/orders/at-risk` | Fetch severity-sorted at-risk order queue |
| POST | `/api/orders/:id/action` | Execute recommended action for an order |
| GET | `/api/partners/:id/sla` | Fetch SLA health and breach history |
| POST | `/api/escalations` | Create escalation ticket with severity routing |
| GET | `/api/dashers/:id/readiness` | Fetch full checklist state for a Dasher |
| POST | `/api/audit/events` | Append immutable audit record |
| GET | `/api/metrics/summary` | Fetch operational metric summary |

---

## Workflow Model

The platform uses a composable step model. Each workflow step declares its inputs, outputs, triggers, and side effects as a typed contract. Steps are stateless — all state is carried in the event stream. New workflows compose existing steps; new route types register their eligibility config without modifying step implementations.

**Workflow Steps:**

| ID | Name | Category | SLA | Retryable |
|---|---|---|---|---|
| wf-001 | Onboard Dasher | Onboarding | Profile created within 60s | Yes |
| wf-002 | Validate Eligibility | Compliance | Result in <500ms p99 | No |
| wf-003 | Assign Route | Assignment | Assignment within 90s | Yes |
| wf-004 | Monitor Risk | Monitoring | Risk event latency <30s | No |
| wf-005 | Trigger Escalation | Escalation | Critical acknowledged within 2 min | No |
| wf-006 | Notify Partner | Escalation | Delivery within 10s | Yes |
| wf-007 | Capture Resolution | Resolution | Archived within 5 min | Yes |
| wf-008 | Audit Event | Compliance | Written within 1s | Yes |

---

## Metrics & Success Criteria

| Metric | Phase 1 Target | Notes |
|---|---|---|
| On-Time Rate | ≥ 94% | Specialized routes; target ≥ 96% by Phase 2 |
| Defect Rate | ≤ 2% | Orders with quality issues or SLA breaches |
| Intervention Rate | ≤ 7% Phase 1, ≤ 5% Phase 2 | Manual ops actions per order volume |
| Dasher Readiness | ≥ 85% eligible pool | Certified Dashers available for specialized routes |
| Partner SLA Health | ≥ 92% Phase 1, ≥ 95% Phase 2 | Partners meeting contracted SLA targets |
| Program Growth Signal | +15% MoM volume | Specialized delivery program order volume |

---

## Risks & Mitigations

| Risk | Severity | Mitigation |
|---|---|---|
| Eligibility rule complexity | High | Deterministic rules in MVP; config-driven in Phase 2 |
| Healthcare data privacy | Critical | PII minimization; healthcare metadata masked in non-compliance views |
| Dasher pool eligibility too small | Medium | Readiness dashboard gives PMs pipeline visibility; waiver mechanism with audit trail |
| SLA clock drift under load | High | Server-side monotonic timestamps; server-time for risk events |
| Partner notification delivery failures | Medium | Retry with exponential backoff; delivery receipt in audit trail |

---

## Rollout Plan

| Phase | Timeline | Scope | Gate |
|---|---|---|---|
| Internal Alpha | Week 1–2 | 3 ops agents, 1 market, manual data seeding | Ops team daily standup sign-off |
| Closed Beta | Week 3–4 | 2 enterprise partners, SLA tracking, healthcare program in SF | Partner NDA + ops lead approval |
| Phase 1 GA | Week 5–8 | 3 markets, 5 partners, 2 route types, full audit trail | Defect rate ≤ 2%, on-time ≥ 93% |
| Phase 2 Platform | Week 9–16 | Workflow harness API, partner notifications, route cert | Adjacent team adoption ≥ 1 new route type |

---

## Open Questions

1. How do we handle cross-market Dasher eligibility? (e.g., certified in SF, onboarding in Oakland)
2. What's the SLA credit model when a breach is caused by a partner (not operational failure)?
3. Should manual review approvals be time-limited, or indefinitely valid until checklist change?
4. How does the rules engine handle conflicting eligibility signals (e.g., certified but equipment gap)?
5. What's the right cadence and format for partner-facing SLA reports?
6. Should the workflow harness be exposed as an internal SDK or an HTTP API?

---

## Why This Shows Product & Engineering Leadership

**Systems thinking over feature thinking.** The workflow harness is infrastructure, not UI. The second program type costs a fraction of the first because the primitives already exist. This is how platform teams compound.

**Empathy for multiple stakeholders.** Ops agents need speed and clarity. Compliance needs audit trails. Engineers need clean contracts. PMs need onboarding control. Each module speaks to a different job — without requiring a different tool.

**Operational readiness is designed in.** Compliance, audit, manual review, and SLA accountability are first-class — not retrofitted after an incident. This reflects experience with the true cost of compliance debt.

**Measurable quality, not vibes.** Every principle in this spec maps to a metric. The spec answers "how will we know it's working?" for every decision.

**Explicit scope management.** Non-goals are documented. Open questions are surfaced. Phase boundaries are clear. This is how you build trust with stakeholders — you decide what's not in scope as carefully as what is.

**0→1 with a path to durable scale.** Phase 1 is minimal and delivers real ops value. Phase 3 is a platform. The architecture makes that path credible from day one — because the event stream, rules engine separation, and composable workflow model are already in place.

---

*This is a fictional portfolio case study. All data, company names, and organizational details are invented for demonstration purposes.*
