"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  Clock,
  MinusCircle,
  AlertCircle,
  Info,
  ChevronDown,
  ChevronUp,
  User,
  Shield,
  Wrench,
  BookOpen,
  Map,
  ClipboardCheck,
  Eye,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { dasherProfiles, type DasherProfile, type ReadinessStatus } from "@/lib/mock-data";

const readinessConfig: Record<
  ReadinessStatus,
  { label: string; icon: React.ElementType; className: string }
> = {
  complete: {
    label: "Complete",
    icon: CheckCircle2,
    className: "text-green-600",
  },
  in_progress: {
    label: "In Progress",
    icon: Clock,
    className: "text-yellow-600",
  },
  not_started: {
    label: "Not Started",
    icon: MinusCircle,
    className: "text-muted-foreground",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    className: "text-red-600",
  },
  waived: {
    label: "Waived",
    icon: CheckCircle2,
    className: "text-blue-600",
  },
};

const statusConfig: Record<
  string,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
  },
  training: {
    label: "In Training",
    className: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-400",
  },
  suspended: {
    label: "Suspended",
    className: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
  },
  eligible: {
    label: "Eligible",
    className: "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  },
  pending_review: {
    label: "Pending Review",
    className: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400",
  },
};

const checklistItems: {
  key: keyof DasherProfile;
  label: string;
  icon: React.ElementType;
  description: string;
}[] = [
  {
    key: "training",
    label: "Platform Training",
    icon: BookOpen,
    description: "Completed specialized delivery training modules",
  },
  {
    key: "healthcareEligibility",
    label: "Healthcare Eligibility",
    icon: Shield,
    description: "Background check and healthcare program certification",
  },
  {
    key: "cateringReadiness",
    label: "Catering Readiness",
    icon: ClipboardCheck,
    description: "Large-order handling and catering protocol certification",
  },
  {
    key: "complianceChecklist",
    label: "Compliance Checklist",
    icon: CheckCircle2,
    description: "Regulatory, privacy, and handling compliance sign-off",
  },
  {
    key: "equipmentReadiness",
    label: "Equipment Readiness",
    icon: Wrench,
    description: "Vehicle, insulated containers, and app setup verified",
  },
  {
    key: "routeCertification",
    label: "Route Certification",
    icon: Map,
    description: "Certified on specialized route types and protocols",
  },
  {
    key: "manualReviewStatus",
    label: "Manual Review",
    icon: Eye,
    description: "Human review gate for elevated-risk or edge cases",
  },
];

function ReadinessIcon({ status }: { status: ReadinessStatus }) {
  const cfg = readinessConfig[status];
  const Icon = cfg.icon;
  return <Icon className={`h-4 w-4 ${cfg.className}`} />;
}

function ReadinessChip({ status }: { status: ReadinessStatus }) {
  const cfg = readinessConfig[status];
  const Icon = cfg.icon;
  return (
    <span className={`flex items-center gap-1 text-xs font-medium ${cfg.className}`}>
      <Icon className="h-3.5 w-3.5" />
      {cfg.label}
    </span>
  );
}

function DasherRow({ dasher }: { dasher: DasherProfile }) {
  const [expanded, setExpanded] = useState(false);
  const statusCfg = statusConfig[dasher.dasherStatus];

  return (
    <>
      <TableRow
        className="cursor-pointer hover:bg-muted/50"
        onClick={() => setExpanded(!expanded)}
      >
        <TableCell>
          <div className="flex items-center gap-2">
            <div className="h-7 w-7 rounded-full bg-muted flex items-center justify-center shrink-0">
              <User className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
            <div>
              <p className="font-medium text-sm">{dasher.name}</p>
              <p className="text-xs text-muted-foreground">{dasher.market}</p>
            </div>
          </div>
        </TableCell>
        <TableCell>
          <span
            className={`text-xs px-2 py-0.5 rounded font-medium ${statusCfg.className}`}
          >
            {statusCfg.label}
          </span>
        </TableCell>
        <TableCell>
          <div className="flex items-center gap-2">
            <Progress value={dasher.overallReadiness} className="h-1.5 w-20" />
            <span className="text-xs font-medium">{dasher.overallReadiness}%</span>
          </div>
        </TableCell>
        <TableCell>
          <div className="flex gap-1">
            {checklistItems.map((item) => (
              <ReadinessIcon
                key={item.key}
                status={dasher[item.key] as ReadinessStatus}
              />
            ))}
          </div>
        </TableCell>
        <TableCell className="text-xs text-muted-foreground">
          {dasher.lastActivity}
        </TableCell>
        <TableCell className="text-xs">{dasher.completedOrders}</TableCell>
        <TableCell>
          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </TableCell>
      </TableRow>
      {expanded && (
        <TableRow>
          <TableCell colSpan={7} className="bg-muted/20">
            <div className="py-3 px-2 space-y-4">
              {/* Checklist grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
                {checklistItems.map((item) => {
                  const status = dasher[item.key] as ReadinessStatus;
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      className="flex flex-col gap-1 p-2 rounded-md bg-background border border-border"
                    >
                      <div className="flex items-center gap-1.5">
                        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                        <span className="text-[11px] font-medium">{item.label}</span>
                      </div>
                      <ReadinessChip status={status} />
                      <p className="text-[10px] text-muted-foreground leading-snug">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
              {/* Notes */}
              {dasher.notes && (
                <p className="text-xs text-muted-foreground flex items-start gap-1.5">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                  {dasher.notes}
                </p>
              )}
            </div>
          </TableCell>
        </TableRow>
      )}
    </>
  );
}

const summaryStats = [
  {
    label: "Total Dashers",
    value: dasherProfiles.length.toString(),
    sub: "in program",
  },
  {
    label: "Fully Certified",
    value: dasherProfiles.filter((d) => d.overallReadiness === 100).length.toString(),
    sub: "ready for all routes",
  },
  {
    label: "In Training",
    value: dasherProfiles.filter((d) => d.dasherStatus === "training").length.toString(),
    sub: "completing checklist",
  },
  {
    label: "Pending Review",
    value: dasherProfiles.filter((d) => d.dasherStatus === "pending_review").length.toString(),
    sub: "awaiting human gate",
  },
];

export default function DasherReadinessPage() {
  return (
    <div className="mx-auto max-w-screen-xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Specialized Dasher Readiness</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Training status, eligibility gates, compliance, and route certification for specialized programs
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryStats.map(({ label, value, sub }) => (
          <Card key={label} className="border-border">
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-2xl font-bold mt-0.5">{value}</p>
              <p className="text-xs text-muted-foreground">{sub}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Why this matters */}
      <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950/30 p-4 flex gap-3">
        <Info className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-400 leading-relaxed">
          <span className="font-semibold">Why this matters:</span> Assigning
          an unprepared Dasher to a healthcare or large-order catering route
          creates compliance exposure, partner SLA risk, and poor Dasher experience.
          A verified readiness gate — with human review for edge cases — reduces
          incident rates and builds program trust.
        </p>
      </div>

      {/* Checklist legend */}
      <Card className="border-border">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm">Checklist Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {Object.entries(readinessConfig).map(([key, cfg]) => {
              const Icon = cfg.icon;
              return (
                <span key={key} className={`flex items-center gap-1.5 text-xs ${cfg.className}`}>
                  <Icon className="h-4 w-4" />
                  {cfg.label}
                </span>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            {checklistItems.map((item) => {
              const Icon = item.icon;
              return (
                <span key={item.key} className="flex items-center gap-1">
                  <Icon className="h-3 w-3" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Dasher table */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-sm">
            Dasher Roster —{" "}
            <span className="font-normal text-muted-foreground">
              Click any row to expand checklist detail
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Dasher</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Overall Readiness</TableHead>
                  <TableHead>Checklist</TableHead>
                  <TableHead>Last Activity</TableHead>
                  <TableHead>Orders</TableHead>
                  <TableHead />
                </TableRow>
              </TableHeader>
              <TableBody>
                {dasherProfiles.map((dasher) => (
                  <DasherRow key={dasher.id} dasher={dasher} />
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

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
              Readiness is a gate, not a score:
            </span>{" "}
            The progress percentage is a useful signal, but assignment eligibility
            is determined by gate completion, not score threshold. This reduces
            gaming and makes compliance enforcement deterministic.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Manual review is a first-class state:
            </span>{" "}
            Edge cases exist — waivers, expedited certifications, market exceptions.
            Building the review state into the data model means human judgment
            is captured, auditable, and traceable.
          </p>
          <p>
            <span className="font-medium text-foreground">
              Specialization is additive:
            </span>{" "}
            Dashers can be certified for healthcare, catering, or both — the
            system doesn&apos;t require exclusivity. This maximizes eligible pool
            size while keeping compliance requirements per-specialization.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
