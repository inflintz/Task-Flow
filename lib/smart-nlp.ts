/**
 * Smart NLP Text Classifier
 * Converts Python SmartNLP logic to TypeScript
 * Uses TF-IDF and Naive Bayes principles for task classification
 */

interface TaskAnalysis {
  category: string
  subject: string
  courseType: string
  priority: number
  hours: number
  timePreference: "morning" | "afternoon" | "evening"
  keywords: string[]
  courseIdentified: boolean
}

interface TFIDFModel {
  vocabulary: Map<string, number>
  idf: number[]
  trainingData: string[]
}

class SmartNLP {
  private texts: string[]
  private labels: string[]
  private classifier: Map<string, number[]> = new Map()
  private vocabulary: Set<string> = new Set()
  private tfidfModel: TFIDFModel | null = null
  private categories: string[]
  private urgentWords: string[] = ["urgent", "asap", "tomorrow", "due", "deadline", "important", "critical", "today"]
  private courseMapper: any

  constructor(courseMapper: any = null) {
    this.courseMapper = courseMapper

    // Training data from Python implementation
    this.texts = [
      "complete math homework assignment",
      "finish programming assignment",
      "study for exam preparation",
      "read textbook chapter",
      "build coding project",
      "practice programming problems",
      "do laboratory work experiment",
      "submit project report",
      "prepare presentation slides",
      "solve assignment questions",
      "review course notes",
      "debug programming code",
      "complete physics problem set",
      "write essay draft for class",
      "revise formulas for midterm",
      "read research article summary",
      "implement feature in project",
      "practice data structures drills",
      "run lab measurements",
      "upload final project deliverables",
      "design slide deck outline",
      "attempt graded homework quiz",
      "condense notes into flashcards",
      "fix unit test failures",
      "complete chemistry worksheet",
      "read assigned paper pages",
      "prototype module for app",
      "solve algorithm challenges",
      "record lab observations",
      "submit repository link",
      "add speaker notes to slides",
      "finish calculus homework",
      "study chapters for finals",
      "skim textbook figures",
      "scaffold project repository",
      "practice SQL query sets",
      "assemble lab apparatus",
      "turn in project report PDF",
      "rehearse presentation timing",
      "answer assignment prompts",
      "re-read lecture notes",
      "refactor code for clarity",
      "complete statistics homework",
      "read literature review section",
      "integrate API into project",
      "practice recursion problems",
      "calibrate sensors for lab",
      "submit milestone checklist",
      "polish presentation visuals",
      "finish discrete math set",
      "study past exam papers",
      "read chapter end summary",
      "implement authentication flow",
      "practice debugging sessions",
      "run lab safety checklist",
      "upload project presentation",
      "finalize slide typography",
      "complete database homework",
      "study theorem proofs",
      "read documentation pages",
      "wire up frontend to backend",
      "practice SQL joins",
      "sanitize lab workspace",
      "send project submission form",
      "align slide layout grid",
      "complete networking homework",
      "review exam objectives",
      "read lecture handout",
      "code project unit tests",
      "practice graph algorithms",
      "prepare lab notebook",
      "submit project changelog",
      "animate slide transitions",
      "complete AI homework",
      "memorize key exam terms",
      "read tutorial section",
      "set up project CI pipeline",
      "practice pointer exercises",
      "verify lab results",
      "submit final zip archive",
      "finalize slide color theme",
      "complete ML homework",
      "plan exam study schedule",
      "read conference paper",
      "architect project components",
      "practice regex problems",
      "assemble lab report figures",
      "submit project README",
      "check slide accessibility",
      "complete probability homework",
      "solve mock exam set",
      "read methodology section",
      "optimize project performance",
      "practice concurrency problems",
      "prepare lab presentation",
      "submit project demo video",
      "export slides with speaker notes",
      "complete control systems homework",
      "study glossary definitions",
      "read appendix references",
      "implement caching strategy",
      "practice array manipulation",
      "sterilize lab equipment",
      "submit project issue tracker",
    ]

    this.labels = [
      "homework",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "practice",
      "reading",
      "project",
      "homework",
      "reading",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "project",
      "homework",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "reading",
      "project",
      "homework",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
      "project",
      "homework",
      "exam",
      "reading",
      "project",
      "practice",
      "lab",
      "project",
    ]

    this.categories = Array.from(new Set(this.labels))

    // Train the model
    this._trainModel()
  }

  /**
   * Train the text classification model
   * Uses simplified TF-IDF + Naive Bayes approach
   */
  private _trainModel() {
    // Build vocabulary from all training texts
    this.texts.forEach((text) => {
      const words = this._tokenize(text)
      words.forEach((word) => this.vocabulary.add(word))
    })

    // Calculate word frequencies for each category
    this.categories.forEach((category) => {
      const categoryTexts = this.texts.filter((_, idx) => this.labels[idx] === category)
      const frequencies = new Array(this.vocabulary.size).fill(0)

      categoryTexts.forEach((text) => {
        const words = this._tokenize(text)
        words.forEach((word) => {
          const idx = Array.from(this.vocabulary).indexOf(word)
          if (idx !== -1) frequencies[idx]++
        })
      })

      this.classifier.set(category, frequencies)
    })
  }

  /**
   * Tokenize text: lowercase, split, filter short words
   */
  private _tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .split(/\W+/)
      .filter((word) => word.length > 2)
  }

  /**
   * Predict category using simplified Naive Bayes
   * Ported from Python predict_category method
   */
  private predictCategory(text: string): string {
    const words = this._tokenize(text)
    const scores = new Map<string, number>()

    // Calculate score for each category
    this.categories.forEach((category) => {
      let score = 0
      const frequencies = this.classifier.get(category) || new Array(this.vocabulary.size).fill(0)

      words.forEach((word) => {
        const vocabIdx = Array.from(this.vocabulary).indexOf(word)
        if (vocabIdx !== -1 && frequencies[vocabIdx] > 0) {
          score += frequencies[vocabIdx]
        }
      })

      scores.set(category, score)
    })

    // Return category with highest score
    let bestCategory = "homework"
    let bestScore = -1

    scores.forEach((score, category) => {
      if (score > bestScore) {
        bestScore = score
        bestCategory = category
      }
    })

    return bestCategory
  }

  /**
   * Main analysis function
   * Ported from Python analyze method
   * Extracts all task metadata from natural language input
   */
  analyze(text: string): TaskAnalysis {
    const textLower = text.toLowerCase()
    const predictedCategory = this.predictCategory(text)

    // Extract course codes (e.g., CS101, MATH201A)
    const courseCodeRegex = /([A-Z]{1,2}[A-Z]{1,3}\d{2,3}[A-Z]?)/g
    const courseCodes = text.match(courseCodeRegex) || []

    // Resolve course information
    let courseInfo: [string, string] | null = null
    let courseType = "Theory"

    if (courseCodes.length > 0 && this.courseMapper) {
      courseInfo = this.courseMapper.resolveTimetableCode(courseCodes[0])
      if (courseInfo && courseInfo[1]) {
        courseType = courseInfo[1]
      }
    }

    const subject = courseInfo ? courseInfo[0] : "General"

    // Determine priority based on urgent keywords
    const priority = this.urgentWords.some((w) => textLower.includes(w)) ? 3 : 2

    // Extract duration from explicit mentions or use category defaults
    let duration = 2.0
    const hoursMatch = text.match(/(\d+\.?\d*)\s*hour/i)
    const pagesMatch = text.match(/(\d+\.?\d*)\s*page/i)

    if (hoursMatch) {
      duration = Number.parseFloat(hoursMatch[1])
    } else if (pagesMatch) {
      duration = Number.parseFloat(pagesMatch[1]) * 0.2
    } else {
      // Default durations by category
      const durationMap: Record<string, number> = {
        homework: 2.5,
        exam: 3.0,
        reading: 2.0,
        project: 5.0,
        practice: 1.2,
        lab: 3.0,
      }
      duration = durationMap[predictedCategory] || 2.0
    }

    // Determine time preference from text hints
    let timePreference: "morning" | "afternoon" | "evening" = "afternoon"
    const morningWords = ["morning", "am", "early"]
    const eveningWords = ["evening", "night", "pm", "late"]

    if (morningWords.some((w) => textLower.includes(w))) {
      timePreference = "morning"
    } else if (eveningWords.some((w) => textLower.includes(w))) {
      timePreference = "evening"
    }

    // Extract keywords (most common words > 3 chars)
    const words = textLower.split(/\W+/).filter((w) => w.length > 3 && /^[a-z]+$/.test(w))

    const wordFreq = new Map<string, number>()
    words.forEach((w) => {
      wordFreq.set(w, (wordFreq.get(w) || 0) + 1)
    })

    const keywords = Array.from(wordFreq.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([word]) => word)

    return {
      category: predictedCategory,
      subject,
      courseType,
      priority,
      hours: Math.round(duration * 10) / 10,
      timePreference,
      keywords,
      courseIdentified: courseInfo !== null,
    }
  }
}

// Export singleton instance
export const smartNLP = new SmartNLP()

// Export type for use in components
export type { TaskAnalysis }
