"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { Sparkles, ArrowRight, Lightbulb, AlertCircle, TrendingUp } from "lucide-react"

interface Insight {
  id: string
  type: "recommendation" | "alert" | "opportunity"
  priority: "high" | "medium" | "low"
  title: string
  description: string
  action?: string
  actionHref?: string
}

const insightIcons = {
  recommendation: Lightbulb,
  alert: AlertCircle,
  opportunity: TrendingUp,
}

const insightColors = {
  recommendation: "bg-info/10 text-info border-info/20",
  alert: "bg-warning/10 text-warning border-warning/20",
  opportunity: "bg-success/10 text-success border-success/20",
}

const priorityColors = {
  high: "bg-error/10 text-error border-error/20",
  medium: "bg-warning/10 text-warning border-warning/20",
  low: "bg-muted text-muted-foreground border-border",
}

interface AIInsightsCardProps {
  insights: Insight[]
  className?: string
}

export function AIInsightsCard({ insights, className }: AIInsightsCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-chart-1/10 p-1.5">
              <Sparkles className="h-4 w-4 text-chart-1" />
            </div>
            <CardTitle className="text-base font-semibold">AI Insights</CardTitle>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/chat" className="gap-1">
              Ask AI
              <ArrowRight className="h-3 w-3" />
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {insights.map((insight) => {
          const Icon = insightIcons[insight.type]
          const colorClass = insightColors[insight.type]

          return (
            <div
              key={insight.id}
              className="rounded-lg border border-border bg-card p-3 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  <div className={cn("rounded-md p-1.5 shrink-0", colorClass)}>
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-tight">{insight.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {insight.description}
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className={cn("shrink-0 text-[10px]", priorityColors[insight.priority])}>
                  {insight.priority}
                </Badge>
              </div>
              {insight.action && insight.actionHref && (
                <Button variant="outline" size="sm" asChild className="w-full mt-2">
                  <Link href={insight.actionHref}>
                    {insight.action}
                    <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
