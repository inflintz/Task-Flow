/**
 * New API endpoint to analyze tasks using Smart NLP
 */
import { type NextRequest, NextResponse } from "next/server"
import { smartNLP } from "@/lib/smart-nlp"

export async function POST(request: NextRequest) {
  try {
    const { taskDescription } = await request.json()

    if (!taskDescription || typeof taskDescription !== "string") {
      return NextResponse.json({ error: "Invalid task description" }, { status: 400 })
    }

    // Analyze task using Smart NLP
    const analysis = smartNLP.analyze(taskDescription)

    return NextResponse.json({
      ...analysis,
      originalText: taskDescription,
    })
  } catch (error) {
    console.error("Task analysis failed:", error)
    return NextResponse.json({ error: "Task analysis failed" }, { status: 500 })
  }
}
