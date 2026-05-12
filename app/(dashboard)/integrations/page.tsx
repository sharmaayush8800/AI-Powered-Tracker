import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"
import {
  Zap,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Settings,
  RefreshCw,
  Calendar,
} from "lucide-react"

const integrations = [
  {
    id: "jira",
    name: "Jira",
    description: "Project tracking and issue management",
    logo: "/integrations/jira.svg",
    status: "connected",
    lastSync: "5 minutes ago",
    features: ["Projects sync", "Issues sync", "Sprint tracking", "Velocity metrics"],
    config: {
      projectsSync: 8,
      issuesSync: 245,
      autoSync: true,
    },
  },
  {
    id: "slack",
    name: "Slack",
    description: "Team communication and sentiment analysis",
    logo: "/integrations/slack.svg",
    status: "connected",
    lastSync: "2 minutes ago",
    features: ["Channel monitoring", "Sentiment analysis", "Notifications", "Bot commands"],
    config: {
      channelsMonitored: 12,
      messagesAnalyzed: 1420,
      autoSync: true,
    },
  },
  {
    id: "github",
    name: "GitHub",
    description: "Code repository and PR tracking",
    logo: "/integrations/github.svg",
    status: "connected",
    lastSync: "10 minutes ago",
    features: ["Repository sync", "PR tracking", "Commit analysis", "Code review metrics"],
    config: {
      reposSync: 15,
      prsTracked: 34,
      autoSync: true,
    },
  },
  {
    id: "confluence",
    name: "Confluence",
    description: "Documentation and knowledge base",
    logo: "/integrations/confluence.svg",
    status: "disconnected",
    lastSync: null,
    features: ["Page sync", "Search integration", "Documentation tracking"],
    config: null,
  },
  {
    id: "azure",
    name: "Azure DevOps",
    description: "Microsoft project and pipeline management",
    logo: "/integrations/azure.svg",
    status: "disconnected",
    lastSync: null,
    features: ["Work items sync", "Pipeline status", "Release tracking"],
    config: null,
  },
  {
    id: "notion",
    name: "Notion",
    description: "Workspace and documentation platform",
    logo: "/integrations/notion.svg",
    status: "disconnected",
    lastSync: null,
    features: ["Database sync", "Page tracking", "Team wiki"],
    config: null,
  },
]

const webhooks = [
  { name: "Project Health Alert", url: "https://hooks.example.com/health", active: true },
  { name: "Sprint Complete", url: "https://hooks.example.com/sprint", active: true },
  { name: "Risk Threshold", url: "https://hooks.example.com/risk", active: false },
]

export default function IntegrationsPage() {
  const connectedCount = integrations.filter((i) => i.status === "connected").length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground">
            Connect your tools to enable AI-powered project intelligence.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-success/10 text-success border-success/20">
            {connectedCount} Connected
          </Badge>
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Sync All
          </Button>
        </div>
      </div>

      {/* Integration Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration) => (
          <Card
            key={integration.id}
            className={cn(
              "relative overflow-hidden",
              integration.status === "disconnected" && "opacity-75"
            )}
          >
            <CardHeader className="pb-2">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-secondary flex items-center justify-center">
                    <Zap className="h-5 w-5 text-muted-foreground" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription className="text-xs">
                      {integration.description}
                    </CardDescription>
                  </div>
                </div>
                {integration.status === "connected" ? (
                  <Badge variant="outline" className="bg-success/10 text-success border-success/20">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Connected
                  </Badge>
                ) : (
                  <Badge variant="outline" className="bg-muted text-muted-foreground border-border">
                    <XCircle className="h-3 w-3 mr-1" />
                    Not Connected
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Features */}
              <div className="flex flex-wrap gap-1">
                {integration.features.slice(0, 3).map((feature) => (
                  <Badge key={feature} variant="secondary" className="text-[10px]">
                    {feature}
                  </Badge>
                ))}
                {integration.features.length > 3 && (
                  <Badge variant="secondary" className="text-[10px]">
                    +{integration.features.length - 3} more
                  </Badge>
                )}
              </div>

              {/* Config / Status */}
              {integration.status === "connected" && integration.config ? (
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>Last synced</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {integration.lastSync}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Auto-sync</span>
                    <Switch checked={integration.config.autoSync} />
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Connect to enable data synchronization and AI analysis.
                </p>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2">
                {integration.status === "connected" ? (
                  <>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Settings className="h-4 w-4 mr-2" />
                      Configure
                    </Button>
                    <Button variant="outline" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <Button size="sm" className="w-full">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Connect
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Webhooks Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Webhooks</CardTitle>
              <CardDescription>
                Configure outgoing webhooks for real-time notifications
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Add Webhook
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {webhooks.map((webhook) => (
              <div
                key={webhook.name}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="space-y-1">
                  <p className="font-medium text-sm">{webhook.name}</p>
                  <p className="text-xs text-muted-foreground font-mono">{webhook.url}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={webhook.active} />
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Access */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">API Access</CardTitle>
              <CardDescription>
                Programmatic access to ProjectIQ data and insights
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              View Documentation
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-secondary p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">API Key</span>
              <Button variant="outline" size="sm">
                Generate New Key
              </Button>
            </div>
            <div className="font-mono text-xs bg-background rounded p-2 text-muted-foreground">
              piq_sk_••••••••••••••••••••••••••••
            </div>
            <p className="text-xs text-muted-foreground">
              Your API key provides full access to your organization&apos;s data. Keep it secure.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
