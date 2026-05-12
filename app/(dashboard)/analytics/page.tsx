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
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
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
} from "lucide-react"

// Mock data for charts
const healthTrendData = [
  { date: "Jan 1", portfolio: 72, target: 80 },
  { date: "Jan 8", portfolio: 75, target: 80 },
  { date: "Jan 15", portfolio: 71, target: 80 },
  { date: "Jan 22", portfolio: 78, target: 80 },
  { date: "Jan 29", portfolio: 82, target: 80 },
  { date: "Feb 5", portfolio: 79, target: 80 },
  { date: "Feb 12", portfolio: 85, target: 80 },
  { date: "Feb 19", portfolio: 83, target: 80 },
  { date: "Feb 26", portfolio: 88, target: 80 },
  { date: "Mar 4", portfolio: 85, target: 80 },
]

const velocityData = [
  { sprint: "Sprint 8", planned: 45, completed: 42, velocity: 42 },
  { sprint: "Sprint 9", planned: 48, completed: 46, velocity: 46 },
  { sprint: "Sprint 10", planned: 50, completed: 44, velocity: 44 },
  { sprint: "Sprint 11", planned: 46, completed: 48, velocity: 48 },
  { sprint: "Sprint 12", planned: 52, completed: 50, velocity: 50 },
  { sprint: "Sprint 13", planned: 48, completed: 52, velocity: 52 },
]

const projectStatusData = [
  { name: "On Track", value: 12, color: "oklch(0.7 0.18 155)" },
  { name: "At Risk", value: 5, color: "oklch(0.75 0.15 85)" },
  { name: "Behind", value: 3, color: "oklch(0.6 0.2 25)" },
  { name: "Completed", value: 8, color: "oklch(0.65 0.18 250)" },
]

const issueResolutionData = [
  { week: "Week 1", opened: 24, resolved: 28 },
  { week: "Week 2", opened: 32, resolved: 30 },
  { week: "Week 3", opened: 28, resolved: 35 },
  { week: "Week 4", opened: 22, resolved: 26 },
  { week: "Week 5", opened: 30, resolved: 32 },
  { week: "Week 6", opened: 18, resolved: 28 },
]

const teamPerformanceData = [
  { team: "Platform", health: 92, velocity: 48, onTime: 95 },
  { team: "Mobile", health: 85, velocity: 42, onTime: 88 },
  { team: "Data", health: 78, velocity: 38, onTime: 82 },
  { team: "Security", health: 65, velocity: 32, onTime: 70 },
  { team: "DevOps", health: 95, velocity: 52, onTime: 98 },
]

const riskDistributionData = [
  { category: "Schedule", high: 3, medium: 5, low: 8 },
  { category: "Resource", high: 2, medium: 4, low: 6 },
  { category: "Technical", high: 4, medium: 6, low: 4 },
  { category: "Scope", high: 1, medium: 3, low: 7 },
  { category: "External", high: 2, medium: 2, low: 3 },
]

function TrendIndicator({ value, suffix = "%" }: { value: number; suffix?: string }) {
  if (value > 0) {
    return (
      <span className="flex items-center gap-1 text-sm text-success">
        <TrendingUp className="h-4 w-4" />
        +{value}{suffix}
      </span>
    )
  }
  if (value < 0) {
    return (
      <span className="flex items-center gap-1 text-sm text-error">
        <TrendingDown className="h-4 w-4" />
        {value}{suffix}
      </span>
    )
  }
  return (
    <span className="flex items-center gap-1 text-sm text-muted-foreground">
      <Minus className="h-4 w-4" />
      0{suffix}
    </span>
  )
}

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Portfolio-wide metrics and performance insights.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="30d">
            <SelectTrigger className="w-[140px]">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Avg. Health Score</p>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold text-success">85</span>
                <TrendIndicator value={5} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Sprint Velocity</p>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">52</span>
                <TrendIndicator value={8} suffix=" pts" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">On-Time Delivery</p>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold">87%</span>
                <TrendIndicator value={3} />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Open Issues</p>
              <div className="flex items-baseline justify-between">
                <span className="text-3xl font-bold text-warning">34</span>
                <TrendIndicator value={-12} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Health Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Portfolio Health Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={healthTrendData}>
                  <defs>
                    <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.7 0.18 155)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.7 0.18 155)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                  <XAxis 
                    dataKey="date" 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                    domain={[60, 100]}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.12 0 0)",
                      border: "1px solid oklch(0.22 0 0)",
                      borderRadius: "8px",
                    }}
                    labelStyle={{ color: "oklch(0.65 0 0)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="portfolio"
                    stroke="oklch(0.7 0.18 155)"
                    strokeWidth={2}
                    fill="url(#healthGradient)"
                    name="Portfolio Health"
                  />
                  <Line
                    type="monotone"
                    dataKey="target"
                    stroke="oklch(0.65 0 0)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    dot={false}
                    name="Target"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Project Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Project Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={projectStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {projectStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.12 0 0)",
                      border: "1px solid oklch(0.22 0 0)",
                      borderRadius: "8px",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-2">
                {projectStatusData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                    <span className="text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Sprint Velocity */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Sprint Velocity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={velocityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                  <XAxis 
                    dataKey="sprint" 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.12 0 0)",
                      border: "1px solid oklch(0.22 0 0)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="planned" 
                    fill="oklch(0.65 0.18 250)" 
                    name="Planned"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="completed" 
                    fill="oklch(0.7 0.18 155)" 
                    name="Completed"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Issue Resolution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Issue Resolution Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={issueResolutionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                  <XAxis 
                    dataKey="week" 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                  />
                  <YAxis 
                    stroke="oklch(0.65 0 0)" 
                    fontSize={12}
                    tickLine={false}
                  />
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
                    dataKey="opened"
                    stroke="oklch(0.6 0.2 25)"
                    strokeWidth={2}
                    name="Opened"
                    dot={{ fill: "oklch(0.6 0.2 25)" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="resolved"
                    stroke="oklch(0.7 0.18 155)"
                    strokeWidth={2}
                    name="Resolved"
                    dot={{ fill: "oklch(0.7 0.18 155)" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Team Performance Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Team Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Team</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Health</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Velocity</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">On-Time %</th>
                  <th className="pb-3 text-left text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody>
                {teamPerformanceData.map((team) => (
                  <tr key={team.team} className="border-b border-border last:border-0">
                    <td className="py-3 font-medium">{team.team}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className={cn(
                          "font-bold tabular-nums",
                          team.health >= 80 ? "text-success" : team.health >= 60 ? "text-warning" : "text-error"
                        )}>
                          {team.health}
                        </span>
                        <div className="h-1.5 w-12 overflow-hidden rounded-full bg-secondary">
                          <div
                            className={cn(
                              "h-full rounded-full",
                              team.health >= 80 ? "bg-success" : team.health >= 60 ? "bg-warning" : "bg-error"
                            )}
                            style={{ width: `${team.health}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="py-3 tabular-nums">{team.velocity} pts</td>
                    <td className="py-3 tabular-nums">{team.onTime}%</td>
                    <td className="py-3">
                      <Badge
                        variant="outline"
                        className={cn(
                          team.health >= 80
                            ? "bg-success/10 text-success border-success/20"
                            : team.health >= 60
                            ? "bg-warning/10 text-warning border-warning/20"
                            : "bg-error/10 text-error border-error/20"
                        )}
                      >
                        {team.health >= 80 ? "Healthy" : team.health >= 60 ? "At Risk" : "Critical"}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Risk Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Risk Distribution by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistributionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.22 0 0)" />
                <XAxis 
                  type="number"
                  stroke="oklch(0.65 0 0)" 
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis 
                  type="category"
                  dataKey="category"
                  stroke="oklch(0.65 0 0)" 
                  fontSize={12}
                  tickLine={false}
                  width={80}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.12 0 0)",
                    border: "1px solid oklch(0.22 0 0)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="high" stackId="a" fill="oklch(0.6 0.2 25)" name="High" />
                <Bar dataKey="medium" stackId="a" fill="oklch(0.75 0.15 85)" name="Medium" />
                <Bar dataKey="low" stackId="a" fill="oklch(0.65 0 0)" name="Low" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
