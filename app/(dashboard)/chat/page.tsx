"use client"

import { useState, useRef, useEffect } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport, UIMessage } from "ai"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Send,
  Sparkles,
  User,
  Bot,
  Loader2,
  RefreshCw,
  MessageSquare,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react"

const suggestedQuestions = [
  {
    icon: BarChart3,
    label: "Portfolio Summary",
    question: "Give me a summary of our project portfolio health",
  },
  {
    icon: AlertTriangle,
    label: "At Risk Projects",
    question: "Which projects are at risk and why?",
  },
  {
    icon: CheckCircle2,
    label: "Top Performers",
    question: "Which projects and teams are performing best?",
  },
  {
    icon: MessageSquare,
    label: "Recommendations",
    question: "What actions should I take to improve our portfolio health?",
  },
]

function MessageContent({ message }: { message: UIMessage }) {
  return (
    <div className="space-y-2">
      {message.parts.map((part, index) => {
        if (part.type === "text") {
          return (
            <div key={index} className="prose prose-sm prose-invert max-w-none">
              {part.text.split("\n").map((line, i) => (
                <p key={i} className="mb-2 last:mb-0 leading-relaxed">
                  {line}
                </p>
              ))}
            </div>
          )
        }
        if (part.type === "tool-invocation") {
          return (
            <div key={index} className="my-2">
              <Badge variant="outline" className="text-xs bg-chart-1/10 text-chart-1 border-chart-1/20">
                <Sparkles className="h-3 w-3 mr-1" />
                {part.toolInvocation.state === "result" ? "Analyzed" : "Analyzing"}: {part.toolInvocation.toolName}
              </Badge>
            </div>
          )
        }
        return null
      })}
    </div>
  )
}

export default function ChatPage() {
  const [inputValue, setInputValue] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)
  
  const { messages, sendMessage, status, setMessages } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  })

  const isLoading = status === "streaming" || status === "submitted"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim() || isLoading) return
    sendMessage({ text: inputValue })
    setInputValue("")
  }

  const handleSuggestionClick = (question: string) => {
    if (isLoading) return
    sendMessage({ text: question })
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-chart-1/10 p-1.5">
              <Sparkles className="h-4 w-4 text-chart-1" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">AI Assistant</h1>
          </div>
          <p className="text-muted-foreground">
            Ask questions about your projects, teams, and portfolio health.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setMessages([])}
          disabled={messages.length === 0 || isLoading}
        >
          <RefreshCw className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <div className="text-center space-y-2">
              <div className="rounded-full bg-chart-1/10 p-4 mx-auto w-fit">
                <Bot className="h-8 w-8 text-chart-1" />
              </div>
              <h2 className="text-xl font-semibold">How can I help you today?</h2>
              <p className="text-muted-foreground max-w-md">
                I can help you understand project health, identify risks, and provide
                actionable insights for your portfolio.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 max-w-2xl w-full">
              {suggestedQuestions.map((item) => (
                <Card
                  key={item.label}
                  className="cursor-pointer transition-colors hover:border-primary/50 hover:bg-secondary/50"
                  onClick={() => handleSuggestionClick(item.question)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="rounded-lg bg-secondary p-2">
                        <item.icon className="h-4 w-4 text-muted-foreground" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {item.question}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-4 max-w-3xl mx-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="rounded-full bg-chart-1/10 p-2 h-fit shrink-0">
                    <Bot className="h-4 w-4 text-chart-1" />
                  </div>
                )}
                <div
                  className={cn(
                    "rounded-lg px-4 py-3 max-w-[85%]",
                    message.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary"
                  )}
                >
                  <MessageContent message={message} />
                </div>
                {message.role === "user" && (
                  <div className="rounded-full bg-primary p-2 h-fit shrink-0">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && (
              <div className="flex gap-3">
                <div className="rounded-full bg-chart-1/10 p-2 h-fit shrink-0">
                  <Bot className="h-4 w-4 text-chart-1" />
                </div>
                <div className="rounded-lg bg-secondary px-4 py-3">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t border-border pt-4">
        <form onSubmit={handleSubmit} className="flex gap-2 max-w-3xl mx-auto">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask about your projects..."
            disabled={isLoading}
            className="flex-1"
          />
          <Button type="submit" disabled={!inputValue.trim() || isLoading}>
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Send className="h-4 w-4" />
            )}
          </Button>
        </form>
        <p className="text-xs text-muted-foreground text-center mt-2">
          ProjectIQ AI can make mistakes. Verify important information.
        </p>
      </div>
    </div>
  )
}
