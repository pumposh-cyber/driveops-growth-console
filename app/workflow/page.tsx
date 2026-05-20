"use client";

import { useState } from "react";
import {
  GitBranch,
  ArrowRight,
  RotateCcw,
  Layers,
  Info,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  Zap,
  Shield,
  AlertTriangle,
  Bell,
  BookOpen,
  Archive,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { workflowSteps, type WorkflowStep } from "@/lib/mock-data";

const categoryConfig: Record<
  WorkflowStep["category"],
  { label: string; icon: React.ElementType; color: string; bg: string }
> = {
  onboarding: {
    label: "Onboarding",
    icon: BookOpen,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/30",
  },
  assignment: {
    label: "Assignment",
    icon: Zap,
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-950/30",
  },
  monitoring: {
    label: "Monitoring",
    icon: AlertTriangle,
    color: "text-orange-600",
    bg: "bg-orange-50 dark:bg-orange-950/30",
  },
  escalation: {
    label: "Escalation",
    icon: Bell,
    color: "text-red-600",
    bg: "bg-red-50 dark:bg-red-950/30",
  },
  compliance: {
    label: "Compliance",
    icon: Shield,
    color: "text-green-600",
    bg: "bg-green-50 dark:bg-green-950/30",
  },
  resolution: {
    label: "Resolution",
    icon: Archive,
    color: "text-slate-600",
    bg: "bg-slate-100 dark:bg-slate-800/30",
  },
};

const flowOrder = [
  "wf-001",
  "wf-002",
  "wf-003",
  "wf-004",
  "wf-005",
  "wf-006",
  "wf-007",
  "wf-008",
];

function TagList({ items, variant }: { items: string[]; variant: "input" | "output" | "trigger" | "side-effect" }) {
  const colorMap = {
    input: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
    output: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
    trigger: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400",
    "side-effect": "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  };
  return (
    <div className="flex flex-wrap gap-1">
      {items.map((item) => (
        <span
          key={item}
          className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium ${colorMap[variant]}`}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function WorkflowCard({ step, index }: { step: WorkflowStep; index: number }) {
  const [expanded, setExpanded] = useState(index < 2);
  const cat = categoryConfig[step.category];
  const CatIcon = cat.icon;

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 p-4 text-left hover:bg-muted/30 transition-colors"
      >
        <div
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${cat.bg}`}
        >
          <CatIcon className={`h-4.5 w-4.5 ${cat.color}`} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-mono text-xs text-muted-foreground">
              {step.id}
            </span>
            <span className="font-semibold text-sm">{step.name}</span>
            <span
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${cat.bg} ${cat.color}`}
            >
              {cat.label}
            </span>
            {step.retryable && (
              <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                <RotateCcw className="h-3 w-3" />
                Retryable
              </span>
            )}
          </div>
          {!expanded && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {step.description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {step.sla && (
            <span className="text-[10px] text-muted-foreground hidden sm:block">
              SLA: {step.sla}
            </span>
          )}
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded detail */}
      {expanded && (
        <div className="border-t border-border p-4 space-y-4">
          <p className="text-sm text-muted-foreground leading-relaxed">
            {step.description}
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Inputs
              </p>
              <TagList items={step.inputs} variant="input" />
            </div>
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Outputs
              </p>
              <TagList items={step.outputs} variant="output" />
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Triggers
            </p>
            <TagList items={step.triggers} variant="trigger" />
          </div>

          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Side Effects
            </p>
            <TagList items={step.sideEffects} variant="side-effect" />
          </div>

          {step.sla && (
            <div className="flex items-center gap-2 rounded-md bg-muted/50 px-3 py-2">
              <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
              <span className="text-xs">
                <span className="font-medium">SLA: </span>
                {step.sla}
              </span>
              {!step.retryable && (
                <>
                  <Separator orientation="vertical" className="h-3 mx-1" />
                  <XCircle className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-xs text-muted-foreground">
                    Not retryable — idempotency required at call site
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function WorkflowPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Workflow Harness</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Reusable platform primitives for specialized delivery operations — each step is composable, auditable, and SLA-aware
        </p>
      </div>

      {/* Why this matters */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-4 flex gap-3">
        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
          <span className="font-semibold">Why this matters:</span> Without
          reusable workflow primitives, every new route type or partner
          integration requires a custom build. This harness defines the
          vocabulary of the platform — inputs, outputs, triggers, and side
          effects — so new capabilities are compositions, not bespoke code.
        </p>
      </div>

      {/* Flow visualization */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-primary" />
            Workflow Execution Flow
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-center gap-2">
            {flowOrder.map((id, i) => {
              const step = workflowSteps.find((s) => s.id === id);
              if (!step) return null;
              const cat = categoryConfig[step.category];
              const CatIcon = cat.icon;
              return (
                <div key={id} className="flex items-center gap-2">
                  <div className="flex flex-col items-center gap-1">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full ${cat.bg} border border-border`}
                    >
                      <CatIcon className={`h-3.5 w-3.5 ${cat.color}`} />
                    </div>
                    <span className="text-[9px] text-center text-muted-foreground max-w-[64px] leading-tight">
                      {step.name}
                    </span>
                  </div>
                  {i < flowOrder.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground shrink-0 mb-4" />
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {Object.entries(categoryConfig).map(([key, cfg]) => {
              const Icon = cfg.icon;
              return (
                <span
                  key={key}
                  className={`flex items-center gap-1 text-xs px-2 py-0.5 rounded ${cfg.bg} ${cfg.color} font-medium`}
                >
                  <Icon className="h-3 w-3" />
                  {cfg.label}
                </span>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Workflow step cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Workflow Steps</h2>
          <span className="text-xs text-muted-foreground">
            Click any step to expand
          </span>
        </div>
        {workflowSteps.map((step, i) => (
          <WorkflowCard key={step.id} step={step} index={i} />
        ))}
      </div>

      {/* Platform principles */}
      <div className="grid sm:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardContent className="pt-4 space-y-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm">Composable</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Each step takes typed inputs and emits typed outputs. New workflows
              are compositions of existing primitives — not new code paths.
            </p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 space-y-2">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm">Auditable</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Every state-changing step emits an immutable audit event. The
              event ledger is queryable for compliance, replay, and incident
              investigation.
            </p>
          </CardContent>
        </Card>
        <Card className="border-border">
          <CardContent className="pt-4 space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" />
              <span className="font-semibold text-sm">SLA-Aware</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Each step carries an explicit SLA contract. Violations trigger
              observability alerts and inform escalation routing automatically.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Leadership lens */}
      <Card className="border-border bg-muted/30">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Leadership Lens — Design Decisions
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground space-y-2">
          <p>
            <span className="font-medium text-foreground">
              Platform before features:
            </span>{" "}
            The workflow harness is the enabling layer. Building it first means
            the second integration is 10× cheaper than the first — a key
            argument for platform investment in the 0→1 phase.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Side effects are explicit:
            </span>{" "}
            Each step declares its side effects (audit write, notification,
            metric update). This makes reasoning about correctness and debugging
            production incidents far easier.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Retryability is a contract:
            </span>{" "}
            Non-retryable steps (like eligibility validation) require idempotency
            guarantees at the call site. Making this explicit at the primitive
            level prevents subtle correctness bugs in production.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
