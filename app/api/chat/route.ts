import {
  consumeStream,
  convertToModelMessages,
  streamText,
  tool,
  UIMessage,
} from 'ai'
import { z } from 'zod'

export const maxDuration = 60

// Mock project data for the AI to reference
const projectData = {
  projects: [
    { id: "proj-1", name: "Mobile App Redesign", healthScore: 85, status: "ON_TRACK", progress: 72, blockers: 1 },
    { id: "proj-2", name: "API Infrastructure", healthScore: 58, status: "AT_RISK", progress: 45, blockers: 3 },
    { id: "proj-3", name: "Data Analytics Platform", healthScore: 92, status: "ON_TRACK", progress: 88, blockers: 0 },
    { id: "proj-4", name: "Security Compliance", healthScore: 42, status: "BEHIND", progress: 28, blockers: 5 },
  ],
  metrics: {
    averageHealth: 69,
    totalProjects: 4,
    projectsAtRisk: 2,
    totalBlockers: 9,
    avgVelocity: 46,
  },
  teams: [
    { name: "Platform", health: 92, velocity: 48 },
    { name: "Mobile", health: 85, velocity: 42 },
    { name: "Data", health: 78, velocity: 38 },
    { name: "Security", health: 65, velocity: 32 },
  ],
}

const systemPrompt = `You are ProjectIQ AI, an intelligent project management assistant. You help users understand project health, identify risks, and get actionable insights.

You have access to real-time project data and can:
- Summarize project health and status across the portfolio
- Identify projects at risk and explain why
- Provide recommendations for improving project outcomes
- Answer questions about specific projects, teams, or metrics
- Suggest resource allocation improvements

Current Portfolio Summary:
- Total Projects: ${projectData.metrics.totalProjects}
- Average Health Score: ${projectData.metrics.averageHealth}/100
- Projects At Risk: ${projectData.metrics.projectsAtRisk}
- Total Blockers: ${projectData.metrics.totalBlockers}

Projects:
${projectData.projects.map(p => `- ${p.name}: Health ${p.healthScore}, Status: ${p.status}, Progress: ${p.progress}%, Blockers: ${p.blockers}`).join('\n')}

Teams:
${projectData.teams.map(t => `- ${t.name}: Health ${t.health}, Velocity ${t.velocity}`).join('\n')}

Be concise but thorough. Use data to support your answers. If asked about something outside your project management scope, politely redirect to project-related topics.`

// Tools for the AI to use
const tools = {
  getProjectDetails: tool({
    description: 'Get detailed information about a specific project',
    inputSchema: z.object({
      projectName: z.string().describe('Name or partial name of the project'),
    }),
    execute: async ({ projectName }) => {
      const project = projectData.projects.find(p => 
        p.name.toLowerCase().includes(projectName.toLowerCase())
      )
      if (!project) {
        return { error: `Project "${projectName}" not found` }
      }
      return project
    },
  }),
  
  getAtRiskProjects: tool({
    description: 'Get a list of all projects that are at risk or behind schedule',
    inputSchema: z.object({}),
    execute: async () => {
      return projectData.projects.filter(p => 
        p.status === 'AT_RISK' || p.status === 'BEHIND'
      )
    },
  }),
  
  getTeamPerformance: tool({
    description: 'Get performance metrics for teams',
    inputSchema: z.object({
      teamName: z.string().nullable().describe('Specific team name, or null for all teams'),
    }),
    execute: async ({ teamName }) => {
      if (teamName) {
        const team = projectData.teams.find(t => 
          t.name.toLowerCase().includes(teamName.toLowerCase())
        )
        return team || { error: `Team "${teamName}" not found` }
      }
      return projectData.teams
    },
  }),
  
  getPortfolioSummary: tool({
    description: 'Get a high-level summary of the entire project portfolio',
    inputSchema: z.object({}),
    execute: async () => {
      return {
        ...projectData.metrics,
        healthyProjects: projectData.projects.filter(p => p.healthScore >= 80).length,
        criticalProjects: projectData.projects.filter(p => p.healthScore < 60).length,
      }
    },
  }),
}

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const result = streamText({
    model: 'openai/gpt-4o-mini',
    system: systemPrompt,
    messages: await convertToModelMessages(messages),
    tools,
    abortSignal: req.signal,
    maxSteps: 5,
  })

  return result.toUIMessageStreamResponse({
    originalMessages: messages,
    consumeSseStream: consumeStream,
  })
}
