import {
  FileText,
  Users,
  Target,
  BarChart3,
  AlertTriangle,
  Rocket,
  HelpCircle,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

function Section({
  id,
  icon: Icon,
  title,
  children,
}: {
  id: string;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-16 space-y-3">
      <div className="flex items-center gap-2">
        <Icon className="h-5 w-5 text-primary" />
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {children}
      <Separator />
    </section>
  );
}

function ProseCard({ children }: { children: React.ReactNode }) {
  return (
    <Card className="border-border">
      <CardContent className="pt-4 text-sm text-muted-foreground leading-relaxed space-y-2">
        {children}
      </CardContent>
    </Card>
  );
}

const toc = [
  { id: "summary", label: "Executive Summary" },
  { id: "problem", label: "Problem Statement" },
  { id: "users", label: "Target Users" },
  { id: "jtbd", label: "Jobs to Be Done" },
  { id: "mvp", label: "MVP Scope" },
  { id: "nongoals", label: "Non-Goals" },
  { id: "journeys", label: "User Journeys" },
  { id: "data-model", label: "Data Model" },
  { id: "api", label: "API Surface" },
  { id: "workflow", label: "Workflow Model" },
  { id: "metrics", label: "Metrics" },
  { id: "risks", label: "Risks & Mitigations" },
  { id: "rollout", label: "Rollout Plan" },
  { id: "questions", label: "Open Questions" },
  { id: "leadership", label: "Leadership Signal" },
];

export default function SpecPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* TOC sidebar */}
        <aside className="lg:w-52 shrink-0">
          <div className="sticky top-20">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">
              Contents
            </p>
            <nav className="space-y-1">
              {toc.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="block text-xs text-muted-foreground hover:text-foreground transition-colors py-0.5"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="mt-6 rounded-lg border border-border bg-muted/30 p-3">
              <p className="text-[10px] text-muted-foreground">
                A full SPEC.md version of this document is included in the repository root.
              </p>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1 space-y-8 min-w-0">
          {/* Title block */}
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Product Spec</Badge>
              <Badge variant="outline">v1.0 — MVP</Badge>
              <Badge variant="outline">Mock Case Study</Badge>
            </div>
            <h1 className="text-3xl font-bold">
              DriveOps Growth Console
            </h1>
            <p className="text-muted-foreground text-sm">
              Author: Portfolio Case Study &nbsp;·&nbsp; Date: 2026-05-20 &nbsp;·&nbsp; Status: Draft
            </p>
          </div>

          {/* Executive Summary */}
          <Section id="summary" icon={FileText} title="Executive Summary">
            <ProseCard>
              <p>
                The DriveOps Growth Console is a specialized delivery operations
                platform designed to give operators, program managers, and
                compliance teams a unified control plane for high-stakes delivery
                workflows — healthcare specimen transport, large-order catering,
                and multi-stop pharmaceutical routes. The platform surfaces
                at-risk orders early with severity-tiered intervention paths,
                enforces Dasher eligibility through structured readiness gates,
                provides a composable workflow harness for new program types,
                and closes the feedback loop with operational and growth metrics.
                The MVP targets three markets, two partner tiers, and two
                specialized route types, with a path to durable platform scale
                by end of Year 1.
              </p>
            </ProseCard>
          </Section>

          {/* Problem Statement */}
          <Section id="problem" icon={AlertTriangle} title="Problem Statement">
            <ProseCard>
              <p>
                Specialized delivery programs — healthcare, catering,
                compliance-sensitive routes — operate without a unified control
                layer. Key failure modes today:
              </p>
              <ul className="list-disc pl-4 space-y-1 text-sm">
                <li>At-risk orders are invisible until SLA breach — no early warning, no recommended actions.</li>
                <li>Dasher onboarding to specialized programs is unstructured — no eligibility gate, no compliance checklist, no audit trail.</li>
                <li>Partner SLA accountability is reactive — breaches are noticed after the fact, not prevented.</li>
                <li>Each new workflow type (new route, new partner tier) is built bespoke — there are no reusable primitives.</li>
                <li>Escalation paths are manual and tribal — no structured routing by severity or route type.</li>
              </ul>
              <p>
                The result: higher defect rates, SLA penalties, compliance
                exposure, and operational toil on both the ops and engineering
                sides.
              </p>
            </ProseCard>
          </Section>

          {/* Target Users */}
          <Section id="users" icon={Users} title="Target Users">
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  role: "Ops Agents",
                  desc: "Monitor live order queue, intervene on at-risk orders, escalate to support. Need a fast, action-oriented view with clear recommended next steps.",
                },
                {
                  role: "Program Managers",
                  desc: "Manage Dasher onboarding and readiness for specialized programs. Review compliance status, approve manual review gates, track certification.",
                },
                {
                  role: "Partner Account Managers",
                  desc: "Monitor SLA health for assigned partners, review breach history, coordinate notifications and remediation.",
                },
                {
                  role: "Compliance & Risk",
                  desc: "Audit eligibility decisions, review event trails, confirm that compliance checklists are enforced and waiver decisions are documented.",
                },
                {
                  role: "Engineering & Platform Teams",
                  desc: "Use workflow primitives to build new integrations. Need clear API contracts, input/output schemas, and SLA documentation.",
                },
                {
                  role: "Leadership",
                  desc: "Executive view of program health — on-time rate, defect rate, growth signal, partner SLA health, and Dasher readiness.",
                },
              ].map(({ role, desc }) => (
                <Card key={role} className="border-border">
                  <CardContent className="pt-4 space-y-1">
                    <p className="font-semibold text-sm">{role}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>

          {/* Jobs to Be Done */}
          <Section id="jtbd" icon={Target} title="Jobs to Be Done">
            <div className="space-y-2">
              {[
                ["When I see an at-risk order", "I want to understand the severity and recommended action instantly", "so I can intervene before SLA breach."],
                ["When onboarding a Dasher to a specialized program", "I want to verify all eligibility gates are complete", "so I don't assign an unqualified Dasher to a compliance-sensitive route."],
                ["When a partner SLA is trending toward breach", "I want proactive notification and breach context", "so I can communicate with the partner before they complain."],
                ["When building a new route type integration", "I want to compose from existing workflow primitives", "so I don't rebuild onboarding, escalation, and audit from scratch."],
                ["When reviewing a compliance incident", "I want a complete audit trail with actor, action, and timestamp", "so I can answer regulatory questions accurately."],
              ].map(([when, want, so], i) => (
                <div key={i} className="rounded-lg border border-border p-3 space-y-1 text-sm">
                  <span className="text-muted-foreground">{when},</span>
                  <span className="font-medium"> {want}</span>
                  <span className="text-muted-foreground">, {so}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* MVP Scope */}
          <Section id="mvp" icon={CheckCircle2} title="MVP Scope">
            <ProseCard>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-foreground mb-1">Phase 1 — Control (Weeks 1–8)</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs">
                    <li>At-risk order detection with severity scoring (deterministic rules, not ML)</li>
                    <li>Recommended action surface per order type</li>
                    <li>Partner SLA tracking for 2 enterprise tiers</li>
                    <li>Dasher readiness checklist for healthcare + catering programs</li>
                    <li>Manual review gate with audit record</li>
                    <li>Escalation workflow with severity-based routing</li>
                    <li>Audit event ledger for all state changes</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Phase 2 — Platform (Weeks 9–16)</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs">
                    <li>Workflow harness API with typed contracts</li>
                    <li>Partner notification service (webhook + email)</li>
                    <li>Metrics dashboard with weekly trend data</li>
                    <li>Support tooling integration for escalation triage</li>
                    <li>Route certification module</li>
                  </ul>
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">Phase 3 — Scale (Weeks 17–24)</p>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs">
                    <li>ML-based risk scoring (replacing deterministic rules)</li>
                    <li>Partner self-service SLA portal</li>
                    <li>Real-time Dasher telemetry integration</li>
                    <li>Multi-market and multi-region support</li>
                    <li>Program growth analytics and cohort reporting</li>
                  </ul>
                </div>
              </div>
            </ProseCard>
          </Section>

          {/* Non-Goals */}
          <Section id="nongoals" icon={AlertTriangle} title="Non-Goals (MVP)">
            <ProseCard>
              <ul className="list-disc pl-4 space-y-1 text-sm">
                <li>Consumer-facing app or Dasher-facing mobile experience changes</li>
                <li>Restaurant or merchant-side tooling</li>
                <li>Real-time GPS tracking UI (telemetry is consumed, not displayed in MVP)</li>
                <li>ML or predictive risk models in Phase 1</li>
                <li>Multi-region deployment in MVP</li>
                <li>Self-service partner configuration portal</li>
                <li>Financial or billing system integration</li>
              </ul>
            </ProseCard>
          </Section>

          {/* User Journeys */}
          <Section id="journeys" icon={Users} title="Key User Journeys">
            <div className="space-y-4">
              {[
                {
                  title: "Ops Agent: Intervene on Critical Order",
                  steps: [
                    "Agent opens Operations Dashboard",
                    "Critical order with 8-min window appears at top of at-risk queue",
                    "Agent reads severity, risk reason, and recommended action (Reassign Dasher)",
                    "Agent clicks action — system confirms and logs intervention",
                    "Audit event created; partner notification triggered automatically",
                  ],
                },
                {
                  title: "Program Manager: Certify a Dasher",
                  steps: [
                    "PM opens Dasher Readiness dashboard",
                    "Identifies Derek Willis (45% readiness, In Training)",
                    "Expands detail row — sees training complete, compliance in progress",
                    "Schedules compliance review via manual review gate",
                    "System records review request; Dasher status updates to Pending Review",
                  ],
                },
                {
                  title: "Engineer: Add a New Route Type",
                  steps: [
                    "Engineer reviews Workflow Harness API docs",
                    "Identifies Validate Eligibility and Assign Route as composable steps",
                    "Implements new route type config with custom eligibility rules",
                    "Registers new route type — Onboard Dasher and Audit Event work without modification",
                    "Metrics and SLA tracking picked up automatically by platform layer",
                  ],
                },
              ].map(({ title, steps }) => (
                <Card key={title} className="border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm">{title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="space-y-1">
                      {steps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="font-mono text-[10px] text-primary shrink-0 mt-0.5 w-4">
                            {i + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </CardContent>
                </Card>
              ))}
            </div>
          </Section>

          {/* Data Model */}
          <Section id="data-model" icon={FileText} title="Data Model (Core Entities)">
            <div className="space-y-3">
              {[
                {
                  entity: "Order",
                  fields: "id, route_type, partner_id, dasher_id, status, severity, pickup_eta, dropoff_deadline, sla_at_risk, risk_reason",
                },
                {
                  entity: "DasherProfile",
                  fields: "id, name, market_id, status, specializations[], readiness_score, checklist{training, healthcare_eligibility, catering_readiness, compliance, equipment, route_cert, manual_review}",
                },
                {
                  entity: "Partner",
                  fields: "id, name, contract_tier, sla_target, notification_config{webhook_url, email, sms}, sla_history[]",
                },
                {
                  entity: "WorkflowEvent",
                  fields: "id, workflow_step_id, actor_id, entity_type, entity_id, action, payload, timestamp, audit_hash",
                },
                {
                  entity: "EscalationTicket",
                  fields: "id, order_id, severity, route_type, reason, assigned_agent_id, status, resolution_type, root_cause, created_at, resolved_at",
                },
              ].map(({ entity, fields }) => (
                <div key={entity} className="rounded-lg border border-border p-3 space-y-1">
                  <p className="font-mono text-xs font-bold text-primary">{entity}</p>
                  <p className="font-mono text-[11px] text-muted-foreground break-all leading-relaxed">{fields}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* API Surface */}
          <Section id="api" title="API Surface" icon={FileText}>
            <div className="space-y-2">
              {[
                ["POST", "/api/workflow/onboard-dasher", "Initialize Dasher profile and checklist"],
                ["POST", "/api/workflow/validate-eligibility", "Run eligibility rule engine for a Dasher + route type"],
                ["POST", "/api/workflow/assign-route", "Match Dasher to order and lock assignment"],
                ["GET", "/api/orders/at-risk", "Fetch severity-sorted at-risk order queue"],
                ["POST", "/api/orders/:id/action", "Execute recommended action for an order"],
                ["GET", "/api/partners/:id/sla", "Fetch SLA health and breach history for a partner"],
                ["POST", "/api/escalations", "Create escalation ticket with severity routing"],
                ["GET", "/api/dashers/:id/readiness", "Fetch full checklist state for a Dasher"],
                ["POST", "/api/audit/events", "Append immutable audit record"],
                ["GET", "/api/metrics/summary", "Fetch operational metric summary"],
              ].map(([method, path, desc]) => (
                <div key={path} className="flex flex-col sm:flex-row sm:items-center gap-1.5 rounded-lg border border-border px-3 py-2">
                  <span
                    className={`font-mono text-[10px] font-bold w-10 shrink-0 ${method === "GET" ? "text-green-600" : "text-blue-600"}`}
                  >
                    {method}
                  </span>
                  <span className="font-mono text-xs text-foreground">{path}</span>
                  <span className="text-xs text-muted-foreground sm:ml-auto">{desc}</span>
                </div>
              ))}
            </div>
          </Section>

          {/* Workflow Model */}
          <Section id="workflow" title="Workflow Model" icon={FileText}>
            <ProseCard>
              <p>
                The platform uses a composable step model. Each workflow step
                declares its inputs, outputs, triggers, and side effects as a
                typed contract. Steps are stateless — all state is carried in
                the event stream. New workflows compose existing steps;
                new route types register their eligibility config without
                modifying step implementations.
              </p>
              <p>
                Retryable steps use idempotency keys. Non-retryable steps
                (eligibility validation, escalation creation) require the caller
                to handle failures explicitly. All steps emit audit events.
                The rules engine evaluates risk thresholds asynchronously and
                emits risk events consumed by the assignment and notification
                services.
              </p>
            </ProseCard>
          </Section>

          {/* Metrics */}
          <Section id="metrics" icon={BarChart3} title="Metrics & Success Criteria">
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                { metric: "On-Time Rate", target: "≥ 96% (specialized routes)", current: "94.7% → improving" },
                { metric: "Defect Rate", target: "≤ 1.5%", current: "2.1% → declining (good)" },
                { metric: "Intervention Rate", target: "≤ 5% (Phase 2)", current: "7.3% → declining" },
                { metric: "Dasher Readiness", target: "≥ 90% eligible pool", current: "76.4% → improving" },
                { metric: "Partner SLA Health", target: "≥ 95% of partners meeting target", current: "88.3% → needs work" },
                { metric: "Program Growth Signal", target: "+ 15% MoM volume", current: "23.8% → exceeding" },
              ].map(({ metric, target, current }) => (
                <div key={metric} className="rounded-lg border border-border p-3 space-y-1">
                  <p className="font-semibold text-sm">{metric}</p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Target:</span> {target}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">Status:</span> {current}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* Risks */}
          <Section id="risks" icon={AlertTriangle} title="Risks & Mitigations">
            <div className="space-y-3">
              {[
                {
                  risk: "Eligibility rule complexity",
                  severity: "High",
                  mitigation: "Deterministic rules in MVP with an explicit path to config-driven rule management in Phase 2. No ML in Phase 1.",
                },
                {
                  risk: "Partner data privacy (healthcare)",
                  severity: "Critical",
                  mitigation: "PII minimization — order payloads contain only what's needed for ops. Healthcare metadata is masked in non-compliance views.",
                },
                {
                  risk: "Dasher pool eligibility too small",
                  severity: "Medium",
                  mitigation: "Readiness dashboard gives PMs visibility into onboarding pipeline. Waiver mechanism allows manual override with audit trail.",
                },
                {
                  risk: "SLA clock drift under load",
                  severity: "High",
                  mitigation: "All timestamps are server-side with monotonic clocks. Risk events use server-time, not client-reported ETA.",
                },
                {
                  risk: "Partner notification delivery failures",
                  severity: "Medium",
                  mitigation: "Partner notification service retries with exponential backoff. Delivery receipt is recorded in audit trail.",
                },
              ].map(({ risk, severity, mitigation }) => (
                <div key={risk} className="rounded-lg border border-border p-3 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-sm">{risk}</p>
                    <span
                      className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${
                        severity === "Critical"
                          ? "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                          : severity === "High"
                            ? "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400"
                            : "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400"
                      }`}
                    >
                      {severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{mitigation}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Rollout */}
          <Section id="rollout" icon={Rocket} title="Rollout Plan">
            <ProseCard>
              <div className="space-y-3">
                <div>
                  <p className="font-medium text-foreground">Week 1–2: Internal Alpha</p>
                  <p className="text-xs">3 ops agents in 1 market. Manual data seeding. Daily standups with ops team. Focus: core at-risk queue and action execution.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Week 3–4: Closed Beta</p>
                  <p className="text-xs">2 enterprise partners onboarded. SLA tracking live. Dasher readiness checklist deployed for healthcare program in SF market.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Week 5–8: Phase 1 GA</p>
                  <p className="text-xs">3 markets, 5 partners, 2 route types. Full audit trail enabled. Metrics dashboard in weekly partner review.</p>
                </div>
                <div>
                  <p className="font-medium text-foreground">Week 9–16: Phase 2 (Platform)</p>
                  <p className="text-xs">Workflow harness API documented and opened to adjacent teams. Partner notification service live. Route certification module shipped.</p>
                </div>
              </div>
            </ProseCard>
          </Section>

          {/* Open Questions */}
          <Section id="questions" icon={HelpCircle} title="Open Questions">
            <div className="space-y-2">
              {[
                "How do we handle cross-market Dasher eligibility? (e.g., certified in SF, onboarding in Oakland)",
                "What's the SLA credit model when a breach is caused by a partner (not operational failure)?",
                "Should manual review approvals be time-limited, or indefinitely valid until checklist change?",
                "How does the rules engine handle conflicting eligibility signals (e.g., certified but equipment gap)?",
                "What's the right cadence and format for partner-facing SLA reports?",
                "Should the workflow harness be exposed as an internal SDK or an HTTP API?",
              ].map((q, i) => (
                <div key={i} className="flex items-start gap-2 rounded-lg border border-border p-3">
                  <HelpCircle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
                  <p className="text-xs text-muted-foreground">{q}</p>
                </div>
              ))}
            </div>
          </Section>

          {/* Leadership Signal */}
          <Section id="leadership" icon={Info} title="Why This Shows Product & Engineering Leadership">
            <Card className="border-border">
              <CardContent className="pt-4 space-y-4 text-sm">
                {[
                  ["Systems thinking over feature thinking", "The workflow harness is infrastructure, not UI. The second program type costs a fraction of the first because the primitives already exist."],
                  ["Empathy for multiple stakeholders", "Ops agents need speed and clarity. Compliance needs audit trails. Engineers need clean contracts. PMs need onboarding control. Each module speaks to a different job."],
                  ["Operational readiness is designed in", "Compliance, audit, manual review, and SLA accountability are first-class — not retrofitted after an incident."],
                  ["Measurable quality, not vibes", "Every principle in this spec maps to a metric. The spec answers 'how will we know it's working?' for every decision."],
                  ["Explicit scope management", "Non-goals are documented. Open questions are surfaced. Phase boundaries are clear. This is how you build trust with stakeholders."],
                  ["0→1 with a path to durable scale", "Phase 1 is minimal and delivers real ops value. Phase 3 is a platform. The architecture makes that path credible from day one."],
                ].map(([title, body]) => (
                  <div key={title as string} className="space-y-0.5">
                    <p className="font-semibold text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </Section>
        </div>
      </div>
    </div>
  );
}
