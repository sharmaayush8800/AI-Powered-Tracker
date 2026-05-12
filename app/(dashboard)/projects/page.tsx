import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"
import {
  Plus,
  Search,
  Filter,
  ArrowUpDown,
  MoreHorizontal,
  ExternalLink,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

// Mock data
const projects = [
  {
    id: "proj-1",
    name: "Mobile App Redesign",
    description: "Complete UI/UX overhaul for iOS and Android",
    healthScore: 85,
    progress: 72,
    status: "ON_TRACK",
    priority: "HIGH",
    startDate: "2024-01-15",
    dueDate: "2024-03-15",
    teamLead: { name: "Sarah Chen", initials: "SC" },
    teamSize: 8,
    jiraKey: "MAR",
    slackChannel: "#mobile-redesign",
  },
  {
    id: "proj-2",
    name: "API Infrastructure",
    description: "Microservices migration and API gateway",
    healthScore: 58,
    progress: 45,
    status: "AT_RISK",
    priority: "HIGH",
    startDate: "2024-02-01",
    dueDate: "2024-04-01",
    teamLead: { name: "Mike Johnson", initials: "MJ" },
    teamSize: 6,
    jiraKey: "API",
    slackChannel: "#api-infra",
  },
  {
    id: "proj-3",
    name: "Data Analytics Platform",
    description: "Real-time analytics dashboard for BI",
    healthScore: 92,
    progress: 88,
    status: "ON_TRACK",
    priority: "MEDIUM",
    startDate: "2024-01-01",
    dueDate: "2024-02-28",
    teamLead: { name: "Emily Davis", initials: "ED" },
    teamSize: 5,
    jiraKey: "DAP",
    slackChannel: "#data-analytics",
  },
  {
    id: "proj-4",
    name: "Security Compliance",
    description: "SOC 2 Type II certification",
    healthScore: 42,
    progress: 28,
    status: "BEHIND",
    priority: "CRITICAL",
    startDate: "2024-01-20",
    dueDate: "2024-03-30",
    teamLead: { name: "Alex Kim", initials: "AK" },
    teamSize: 4,
    jiraKey: "SEC",
    slackChannel: "#security-compliance",
  },
  {
    id: "proj-5",
    name: "Customer Portal V2",
    description: "Self-service portal for enterprise customers",
    healthScore: 78,
    progress: 55,
    status: "ON_TRACK",
    priority: "MEDIUM",
    startDate: "2024-02-10",
    dueDate: "2024-05-15",
    teamLead: { name: "Lisa Wong", initials: "LW" },
    teamSize: 7,
    jiraKey: "CPV2",
    slackChannel: "#customer-portal",
  },
  {
    id: "proj-6",
    name: "DevOps Pipeline",
    description: "CI/CD improvements and infrastructure as code",
    healthScore: 95,
    progress: 90,
    status: "ON_TRACK",
    priority: "LOW",
    startDate: "2024-01-05",
    dueDate: "2024-02-20",
    teamLead: { name: "Tom Brown", initials: "TB" },
    teamSize: 3,
    jiraKey: "DOP",
    slackChannel: "#devops",
  },
]

const statusConfig: Record<string, { label: string; className: string }> = {
  ON_TRACK: { label: "On Track", className: "bg-success/10 text-success border-success/20" },
  AT_RISK: { label: "At Risk", className: "bg-warning/10 text-warning border-warning/20" },
  BEHIND: { label: "Behind", className: "bg-error/10 text-error border-error/20" },
  COMPLETED: { label: "Completed", className: "bg-info/10 text-info border-info/20" },
}

const priorityConfig: Record<string, { label: string; className: string }> = {
  CRITICAL: { label: "Critical", className: "bg-error/10 text-error border-error/20" },
  HIGH: { label: "High", className: "bg-warning/10 text-warning border-warning/20" },
  MEDIUM: { label: "Medium", className: "bg-info/10 text-info border-info/20" },
  LOW: { label: "Low", className: "bg-muted text-muted-foreground border-border" },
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

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">
            Manage and monitor all your projects in one place.
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search projects..." className="pl-9" />
        </div>
        <div className="flex items-center gap-2">
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="on_track">On Track</SelectItem>
              <SelectItem value="at_risk">At Risk</SelectItem>
              <SelectItem value="behind">Behind</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priority</SelectItem>
              <SelectItem value="critical">Critical</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <Filter className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Projects Table */}
      <div className="rounded-lg border border-border bg-card">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[300px]">
                <Button variant="ghost" size="sm" className="-ml-3 h-8 gap-1">
                  Project
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>
                <Button variant="ghost" size="sm" className="-ml-3 h-8 gap-1">
                  Health
                  <ArrowUpDown className="h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>Progress</TableHead>
              <TableHead>Team Lead</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead className="w-[50px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id} className="group">
                <TableCell>
                  <Link
                    href={`/projects/${project.id}`}
                    className="block space-y-1"
                  >
                    <div className="font-medium group-hover:text-primary transition-colors">
                      {project.name}
                    </div>
                    <div className="text-xs text-muted-foreground line-clamp-1">
                      {project.description}
                    </div>
                  </Link>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className={cn("text-lg font-bold tabular-nums", getHealthColor(project.healthScore))}>
                      {project.healthScore}
                    </span>
                    <div className="h-1.5 w-12 overflow-hidden rounded-full bg-secondary">
                      <div
                        className={cn("h-full rounded-full", getHealthBg(project.healthScore))}
                        style={{ width: `${project.healthScore}%` }}
                      />
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(statusConfig[project.status].className)}>
                    {statusConfig[project.status].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn(priorityConfig[project.priority].className)}>
                    {priorityConfig[project.priority].label}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress value={project.progress} className="h-1.5 w-16" />
                    <span className="text-sm text-muted-foreground tabular-nums">
                      {project.progress}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback className="text-[10px] bg-secondary">
                        {project.teamLead.initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">{project.teamLead.name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-muted-foreground">
                    {new Date(project.dueDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild>
                        <Link href={`/projects/${project.id}`}>View Details</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem>Edit Project</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open in Jira ({project.jiraKey})
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Open Slack ({project.slackChannel})
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        Archive Project
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing 1-{projects.length} of {projects.length} projects
        </p>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled>
            Previous
          </Button>
          <Button variant="outline" size="sm" disabled>
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}
