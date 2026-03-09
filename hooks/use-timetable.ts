"use client"

import { useState, useCallback } from "react"

interface Timetable {
  schedule: any[]
  freeSlots: any[]
  days: number
}

export function useTimetable() {
  const [timetable, setTimetable] = useState<Timetable | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const uploadAndProcess = useCallback(async (file: File) => {
    setIsProcessing(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/timetable/process", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) {
        throw new Error("Failed to process timetable")
      }

      const data = await response.json()
      setTimetable(data)
      return data
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(message)
      throw err
    } finally {
      setIsProcessing(false)
    }
  }, [])

  const reset = useCallback(() => {
    setTimetable(null)
    setError(null)
  }, [])

  return { timetable, isProcessing, error, uploadAndProcess, reset }
}
