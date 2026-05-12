import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  Users,
  TrendingUp,
  TrendingDown,
  Minus,
  Plus,
  Mail,
  MoreHorizontal,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Mock team data
const teams = [
  {
    id: "team-1",
    name: "Platform Engineering",
    lead: { name: "Sarah Chen", initials: "SC" },
    members: 12,
    health: 92,
    healthTrend: 5,
    velocity: 48,
    velocityTrend: 8,
    activeProjects: 4,
    utilization: 85,
  },
  {
    id: "team-2",
    name: "Mobile Development",
    lead: { name: "Mike Johnson", initials: "MJ" },
    members: 8,
    health: 85,
    healthTrend: 3,
    velocity: 42,
    velocityTrend: 2,
    activeProjects: 2,
    utilization: 92,
  },
  {
    id: "team-3",
    name: "Data Analytics",
    lead: { name: "Emily Davis", initials: "ED" },
    members: 6,
    health: 78,
    healthTrend: -2,
    velocity: 38,
    velocityTrend: -5,
    activeProjects: 3,
    utilization: 78,
  },
  {
    id: "team-4",
    name: "Security",
    lead: { name: "Alex Kim", initials: "AK" },
    members: 5,
    health: 65,
    healthTrend: -8,
    velocity: 32,
    velocityTrend: -12,
    activeProjects: 2,
    utilization: 110,
  },
  {
    id: "team-5",
    name: "DevOps",
    lead: { name: "Tom Brown", initials: "TB" },
    members: 4,
    health: 95,
    healthTrend: 2,
    velocity: 52,
    velocityTrend: 10,
    activeProjects: 5,
    utilization: 75,
  },
  {
    id: "team-6",
    name: "QA",
    lead: { name: "Lisa Wong", initials: "LW" },
    members: 7,
    health: 88,
    healthTrend: 0,
    velocity: 45,
    velocityTrend: 3,
    activeProjects: 6,
    utilization: 95,
  },
]

const topContributors = [
  { name: "Sarah Chen", initials: "SC", team: "Platform", tasks: 34, prs: 12 },
  { name: "Mike Johnson", initials: "MJ", team: "Mobile", tasks: 28, prs: 18 },
  { name: "Tom Brown", initials: "TB", team: "DevOps", tasks: 26, prs: 22 },
  { name: "Emily Davis", initials: "ED", team: "Data", tasks: 24, prs: 8 },
  { name: "Alex Kim", initials: "AK", team: "Security", tasks: 22, prs: 15 },
]

function TrendIndicator({ value, size = "default" }: { value: number; size?: "default" | "sm" }) {
  const iconSize = size === "sm" ? "h-3 w-3" : "h-4 w-4"
  const textSize = size === "sm" ? "text-xs" : "text-sm"
  
  if (value > 0) {
    return (
      <span className={cn("flex items-center gap-0.5 text-success", textSize)}>
        <TrendingUp className={iconSize} />
        +{value}%
      </span>
    )
  }
  if (value < 0) {
    return (
      <span className={cn("flex items-center gap-0.5 text-error", textSize)}>
        <TrendingDown className={iconSize} />
        {value}%
      </span>
    )
  }
  return (
    <span className={cn("flex items-center gap-0.5 text-muted-foreground", textSize)}>
      <Minus className={iconSize} />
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
  if (score >= 80) return "bg-success"
  if (score >= 60) return "bg-warning"
  return "bg-error"
}

function getUtilizationColor(util: number) {
  if (util > 100) return "text-error"
  if (util >= 90) return "text-warning"
  return "text-success"
}

export default function TeamPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">
            Monitor team performance, capacity, and resource allocation.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Add Team
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-chart-1/10 p-2">
                <Users className="h-5 w-5 text-chart-1" />
              </div>
              <div>
                <p className="text-2xl font-bold">{teams.reduce((acc, t) => acc + t.members, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Members</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-2xl font-bold">{teams.length}</p>
              <p className="text-sm text-muted-foreground">Active Teams</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <p className="text-2xl font-bold text-success">
                  {Math.round(teams.reduce((acc, t) => acc + t.health, 0) / teams.length)}
                </p>
                <TrendIndicator value={2} size="sm" />
              </div>
              <p className="text-sm text-muted-foreground">Avg. Health Score</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="space-y-1">
              <p className="text-2xl font-bold">
                {Math.round(teams.reduce((acc, t) => acc + t.utilization, 0) / teams.length)}%
              </p>
              <p className="text-sm text-muted-foreground">Avg. Utilization</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Team Cards */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-semibold">Teams Overview</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {teams.map((team) => (
              <Card key={team.id} className="hover:border-primary/50 transition-colors">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <CardTitle className="text-base font-semibold">{team.name}</CardTitle>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-5 w-5">
                          <AvatarFallback className="text-[8px] bg-secondary">
                            {team.lead.initials}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-muted-foreground">{team.lead.name}</span>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Manage Members</DropdownMenuItem>
                        <DropdownMenuItem>View Projects</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Health & Velocity */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Health</p>
                      <div className="flex items-center gap-2">
                        <span className={cn("text-xl font-bold tabular-nums", getHealthColor(team.health))}>
                          {team.health}
                        </span>
                        <TrendIndicator value={team.healthTrend} size="sm" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground">Velocity</p>
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold tabular-nums">{team.velocity}</span>
                        <TrendIndicator value={team.velocityTrend} size="sm" />
                      </div>
                    </div>
                  </div>

                  {/* Utilization Bar */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Utilization</span>
                      <span className={cn("font-medium", getUtilizationColor(team.utilization))}>
                        {team.utilization}%
                      </span>
                    </div>
                    <Progress
                      value={Math.min(team.utilization, 100)}
                      className={cn(
                        "h-1.5",
                        team.utilization > 100
                          ? "[&>div]:bg-error"
                          : team.utilization >= 90
                          ? "[&>div]:bg-warning"
                          : "[&>div]:bg-success"
                      )}
                    />
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{team.members} members</span>
                    <span>{team.activeProjects} active projects</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Top Contributors */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Top Contributors</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topContributors.map((contributor, i) => (
                <div key={contributor.name} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground w-4">
                    {i + 1}
                  </span>
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="text-xs bg-secondary">
                      {contributor.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{contributor.name}</p>
                    <p className="text-xs text-muted-foreground">{contributor.team}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium">{contributor.tasks}</p>
                    <p className="text-xs text-muted-foreground">tasks</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Resource Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Resource Alerts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-lg border border-error/20 bg-error/5 p-3">
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="bg-error/10 text-error border-error/20 text-[10px]">
                    Overloaded
                  </Badge>
                </div>
                <p className="text-sm mt-2">Security team at 110% utilization</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Consider redistributing 2 tasks to other teams
                </p>
              </div>
              <div className="rounded-lg border border-warning/20 bg-warning/5 p-3">
                <div className="flex items-start gap-2">
                  <Badge variant="outline" className="bg-warning/10 text-warning border-warning/20 text-[10px]">
                    High Load
                  </Badge>
                </div>
                <p className="text-sm mt-2">QA team approaching capacity</p>
                <p className="text-xs text-muted-foreground mt-1">
                  95% utilization with 2 sprints upcoming
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
