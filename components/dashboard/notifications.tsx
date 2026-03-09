"use client"

import { useEffect, useState } from "react"
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface Notification {
  id: string
  type: "info" | "success" | "warning" | "error"
  title: string
  message: string
  duration?: number
}

interface NotificationsProps {
  notifications?: Notification[]
}

export function Notifications({ notifications = [] }: NotificationsProps) {
  const [activeNotifications, setActiveNotifications] = useState<Notification[]>([])

  useEffect(() => {
    if (notifications.length > 0) {
      setActiveNotifications((prev) => [...prev, notifications[notifications.length - 1]])
    }
  }, [notifications])

  useEffect(() => {
    if (activeNotifications.length === 0) return

    const timers = activeNotifications.map((notif) => {
      const duration = notif.duration || 4000
      return setTimeout(() => {
        removeNotification(notif.id)
      }, duration)
    })

    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [activeNotifications])

  const removeNotification = (id: string) => {
    setActiveNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  const icons = {
    info: <Info className="w-5 h-5" />,
    success: <CheckCircle2 className="w-5 h-5" />,
    warning: <AlertCircle className="w-5 h-5" />,
    error: <AlertCircle className="w-5 h-5" />,
  }

  const colors = {
    info: "from-blue-500/20 to-blue-500/10 border-blue-500/30 text-blue-700 dark:text-blue-200",
    success: "from-green-500/20 to-green-500/10 border-green-500/30 text-green-700 dark:text-green-200",
    warning: "from-yellow-500/20 to-yellow-500/10 border-yellow-500/30 text-yellow-700 dark:text-yellow-200",
    error: "from-red-500/20 to-red-500/10 border-red-500/30 text-red-700 dark:text-red-200",
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-md">
      {activeNotifications.map((notif) => (
        <div
          key={notif.id}
          className={cn(
            "glass-morphism border-2 rounded-lg p-4 flex gap-3 items-start",
            "animate-slide-in-up",
            colors[notif.type],
          )}
        >
          <div className="pt-0.5">{icons[notif.type]}</div>
          <div className="flex-1">
            <h4 className="font-semibold text-sm">{notif.title}</h4>
            <p className="text-xs opacity-90">{notif.message}</p>
          </div>
          <button
            onClick={() => removeNotification(notif.id)}
            className="opacity-50 hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
