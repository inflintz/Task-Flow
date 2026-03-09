"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Upload, Loader2, CheckCircle2, Info } from "lucide-react"

interface TimetableUploadProps {
  onTimetableLoaded: (timetable: any) => void
}

export default function TimetableUpload({ onTimetableLoaded }: TimetableUploadProps) {
  const [isProcessing, setIsProcessing] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [processedData, setProcessedData] = useState<any>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploadedFile(file)
    setIsProcessing(true)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/timetable/process", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Processing failed")

      const data = await response.json()
      setProcessedData(data)
      onTimetableLoaded(data)
    } catch (error) {
      alert("Error processing timetable. Please try again.")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Upload Your Timetable</h2>
        <p className="text-muted-foreground">Upload an image, PDF, or describe your schedule</p>
      </div>

      <Card className="glass-morphism border-blue-500/20 bg-gradient-to-r from-blue-500/5 to-blue-500/10">
        <CardContent className="pt-4 flex gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm">
            <p className="font-semibold text-blue-900 dark:text-blue-200">Supported formats</p>
            <p className="text-blue-800 dark:text-blue-300 text-xs mt-1">
              PNG, JPG, PDF (up to 10MB). Our AI will extract your schedule automatically.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card className="glass-morphism border-primary/10">
        <CardHeader>
          <CardTitle>Choose Upload Method</CardTitle>
          <CardDescription>Our AI will automatically detect your schedule and free slots</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="border-2 border-dashed border-primary/20 rounded-xl p-12 text-center hover:border-primary/40 transition-all cursor-pointer group">
            <label className="cursor-pointer block">
              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.gif"
                onChange={handleFileUpload}
                className="hidden"
                disabled={isProcessing}
              />
              <div className="space-y-3">
                {isProcessing ? (
                  <>
                    <div className="flex justify-center">
                      <div className="relative w-12 h-12">
                        <Loader2 className="w-12 h-12 text-primary animate-spin" />
                      </div>
                    </div>
                    <p className="font-semibold">Processing your timetable...</p>
                    <p className="text-xs text-muted-foreground">This may take a few seconds</p>
                  </>
                ) : processedData ? (
                  <>
                    <div className="flex justify-center">
                      <CheckCircle2 className="w-12 h-12 text-green-500" />
                    </div>
                    <p className="font-semibold text-green-600 dark:text-green-400">Timetable Processed!</p>
                    <p className="text-xs text-muted-foreground">{uploadedFile?.name}</p>
                  </>
                ) : (
                  <>
                    <div className="flex justify-center">
                      <Upload className="w-12 h-12 text-primary group-hover:scale-110 transition-transform" />
                    </div>
                    <p className="font-semibold text-lg">Upload your timetable</p>
                    <p className="text-sm text-muted-foreground">or drag and drop here</p>
                  </>
                )}
              </div>
            </label>
          </div>

          {processedData && (
            <div className="space-y-4 animate-scale-in">
              <div className="bg-gradient-to-br from-primary/10 to-accent/5 rounded-xl p-6 border border-primary/10">
                <h4 className="font-bold mb-4 flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-primary" />
                  Schedule Overview
                </h4>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Days</p>
                    <p className="text-3xl font-bold text-primary">{processedData.days || 5}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Classes</p>
                    <p className="text-3xl font-bold">{processedData.schedule?.length || 0}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wide">Free Slots</p>
                    <p className="text-3xl font-bold text-accent">{processedData.freeSlots?.length || 0}</p>
                  </div>
                </div>
              </div>

              {processedData.schedule && (
                <div className="bg-secondary/5 rounded-xl p-6 border border-secondary/10">
                  <h4 className="font-bold mb-4 flex items-center gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-secondary" />
                    Extracted Classes
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {processedData.schedule.map((cls: any, i: number) => (
                      <div
                        key={i}
                        className="text-sm p-3 bg-background rounded-lg flex justify-between items-center hover:bg-primary/5 transition-colors"
                      >
                        <span className="font-medium">{cls.name}</span>
                        <span className="text-xs text-muted-foreground font-mono">{cls.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
