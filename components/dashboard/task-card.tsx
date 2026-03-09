"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Clock, CheckCircle2, AlertCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskCardProps {
  task: any
  status?: "pending" | "in-progress" | "completed"
  onComplete?: () => void
}

export function TaskCard({ task, status = "pending", onComplete }: TaskCardProps) {
  const statusConfig = {
    pending: { color: "from-blue-500/20 to-blue-500/10", icon: Clock },
    "in-progress": { color: "from-primary/20 to-primary/10", icon: AlertCircle },
    completed: { color: "from-green-500/20 to-green-500/10", icon: CheckCircle2 },
  }

  const StatusIcon = statusConfig[status].icon

  return (
    <Card
      className={cn(
        "glass-morphism border-primary/10 hover:shadow-lg hover:shadow-primary/10 transition-all cursor-pointer group",
        "bg-gradient-to-br",
        statusConfig[status].color,
      )}
    >
      <CardContent className="pt-6">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1">
            <h4 className="font-semibold group-hover:text-primary transition-colors">{task.name}</h4>
            <p className="text-xs text-muted-foreground mt-1">
              {task.scheduledDay} at {task.scheduledTime}
            </p>
            <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5" />
              {task.duration} minutes
            </div>
          </div>
          <button onClick={onComplete} className="flex-shrink-0 opacity-50 group-hover:opacity-100 transition-opacity">
            <StatusIcon className="w-5 h-5" />
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
