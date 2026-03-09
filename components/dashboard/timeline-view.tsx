"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Clock, Zap } from "lucide-react"

interface TimelineViewProps {
  tasks: any[]
  schedule: any[]
}

export function TimelineView({ tasks, schedule }: TimelineViewProps) {
  if (!tasks || tasks.length === 0) {
    return (
      <Card className="glass-morphism border-primary/10">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">No tasks scheduled yet</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="glass-morphism border-primary/10">
      <CardHeader>
        <CardTitle>Today's Timeline</CardTitle>
        <CardDescription>Your scheduled tasks and classes</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {tasks.map((task, i) => (
            <div key={i} className="flex gap-4 relative">
              {i !== tasks.length - 1 && (
                <div className="absolute left-4 top-12 bottom-0 w-0.5 bg-gradient-to-b from-primary to-transparent" />
              )}

              {/* Timeline dot */}
              <div className="relative z-10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
              </div>

              <div className="flex-1 pt-1">
                <div className="bg-secondary/5 rounded-lg p-4 hover:bg-secondary/10 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold">{task.name}</h4>
                    <span className="text-xs font-mono text-primary">
                      {task.scheduledTime} - {task.scheduledEndTime}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{task.scheduledDay}</p>
                  <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {task.duration} minutes
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
