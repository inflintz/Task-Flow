"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Loader2, Trash2 } from "lucide-react"
import { TaskCard } from "./task-card"
import type { TaskAnalysis } from "@/lib/smart-nlp"

interface TaskSchedulerProps {
  timetable: any
  tasks: any[] // Add tasks prop to show already scheduled tasks
  onTasksScheduled: (tasks: any[]) => void
}

interface ScheduledTaskWithAnalysis extends TaskAnalysis {
  id: number
  name: string
  duration: number
  originalInput: string
}

export default function TaskScheduler({ timetable, tasks: existingTasks = [], onTasksScheduled }: TaskSchedulerProps) {
  const [taskInput, setTaskInput] = useState("")
  const [tasks, setTasks] = useState<ScheduledTaskWithAnalysis[]>([])
  const [isScheduling, setIsScheduling] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [scheduledTasks, setScheduledTasks] = useState<any[]>([])
  const [analysisError, setAnalysisError] = useState("")

  if (!timetable) {
    return (
      <Card className="glass-morphism border-primary/10">
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">Please upload your timetable first to schedule tasks.</p>
        </CardContent>
      </Card>
    )
  }

  const handleAnalyzeAndAddTask = async () => {
    if (!taskInput.trim()) return

    setIsAnalyzing(true)
    setAnalysisError("")

    try {
      const response = await fetch("/api/scheduler/analyze-task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ taskDescription: taskInput }),
      })

      if (!response.ok) throw new Error("Analysis failed")

      const analysis = await response.json()

      const newTask: ScheduledTaskWithAnalysis = {
        id: Date.now(),
        name: taskInput,
        originalInput: taskInput,
        duration: analysis.hours * 60,
        ...analysis,
      }

      setTasks([...tasks, newTask])
      setTaskInput("")
    } catch (error) {
      setAnalysisError("Failed to analyze task. Using simple parsing...")

      const durationMatch = taskInput.match(/(\d+)\s*(hour|hr|minute|min|h|m)/i)
      const duration = durationMatch
        ? Number.parseInt(durationMatch[1]) * (durationMatch[2].toLowerCase().includes("m") ? 1 : 60)
        : 60

      const newTask: ScheduledTaskWithAnalysis = {
        id: Date.now(),
        name: taskInput.replace(/\d+\s*(hour|hr|minute|min|h|m)/i, "").trim(),
        originalInput: taskInput,
        duration,
        category: "homework",
        subject: "General",
        courseType: "Theory",
        priority: 2,
        hours: duration / 60,
        timePreference: "afternoon",
        keywords: [],
        courseIdentified: false,
      }

      setTasks([...tasks, newTask])
      setTaskInput("")
    } finally {
      setIsAnalyzing(false)
    }
  }

  const handleScheduleAll = async () => {
    if (!timetable?.freeSlots || tasks.length === 0) {
      alert("Need both timetable and tasks to schedule")
      return
    }

    setIsScheduling(true)

    try {
      const response = await fetch("/api/scheduler/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          tasks,
          freeSlots: timetable.freeSlots,
        }),
      })

      if (!response.ok) throw new Error("Scheduling failed")

      const scheduled = await response.json()
      setScheduledTasks(scheduled)
      onTasksScheduled(scheduled)
      // Clear the local task input form after scheduling
      setTasks([])
    } catch (error) {
      alert("Error scheduling tasks")
    } finally {
      setIsScheduling(false)
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Add Your Tasks</h2>
        <p className="text-muted-foreground">
          Describe tasks in natural language with Smart NLP analysis (e.g., "study math for 2 hours tomorrow", "CS101
          project urgently")
        </p>
      </div>

      {existingTasks.length > 0 && (
        <Card className="glass-morphism border-accent/20 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-sm">Already Scheduled</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-2">
              {existingTasks.slice(0, 6).map((task, i) => (
                <div key={i} className="text-xs p-2 bg-background/50 rounded border border-accent/20">
                  <p className="font-medium truncate">{task.name}</p>
                  <p className="text-muted-foreground">
                    {task.day} {task.startTime}
                  </p>
                </div>
              ))}
              {existingTasks.length > 6 && (
                <div className="text-xs p-2 bg-background/50 rounded border border-accent/20 flex items-center justify-center">
                  +{existingTasks.length - 6} more
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="glass-morphism border-primary/10">
        <CardHeader>
          <CardTitle>Task Input</CardTitle>
          <CardDescription>
            Add tasks one by one, then schedule them all. AI automatically extracts category, priority, and duration.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="E.g., study math 2 hours, gym 1 hour, CS101 project urgently, read chapter 5..."
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAnalyzeAndAddTask()}
              className="rounded-lg border-primary/20"
            />
            <Button
              onClick={handleAnalyzeAndAddTask}
              disabled={isAnalyzing}
              className="rounded-lg bg-primary hover:bg-primary/90"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add
                </>
              )}
            </Button>
          </div>

          {analysisError && <p className="text-sm text-amber-600">{analysisError}</p>}

          {tasks.length > 0 && (
            <div className="space-y-3">
              <p className="text-sm font-semibold">Tasks to Schedule ({tasks.length})</p>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {tasks.map((task) => (
                  <div key={task.id} className="flex gap-2 items-stretch">
                    <div className="flex-1">
                      <div className="p-3 bg-secondary/5 rounded-lg h-full">
                        <div className="flex justify-between items-start mb-1">
                          <div>
                            <p className="font-medium">{task.name}</p>
                            <p className="text-xs text-muted-foreground">{task.duration} minutes</p>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground mt-2 space-y-1">
                          <p>
                            📁 <span className="capitalize">{task.category}</span> | 🎓 {task.subject}
                          </p>
                          <p>
                            ⏰ {task.timePreference.charAt(0).toUpperCase() + task.timePreference.slice(1)} | 🔔
                            Priority: {task.priority === 3 ? "High" : "Normal"}
                          </p>
                          {task.keywords.length > 0 && <p>🔍 {task.keywords.join(", ")}</p>}
                        </div>
                      </div>
                    </div>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setTasks(tasks.filter((t) => t.id !== task.id))}
                      className="text-destructive hover:text-destructive hover:bg-destructive/5"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <Button
                onClick={handleScheduleAll}
                disabled={isScheduling}
                className="w-full rounded-lg bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30 transition-all mt-4"
              >
                {isScheduling ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Scheduling...
                  </>
                ) : (
                  "Schedule All Tasks"
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {scheduledTasks.length > 0 && (
        <Card className="glass-morphism border-accent/20">
          <CardHeader>
            <CardTitle className="text-accent">Just Scheduled!</CardTitle>
            <CardDescription>{scheduledTasks.length} task(s) have been optimally scheduled</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-3">
              {scheduledTasks.map((task, i) => (
                <TaskCard key={i} task={task} status="pending" />
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
