/**
 * Parse natural language task input
 * Examples: "study 2 hours", "gym for 1 hour", "project 90 min"
 */
export function parseTaskInput(input: string): { name: string; duration: number } {
  // Extract duration
  const durationMatch = input.match(/(\d+)\s*(hour|hr|hour|h|minute|min|m)s?/i)
  const duration = durationMatch
    ? Number.parseInt(durationMatch[1]) * (durationMatch[2].toLowerCase().match(/h|hour/i) ? 60 : 1)
    : 60

  // Extract task name (remove duration part)
  const taskName = input
    .replace(/(\d+)\s*(hour|hr|minute|min|h|m)s?/i, "")
    .replace(/\s+for\s+/, " ")
    .trim()

  return {
    name: taskName || "Task",
    duration: Math.max(duration, 15), // Minimum 15 minutes
  }
}

/**
 * Calculate free slots from class schedule
 */
export function calculateFreeSlots(schedule: any[], workStartHour = 8, workEndHour = 20) {
  const freeSlots: any[] = []
  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

  days.forEach((day) => {
    // Get busy hours for this day
    const busyHours = new Set<number>()
    schedule
      .filter((cls) => cls.day === day)
      .forEach((cls) => {
        const startHour = Number.parseInt(cls.startTime?.split(":")[0] || cls.startHour)
        const duration = cls.duration / 60
        for (let i = 0; i < duration; i++) {
          busyHours.add(startHour + i)
        }
      })

    // Find free hours
    for (let hour = workStartHour; hour < workEndHour; hour++) {
      if (!busyHours.has(hour)) {
        freeSlots.push({
          day,
          startTime: `${hour.toString().padStart(2, "0")}:00`,
          endTime: `${(hour + 1).toString().padStart(2, "0")}:00`,
          duration: 60,
        })
      }
    }
  })

  return freeSlots
}
