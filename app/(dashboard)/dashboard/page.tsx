import { HealthScoreCard } from "@/components/dashboard/health-score-card"
import { ProjectCard } from "@/components/dashboard/project-card"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { AIInsightsCard } from "@/components/dashboard/ai-insights-card"
import {
  FolderKanban,
  CheckCircle2,
  AlertTriangle,
  Users,
  Clock,
  Zap,
} from "lucide-react"

// Mock data - in production this would come from the database
const mockProjects = [
  {
    id: "proj-1",
    name: "Mobile App Redesign",
    description: "Complete UI/UX overhaul for iOS and Android platforms",
    healthScore: 85,
    progress: 72,
    status: "ON_TRACK" as const,
    dueDate: "Mar 15",
    teamSize: 8,
    openIssues: 3,
    completedTasks: 45,
    totalTasks: 62,
  },
  {
    id: "proj-2",
    name: "API Infrastructure",
    description: "Microservices migration and API gateway implementation",
    healthScore: 58,
    progress: 45,
    status: "AT_RISK" as const,
    dueDate: "Apr 1",
    teamSize: 6,
    openIssues: 12,
    completedTasks: 23,
    totalTasks: 51,
  },
  {
    id: "proj-3",
    name: "Data Analytics Platform",
    description: "Real-time analytics dashboard for business intelligence",
    healthScore: 92,
    progress: 88,
    status: "ON_TRACK" as const,
    dueDate: "Feb 28",
    teamSize: 5,
    openIssues: 1,
    completedTasks: 38,
    totalTasks: 43,
  },
  {
    id: "proj-4",
    name: "Security Compliance",
    description: "SOC 2 Type II certification and security improvements",
    healthScore: 42,
    progress: 28,
    status: "BEHIND" as const,
    dueDate: "Mar 30",
    teamSize: 4,
    openIssues: 18,
    completedTasks: 12,
    totalTasks: 42,
  },
]

const mockActivities = [
  {
    id: "act-1",
    type: "ai_insight" as const,
    user: { name: "AI Assistant", initials: "AI" },
    content: "detected a potential blocker in API Infrastructure sprint",
    project: "API Infrastructure",
    timestamp: "5 min ago",
  },
  {
    id: "act-2",
    type: "task_completed" as const,
    user: { name: "Sarah Chen", initials: "SC" },
    content: "completed authentication module",
    project: "Mobile App Redesign",
    timestamp: "15 min ago",
  },
  {
    id: "act-3",
    type: "pr" as const,
    user: { name: "Mike Johnson", initials: "MJ" },
    content: "merged PR #234: Database optimization",
    project: "Data Analytics Platform",
    timestamp: "1 hour ago",
  },
  {
    id: "act-4",
    type: "alert" as const,
    user: { name: "System", initials: "SY" },
    content: "sprint velocity dropped 15% this week",
    project: "Security Compliance",
    timestamp: "2 hours ago",
  },
  {
    id: "act-5",
    type: "message" as const,
    user: { name: "Emily Davis", initials: "ED" },
    content: "requested review on design mockups",
    project: "Mobile App Redesign",
    timestamp: "3 hours ago",
  },
]

const mockInsights = [
  {
    id: "ins-1",
    type: "alert" as const,
    priority: "high" as const,
    title: "Security Compliance at Risk",
    description: "Project is 3 weeks behind schedule. Consider reallocating 2 developers from Analytics team.",
    action: "View Recommendation",
    actionHref: "/projects/proj-4",
  },
  {
    id: "ins-2",
    type: "opportunity" as const,
    priority: "medium" as const,
    title: "Resource Optimization",
    description: "Data Analytics is ahead of schedule. Team members can support other projects.",
    action: "Explore Options",
    actionHref: "/team",
  },
  {
    id: "ins-3",
    type: "recommendation" as const,
    priority: "low" as const,
    title: "Sprint Planning Insight",
    description: "Based on velocity trends, next sprint should have 15% fewer story points.",
  },
]

export default function DashboardPage() {
  // Calculate aggregate stats
  const totalProjects = mockProjects.length
  const averageHealth = Math.round(
    mockProjects.reduce((acc, p) => acc + p.healthScore, 0) / totalProjects
  )
  const totalOpenIssues = mockProjects.reduce((acc, p) => acc + p.openIssues, 0)
  const projectsAtRisk = mockProjects.filter(
    (p) => p.status === "AT_RISK" || p.status === "BEHIND"
  ).length

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Track project health, monitor team performance, and get AI-powered insights.
        </p>
      </div>

      {/* Health Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <HealthScoreCard
          title="Portfolio Health"
          score={averageHealth}
          trend={5}
          description="Average across all projects"
        />
        <StatsCard
          title="Active Projects"
          value={totalProjects}
          trend={12}
          icon={FolderKanban}
          iconColor="text-chart-1"
        />
        <StatsCard
          title="Open Issues"
          value={totalOpenIssues}
          trend={-8}
          icon={AlertTriangle}
          iconColor="text-warning"
        />
        <StatsCard
          title="At Risk"
          value={projectsAtRisk}
          description={`${projectsAtRisk} of ${totalProjects} projects need attention`}
          icon={Clock}
          iconColor="text-error"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Projects Section - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Projects Overview</h2>
            <span className="text-sm text-muted-foreground">
              {mockProjects.length} active projects
            </span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {mockProjects.map((project) => (
              <ProjectCard key={project.id} {...project} />
            ))}
          </div>
        </div>

        {/* Sidebar - AI Insights & Activity */}
        <div className="space-y-4">
          <AIInsightsCard insights={mockInsights} />
          <ActivityFeed activities={mockActivities} />
        </div>
      </div>
    </div>
  )
}
