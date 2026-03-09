export interface TaskNotification {
  id: string
  taskId: string
  taskName: string
  taskTime: string
  notificationType: "reminder" | "start" | "end"
  sent: boolean
}

/**
 * Schedule task notifications
 * Sends reminders 15 minutes before task start
 */
export function scheduleTaskNotifications(tasks: any[]): TaskNotification[] {
  return tasks.flatMap((task) => {
    const [hours, minutes] = task.scheduledTime.split(":").map(Number)
    const taskDate = new Date()
    taskDate.setHours(hours, minutes - 15, 0) // 15 minutes before

    return {
      id: `${task.id}-reminder`,
      taskId: task.id,
      taskName: task.name,
      taskTime: task.scheduledTime,
      notificationType: "reminder",
      sent: false,
    }
  })
}

/**
 * Check if a notification should be sent
 */
export function shouldSendNotification(notification: TaskNotification, currentTime: Date): boolean {
  if (notification.sent) return false

  const [taskHours, taskMinutes] = notification.taskTime.split(":").map(Number)
  const taskDate = new Date()
  taskDate.setHours(taskHours, taskMinutes - 15, 0)

  return currentTime >= taskDate && currentTime < new Date(taskDate.getTime() + 60000) // Within 1 minute window
}
