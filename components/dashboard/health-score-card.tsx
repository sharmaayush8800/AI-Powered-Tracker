"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface HealthScoreCardProps {
  title: string
  score: number
  trend: number
  description?: string
  className?: string
}

function getScoreColor(score: number) {
  if (score >= 80) return "text-success"
  if (score >= 60) return "text-warning"
  return "text-error"
}

function getScoreBgColor(score: number) {
  if (score >= 80) return "bg-success/10"
  if (score >= 60) return "bg-warning/10"
  return "bg-error/10"
}

export function HealthScoreCard({
  title,
  score,
  trend,
  description,
  className,
}: HealthScoreCardProps) {
  const scoreColor = getScoreColor(score)
  const bgColor = getScoreBgColor(score)

  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-end justify-between">
          <div className="flex items-baseline gap-2">
            <span className={cn("text-4xl font-bold tabular-nums", scoreColor)}>
              {score}
            </span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
          <div
            className={cn(
              "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium",
              bgColor,
              scoreColor
            )}
          >
            {trend > 0 ? (
              <TrendingUp className="h-3 w-3" />
            ) : trend < 0 ? (
              <TrendingDown className="h-3 w-3" />
            ) : (
              <Minus className="h-3 w-3" />
            )}
            <span>{trend > 0 ? "+" : ""}{trend}%</span>
          </div>
        </div>
        {description && (
          <p className="mt-2 text-xs text-muted-foreground">{description}</p>
        )}
        
        {/* Score bar */}
        <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-secondary">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-500",
              score >= 80 ? "bg-success" : score >= 60 ? "bg-warning" : "bg-error"
            )}
            style={{ width: `${score}%` }}
          />
        </div>
      </CardContent>
    </Card>
  )
}
