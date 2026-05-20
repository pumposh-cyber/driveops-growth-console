// Mock data for DriveOps Growth Console
// All data is fictional and for portfolio demonstration purposes only

export type Severity = "low" | "medium" | "high" | "critical";
export type OrderStatus =
  | "at_risk"
  | "on_track"
  | "delayed"
  | "completed"
  | "cancelled";
export type RouteType =
  | "healthcare_specimen"
  | "catering_large"
  | "multi_stop"
  | "standard";
export type DasherStatus =
  | "active"
  | "training"
  | "suspended"
  | "eligible"
  | "pending_review";

// ──────────────────────────────────────────────
// Operations Dashboard
// ──────────────────────────────────────────────
export interface AtRiskOrder {
  id: string;
  routeType: RouteType;
  partner: string;
  dasherName: string;
  dasherId: string;
  pickupEta: string;
  dropoffDeadline: string;
  severity: Severity;
  status: OrderStatus;
  riskReason: string;
  recommendedAction: string;
  windowRemaining: number; // minutes
  slaAtRisk: boolean;
}

export const atRiskOrders: AtRiskOrder[] = [
  {
    id: "ORD-8821",
    routeType: "healthcare_specimen",
    partner: "Metro Health Network",
    dasherName: "Jordan Lee",
    dasherId: "D-4421",
    pickupEta: "10:14 AM",
    dropoffDeadline: "10:45 AM",
    severity: "critical",
    status: "at_risk",
    riskReason: "Dasher 18 min behind expected pickup window",
    recommendedAction: "Reassign Dasher",
    windowRemaining: 8,
    slaAtRisk: true,
  },
  {
    id: "ORD-9043",
    routeType: "catering_large",
    partner: "Pacific Catering Co.",
    dasherName: "Samira Okonkwo",
    dasherId: "D-3317",
    pickupEta: "11:30 AM",
    dropoffDeadline: "12:00 PM",
    severity: "high",
    status: "at_risk",
    riskReason: "Order volume exceeds vehicle capacity confirmation",
    recommendedAction: "Notify partner",
    windowRemaining: 22,
    slaAtRisk: true,
  },
  {
    id: "ORD-7756",
    routeType: "multi_stop",
    partner: "Citywide Pharmacy Group",
    dasherName: "Marcus Tran",
    dasherId: "D-5591",
    pickupEta: "9:55 AM",
    dropoffDeadline: "10:30 AM",
    severity: "high",
    status: "delayed",
    riskReason: "Stop 2 of 4 delayed — traffic reroute added 14 min",
    recommendedAction: "Escalate to support",
    windowRemaining: 11,
    slaAtRisk: true,
  },
  {
    id: "ORD-6612",
    routeType: "healthcare_specimen",
    partner: "Northgate Labs",
    dasherName: "Priya Nair",
    dasherId: "D-2289",
    pickupEta: "10:02 AM",
    dropoffDeadline: "10:50 AM",
    severity: "medium",
    status: "on_track",
    riskReason: "Pickup confirmed — slight ETA variance detected",
    recommendedAction: "Confirm pickup",
    windowRemaining: 35,
    slaAtRisk: false,
  },
  {
    id: "ORD-5534",
    routeType: "catering_large",
    partner: "EventBridge Hospitality",
    dasherName: "Derek Willis",
    dasherId: "D-8801",
    pickupEta: "1:00 PM",
    dropoffDeadline: "2:30 PM",
    severity: "low",
    status: "on_track",
    riskReason: "All systems nominal — monitoring for volume change",
    recommendedAction: "Trigger manual review",
    windowRemaining: 78,
    slaAtRisk: false,
  },
  {
    id: "ORD-4409",
    routeType: "multi_stop",
    partner: "Downtown Medical Group",
    dasherName: "Unassigned",
    dasherId: "",
    pickupEta: "—",
    dropoffDeadline: "11:00 AM",
    severity: "critical",
    status: "at_risk",
    riskReason: "No eligible Dasher assigned — 42 min to deadline",
    recommendedAction: "Reassign Dasher",
    windowRemaining: 42,
    slaAtRisk: true,
  },
];

export interface PartnerSla {
  partner: string;
  slaTarget: number; // %
  currentRate: number; // %
  ordersToday: number;
  breachCount: number;
  trend: "improving" | "stable" | "declining";
  contractTier: "standard" | "priority" | "enterprise";
}

export const partnerSlas: PartnerSla[] = [
  {
    partner: "Metro Health Network",
    slaTarget: 99,
    currentRate: 96.2,
    ordersToday: 47,
    breachCount: 2,
    trend: "declining",
    contractTier: "enterprise",
  },
  {
    partner: "Pacific Catering Co.",
    slaTarget: 95,
    currentRate: 97.1,
    ordersToday: 23,
    breachCount: 0,
    trend: "improving",
    contractTier: "priority",
  },
  {
    partner: "Citywide Pharmacy Group",
    slaTarget: 97,
    currentRate: 94.3,
    ordersToday: 68,
    breachCount: 4,
    trend: "declining",
    contractTier: "enterprise",
  },
  {
    partner: "Northgate Labs",
    slaTarget: 98,
    currentRate: 98.8,
    ordersToday: 31,
    breachCount: 0,
    trend: "stable",
    contractTier: "priority",
  },
  {
    partner: "EventBridge Hospitality",
    slaTarget: 92,
    currentRate: 95.5,
    ordersToday: 12,
    breachCount: 0,
    trend: "stable",
    contractTier: "standard",
  },
  {
    partner: "Downtown Medical Group",
    slaTarget: 99,
    currentRate: 88.1,
    ordersToday: 54,
    breachCount: 6,
    trend: "declining",
    contractTier: "enterprise",
  },
];

// ──────────────────────────────────────────────
// Dasher Readiness
// ──────────────────────────────────────────────
export type ReadinessStatus = "complete" | "in_progress" | "not_started" | "failed" | "waived";

export interface DasherProfile {
  id: string;
  name: string;
  market: string;
  joinedDate: string;
  dasherStatus: DasherStatus;
  specializations: RouteType[];
  overallReadiness: number; // 0–100
  training: ReadinessStatus;
  healthcareEligibility: ReadinessStatus;
  cateringReadiness: ReadinessStatus;
  complianceChecklist: ReadinessStatus;
  equipmentReadiness: ReadinessStatus;
  routeCertification: ReadinessStatus;
  manualReviewStatus: ReadinessStatus;
  lastActivity: string;
  completedOrders: number;
  notes?: string;
}

export const dasherProfiles: DasherProfile[] = [
  {
    id: "D-4421",
    name: "Jordan Lee",
    market: "San Francisco, CA",
    joinedDate: "2024-01-15",
    dasherStatus: "active",
    specializations: ["healthcare_specimen", "multi_stop"],
    overallReadiness: 94,
    training: "complete",
    healthcareEligibility: "complete",
    cateringReadiness: "not_started",
    complianceChecklist: "complete",
    equipmentReadiness: "complete",
    routeCertification: "complete",
    manualReviewStatus: "waived",
    lastActivity: "10:08 AM",
    completedOrders: 312,
    notes: "Top-rated healthcare specialist. Flagged for additional route today.",
  },
  {
    id: "D-3317",
    name: "Samira Okonkwo",
    market: "Oakland, CA",
    joinedDate: "2024-03-22",
    dasherStatus: "active",
    specializations: ["catering_large"],
    overallReadiness: 88,
    training: "complete",
    healthcareEligibility: "not_started",
    cateringReadiness: "complete",
    complianceChecklist: "complete",
    equipmentReadiness: "in_progress",
    routeCertification: "complete",
    manualReviewStatus: "waived",
    lastActivity: "9:45 AM",
    completedOrders: 189,
    notes: "Catering specialist. Equipment check pending for today's large order.",
  },
  {
    id: "D-5591",
    name: "Marcus Tran",
    market: "San Jose, CA",
    joinedDate: "2023-11-08",
    dasherStatus: "active",
    specializations: ["multi_stop", "standard"],
    overallReadiness: 76,
    training: "complete",
    healthcareEligibility: "failed",
    cateringReadiness: "in_progress",
    complianceChecklist: "in_progress",
    equipmentReadiness: "complete",
    routeCertification: "in_progress",
    manualReviewStatus: "in_progress",
    lastActivity: "9:50 AM",
    completedOrders: 427,
    notes: "Multi-stop expert. Healthcare eligibility needs renewal.",
  },
  {
    id: "D-2289",
    name: "Priya Nair",
    market: "San Francisco, CA",
    joinedDate: "2024-06-01",
    dasherStatus: "active",
    specializations: ["healthcare_specimen"],
    overallReadiness: 100,
    training: "complete",
    healthcareEligibility: "complete",
    cateringReadiness: "not_started",
    complianceChecklist: "complete",
    equipmentReadiness: "complete",
    routeCertification: "complete",
    manualReviewStatus: "waived",
    lastActivity: "10:01 AM",
    completedOrders: 98,
    notes: "Fully certified healthcare Dasher. Excellent SLA track record.",
  },
  {
    id: "D-8801",
    name: "Derek Willis",
    market: "Berkeley, CA",
    joinedDate: "2023-07-14",
    dasherStatus: "training",
    specializations: [],
    overallReadiness: 45,
    training: "in_progress",
    healthcareEligibility: "not_started",
    cateringReadiness: "not_started",
    complianceChecklist: "in_progress",
    equipmentReadiness: "complete",
    routeCertification: "not_started",
    manualReviewStatus: "in_progress",
    lastActivity: "8:30 AM",
    completedOrders: 52,
    notes: "Onboarding to specialized programs. Scheduled for compliance review.",
  },
  {
    id: "D-1144",
    name: "Aisha Patel",
    market: "Palo Alto, CA",
    joinedDate: "2024-08-19",
    dasherStatus: "pending_review",
    specializations: ["catering_large", "healthcare_specimen"],
    overallReadiness: 61,
    training: "complete",
    healthcareEligibility: "in_progress",
    cateringReadiness: "complete",
    complianceChecklist: "failed",
    equipmentReadiness: "in_progress",
    routeCertification: "not_started",
    manualReviewStatus: "in_progress",
    lastActivity: "Yesterday",
    completedOrders: 14,
    notes: "Compliance checklist failure. Manual review initiated.",
  },
];

// ──────────────────────────────────────────────
// Workflow Harness
// ──────────────────────────────────────────────
export interface WorkflowStep {
  id: string;
  name: string;
  description: string;
  inputs: string[];
  outputs: string[];
  triggers: string[];
  sideEffects: string[];
  sla?: string;
  retryable: boolean;
  category: "onboarding" | "assignment" | "monitoring" | "escalation" | "compliance" | "resolution";
}

export const workflowSteps: WorkflowStep[] = [
  {
    id: "wf-001",
    name: "Onboard Dasher",
    description: "Initialize a new Dasher profile with baseline attributes, routing preferences, and specialization flags. Creates the identity record and seeds the readiness checklist.",
    inputs: ["dasher_id", "market_id", "specialization_intent"],
    outputs: ["profile_record", "checklist_tasks", "onboarding_event"],
    triggers: ["Manual admin action", "Application approval webhook"],
    sideEffects: ["Creates audit trail", "Notifies onboarding team", "Seeds training queue"],
    sla: "Profile created within 60s of trigger",
    retryable: true,
    category: "onboarding",
  },
  {
    id: "wf-002",
    name: "Validate Eligibility",
    description: "Run the eligibility rule engine against a Dasher's current readiness state. Evaluates compliance, equipment, training, and certification for a target specialization.",
    inputs: ["dasher_id", "target_specialization", "order_id"],
    outputs: ["eligibility_result", "blocking_reasons", "validation_event"],
    triggers: ["Assignment request", "Scheduled recertification", "Manual review"],
    sideEffects: ["Emits eligibility event to stream", "Updates Dasher readiness score", "Flags gaps for review queue"],
    sla: "Result in <500ms p99",
    retryable: false,
    category: "compliance",
  },
  {
    id: "wf-003",
    name: "Assign Route",
    description: "Match an eligible Dasher to an order based on proximity, specialization, load, and SLA window. Locks the assignment and notifies all parties.",
    inputs: ["order_id", "eligible_dasher_pool", "route_type", "sla_deadline"],
    outputs: ["assignment_record", "dasher_notification", "partner_notification"],
    triggers: ["Order creation", "Dasher reassignment signal", "SLA breach risk alert"],
    sideEffects: ["Updates order state", "Emits assignment event", "Starts SLA clock"],
    sla: "Assignment within 90s of trigger",
    retryable: true,
    category: "assignment",
  },
  {
    id: "wf-004",
    name: "Monitor Risk",
    description: "Continuously evaluate active orders against real-time signals (ETA drift, Dasher position, partner SLA thresholds). Emits severity-tagged risk events when thresholds breach.",
    inputs: ["active_order_ids", "dasher_telemetry", "sla_config"],
    outputs: ["risk_events", "severity_ratings", "recommended_actions"],
    triggers: ["ETA delta threshold exceeded", "Dasher off-route", "Partner SLA warning"],
    sideEffects: ["Populates at-risk queue", "Emits observability events", "May trigger escalation workflow"],
    sla: "Risk event latency <30s from signal",
    retryable: false,
    category: "monitoring",
  },
  {
    id: "wf-005",
    name: "Trigger Escalation",
    description: "Activate the escalation path for a flagged order. Routes to the appropriate support tier based on severity, route type, and partner contract.",
    inputs: ["order_id", "severity", "route_type", "escalation_reason"],
    outputs: ["escalation_ticket", "support_assignment", "escalation_event"],
    triggers: ["Risk event at High or Critical", "Partner SLA breach", "Manual agent action"],
    sideEffects: ["Notifies support agent", "Pauses automated workflows", "Creates audit entry"],
    sla: "Critical escalation acknowledged within 2 min",
    retryable: false,
    category: "escalation",
  },
  {
    id: "wf-006",
    name: "Notify Partner",
    description: "Send structured, SLA-aware notifications to partner systems and contacts. Supports webhook, SMS, and email channels with templated content.",
    inputs: ["partner_id", "order_id", "event_type", "payload"],
    outputs: ["notification_receipt", "delivery_status", "notification_event"],
    triggers: ["Assignment change", "Delay detected", "Escalation opened", "Order completed"],
    sideEffects: ["Logs notification to audit trail", "Updates partner comms history"],
    sla: "Delivery within 10s of trigger",
    retryable: true,
    category: "escalation",
  },
  {
    id: "wf-007",
    name: "Capture Resolution",
    description: "Record the terminal state of an order or escalation. Classifies root cause, applies SLA credit logic, and archives the resolution for audit and ML feedback.",
    inputs: ["order_id", "resolution_type", "root_cause", "resolved_by"],
    outputs: ["resolution_record", "sla_credit_decision", "audit_event"],
    triggers: ["Order delivered", "Escalation closed", "Partner confirmed", "Manual closure"],
    sideEffects: ["Updates partner SLA metrics", "Feeds training signal pipeline", "Closes open risk events"],
    sla: "Archived within 5 min of resolution",
    retryable: true,
    category: "resolution",
  },
  {
    id: "wf-008",
    name: "Audit Event",
    description: "Append an immutable audit record to the event ledger. Captures actor, action, affected entities, timestamp, and system context for compliance and replay.",
    inputs: ["actor_id", "action_type", "entity_ids", "context_payload"],
    outputs: ["audit_record", "ledger_entry"],
    triggers: ["Any state-changing workflow step", "Manual admin action", "Automated policy enforcement"],
    sideEffects: ["Durably written to append-only store", "Indexed for compliance queries"],
    sla: "Written within 1s of trigger",
    retryable: true,
    category: "compliance",
  },
];

// ──────────────────────────────────────────────
// Metrics
// ──────────────────────────────────────────────
export interface MetricCard {
  label: string;
  value: string;
  unit: string;
  delta: string;
  deltaDirection: "up" | "down" | "neutral";
  goodDirection: "up" | "down";
  description: string;
  category: "delivery" | "quality" | "operations" | "growth";
}

export const metricsCards: MetricCard[] = [
  {
    label: "On-Time Rate",
    value: "94.7",
    unit: "%",
    delta: "+1.2%",
    deltaDirection: "up",
    goodDirection: "up",
    description: "Orders delivered within the SLA window across all specialized routes",
    category: "delivery",
  },
  {
    label: "Defect Rate",
    value: "2.1",
    unit: "%",
    delta: "-0.4%",
    deltaDirection: "down",
    goodDirection: "down",
    description: "Orders with quality issues, SLA breaches, or failed handoffs",
    category: "quality",
  },
  {
    label: "Intervention Rate",
    value: "7.3",
    unit: "%",
    delta: "-0.8%",
    deltaDirection: "down",
    goodDirection: "down",
    description: "Orders requiring manual escalation or re-assignment",
    category: "operations",
  },
  {
    label: "Cancellation Rate",
    value: "1.4",
    unit: "%",
    delta: "+0.1%",
    deltaDirection: "up",
    goodDirection: "down",
    description: "Orders cancelled before or during delivery",
    category: "quality",
  },
  {
    label: "Partner SLA Health",
    value: "88.3",
    unit: "%",
    delta: "-3.1%",
    deltaDirection: "down",
    goodDirection: "up",
    description: "Partners meeting contracted SLA targets this week",
    category: "delivery",
  },
  {
    label: "Dasher Readiness",
    value: "76.4",
    unit: "%",
    delta: "+4.2%",
    deltaDirection: "up",
    goodDirection: "up",
    description: "Certified Dashers eligible for specialized route assignment",
    category: "operations",
  },
  {
    label: "Route Reliability",
    value: "96.2",
    unit: "%",
    delta: "+0.6%",
    deltaDirection: "up",
    goodDirection: "up",
    description: "Specialized routes completed without re-route or failure",
    category: "delivery",
  },
  {
    label: "Program Growth Signal",
    value: "23.8",
    unit: "%",
    delta: "+6.1%",
    deltaDirection: "up",
    goodDirection: "up",
    description: "MoM growth in specialized delivery program volume",
    category: "growth",
  },
];

export interface WeeklyTrendPoint {
  day: string;
  onTime: number;
  defect: number;
  intervention: number;
}

export const weeklyTrend: WeeklyTrendPoint[] = [
  { day: "Mon", onTime: 93.1, defect: 2.8, intervention: 8.9 },
  { day: "Tue", onTime: 94.0, defect: 2.5, intervention: 8.1 },
  { day: "Wed", onTime: 93.7, defect: 2.6, intervention: 7.8 },
  { day: "Thu", onTime: 94.2, defect: 2.3, intervention: 7.5 },
  { day: "Fri", onTime: 94.7, defect: 2.1, intervention: 7.3 },
];

// ──────────────────────────────────────────────
// Architecture
// ──────────────────────────────────────────────
export interface ArchNode {
  id: string;
  label: string;
  description: string;
  layer: "frontend" | "api" | "engine" | "data" | "infra" | "external";
  connections: string[];
}

export const archNodes: ArchNode[] = [
  {
    id: "frontend",
    label: "Frontend Console",
    description: "Next.js App Router dashboard for ops agents, PMs, and partners",
    layer: "frontend",
    connections: ["workflow_api"],
  },
  {
    id: "workflow_api",
    label: "Workflow API",
    description: "REST + event-driven API surface for orchestrating workflow steps",
    layer: "api",
    connections: ["rules_engine", "assignment_service", "support_tooling", "partner_notify"],
  },
  {
    id: "rules_engine",
    label: "Rules Engine",
    description: "Evaluates eligibility, risk thresholds, and SLA policy in real time",
    layer: "engine",
    connections: ["event_stream"],
  },
  {
    id: "event_stream",
    label: "Event Stream",
    description: "Append-only event bus for audit, risk signals, and downstream consumers",
    layer: "data",
    connections: ["observability"],
  },
  {
    id: "assignment_service",
    label: "Assignment Service",
    description: "Matches eligible Dashers to orders using availability, proximity, and specialization",
    layer: "engine",
    connections: ["event_stream"],
  },
  {
    id: "support_tooling",
    label: "Support Tooling",
    description: "Internal tool surface for escalation triage, manual overrides, and resolution capture",
    layer: "api",
    connections: ["event_stream"],
  },
  {
    id: "partner_notify",
    label: "Partner Notification",
    description: "Multi-channel delivery (webhook, SMS, email) for SLA events and status updates",
    layer: "external",
    connections: ["event_stream"],
  },
  {
    id: "observability",
    label: "Observability / Audit Trail",
    description: "Metrics, logging, tracing, and immutable audit ledger for compliance queries",
    layer: "infra",
    connections: [],
  },
];
