"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock, AlertCircle, BookOpen, Zap, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { StatsCard } from "./stats-card"
import { TimelineView } from "./timeline-view"

interface ScheduleViewProps {
  timetable: any
  tasks: any[]
  onDeleteTask?: (taskId: number) => void
}

export default function ScheduleView({ timetable, tasks, onDeleteTask }: ScheduleViewProps) {
  const days = timetable?.dayNames || ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

  const timeColumns = [
    "08:00",
    "08:55",
    "09:50",
    "10:45",
    "11:40",
    "12:35",
    "Lunch",
    "14:00",
    "14:55",
    "15:50",
    "16:45",
    "17:40",
    "18:35",
  ]

  // Helper to get session type (Theory/Lab) from extracted data
  function getSessionType(day: string): string[] {
    // Check if we have structured session data
    const dayClasses = timetable?.schedule?.filter((cls: any) => cls.day === day) || []
    const hasLab = dayClasses.some((cls: any) => cls.type?.includes("Lab") || cls.name?.includes("Lab"))
    const hasTheory = dayClasses.some(
      (cls: any) => cls.type?.includes("Theory") || cls.name?.includes("Theory") || !cls.type,
    )

    const sessions = []
    if (hasTheory) sessions.push("THEORY")
    if (hasLab) sessions.push("LAB")
    return sessions.length > 0 ? sessions : ["THEORY", "LAB"]
  }

  function buildProfessionalGrid() {
    const grid: any = {}

    days.forEach((day) => {
      grid[day] = {
        THEORY: {},
        LAB: {},
      }

      timeColumns.forEach((col) => {
        grid[day].THEORY[col] = { type: "empty", data: null }
        grid[day].LAB[col] = { type: "empty", data: null }
      })
    })

    // Place classes
    timetable?.schedule?.forEach((cls: any) => {
      const day = cls.day
      const sessionType = cls.type?.includes("Lab") ? "LAB" : "THEORY"

      // Find which column this class occupies
      const classTimeStr = cls.time || `${cls.startHour}:00`
      const colIndex = timeColumns.findIndex(
        (col) => col !== "Lunch" && classTimeStr.toLowerCase().includes(col.split(":")[0]),
      )

      if (colIndex >= 0) {
        grid[day][sessionType][timeColumns[colIndex]] = {
          type: "class",
          data: cls,
        }
      }
    })

    // Place tasks
    tasks?.forEach((task: any) => {
      const day = task.day
      const sessionType = task.type?.includes("Lab") ? "LAB" : "THEORY"
      const timeStr = task.startTime || `${task.startHour}:00`

      const colIndex = timeColumns.findIndex(
        (col) => col !== "Lunch" && timeStr.toLowerCase().includes(col.split(":")[0]),
      )

      if (colIndex >= 0 && grid[day][sessionType][timeColumns[colIndex]]?.type === "empty") {
        grid[day][sessionType][timeColumns[colIndex]] = {
          type: "task",
          data: task,
        }
      }
    })

    return grid
  }

  const professionalGrid = buildProfessionalGrid()

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Your Smart Schedule</h2>
        <p className="text-muted-foreground">Classes, tasks, and free time optimized for you</p>
      </div>

      {!timetable ? (
        <Card className="glass-morphism border-primary/10">
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto" />
              <p className="text-muted-foreground">Upload your timetable to view your schedule</p>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <div className="grid md:grid-cols-4 gap-4">
            <StatsCard
              icon={<Calendar className="w-5 h-5 text-primary" />}
              label="Total Classes"
              value={timetable?.schedule?.length || 0}
            />
            <StatsCard
              icon={<Clock className="w-5 h-5 text-accent" />}
              label="Free Slots"
              value={timetable?.freeSlots?.length || 0}
              className="border-accent/20"
            />
            <StatsCard icon={<Zap className="w-5 h-5 text-primary" />} label="Scheduled Tasks" value={tasks.length} />
            <StatsCard
              icon={<BookOpen className="w-5 h-5 text-secondary" />}
              label="Efficiency"
              value={`${tasks.length > 0 ? Math.round((tasks.length / (timetable?.freeSlots?.length || 1)) * 100) : 0}%`}
              className="border-secondary/20"
            />
          </div>

          {tasks.length > 0 && <TimelineView tasks={tasks} schedule={timetable?.schedule || []} />}

          <Card className="glass-morphism border-primary/10 overflow-hidden">
            <CardHeader>
              <CardTitle>Weekly Schedule - Professional Format</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-xs">
                  <thead>
                    <tr>
                      <th className="border border-border/50 p-2 bg-secondary/10 font-semibold w-20">Day</th>
                      {timeColumns.map((col) => (
                        <th
                          key={col}
                          className={`border border-border/50 p-2 font-semibold text-center min-w-24 ${
                            col === "Lunch" ? "bg-orange-500/10 text-orange-700 dark:text-orange-300" : "bg-primary/10"
                          }`}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {days.map((day) => {
                      const sessions = getSessionType(day)
                      return sessions.map((session, sessionIdx) => (
                        <tr key={`${day}-${session}`}>
                          {/* Day + Session label */}
                          <td
                            className="border border-border/50 p-2 bg-secondary/5 font-semibold text-xs"
                            rowSpan={sessions.length}
                          >
                            <div className="space-y-1">
                              <div>{day.substring(0, 3).toUpperCase()}</div>
                              <div className="text-primary text-xs">{session}</div>
                            </div>
                          </td>

                          {/* Time slot cells */}
                          {timeColumns.map((col) => {
                            const cell = professionalGrid[day][session][col]
                            let bgColor = "bg-background"
                            let borderColor = "border-border/50"
                            let textColor = "text-foreground"

                            if (col === "Lunch") {
                              bgColor = "bg-orange-500/10"
                              textColor = "text-orange-700 dark:text-orange-300"
                              borderColor = "border-orange-500/30"
                            } else if (cell.type === "class") {
                              bgColor = "bg-blue-500/15"
                              textColor = "text-blue-700 dark:text-blue-300 font-semibold"
                              borderColor = "border-blue-500/40"
                            } else if (cell.type === "task") {
                              bgColor = "bg-accent/15"
                              textColor = "text-accent font-semibold"
                              borderColor = "border-accent/40"
                            } else {
                              bgColor = "bg-gray-500/5"
                              borderColor = "border-border/30"
                            }

                            return (
                              <td
                                key={`${day}-${session}-${col}`}
                                className={`border p-2 h-14 text-center align-middle relative group ${bgColor} ${textColor} ${borderColor}`}
                              >
                                {cell.type === "class" && (
                                  <div className="text-xs space-y-0.5">
                                    <div className="font-bold truncate">{cell.data?.name}</div>
                                    {cell.data?.courseCode && (
                                      <div className="text-xs opacity-75">{cell.data.courseCode}</div>
                                    )}
                                    {cell.data?.room && <div className="text-xs opacity-75">{cell.data.room}</div>}
                                  </div>
                                )}
                                {cell.type === "task" && (
                                  <div className="text-xs space-y-0.5 relative">
                                    <div className="font-bold truncate">{cell.data?.name}</div>
                                    <div className="text-xs opacity-75">{cell.data?.duration}min</div>

                                    {onDeleteTask && (
                                      <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => onDeleteTask(cell.data?.id)}
                                        className="absolute -top-1 -right-1 h-5 w-5 p-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-full bg-destructive/20 hover:bg-destructive/40"
                                      >
                                        <Trash2 className="w-2.5 h-2.5 text-destructive" />
                                      </Button>
                                    )}
                                  </div>
                                )}
                                {col === "Lunch" && <span>Lunch</span>}
                              </td>
                            )
                          })}
                        </tr>
                      ))
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
