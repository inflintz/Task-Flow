"use client"

import { useState, useCallback } from "react"

export function useScheduler() {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const scheduleTasks = useCallback(async (tasks: any[], freeSlots: any[]) => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/scheduler/schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, freeSlots }),
      })

      if (!response.ok) {
        throw new Error("Failed to schedule tasks")
      }

      const scheduled = await response.json()
      return scheduled
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { scheduleTasks, isLoading, error }
}
