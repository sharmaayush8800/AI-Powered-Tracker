import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from "@/lib/utils"
import {
  ArrowLeft,
  ExternalLink,
  Calendar,
  Users,
  Clock,
  AlertTriangle,
  CheckCircle2,
  MessageSquare,
  GitPullRequest,
  Activity,
  TrendingUp,
  TrendingDown,
  Minus,
  Settings,
} from "lucide-react"

// Mock data for a single project
const project = {
  id: "proj-1",
  name: "Mobile App Redesign",
  description: "Complete UI/UX overhaul for iOS and Android platforms with focus on improved user experience and accessibility.",
  healthScore: 85,
  healthTrend: 5,
  progress: 72,
  status: "ON_TRACK",
  priority: "HIGH",
  startDate: "2024-01-15",
  dueDate: "2024-03-15",
  jiraKey: "MAR",
  jiraUrl: "https://jira.example.com/browse/MAR",
  slackChannel: "#mobile-redesign",
  slackUrl: "https://slack.example.com/channels/mobile-redesign",
  teamLead: { name: "Sarah Chen", initials: "SC", role: "Engineering Manager" },
  team: [
    { name: "Sarah Chen", initials: "SC", role: "Engineering Manager" },
    { name: "Mike Johnson", initials: "MJ", role: "Senior Developer" },
    { name: "Emily Davis", initials: "ED", role: "UX Designer" },
    { name: "Alex Kim", initials: "AK", role: "iOS Developer" },
    { name: "Lisa Wong", initials: "LW", role: "Android Developer" },
    { name: "Tom Brown", initials: "TB", role: "QA Engineer" },
    { name: "James Lee", initials: "JL", role: "Backend Developer" },
    { name: "Anna Smith", initials: "AS", role: "Product Manager" },
  ],
  metrics: {
    totalTasks: 62,
    completedTasks: 45,
    openIssues: 3,
    blockers: 1,
    velocity: 24,
    velocityTrend: 8,
    sprintProgress: 78,
    codeReviews: 5,
  },
  healthFactors: [
    { name: "Sprint Velocity", score: 92, trend: 5, weight: 0.25 },
    { name: "Blocker Resolution", score: 75, trend: -3, weight: 0.2 },
    { name: "Code Review Turnaround", score: 88, trend: 2, weight: 0.15 },
    { name: "Team Sentiment (Slack)", score: 82, trend: 0, weight: 0.2 },
    { name: "Scope Stability", score: 90, trend: 5, weight: 0.2 },
  ],
  recentActivity: [
    { type: "task", user: "Sarah Chen", action: "completed", item: "Authentication flow redesign", time: "2 hours ago" },
    { type: "pr", user: "Mike Johnson", action: "merged", item: "PR #234: Dashboard components", time: "3 hours ago" },
    { type: "comment", user: "Emily Davis", action: "commented on", item: "Design review feedback", time: "5 hours ago" },
    { type: "blocker", user: "Alex Kim", action: "resolved", item: "iOS build configuration issue", time: "1 day ago" },
    { type: "task", user: "Lisa Wong", action: "started", item: "Android navigation implementation", time: "1 day ago" },
  ],
  risks: [
    { severity: "medium", title: "Third-party API dependency", description: "Payment provider API changes may affect timeline", mitigation: "Monitoring for updates" },
    { severity: "low", title: "Resource availability", description: "QA team stretched across multiple projects", mitigation: "Automated testing expansion" },
  ],
}

const statusConfig: Record<string, { label: string; className: string }> = {
  ON_TRACK: { label: "On Track", className: "bg-success/10 text-success border-success/20" },
  AT_RISK: { label: "At Risk", className: "bg-warning/10 text-warning border-warning/20" },
  BEHIND: { label: "Behind", className: "bg-error/10 text-error border-error/20" },
  COMPLETED: { label: "Completed", className: "bg-info/10 text-info border-info/20" },
}

function getHealthColor(score: number) {
  if (score >= 80) return "text-success"
  if (score >= 60) return "text-warning"
  return "text-error"
}

function getHealthBg(score: number) {
  if (score >= 80) return "bg-success"
  if (score >= 60) return "bg-warning"
  return "bg-error"
}

function TrendIndicator({ trend }: { trend: number }) {
  if (trend > 0) {
    return (
      <span className="flex items-center gap-0.5 text-xs text-success">
        <TrendingUp className="h-3 w-3" />
        +{trend}%
      </span>
    )
  }
  if (trend < 0) {
    return (
      <span className="flex items-center gap-0.5 text-xs text-error">
        <TrendingDown className="h-3 w-3" />
        {trend}%
      </span>
    )
  }
  return (
    <span className="flex items-center gap-0.5 text-xs text-muted-foreground">
      <Minus className="h-3 w-3" />
      0%
    </span>
  )
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  // In production, fetch project by id
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Link href="/projects" className="hover:text-foreground transition-colors flex items-center gap-1">
            <ArrowLeft className="h-4 w-4" />
            Projects
          </Link>
          <span>/</span>
          <span>{project.name}</span>
        </div>
        
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight">{project.name}</h1>
              <Badge variant="outline" className={cn(statusConfig[project.status].className)}>
                {statusConfig[project.status].label}
              </Badge>
            </div>
            <p className="text-muted-foreground max-w-2xl">{project.description}</p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Due {new Date(project.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{project.team.length} members</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild>
              <a href={project.jiraUrl} target="_blank" rel="noopener noreferrer" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                Jira ({project.jiraKey})
              </a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href={project.slackUrl} target="_blank" rel="noopener noreferrer" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Slack
              </a>
            </Button>
            <Button variant="outline" size="icon" className="h-9 w-9">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Health Score Banner */}
      <Card className="bg-gradient-to-r from-card to-secondary/30">
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-6">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Health Score</p>
                <div className="flex items-baseline gap-2">
                  <span className={cn("text-5xl font-bold tabular-nums", getHealthColor(project.healthScore))}>
                    {project.healthScore}
                  </span>
                  <span className="text-lg text-muted-foreground">/100</span>
                </div>
                <TrendIndicator trend={project.healthTrend} />
              </div>
              <div className="h-16 w-px bg-border" />
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">Overall Progress</p>
                <div className="flex items-center gap-3">
                  <Progress value={project.progress} className="h-2 w-32" />
                  <span className="text-lg font-semibold">{project.progress}%</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Tasks Done</p>
                <p className="text-xl font-semibold">{project.metrics.completedTasks}/{project.metrics.totalTasks}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Open Issues</p>
                <p className="text-xl font-semibold text-warning">{project.metrics.openIssues}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Blockers</p>
                <p className="text-xl font-semibold text-error">{project.metrics.blockers}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">Velocity</p>
                <div className="flex items-center gap-1">
                  <p className="text-xl font-semibold">{project.metrics.velocity}</p>
                  <TrendIndicator trend={project.metrics.velocityTrend} />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs Content */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="health">Health Factors</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="risks">Risks</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={cn(
                      "rounded-full p-2 shrink-0",
                      activity.type === "task" && "bg-success/10 text-success",
                      activity.type === "pr" && "bg-chart-4/10 text-chart-4",
                      activity.type === "comment" && "bg-info/10 text-info",
                      activity.type === "blocker" && "bg-warning/10 text-warning",
                    )}>
                      {activity.type === "task" && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {activity.type === "pr" && <GitPullRequest className="h-3.5 w-3.5" />}
                      {activity.type === "comment" && <MessageSquare className="h-3.5 w-3.5" />}
                      {activity.type === "blocker" && <AlertTriangle className="h-3.5 w-3.5" />}
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{" "}
                        <span className="text-muted-foreground">{activity.action}</span>{" "}
                        <span className="font-medium">{activity.item}</span>
                      </p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Sprint Progress */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Current Sprint</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Sprint Progress</span>
                    <span className="font-medium">{project.metrics.sprintProgress}%</span>
                  </div>
                  <Progress value={project.metrics.sprintProgress} className="h-2" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg border border-border p-4 space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-success" />
                      <span className="text-sm text-muted-foreground">Completed</span>
                    </div>
                    <p className="text-2xl font-bold">{project.metrics.completedTasks}</p>
                  </div>
                  <div className="rounded-lg border border-border p-4 space-y-1">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-warning" />
                      <span className="text-sm text-muted-foreground">In Progress</span>
                    </div>
                    <p className="text-2xl font-bold">{project.metrics.totalTasks - project.metrics.completedTasks}</p>
                  </div>
                  <div className="rounded-lg border border-border p-4 space-y-1">
                    <div className="flex items-center gap-2">
                      <GitPullRequest className="h-4 w-4 text-chart-4" />
                      <span className="text-sm text-muted-foreground">PRs to Review</span>
                    </div>
                    <p className="text-2xl font-bold">{project.metrics.codeReviews}</p>
                  </div>
                  <div className="rounded-lg border border-border p-4 space-y-1">
                    <div className="flex items-center gap-2">
                      <Activity className="h-4 w-4 text-chart-1" />
                      <span className="text-sm text-muted-foreground">Velocity</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <p className="text-2xl font-bold">{project.metrics.velocity}</p>
                      <TrendIndicator trend={project.metrics.velocityTrend} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Health Score Breakdown</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.healthFactors.map((factor) => (
                <div key={factor.name} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{factor.name}</span>
                      <span className="text-xs text-muted-foreground">({Math.round(factor.weight * 100)}% weight)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={cn("font-bold tabular-nums", getHealthColor(factor.score))}>
                        {factor.score}
                      </span>
                      <TrendIndicator trend={factor.trend} />
                    </div>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className={cn("h-full rounded-full transition-all", getHealthBg(factor.score))}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Team Members</CardTitle>
                <Button variant="outline" size="sm">Add Member</Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {project.team.map((member) => (
                  <div
                    key={member.name}
                    className="flex items-center gap-3 rounded-lg border border-border p-4"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarFallback className="bg-secondary">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="risks" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Risk Register</CardTitle>
                <Button variant="outline" size="sm">Add Risk</Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.risks.map((risk, i) => (
                <div key={i} className="rounded-lg border border-border p-4 space-y-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className={cn(
                          "h-4 w-4",
                          risk.severity === "high" && "text-error",
                          risk.severity === "medium" && "text-warning",
                          risk.severity === "low" && "text-muted-foreground",
                        )} />
                        <span className="font-medium">{risk.title}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{risk.description}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className={cn(
                        risk.severity === "high" && "bg-error/10 text-error border-error/20",
                        risk.severity === "medium" && "bg-warning/10 text-warning border-warning/20",
                        risk.severity === "low" && "bg-muted text-muted-foreground border-border",
                      )}
                    >
                      {risk.severity}
                    </Badge>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <span className="font-medium">Mitigation:</span> {risk.mitigation}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
