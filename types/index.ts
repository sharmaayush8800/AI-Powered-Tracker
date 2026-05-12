import type { 
  User, 
  Project, 
  Organization, 
  ProjectMember,
  Blocker,
  Risk,
  ProjectUpdate,
  Notification,
  AIPrediction,
  Milestone,
  FollowUp,
} from '@prisma/client'

// Extended types with relations
export type UserWithRelations = User & {
  organization?: Organization | null
  manager?: User | null
  projects?: ProjectMember[]
}

export type ProjectWithRelations = Project & {
  organization?: Organization
  members?: (ProjectMember & { user: User })[]
  blockers?: Blocker[]
  risks?: Risk[]
  updates?: ProjectUpdate[]
  predictions?: AIPrediction[]
  milestones?: Milestone[]
  followUps?: FollowUp[]
}

// Dashboard types
export interface DashboardStats {
  totalProjects: number
  activeProjects: number
  atRiskProjects: number
  completedProjects: number
  avgHealthScore: number
  totalBlockers: number
  pendingFollowUps: number
  upcomingDeadlines: number
}

export interface ProjectHealthMetrics {
  healthScore: number
  riskScore: number
  completionPct: number
  blockerCount: number
  riskCount: number
  velocityTrend: 'up' | 'down' | 'stable'
  predictedDelay: number | null
}

// Chart data types
export interface ChartDataPoint {
  name: string
  value: number
  [key: string]: string | number
}

export interface TrendData {
  date: string
  value: number
}

// AI types
export interface AIInsight {
  id: string
  type: 'risk' | 'opportunity' | 'recommendation' | 'prediction'
  title: string
  description: string
  confidence: number
  projectId?: string
  createdAt: Date
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  citations?: Citation[]
  createdAt: Date
}

export interface Citation {
  source: string
  type: 'project' | 'jira' | 'slack' | 'update'
  id: string
  snippet: string
}

// Activity types
export interface Activity {
  id: string
  type: 'project_update' | 'blocker_added' | 'risk_identified' | 'milestone_completed' | 'follow_up' | 'ai_insight'
  title: string
  description: string
  entityType: string
  entityId: string
  userId?: string
  userName?: string
  userAvatar?: string
  createdAt: Date
}

// Status colors
export const statusColors = {
  ACTIVE: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  ON_HOLD: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
  COMPLETED: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
  CANCELLED: 'bg-muted text-muted-foreground border-muted',
  AT_RISK: 'bg-red-500/10 text-red-500 border-red-500/20',
} as const

export const healthColors = {
  good: 'text-emerald-500',
  warning: 'text-amber-500',
  critical: 'text-red-500',
} as const

export const priorityColors = {
  low: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  medium: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  high: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  critical: 'bg-red-500/10 text-red-400 border-red-500/20',
} as const

// Helper functions
export function getHealthColor(score: number) {
  if (score >= 70) return healthColors.good
  if (score >= 40) return healthColors.warning
  return healthColors.critical
}

export function getHealthLabel(score: number) {
  if (score >= 70) return 'Healthy'
  if (score >= 40) return 'At Risk'
  return 'Critical'
}
