import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Zap,
  BarChart3,
  MessageSquare,
  Shield,
  ArrowRight,
  CheckCircle2,
} from "lucide-react"

const features = [
  {
    icon: BarChart3,
    title: "Health Monitoring",
    description: "Real-time project health scores powered by AI analysis of Jira, Slack, and GitHub data.",
  },
  {
    icon: MessageSquare,
    title: "AI Assistant",
    description: "Natural language interface to query project status, risks, and get intelligent recommendations.",
  },
  {
    icon: Zap,
    title: "Smart Integrations",
    description: "Seamless connection with Jira, Slack, GitHub, and other enterprise tools.",
  },
  {
    icon: Shield,
    title: "Executive Dashboards",
    description: "Bird's eye view of portfolio health with drill-down capabilities for leadership.",
  },
]

const benefits = [
  "Reduce project failures by 40% with early risk detection",
  "Save 10+ hours weekly on status reporting",
  "Unify data from Jira, Slack, GitHub in one view",
  "AI-powered recommendations for resource optimization",
]

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-semibold">ProjectIQ</span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link
              href="/sign-in"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign in
            </Link>
            <Button asChild size="sm">
              <Link href="/sign-up">Get Started</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="container flex flex-1 flex-col items-center justify-center gap-8 py-24 text-center">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-sm">
            <Zap className="h-3 w-3 text-chart-1" />
            <span className="text-muted-foreground">AI-Powered Project Intelligence</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl text-balance">
            Know your projects{" "}
            <span className="text-chart-1">before they fail</span>
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            ProjectIQ unifies Jira, Slack, and GitHub data to give you real-time health
            scores, predictive risk alerts, and AI-powered recommendations for your
            entire project portfolio.
          </p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button size="lg" asChild>
            <Link href="/dashboard">
              Go to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/sign-up">Start Free Trial</Link>
          </Button>
        </div>

        {/* Benefits list */}
        <div className="grid gap-3 sm:grid-cols-2 mt-8 text-left max-w-2xl">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-start gap-2">
              <CheckCircle2 className="h-5 w-5 text-success shrink-0 mt-0.5" />
              <span className="text-sm text-muted-foreground">{benefit}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-secondary/30">
        <div className="container py-24">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to track project health
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From individual task tracking to portfolio-wide analytics, ProjectIQ gives
              you the insights you need at every level.
            </p>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50"
              >
                <div className="mb-4 inline-flex rounded-lg bg-secondary p-2.5">
                  <feature.icon className="h-5 w-5 text-chart-1" />
                </div>
                <h3 className="mb-2 font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container py-24 text-center">
        <div className="mx-auto max-w-2xl space-y-6">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to transform your project management?
          </h2>
          <p className="text-muted-foreground">
            Join thousands of teams using ProjectIQ to deliver projects on time and on
            budget with AI-powered insights.
          </p>
          <Button size="lg" asChild>
            <Link href="/sign-up">
              Get Started Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
              <Zap className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium">ProjectIQ</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Built with AI. Designed for enterprises.
          </p>
        </div>
      </footer>
    </div>
  )
}
