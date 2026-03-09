"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface GlassCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass-morphism rounded-2xl p-6 transition-all duration-300",
        hover && "hover:shadow-lg hover:shadow-primary/10 hover:border-primary/30",
        className,
      )}
    >
      {children}
    </div>
  )
}
