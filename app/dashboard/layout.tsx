"use client"

import type React from "react"
import Link from "next/link"
import {
  User,
  BookOpen,
  FileText,
  CheckSquare,
  Calendar,
  Timer,
  UserCheck,
  Receipt,
  LayoutDashboard,
  LogOut,
  Shield,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Chatbot } from "@/components/chatbot"
import { CollapsibleSidebar } from "@/components/collapsible-sidebar"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const sidebarNavItems = [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: <LayoutDashboard className="h-4 w-4" />,
    },
    {
      title: "Profile",
      href: "/dashboard/profile",
      icon: <User className="h-4 w-4" />,
    },
    {
      title: "Trainings",
      href: "/dashboard/trainings",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      title: "Documentation",
      href: "/dashboard/documentation",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Assessments",
      href: "/dashboard/assessments",
      icon: <CheckSquare className="h-4 w-4" />,
    },
    {
      title: "Weekly Planner",
      href: "/dashboard/planner",
      icon: <Calendar className="h-4 w-4" />,
    },
    {
      title: "Effort Tracking",
      href: "/dashboard/effort",
      icon: <Timer className="h-4 w-4" />,
    },
    {
      title: "Attendance",
      href: "/dashboard/attendance",
      icon: <UserCheck className="h-4 w-4" />,
    },
    {
      title: "Expenses",
      href: "/dashboard/expenses",
      icon: <Receipt className="h-4 w-4" />,
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-reddish-black">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <Shield className="h-6 w-6 text-medium-blue" />
            <Link href="/" className="text-xl text-medium-blue hover:text-blue-400 transition-colors">
              SecurePortal
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-light-greenish-yellow">John Doe</span>
            <Button
              variant="outline"
              size="icon"
              className="border-medium-blue text-medium-blue hover-accent bg-transparent"
            >
              <LogOut className="h-4 w-4" />
              <span className="sr-only">Log out</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        <CollapsibleSidebar items={sidebarNavItems} />
        <main className="flex-1 ml-16 transition-all duration-300 ease-in-out">
          <div className="container py-6">{children}</div>
        </main>
      </div>

      <Chatbot />
    </div>
  )
}
