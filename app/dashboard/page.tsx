"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import DashboardLayout from "@/components/dashboard/layout"
import TimetableUpload from "@/components/dashboard/timetable-upload"
import TaskScheduler from "@/components/dashboard/task-scheduler"
import ScheduleView from "@/components/dashboard/schedule-view"
import { Notifications } from "@/components/dashboard/notifications"

export default function DashboardPage() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [timetable, setTimetable] = useState<any>(null)
  const [tasks, setTasks] = useState<any[]>([])
  const [activeTab, setActiveTab] = useState("schedule")
  const [notifications, setNotifications] = useState<any[]>([])

  useEffect(() => {
    // Check authentication
    const token = localStorage.getItem("token")
    const userData = localStorage.getItem("user")

    if (!token || !userData) {
      router.push("/auth")
      return
    }

    setUser(JSON.parse(userData))

    // Load timetable and tasks from localStorage
    const savedTimetable = localStorage.getItem("timetable")
    const savedTasks = localStorage.getItem("allTasks")

    if (savedTimetable) {
      setTimetable(JSON.parse(savedTimetable))
    }
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks))
    }
  }, [router])

  const handleTasksScheduled = (newTasks: any[]) => {
    // Merge with existing tasks to avoid losing previous ones
    const allTasks = [...tasks, ...newTasks]
    setTasks(allTasks)

    // Persist to localStorage
    localStorage.setItem("allTasks", JSON.stringify(allTasks))

    setNotifications([
      {
        id: Date.now().toString(),
        type: "success",
        title: "Tasks Scheduled!",
        message: `${newTasks.length} task(s) have been scheduled successfully. Total tasks: ${allTasks.length}`,
      },
    ])
  }

  const handleTimetableLoaded = (timetableData: any) => {
    setTimetable(timetableData)
    // Persist timetable to localStorage
    localStorage.setItem("timetable", JSON.stringify(timetableData))

    setNotifications([
      {
        id: Date.now().toString(),
        type: "success",
        title: "Timetable Processed",
        message: `Found ${timetableData.freeSlots?.length || 0} free slots in your schedule.`,
      },
    ])
  }

  const handleDeleteTask = (taskId: number) => {
    const updatedTasks = tasks.filter((task) => task.id !== taskId)
    setTasks(updatedTasks)
    localStorage.setItem("allTasks", JSON.stringify(updatedTasks))

    setNotifications([
      {
        id: Date.now().toString(),
        type: "info",
        title: "Task Removed",
        message: "Task has been deleted from your schedule.",
      },
    ])
  }

  if (!user) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return (
    <>
      <DashboardLayout user={user} activeTab={activeTab} setActiveTab={setActiveTab}>
        {activeTab === "schedule" && (
          <ScheduleView timetable={timetable} tasks={tasks} onDeleteTask={handleDeleteTask} />
        )}
        {activeTab === "timetable" && <TimetableUpload onTimetableLoaded={handleTimetableLoaded} />}
        {activeTab === "tasks" && (
          <TaskScheduler timetable={timetable} onTasksScheduled={handleTasksScheduled} tasks={tasks} />
        )}
      </DashboardLayout>
      <Notifications notifications={notifications} />
    </>
  )
}
