"use client"

import type { ReactNode } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface StatsCardProps {
  icon: ReactNode
  label: string
  value: string | number
  trend?: "up" | "down" | "neutral"
  className?: string
}

export function StatsCard({ icon, label, value, trend = "neutral", className }: StatsCardProps) {
  return (
    <Card className={cn("glass-morphism border-primary/10 hover:border-primary/30 transition-all", className)}>
      <CardContent className="pt-6">
        <div className="space-y-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            {icon}
          </div>
          <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
