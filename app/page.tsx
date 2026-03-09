"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import LandingPage from "@/components/landing-page"

export default function Home() {
  const router = useRouter()
  const [isChecking, setIsChecking] = useState(true)

  return <LandingPage />
}
