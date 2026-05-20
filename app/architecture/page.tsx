import {
  Monitor,
  Server,
  Cpu,
  Database,
  Cloud,
  ExternalLink,
  ArrowRight,
  Info,
  Layers,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { archNodes } from "@/lib/mock-data";

const layerConfig: Record<
  string,
  {
    label: string;
    icon: React.ElementType;
    color: string;
    bg: string;
    borderColor: string;
    description: string;
  }
> = {
  frontend: {
    label: "Frontend",
    icon: Monitor,
    color: "text-blue-600",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    borderColor: "border-blue-200 dark:border-blue-800",
    description: "User-facing console",
  },
  api: {
    label: "API Layer",
    icon: Server,
    color: "text-violet-600",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    borderColor: "border-violet-200 dark:border-violet-800",
    description: "Workflow orchestration",
  },
  engine: {
    label: "Engine",
    icon: Cpu,
    color: "text-orange-600",
    bg: "bg-orange-50 dark:bg-orange-950/30",
    borderColor: "border-orange-200 dark:border-orange-800",
    description: "Rules and assignment",
  },
  data: {
    label: "Data / Events",
    icon: Database,
    color: "text-green-600",
    bg: "bg-green-50 dark:bg-green-950/30",
    borderColor: "border-green-200 dark:border-green-800",
    description: "Event stream and ledger",
  },
  infra: {
    label: "Infra / Observability",
    icon: Cloud,
    color: "text-slate-600",
    bg: "bg-slate-100 dark:bg-slate-800/30",
    borderColor: "border-slate-200 dark:border-slate-700",
    description: "Audit, metrics, tracing",
  },
  external: {
    label: "External / Partners",
    icon: ExternalLink,
    color: "text-red-600",
    bg: "bg-red-50 dark:bg-red-950/30",
    borderColor: "border-red-200 dark:border-red-800",
    description: "Partner-facing notifications",
  },
};

const layerOrder = ["frontend", "api", "engine", "data", "infra", "external"] as const;

// Main flow as linear path for diagram
const mainFlow = [
  "frontend",
  "workflow_api",
  "rules_engine",
  "event_stream",
  "observability",
];

const sideFlows = [
  { from: "workflow_api", to: "assignment_service" },
  { from: "workflow_api", to: "support_tooling" },
  { from: "workflow_api", to: "partner_notify" },
  { from: "assignment_service", to: "event_stream" },
  { from: "support_tooling", to: "event_stream" },
  { from: "partner_notify", to: "event_stream" },
];

export default function ArchitecturePage() {
  const nodeMap = Object.fromEntries(archNodes.map((n) => [n.id, n]));

  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Architecture View</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          System map from frontend console to audit trail — each layer and its responsibilities
        </p>
      </div>

      {/* Why this matters */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-4 flex gap-3">
        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
          <span className="font-semibold">Why this matters:</span> System
          architecture communicates what the team believes in. This design
          separates the rules engine from the API layer (so policy can evolve
          without redeployment), uses an event stream as the single source of
          truth for audit (so compliance is built-in, not retrofitted), and
          puts partner notification behind a dedicated service (so SLA and
          retry semantics are consistent).
        </p>
      </div>

      {/* Visual flow diagram */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Layers className="h-4 w-4 text-primary" />
            System Flow — Main Path
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="flex items-start gap-2 min-w-max pb-2">
            {mainFlow.map((id, i) => {
              const node = nodeMap[id];
              if (!node) return null;
              const layer = layerConfig[node.layer];
              const Icon = layer.icon;
              return (
                <div key={id} className="flex items-center gap-2">
                  <div
                    className={`flex flex-col items-center gap-2 rounded-xl border p-4 w-36 ${layer.bg} ${layer.borderColor}`}
                  >
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-lg bg-white/70 dark:bg-black/20`}
                    >
                      <Icon className={`h-5 w-5 ${layer.color}`} />
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold leading-tight">
                        {node.label}
                      </p>
                      <p
                        className={`text-[10px] mt-0.5 font-medium ${layer.color}`}
                      >
                        {layer.label}
                      </p>
                    </div>
                  </div>
                  {i < mainFlow.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Branch flows */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground mb-3">
              Branch services from Workflow API:
            </p>
            <div className="flex flex-wrap gap-3">
              {["assignment_service", "support_tooling", "partner_notify"].map(
                (id) => {
                  const node = nodeMap[id];
                  if (!node) return null;
                  const layer = layerConfig[node.layer];
                  const Icon = layer.icon;
                  return (
                    <div
                      key={id}
                      className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${layer.bg} ${layer.borderColor}`}
                    >
                      <Icon className={`h-4 w-4 ${layer.color}`} />
                      <div>
                        <p className="text-xs font-semibold">{node.label}</p>
                        <p className={`text-[10px] font-medium ${layer.color}`}>
                          {layer.label}
                        </p>
                      </div>
                      <ArrowRight className="h-3 w-3 text-muted-foreground ml-1" />
                      <div className="text-[10px] text-muted-foreground">
                        Event Stream
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Layer breakdown */}
      <div className="space-y-4">
        <h2 className="text-base font-semibold">Layer Breakdown</h2>
        {layerOrder.map((layerKey) => {
          const layer = layerConfig[layerKey];
          const Icon = layer.icon;
          const nodes = archNodes.filter((n) => n.layer === layerKey);
          return (
            <div
              key={layerKey}
              className={`rounded-lg border p-4 space-y-3 ${layer.bg} ${layer.borderColor}`}
            >
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-white/70 dark:bg-black/20">
                  <Icon className={`h-4 w-4 ${layer.color}`} />
                </div>
                <div>
                  <span className={`text-sm font-semibold ${layer.color}`}>
                    {layer.label}
                  </span>
                  <span className="text-xs text-muted-foreground ml-2">
                    {layer.description}
                  </span>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {nodes.map((node) => (
                  <div
                    key={node.id}
                    className="rounded-lg border border-border bg-background/80 p-3 space-y-1"
                  >
                    <p className="text-sm font-medium">{node.label}</p>
                    <p className="text-xs text-muted-foreground leading-snug">
                      {node.description}
                    </p>
                    {node.connections.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        <span className="text-[10px] text-muted-foreground">
                          Connects to:
                        </span>
                        {node.connections.map((conn) => (
                          <span
                            key={conn}
                            className="text-[10px] font-mono bg-muted px-1.5 py-0.5 rounded"
                          >
                            {nodeMap[conn]?.label ?? conn}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Design principles */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            title: "Separation of concerns",
            body: "Rules engine is decoupled from the API layer. Policy changes don't require service redeploys.",
          },
          {
            title: "Event-driven audit",
            body: "All state changes produce events. The event stream is the source of truth for compliance and replay.",
          },
          {
            title: "Idempotent consumers",
            body: "All event consumers are idempotent. At-least-once delivery doesn't create duplicate side effects.",
          },
          {
            title: "Horizontal scalability",
            body: "The assignment service and rules engine scale independently of the workflow API and frontend.",
          },
          {
            title: "Partner isolation",
            body: "Partner notification is a dedicated service. Retry logic, rate limiting, and SLA semantics are contained.",
          },
          {
            title: "Observability first",
            body: "Metrics, tracing, and audit trail are infrastructure-level, not application-level — available to all services.",
          },
        ].map(({ title, body }) => (
          <Card key={title} className="border-border">
            <CardContent className="pt-4 space-y-1.5">
              <p className="text-sm font-semibold">{title}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Leadership lens */}
      <Card className="border-border bg-muted/30">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Leadership Lens — Architecture Tradeoffs
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground space-y-2">
          <p>
            <span className="font-medium text-foreground">
              Event stream as audit source:
            </span>{" "}
            Choosing the event stream as the compliance layer (vs a separate
            audit DB) keeps the audit always in sync with system state —
            and makes it replayable for debugging and ML training.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Rules engine separation:
            </span>{" "}
            Keeping the rules engine independent means ops teams can tune SLA
            thresholds and risk policy without engineering involvement in most
            cases. This reduces ops&lt;&gt;eng friction on an ongoing basis.
          </p>
          <p>
            <span className="font-medium text-foreground">
              What&apos;s deferred in MVP:
            </span>{" "}
            ML-based risk scoring (rules are deterministic in MVP), real-time
            Dasher GPS telemetry integration, multi-region deployment, and
            partner self-service portal. These are explicitly scoped out of
            Phase 1 to keep initial complexity manageable.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
