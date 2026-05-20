"use client";

import {
  TrendingUp,
  TrendingDown,
  Minus,
  Info,
  BarChart3,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { metricsCards, weeklyTrend, partnerSlas } from "@/lib/mock-data";

const categoryColors: Record<string, string> = {
  delivery: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  quality: "bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400",
  operations: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  growth: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
};

function DeltaChip({
  delta,
  direction,
  goodDirection,
}: {
  delta: string;
  direction: "up" | "down" | "neutral";
  goodDirection: "up" | "down";
}) {
  const isGood =
    direction === "neutral" || direction === goodDirection;
  const colorClass = isGood ? "text-green-600" : "text-red-600";
  const Icon =
    direction === "up"
      ? TrendingUp
      : direction === "down"
        ? TrendingDown
        : Minus;
  return (
    <span className={`flex items-center gap-0.5 text-xs font-medium ${colorClass}`}>
      <Icon className="h-3.5 w-3.5" />
      {delta} vs last week
    </span>
  );
}

export default function MetricsPage() {
  const byCategory = (cat: string) =>
    metricsCards.filter((m) => m.category === cat);

  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Metrics Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Operational, quality, and growth signals across all specialized delivery programs
        </p>
      </div>

      {/* Why this matters */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-4 flex gap-3">
        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
          <span className="font-semibold">Why this matters:</span> Metrics are
          the feedback loop. Without them, you ship features and hope. On-time
          rate, defect rate, and intervention rate together tell a story about
          system health — and program growth signal shows whether the investment
          is working.
        </p>
      </div>

      {/* All metric cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricsCards.map((m) => (
          <Card key={m.label} className="border-border">
            <CardContent className="pt-4 space-y-1">
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded capitalize ${categoryColors[m.category]}`}
                >
                  {m.category}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">{m.label}</p>
              <p className="text-3xl font-bold">
                {m.value}
                <span className="text-base font-normal text-muted-foreground ml-0.5">
                  {m.unit}
                </span>
              </p>
              <DeltaChip
                delta={m.delta}
                direction={m.deltaDirection}
                goodDirection={m.goodDirection}
              />
              <p className="text-[11px] text-muted-foreground leading-snug pt-1">
                {m.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts tabs */}
      <Tabs defaultValue="trend">
        <TabsList>
          <TabsTrigger value="trend">Weekly Trend</TabsTrigger>
          <TabsTrigger value="partner">Partner SLA</TabsTrigger>
          <TabsTrigger value="categories">By Category</TabsTrigger>
        </TabsList>

        {/* Weekly trend line chart */}
        <TabsContent value="trend" className="mt-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm">
                Weekly Trend — On-Time, Defect, Intervention Rates
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={weeklyTrend}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="day" tick={{ fontSize: 11 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    domain={[0, 100]}
                    unit="%"
                  />
                  <Tooltip
                    formatter={(value, name) => [
                      `${value}%`,
                      name === "onTime"
                        ? "On-Time Rate"
                        : name === "defect"
                          ? "Defect Rate"
                          : "Intervention Rate",
                    ]}
                  />
                  <Legend
                    formatter={(value) =>
                      value === "onTime"
                        ? "On-Time Rate"
                        : value === "defect"
                          ? "Defect Rate"
                          : "Intervention Rate"
                    }
                  />
                  <Line
                    type="monotone"
                    dataKey="onTime"
                    stroke="#22c55e"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="defect"
                    stroke="#ef4444"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="intervention"
                    stroke="#f97316"
                    strokeWidth={2}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Partner SLA bar chart */}
        <TabsContent value="partner" className="mt-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm">
                Partner SLA — Current Rate vs Target
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart
                  data={partnerSlas.map((p) => ({
                    name: p.partner.split(" ")[0],
                    current: p.currentRate,
                    target: p.slaTarget,
                  }))}
                  margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis
                    tick={{ fontSize: 11 }}
                    domain={[80, 100]}
                    unit="%"
                  />
                  <Tooltip
                    formatter={(value, name) => [
                      `${value}%`,
                      name === "current" ? "Current Rate" : "SLA Target",
                    ]}
                  />
                  <Legend
                    formatter={(value) =>
                      value === "current" ? "Current Rate" : "SLA Target"
                    }
                  />
                  <Bar dataKey="current" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="target" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* By category */}
        <TabsContent value="categories" className="mt-4">
          <div className="grid sm:grid-cols-2 gap-6">
            {["delivery", "quality", "operations", "growth"].map((cat) => (
              <Card key={cat} className="border-border">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm capitalize flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-primary" />
                    {cat} Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {byCategory(cat).map((m) => (
                    <div key={m.label} className="space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-medium">{m.label}</span>
                        <span className="text-xs font-bold">
                          {m.value}
                          {m.unit}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            m.goodDirection === "up"
                              ? parseFloat(m.value) >= 90
                                ? "bg-green-500"
                                : parseFloat(m.value) >= 75
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                              : parseFloat(m.value) <= 3
                                ? "bg-green-500"
                                : parseFloat(m.value) <= 7
                                  ? "bg-yellow-500"
                                  : "bg-red-500"
                          }`}
                          style={{
                            width: `${m.goodDirection === "up" ? parseFloat(m.value) : Math.max(0, 100 - parseFloat(m.value) * 10)}%`,
                          }}
                        />
                      </div>
                      <DeltaChip
                        delta={m.delta}
                        direction={m.deltaDirection}
                        goodDirection={m.goodDirection}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Leadership lens */}
      <Card className="border-border bg-muted/30">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">
            Leadership Lens — Metrics Philosophy
          </CardTitle>
        </CardHeader>
        <CardContent className="text-xs text-muted-foreground space-y-2">
          <p>
            <span className="font-medium text-foreground">
              Three layers of signal:
            </span>{" "}
            Delivery metrics (on-time, route reliability) measure the system.
            Quality metrics (defect, cancellation) measure the experience.
            Operations metrics (intervention rate, Dasher readiness) measure
            the team&apos;s leverage. Growth signal closes the loop on investment.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Delta matters more than absolute:
            </span>{" "}
            94.7% on-time is meaningless without context. The week-over-week
            delta tells you if the trend is moving in the right direction — and
            whether recent interventions worked.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Intervention rate is a proxy for toil:
            </span>{" "}
            High intervention rates signal that the rules engine or assignment
            logic is underperforming — and that engineers (or ops agents) are
            doing work the system should handle. Reducing it is an engineering
            efficiency goal.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
