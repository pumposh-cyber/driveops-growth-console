"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Truck,
  Clock,
  CheckCircle2,
  UserCheck,
  PhoneCall,
  RotateCcw,
  ShieldAlert,
  Info,
  TrendingUp,
  TrendingDown,
  ChevronRight,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  atRiskOrders,
  partnerSlas,
  type AtRiskOrder,
  type Severity,
} from "@/lib/mock-data";

const severityConfig: Record<
  Severity,
  { label: string; className: string; dot: string }
> = {
  critical: {
    label: "Critical",
    className:
      "bg-red-100 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-400",
    dot: "bg-red-500",
  },
  high: {
    label: "High",
    className:
      "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-400",
    dot: "bg-orange-500",
  },
  medium: {
    label: "Medium",
    className:
      "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-950 dark:text-yellow-400",
    dot: "bg-yellow-500",
  },
  low: {
    label: "Low",
    className:
      "bg-green-100 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-400",
    dot: "bg-green-500",
  },
};

const routeTypeLabels: Record<string, string> = {
  healthcare_specimen: "Healthcare",
  catering_large: "Catering",
  multi_stop: "Multi-Stop",
  standard: "Standard",
};

const routeTypeBadgeVariant: Record<string, string> = {
  healthcare_specimen:
    "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  catering_large:
    "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400",
  multi_stop:
    "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400",
  standard: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
};

const actionIcons: Record<string, React.ElementType> = {
  "Reassign Dasher": RotateCcw,
  "Notify partner": PhoneCall,
  "Escalate to support": ShieldAlert,
  "Confirm pickup": CheckCircle2,
  "Trigger manual review": UserCheck,
};

function SeverityDot({ severity }: { severity: Severity }) {
  const cfg = severityConfig[severity];
  return (
    <span className="flex items-center gap-1.5">
      <span className={`inline-block h-2 w-2 rounded-full ${cfg.dot}`} />
      <span
        className={`text-xs font-medium px-1.5 py-0.5 rounded border ${cfg.className}`}
      >
        {cfg.label}
      </span>
    </span>
  );
}

function ActionButton({
  action,
  orderId,
}: {
  action: string;
  orderId: string;
}) {
  const [done, setDone] = useState(false);
  const Icon = actionIcons[action] ?? ChevronRight;
  return (
    <button
      onClick={() => setDone(true)}
      disabled={done}
      className={`inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium transition-colors ${
        done
          ? "bg-green-100 text-green-700 cursor-default"
          : "bg-primary text-primary-foreground hover:bg-primary/90"
      }`}
      title={`${action} — Order ${orderId}`}
    >
      {done ? (
        <>
          <CheckCircle2 className="h-3 w-3" />
          Done
        </>
      ) : (
        <>
          <Icon className="h-3 w-3" />
          {action}
        </>
      )}
    </button>
  );
}

const summaryStats = [
  {
    label: "Active Orders",
    value: "184",
    sub: "across all route types",
    icon: Truck,
    color: "text-blue-500",
  },
  {
    label: "At-Risk Orders",
    value: `${atRiskOrders.filter((o) => o.slaAtRisk).length}`,
    sub: "SLA at risk now",
    icon: AlertTriangle,
    color: "text-orange-500",
  },
  {
    label: "Critical Alerts",
    value: `${atRiskOrders.filter((o) => o.severity === "critical").length}`,
    sub: "require immediate action",
    icon: ShieldAlert,
    color: "text-red-500",
  },
  {
    label: "On-Time Rate",
    value: "94.7%",
    sub: "rolling 24h window",
    icon: Clock,
    color: "text-green-500",
  },
];

export default function DashboardPage() {
  const criticalAndHigh = atRiskOrders.filter(
    (o) => o.severity === "critical" || o.severity === "high"
  );

  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold">Operations Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time view of at-risk orders, partner SLAs, and Dasher
            assignments
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
            </span>
            Live data · Updated just now
          </span>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map(({ label, value, sub, icon: Icon, color }) => (
          <Card key={label} className="border-border">
            <CardContent className="pt-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-2xl font-bold mt-0.5">{value}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
                </div>
                <Icon className={`h-5 w-5 ${color} shrink-0`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Why this matters sidebar note */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-4 flex gap-3">
        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
          <span className="font-semibold">Why this matters:</span> Specialized
          delivery (healthcare, catering) carries higher SLA stakes — a breach
          isn&apos;t just a bad review, it can mean missed specimen pickup,
          failed event delivery, or contract penalty. Early-warning severity
          scoring and one-click action paths reduce mean time to intervention.
        </p>
      </div>

      {/* Main content tabs */}
      <Tabs defaultValue="at-risk">
        <TabsList>
          <TabsTrigger value="at-risk">
            At-Risk Orders
            {criticalAndHigh.length > 0 && (
              <span className="ml-1.5 rounded-full bg-red-500 px-1.5 py-0.5 text-[10px] text-white">
                {criticalAndHigh.length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="all-orders">All Orders</TabsTrigger>
          <TabsTrigger value="partner-sla">Partner SLA</TabsTrigger>
        </TabsList>

        {/* At-risk orders */}
        <TabsContent value="at-risk" className="mt-4 space-y-3">
          {atRiskOrders
            .filter((o) => o.slaAtRisk)
            .sort((a, b) => {
              const order = ["critical", "high", "medium", "low"];
              return order.indexOf(a.severity) - order.indexOf(b.severity);
            })
            .map((order) => (
              <AtRiskOrderCard key={order.id} order={order} />
            ))}
        </TabsContent>

        {/* All orders table */}
        <TabsContent value="all-orders" className="mt-4">
          <Card className="border-border">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order ID</TableHead>
                      <TableHead>Route Type</TableHead>
                      <TableHead>Partner</TableHead>
                      <TableHead>Dasher</TableHead>
                      <TableHead>Pickup ETA</TableHead>
                      <TableHead>Deadline</TableHead>
                      <TableHead>Severity</TableHead>
                      <TableHead>Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {atRiskOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-mono text-xs">
                          {order.id}
                        </TableCell>
                        <TableCell>
                          <span
                            className={`text-xs px-2 py-0.5 rounded font-medium ${routeTypeBadgeVariant[order.routeType]}`}
                          >
                            {routeTypeLabels[order.routeType]}
                          </span>
                        </TableCell>
                        <TableCell className="text-sm">
                          {order.partner}
                        </TableCell>
                        <TableCell className="text-sm">
                          {order.dasherName || (
                            <span className="text-muted-foreground italic">
                              Unassigned
                            </span>
                          )}
                        </TableCell>
                        <TableCell className="text-sm">
                          {order.pickupEta}
                        </TableCell>
                        <TableCell className="text-sm">
                          {order.dropoffDeadline}
                        </TableCell>
                        <TableCell>
                          <SeverityDot severity={order.severity} />
                        </TableCell>
                        <TableCell>
                          <ActionButton
                            action={order.recommendedAction}
                            orderId={order.id}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Partner SLA */}
        <TabsContent value="partner-sla" className="mt-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm">
                Partner SLA Health —{" "}
                <span className="text-muted-foreground font-normal">
                  Today&apos;s delivery window
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Partner</TableHead>
                      <TableHead>Tier</TableHead>
                      <TableHead>SLA Target</TableHead>
                      <TableHead>Current Rate</TableHead>
                      <TableHead>Orders Today</TableHead>
                      <TableHead>Breaches</TableHead>
                      <TableHead>Trend</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {partnerSlas.map((p) => {
                      const meeting = p.currentRate >= p.slaTarget;
                      return (
                        <TableRow key={p.partner}>
                          <TableCell className="font-medium text-sm">
                            {p.partner}
                          </TableCell>
                          <TableCell>
                            <span className="text-xs capitalize px-1.5 py-0.5 rounded bg-muted">
                              {p.contractTier}
                            </span>
                          </TableCell>
                          <TableCell className="text-sm">
                            {p.slaTarget}%
                          </TableCell>
                          <TableCell>
                            <span
                              className={`text-sm font-medium ${meeting ? "text-green-600" : "text-red-600"}`}
                            >
                              {p.currentRate}%
                            </span>
                          </TableCell>
                          <TableCell className="text-sm">
                            {p.ordersToday}
                          </TableCell>
                          <TableCell>
                            <span
                              className={`text-sm font-medium ${p.breachCount > 0 ? "text-red-600" : "text-muted-foreground"}`}
                            >
                              {p.breachCount}
                            </span>
                          </TableCell>
                          <TableCell>
                            {p.trend === "improving" && (
                              <span className="flex items-center gap-1 text-xs text-green-600">
                                <TrendingUp className="h-3 w-3" /> Improving
                              </span>
                            )}
                            {p.trend === "declining" && (
                              <span className="flex items-center gap-1 text-xs text-red-600">
                                <TrendingDown className="h-3 w-3" /> Declining
                              </span>
                            )}
                            {p.trend === "stable" && (
                              <span className="text-xs text-muted-foreground">
                                Stable
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {meeting ? (
                              <Badge className="text-xs bg-green-100 text-green-700 border-green-200 hover:bg-green-100">
                                Healthy
                              </Badge>
                            ) : (
                              <Badge className="text-xs bg-red-100 text-red-700 border-red-200 hover:bg-red-100">
                                At Risk
                              </Badge>
                            )}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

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
              Severity-first ordering:
            </span>{" "}
            Critical and High orders surface before ops agents must scroll —
            cognitive load reduction is an ops design principle.
          </p>
          <p>
            <span className="font-medium text-foreground">
              One recommended action per order:
            </span>{" "}
            Ops agents shouldn&apos;t guess. The system recommends based on
            severity, route type, and SLA urgency, while keeping humans in
            control of execution.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Partner SLA separated from order view:
            </span>{" "}
            Partner managers and ops agents have different jobs. Tabs model the
            role separation without requiring different tools.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

function AtRiskOrderCard({ order }: { order: AtRiskOrder }) {
  const cfg = severityConfig[order.severity];
  const borderColor = {
    critical: "border-l-red-500",
    high: "border-l-orange-500",
    medium: "border-l-yellow-500",
    low: "border-l-green-500",
  }[order.severity];

  return (
    <div className={`rounded-lg border border-border border-l-4 ${borderColor} bg-card p-4`}>
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        {/* Left: order info */}
        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold">{order.id}</span>
            <span
              className={`text-xs px-2 py-0.5 rounded font-medium ${routeTypeBadgeVariant[order.routeType]}`}
            >
              {routeTypeLabels[order.routeType]}
            </span>
            <SeverityDot severity={order.severity} />
            {order.slaAtRisk && (
              <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-medium dark:bg-red-950 dark:text-red-400">
                SLA AT RISK
              </span>
            )}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-1 text-xs">
            <div>
              <span className="text-muted-foreground">Partner</span>
              <p className="font-medium">{order.partner}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Dasher</span>
              <p className="font-medium">
                {order.dasherName || (
                  <span className="text-red-500 italic">Unassigned</span>
                )}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Pickup ETA</span>
              <p className="font-medium">{order.pickupEta}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Deadline</span>
              <p className="font-medium">{order.dropoffDeadline}</p>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">{order.riskReason}</p>
        </div>

        {/* Right: window + action */}
        <div className="flex sm:flex-col items-center sm:items-end gap-3 sm:gap-2 shrink-0">
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Window remaining</p>
            <p
              className={`text-lg font-bold ${order.windowRemaining <= 15 ? "text-red-600" : "text-foreground"}`}
            >
              {order.windowRemaining}
              <span className="text-xs font-normal text-muted-foreground ml-1">
                min
              </span>
            </p>
          </div>
          <ActionButton
            action={order.recommendedAction}
            orderId={order.id}
          />
        </div>
      </div>
    </div>
  );
}
