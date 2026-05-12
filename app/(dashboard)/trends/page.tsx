"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Download,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

// Mock historical data
const healthHistoryData = [
  { month: "Aug", health: 68, velocity: 38, issues: 42 },
  { month: "Sep", health: 72, velocity: 42, issues: 38 },
  { month: "Oct", health: 70, velocity: 40, issues: 45 },
  { month: "Nov", health: 75, velocity: 44, issues: 35 },
  { month: "Dec", health: 78, velocity: 46, issues: 30 },
  { month: "Jan", health: 82, velocity: 48, issues: 28 },
  { month: "Feb", health: 85, velocity: 52, issues: 24 },
]

const projectTrends = [
  { name: "Mobile App Redesign", previous: 78, current: 85, change: 7 },
  { name: "Data Analytics Platform", previous: 88, current: 92, change: 4 },
  { name: "DevOps Pipeline", previous: 90, current: 95, change: 5 },
  { name: "Customer Portal V2", previous: 72, current: 78, change: 6 },
  { name: "API Infrastructure", previous: 65, current: 58, change: -7 },
  { name: "Security Compliance", previous: 55, current: 42, change: -13 },
]

const predictionsData = [
  { week: "Week 1", actual: 85, predicted: null },
  { week: "Week 2", actual: 83, predicted: null },
  { week: "Week 3", actual: 87, predicted: null },
  { week: "Week 4", actual: 85, predicted: 85 },
  { week: "Week 5", actual: null, predicted: 86 },
  { week: "Week 6", actual: null, predicted: 88 },
  { week: "Week 7", actual: null, predicted: 87 },
  { week: "Week 8", actual: null, predicted: 89 },
]

const insights = [
  {
    type: "positive",
    title: "Velocity Improvement",
    description: "Team velocity has increased 37% over the last 6 months, driven primarily by Platform and DevOps teams.",
  },
  {
    type: "negative",
    title: "Security Compliance Declining",
    description: "Health score dropped 13 points. Recommend immediate resource reallocation.",
  },
  {
    type: "positive",
    title: "Issue Resolution Rate",
    description: "Open issues reduced by 43% since August, indicating improved quality processes.",
  },
  {
    type: "neutral",
    title: "Seasonal Pattern Detected",
    description: "Historical data shows Q1 typically has 15% lower velocity. Plan accordingly.",
  },
]

function TrendIndicator({ value }: { value: number }) {
  if (value > 0) {
    return (
      <span className="flex items-center gap-1 text-success">
        <TrendingUp className="h-4 w-4" />
        +{value}
      </span>
    )
  }
  if (value < 0) {
    return (
      <span className="flex items-center gap-1 text-error">
        <TrendingDown className="h-4 w-4" />
        {value}
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-muted-foreground">
      <Minus className="h-4 w-4" />
      0
    </span>
  )
}

export default function TrendsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Trends & Predictions</h1>
          <p className="text-muted-foreground">
            Historical analysis and AI-powered forecasting for your portfolio.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="6m">
            <SelectTrigger className="w-[140px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3m">Last 3 months</SelectItem>
              <SelectItem value="6m">Last 6 months</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
              <SelectItem value="all">All time</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Historical Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Portfolio Health History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthHistoryData}>
                <defs>
                  <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.7 0.18 155)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.7 0.18 155)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="velocityGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.65 0.18 250)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.65 0.18 250)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                <XAxis dataKey="month" stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
                <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.12 0 0)",
                    border: "1px solid oklch(0.22 0 0)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="health"
                  stroke="oklch(0.7 0.18 155)"
                  strokeWidth={2}
                  fill="url(#healthGradient)"
                  name="Health Score"
                />
                <Area
                  type="monotone"
                  dataKey="velocity"
                  stroke="oklch(0.65 0.18 250)"
                  strokeWidth={2}
                  fill="url(#velocityGradient)"
                  name="Velocity"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Project Trends */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Project Health Changes</CardTitle>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/projects" className="gap-1">
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {projectTrends.map((project) => (
                <div
                  key={project.name}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{project.name}</p>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{project.previous}</span>
                      <ArrowRight className="h-3 w-3" />
                      <span className={cn(
                        "font-medium",
                        project.current >= 80 ? "text-success" : project.current >= 60 ? "text-warning" : "text-error"
                      )}>
                        {project.current}
                      </span>
                    </div>
                  </div>
                  <TrendIndicator value={project.change} />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Predictions */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <CardTitle className="text-base">Health Forecast</CardTitle>
              <Badge variant="outline" className="bg-chart-1/10 text-chart-1 border-chart-1/20">
                AI Prediction
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={predictionsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                  <XAxis dataKey="week" stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} />
                  <YAxis stroke="oklch(0.65 0 0)" fontSize={12} tickLine={false} domain={[70, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.12 0 0)",
                      border: "1px solid oklch(0.22 0 0)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="actual"
                    stroke="oklch(0.7 0.18 155)"
                    strokeWidth={2}
                    dot={{ fill: "oklch(0.7 0.18 155)" }}
                    name="Actual"
                    connectNulls={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="predicted"
                    stroke="oklch(0.65 0.18 250)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={{ fill: "oklch(0.65 0.18 250)" }}
                    name="Predicted"
                    connectNulls
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Based on historical patterns and current velocity trends
            </p>
          </CardContent>
        </Card>
      </div>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Trend Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {insights.map((insight, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-lg border p-4 space-y-2",
                  insight.type === "positive" && "border-success/20 bg-success/5",
                  insight.type === "negative" && "border-error/20 bg-error/5",
                  insight.type === "neutral" && "border-border bg-card"
                )}
              >
                <div className="flex items-center gap-2">
                  {insight.type === "positive" && <TrendingUp className="h-4 w-4 text-success" />}
                  {insight.type === "negative" && <TrendingDown className="h-4 w-4 text-error" />}
                  {insight.type === "neutral" && <Minus className="h-4 w-4 text-muted-foreground" />}
                  <p className="font-medium text-sm">{insight.title}</p>
                </div>
                <p className="text-sm text-muted-foreground">{insight.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
