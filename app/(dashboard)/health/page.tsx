"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
} from "recharts"
import {
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

// Mock data for executive view
const portfolioHealth = {
  overall: 76,
  trend: 4,
  breakdown: {
    onTrack: 12,
    atRisk: 5,
    behind: 3,
    completed: 8,
  },
  totalProjects: 28,
}

const healthDimensions = [
  { name: "Schedule Adherence", score: 82, trend: 3, weight: 25 },
  { name: "Resource Utilization", score: 78, trend: -2, weight: 20 },
  { name: "Quality Metrics", score: 85, trend: 5, weight: 20 },
  { name: "Team Velocity", score: 72, trend: 8, weight: 20 },
  { name: "Stakeholder Satisfaction", score: 68, trend: 0, weight: 15 },
]

const criticalProjects = [
  {
    id: "proj-4",
    name: "Security Compliance",
    healthScore: 42,
    status: "BEHIND",
    risk: "high",
    issue: "5 blockers, 3 weeks behind schedule",
    recommendation: "Reallocate 2 developers from Analytics team",
  },
  {
    id: "proj-2",
    name: "API Infrastructure",
    healthScore: 58,
    status: "AT_RISK",
    risk: "medium",
    issue: "Technical debt causing velocity drop",
    recommendation: "Schedule technical debt sprint",
  },
  {
    id: "proj-7",
    name: "Payment Gateway v2",
    healthScore: 55,
    status: "AT_RISK",
    risk: "medium",
    issue: "Dependency on external API migration",
    recommendation: "Engage vendor for accelerated timeline",
  },
]

const recentAlerts = [
  {
    type: "critical",
    message: "Security Compliance project health dropped below 50%",
    time: "2 hours ago",
    project: "Security Compliance",
  },
  {
    type: "warning",
    message: "API Infrastructure sprint velocity decreased by 15%",
    time: "5 hours ago",
    project: "API Infrastructure",
  },
  {
    type: "info",
    message: "Data Analytics Platform completed ahead of schedule",
    time: "1 day ago",
    project: "Data Analytics Platform",
  },
  {
    type: "warning",
    message: "Resource conflict detected between Mobile and Platform teams",
    time: "1 day ago",
    project: "Multiple",
  },
]

function TrendIndicator({ value }: { value: number }) {
  if (value > 0) {
    return (
      <span className="flex items-center gap-1 text-success">
        <TrendingUp className="h-4 w-4" />
        +{value}%
      </span>
    )
  }
  if (value < 0) {
    return (
      <span className="flex items-center gap-1 text-error">
        <TrendingDown className="h-4 w-4" />
        {value}%
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-muted-foreground">
      <Minus className="h-4 w-4" />
      0%
    </span>
  )
}

function getHealthColor(score: number) {
  if (score >= 80) return "text-success"
  if (score >= 60) return "text-warning"
  return "text-error"
}

function getHealthBg(score: number) {
  if (score >= 80) return "oklch(0.7 0.18 155)"
  if (score >= 60) return "oklch(0.75 0.15 85)"
  return "oklch(0.6 0.2 25)"
}

export default function HealthMonitorPage() {
  const gaugeData = [{ value: portfolioHealth.overall, fill: getHealthBg(portfolioHealth.overall) }]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Health Monitor</h1>
          <p className="text-muted-foreground">
            Executive view of portfolio health and critical issues.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            <Activity className="h-3 w-3 mr-1" />
            Live
          </Badge>
          <Button variant="outline" size="sm" asChild>
            <Link href="/chat" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Ask AI
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Health Score */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Portfolio Health Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center">
              <div className="h-48 w-48">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="70%"
                    outerRadius="100%"
                    barSize={16}
                    data={gaugeData}
                    startAngle={180}
                    endAngle={0}
                  >
                    <PolarAngleAxis
                      type="number"
                      domain={[0, 100]}
                      angleAxisId={0}
                      tick={false}
                    />
                    <RadialBar
                      background
                      clockWise
                      dataKey="value"
                      cornerRadius={10}
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center -mt-20">
                <span className={cn("text-5xl font-bold tabular-nums", getHealthColor(portfolioHealth.overall))}>
                  {portfolioHealth.overall}
                </span>
                <span className="text-lg text-muted-foreground">/100</span>
                <div className="mt-2">
                  <TrendIndicator value={portfolioHealth.trend} />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg border border-border p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-success">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="text-2xl font-bold">{portfolioHealth.breakdown.onTrack}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">On Track</p>
              </div>
              <div className="rounded-lg border border-border p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-warning">
                  <AlertTriangle className="h-4 w-4" />
                  <span className="text-2xl font-bold">{portfolioHealth.breakdown.atRisk}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">At Risk</p>
              </div>
              <div className="rounded-lg border border-border p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-error">
                  <Clock className="h-4 w-4" />
                  <span className="text-2xl font-bold">{portfolioHealth.breakdown.behind}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Behind</p>
              </div>
              <div className="rounded-lg border border-border p-3 text-center">
                <div className="flex items-center justify-center gap-1 text-info">
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="text-2xl font-bold">{portfolioHealth.breakdown.completed}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Health Dimensions */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Health Dimensions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {healthDimensions.map((dim) => (
              <div key={dim.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm">{dim.name}</span>
                    <span className="text-xs text-muted-foreground">({dim.weight}%)</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={cn("font-bold tabular-nums", getHealthColor(dim.score))}>
                      {dim.score}
                    </span>
                    <TrendIndicator value={dim.trend} />
                  </div>
                </div>
                <Progress
                  value={dim.score}
                  className={cn(
                    "h-2",
                    dim.score >= 80 ? "[&>div]:bg-success" : dim.score >= 60 ? "[&>div]:bg-warning" : "[&>div]:bg-error"
                  )}
                />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Critical Projects & Alerts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Critical Projects */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-error" />
                Critical Projects
              </CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/projects" className="gap-1">
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {criticalProjects.map((project) => (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="block rounded-lg border border-border p-4 space-y-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{project.name}</p>
                    <p className="text-sm text-muted-foreground">{project.issue}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-xl font-bold tabular-nums", getHealthColor(project.healthScore))}>
                      {project.healthScore}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        project.risk === "high"
                          ? "bg-error/10 text-error border-error/20"
                          : "bg-warning/10 text-warning border-warning/20"
                      )}
                    >
                      {project.risk}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs">
                  <Sparkles className="h-3 w-3 text-chart-1" />
                  <span className="text-muted-foreground">AI Recommendation:</span>
                  <span className="text-chart-1">{project.recommendation}</span>
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>

        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Recent Alerts</CardTitle>
              <Button variant="ghost" size="sm">
                Mark All Read
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentAlerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border border-border p-3"
              >
                <div
                  className={cn(
                    "rounded-full p-1.5 shrink-0",
                    alert.type === "critical" && "bg-error/10 text-error",
                    alert.type === "warning" && "bg-warning/10 text-warning",
                    alert.type === "info" && "bg-info/10 text-info"
                  )}
                >
                  {alert.type === "critical" && <AlertTriangle className="h-3.5 w-3.5" />}
                  {alert.type === "warning" && <Clock className="h-3.5 w-3.5" />}
                  {alert.type === "info" && <CheckCircle2 className="h-3.5 w-3.5" />}
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm">{alert.message}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{alert.project}</span>
                    <span>•</span>
                    <span>{alert.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
