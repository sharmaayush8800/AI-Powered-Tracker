"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import { Calendar, Users, AlertTriangle, CheckCircle2 } from "lucide-react"

interface ProjectCardProps {
  id: string
  name: string
  description?: string
  healthScore: number
  progress: number
  status: "ON_TRACK" | "AT_RISK" | "BEHIND" | "COMPLETED"
  dueDate?: string
  teamSize: number
  openIssues: number
  completedTasks: number
  totalTasks: number
}

const statusConfig = {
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

export function ProjectCard({
  id,
  name,
  description,
  healthScore,
  progress,
  status,
  dueDate,
  teamSize,
  openIssues,
  completedTasks,
  totalTasks,
}: ProjectCardProps) {
  const statusInfo = statusConfig[status]

  return (
    <Link href={`/projects/${id}`}>
      <Card className="group cursor-pointer transition-all hover:border-primary/50 hover:shadow-md">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                {name}
              </h3>
              {description && (
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {description}
                </p>
              )}
            </div>
            <Badge variant="outline" className={cn("shrink-0", statusInfo.className)}>
              {statusInfo.label}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Health Score */}
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Health Score</span>
            <div className="flex items-center gap-2">
              <span className={cn("text-lg font-bold tabular-nums", getHealthColor(healthScore))}>
                {healthScore}
              </span>
              <div className="h-2 w-16 overflow-hidden rounded-full bg-secondary">
                <div
                  className={cn(
                    "h-full rounded-full",
                    healthScore >= 80 ? "bg-success" : healthScore >= 60 ? "bg-warning" : "bg-error"
                  )}
                  style={{ width: `${healthScore}%` }}
                />
              </div>
            </div>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{progress}%</span>
            </div>
            <Progress value={progress} className="h-1.5" />
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1 text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{completedTasks}/{totalTasks}</span>
              </div>
              {openIssues > 0 && (
                <div className="flex items-center gap-1 text-warning">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{openIssues}</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                <span>{teamSize}</span>
              </div>
              {dueDate && (
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>{dueDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Team avatars */}
          <div className="flex -space-x-2">
            {Array.from({ length: Math.min(teamSize, 5) }).map((_, i) => (
              <Avatar key={i} className="h-7 w-7 border-2 border-background">
                <AvatarFallback className="text-[10px] bg-secondary">
                  {String.fromCharCode(65 + i)}
                </AvatarFallback>
              </Avatar>
            ))}
            {teamSize > 5 && (
              <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-background bg-secondary text-[10px] font-medium">
                +{teamSize - 5}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
