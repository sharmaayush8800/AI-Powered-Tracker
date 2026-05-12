"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import {
  MessageSquare,
  GitPullRequest,
  CheckCircle2,
  AlertTriangle,
  Zap,
  FileText,
} from "lucide-react"

interface Activity {
  id: string
  type: "message" | "pr" | "task_completed" | "alert" | "ai_insight" | "update"
  user: {
    name: string
    initials: string
  }
  content: string
  project?: string
  timestamp: string
}

const activityIcons = {
  message: MessageSquare,
  pr: GitPullRequest,
  task_completed: CheckCircle2,
  alert: AlertTriangle,
  ai_insight: Zap,
  update: FileText,
}

const activityColors = {
  message: "bg-info/10 text-info",
  pr: "bg-chart-4/10 text-chart-4",
  task_completed: "bg-success/10 text-success",
  alert: "bg-warning/10 text-warning",
  ai_insight: "bg-chart-1/10 text-chart-1",
  update: "bg-muted text-muted-foreground",
}

interface ActivityFeedProps {
  activities: Activity[]
  className?: string
}

export function ActivityFeed({ activities, className }: ActivityFeedProps) {
  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type]
          const colorClass = activityColors[activity.type]

          return (
            <div key={activity.id} className="flex gap-3">
              <div className={cn("rounded-full p-2 shrink-0", colorClass)}>
                <Icon className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user.name}</span>{" "}
                    <span className="text-muted-foreground">{activity.content}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  {activity.project && (
                    <>
                      <span>{activity.project}</span>
                      <span>•</span>
                    </>
                  )}
                  <span>{activity.timestamp}</span>
                </div>
              </div>
              <Avatar className="h-6 w-6 shrink-0">
                <AvatarFallback className="text-[10px] bg-secondary">
                  {activity.user.initials}
                </AvatarFallback>
              </Avatar>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
