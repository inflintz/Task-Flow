import { type NextRequest, NextResponse } from "next/server"

// Uses a greedy approach optimized for task distribution across the week

export async function POST(request: NextRequest) {
  try {
    const { tasks, freeSlots } = await request.json()

    if (!tasks || !freeSlots || tasks.length === 0) {
      return NextResponse.json({ error: "Invalid input" }, { status: 400 })
    }

    // Tasks now include: category, priority, timePreference, keywords, etc.
    const scheduledTasks = scheduleTasksIntoSlots(tasks, freeSlots)

    return NextResponse.json(scheduledTasks)
  } catch (error) {
    console.error("Scheduling error:", error)
    return NextResponse.json({ error: "Scheduling failed" }, { status: 500 })
  }
}

function scheduleTasksIntoSlots(tasks: any[], freeSlots: any[]) {
  const scheduled: any[] = []
  const usedSlots = new Set<number>()

  const sortedTasks = [...tasks].sort((a, b) => {
    // Higher priority first
    if ((b.priority || 2) !== (a.priority || 2)) {
      return (b.priority || 2) - (a.priority || 2)
    }
    // Then longest duration first
    return (b.duration || 60) - (a.duration || 60)
  })

  // Sort free slots by time preference if available
  const sortedSlots = sortByPreference(freeSlots)

  // Assign each task to best available slot
  sortedTasks.forEach((task) => {
    for (let i = 0; i < sortedSlots.length; i++) {
      const slot = sortedSlots[i]

      if (slot.duration >= (task.duration || 60) && !usedSlots.has(i)) {
        scheduled.push({
          id: task.id,
          name: task.name,
          duration: task.duration || 60,
          category: task.category || "homework",
          priority: task.priority || 2,
          scheduledDay: slot.day,
          day: slot.day,
          dayIndex: slot.dayIndex || 0,
          scheduledTime: slot.startTime,
          startTime: slot.startTime,
          startHour: slot.startHour || Number.parseInt(slot.startTime.split(":")[0]),
          endHour: calculateEndHour(
            slot.startHour || Number.parseInt(slot.startTime.split(":")[0]),
            task.duration || 60,
          ),
          scheduledEndTime: calculateEndTime(slot.startTime, task.duration || 60),
          endTime: calculateEndTime(slot.startTime, task.duration || 60),
          timePreference: task.timePreference,
          slotIndex: i,
          type: "task",
        })

        usedSlots.add(i)
        break
      }
    }
  })

  return scheduled
}

function sortByPreference(slots: any[]) {
  const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

  return [...slots].sort((a, b) => {
    // Sort by day first
    if (a.day !== b.day) {
      return dayOrder.indexOf(a.day) - dayOrder.indexOf(b.day)
    }
    // Then by time
    return a.startTime.localeCompare(b.startTime)
  })
}

function calculateEndTime(startTime: string, durationMinutes: number) {
  const [hours, mins] = startTime.split(":").map(Number)
  const totalMinutes = hours * 60 + mins + durationMinutes
  const endHours = Math.floor(totalMinutes / 60)
  const endMins = totalMinutes % 60

  return `${endHours.toString().padStart(2, "0")}:${endMins.toString().padStart(2, "0")}`
}

function calculateEndHour(startHour: number, durationMinutes: number): number {
  return startHour + durationMinutes / 60
}
