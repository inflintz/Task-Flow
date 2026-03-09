"use client"

import type React from "react"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Brain, LogOut, Calendar, ListTodo } from "lucide-react"

interface DashboardLayoutProps {
  user: any
  activeTab: string
  setActiveTab: (tab: string) => void
  children: React.ReactNode
}

export default function DashboardLayout({ user, activeTab, setActiveTab, children }: DashboardLayoutProps) {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    router.push("/")
  }

  const navItems = [
    { id: "schedule", label: "Schedule", icon: Calendar },
    { id: "timetable", label: "Upload Timetable", icon: Brain },
    { id: "tasks", label: "Add Tasks", icon: ListTodo },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-screen w-64 glass-morphism border-r border-primary/10 p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            TaskFlow
          </h1>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                activeTab === item.id
                  ? "bg-gradient-to-r from-primary/20 to-accent/20 text-primary border border-primary/30"
                  : "text-muted-foreground hover:bg-primary/5"
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="space-y-4 pt-4 border-t border-border/50">
          <div className="px-4">
            <p className="text-sm text-muted-foreground">Logged in as</p>
            <p className="font-semibold text-foreground truncate">{user.name}</p>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full rounded-lg border-destructive/20 text-destructive hover:bg-destructive/5 bg-transparent"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-64 p-8">
        <div className="animate-fade-in">{children}</div>
      </main>
    </div>
  )
}
