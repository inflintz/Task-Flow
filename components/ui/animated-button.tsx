"use client"

import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface AnimatedButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: "primary" | "secondary" | "outline" | "ghost"
  size?: "sm" | "md" | "lg"
  loading?: boolean
  className?: string
}

export function AnimatedButton({
  children,
  variant = "primary",
  size = "md",
  loading,
  className,
  ...props
}: AnimatedButtonProps) {
  const variants = {
    primary: "bg-gradient-to-r from-primary to-accent hover:shadow-lg hover:shadow-primary/30 text-white",
    secondary: "bg-gradient-to-r from-secondary to-primary/80 hover:shadow-lg hover:shadow-secondary/20",
    outline: "border-primary/20 hover:bg-primary/5 border-2",
    ghost: "hover:bg-primary/10",
  }

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-6 py-2.5",
    lg: "px-8 py-3 text-lg",
  }

  return (
    <button
      className={cn(
        "rounded-full font-semibold transition-all duration-300 active:scale-95",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-transparent border-t-current rounded-full animate-spin" />
          Loading...
        </span>
      ) : (
        children
      )}
    </button>
  )
}
