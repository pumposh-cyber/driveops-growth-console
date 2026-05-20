import Link from "next/link";
import {
  ArrowRight,
  ShieldCheck,
  Layers,
  BarChart3,
  GitBranch,
  AlertTriangle,
  Users,
  Truck,
  Clock,
  CheckCircle2,
  Zap,
  PenLine,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const problems = [
  {
    icon: AlertTriangle,
    title: "Invisible Risk",
    body: "At-risk orders surface only after a breach — no early-warning system or severity-tiered intervention path.",
  },
  {
    icon: Users,
    title: "Unstructured Onboarding",
    body: "Dashers enter specialized programs without a verified readiness gate, creating compliance and quality gaps.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance Fragility",
    body: "Healthcare and catering workflows lack audit trails, eligibility enforcement, and partner SLA accountability.",
  },
  {
    icon: Layers,
    title: "No Platform Primitives",
    body: "Each new workflow is built from scratch — no reusable assignment, risk, or notification infrastructure.",
  },
];

const pillars = [
  {
    icon: AlertTriangle,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-950/30",
    title: "At-Risk Order Detection",
    body: "Real-time severity scoring surfaces critical orders before SLA breach, with recommended actions and one-click escalation.",
  },
  {
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-950/30",
    title: "Specialized Dasher Readiness",
    body: "Training, compliance, equipment, and certification gates ensure only eligible Dashers take healthcare or catering routes.",
  },
  {
    icon: GitBranch,
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-950/30",
    title: "Workflow Harness",
    body: "Eight reusable workflow primitives — onboarding, eligibility, assignment, risk, escalation, notification, resolution, audit.",
  },
  {
    icon: BarChart3,
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-950/30",
    title: "Operational Metrics",
    body: "On-time rate, defect rate, intervention rate, partner SLA health, and program growth signal — all in one view.",
  },
  {
    icon: Truck,
    color: "text-slate-500",
    bg: "bg-slate-100 dark:bg-slate-800/30",
    title: "Route Reliability",
    body: "Healthcare specimen, catering large-order, and multi-stop routes managed with partner SLA accountability and Dasher assignment status.",
  },
  {
    icon: ShieldCheck,
    color: "text-red-500",
    bg: "bg-red-50 dark:bg-red-950/30",
    title: "Compliance-Aware Operations",
    body: "Immutable audit trail, eligibility enforcement, and manual review gates built into every specialized workflow.",
  },
];

const principles = [
  "Reduce operational friction",
  "Make risk visible early",
  "Guide specialized onboarding",
  "Keep humans in the loop",
  "Build compliance-aware workflows",
  "Use reusable platform primitives",
  "Measure adoption and quality",
  "Design for ambiguity",
  "Support fast iteration",
  "Scale from 0→1 to durable platform",
];

const navLinks = [
  { href: "/dashboard", label: "Operations Dashboard", icon: Zap, description: "Live at-risk orders, partner SLAs, Dasher assignments", external: false },
  { href: "/dasher-readiness", label: "Dasher Readiness", icon: Users, description: "Training, compliance, and certification status", external: false },
  { href: "/workflow", label: "Workflow Harness", icon: GitBranch, description: "Reusable platform primitives for specialized delivery", external: false },
  { href: "/metrics", label: "Metrics Dashboard", icon: BarChart3, description: "On-time, defect, intervention, and growth signals", external: false },
  { href: "/architecture", label: "Architecture View", icon: Layers, description: "System map from console to audit trail", external: false },
  { href: "/spec", label: "Product Spec", icon: CheckCircle2, description: "Full PRD with data model, API surface, and rollout", external: false },
  { href: "/wireframe.html", label: "Wireframe Sketch Board", icon: PenLine, description: "Original design wireframe — interactive sketch board", external: true },
];

export default function LandingPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-10 space-y-16">
      {/* Hero */}
      <section className="space-y-4 max-w-3xl">
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Engineering Manager Portfolio</Badge>
          <Badge variant="outline">Mock Case Study</Badge>
          <Badge variant="outline">0→1 Platform Concept</Badge>
        </div>
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          DriveOps Growth Console
        </h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          A control plane for specialized delivery operations — healthcare,
          catering, and compliance-sensitive workflows built with reliability,
          visibility, and platform thinking at the core.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            Open Operations Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/spec"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium hover:bg-accent transition-colors"
          >
            Read the Product Spec <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="/wireframe.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
          >
            <PenLine className="h-4 w-4" />
            View Wireframe
          </a>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">The Problem</h2>
          <p className="text-muted-foreground mt-1">
            Specialized delivery programs — healthcare specimen transport, high-volume catering, multi-stop pharmaceutical runs — operate without a unified control layer.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {problems.map(({ icon: Icon, title, body }) => (
            <Card key={title} className="border-border">
              <CardContent className="pt-5 space-y-2">
                <Icon className="h-5 w-5 text-muted-foreground" />
                <h3 className="font-semibold text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* What we built */}
      <section className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold">What This Console Does</h2>
          <p className="text-muted-foreground mt-1">
            A unified ops platform with six integrated modules — from early-warning risk detection to immutable audit trails.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.map(({ icon: Icon, color, bg, title, body }) => (
            <Card key={title} className="border-border">
              <CardContent className="pt-5 space-y-3">
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-lg ${bg}`}>
                  <Icon className={`h-5 w-5 ${color}`} />
                </div>
                <h3 className="font-semibold text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Quick nav */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">Explore the Console</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {navLinks.map(({ href, label, icon: Icon, description, external }) => {
            const cls = "group flex items-start gap-3 rounded-lg border border-border p-4 hover:bg-accent/50 transition-colors";
            const inner = (
              <>
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10">
                  <Icon className="h-4 w-4 text-primary" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-sm font-medium group-hover:text-primary transition-colors">{label}</p>
                  <p className="text-xs text-muted-foreground">{description}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 ml-auto self-center opacity-0 group-hover:opacity-100 transition-opacity" />
              </>
            );
            return external ? (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
            ) : (
              <Link key={href} href={href} className={cls}>{inner}</Link>
            );
          })}
        </div>
      </section>

      {/* Two-column: EM lens + principles */}
      <section className="grid lg:grid-cols-2 gap-8">
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Leadership Lens — What This Demonstrates
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p><span className="font-medium text-foreground">0→1 Concept Development:</span> Started from a problem statement, not a feature list. The workflow harness is designed to be reused, not rebuilt.</p>
            <p><span className="font-medium text-foreground">Platform Thinking:</span> Eight workflow primitives form a composable foundation. New route types, partners, or escalation paths slot in without bespoke code.</p>
            <p><span className="font-medium text-foreground">Cross-Functional Empathy:</span> Each module has a &ldquo;why this matters&rdquo; framing — for operators, Dashers, partner managers, and compliance teams.</p>
            <p><span className="font-medium text-foreground">Measurable Quality:</span> The metrics layer closes the feedback loop — on-time rate, defect rate, and program growth signal inform prioritization.</p>
            <p><span className="font-medium text-foreground">Operational Readiness:</span> Compliance checklists, manual review gates, and audit trails are first-class, not retrofitted.</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-primary" />
              Product Principles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {principles.map((p) => (
                <li key={p} className="flex items-center gap-2 text-sm">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500 shrink-0" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Tech stack */}
      <section className="rounded-lg border border-border bg-muted/30 p-6 space-y-3">
        <h3 className="font-semibold">Tech Stack</h3>
        <div className="flex flex-wrap gap-2">
          {["Next.js 15 App Router", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "Lucide Icons", "Recharts", "Vercel"].map((t) => (
            <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          No backend database required. All data is local mock data. Deployable to Vercel in one step.
        </p>
      </section>
    </div>
  );
}
