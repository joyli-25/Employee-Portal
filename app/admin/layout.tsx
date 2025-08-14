"use client"

import type React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Users, Settings, Shield, BarChart3, FileText, Bell, Database, LogOut, UserCog } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface AdminSidebarNavProps extends React.HTMLAttributes<HTMLElement> {
  items: {
    href: string
    title: string
    icon: React.ReactNode
  }[]
}

export function AdminSidebarNav({ className, items, ...props }: AdminSidebarNavProps) {
  const pathname = usePathname()

  return (
    <nav className={cn("flex space-x-2 lg:flex-col lg:space-x-0 lg:space-y-1", className)} {...props}>
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-hover-accent hover:text-light-greenish-yellow transition-colors",
            pathname === item.href ? "bg-accent text-light-greenish-yellow" : "text-muted-foreground",
          )}
        >
          {item.icon}
          {item.title}
        </Link>
      ))}
    </nav>
  )
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const adminNavItems = [
    {
      title: "Dashboard",
      href: "/admin",
      icon: <BarChart3 className="h-4 w-4" />,
    },
    {
      title: "User Management",
      href: "/admin/users",
      icon: <Users className="h-4 w-4" />,
    },
    {
      title: "Security",
      href: "/admin/security",
      icon: <Shield className="h-4 w-4" />,
    },
    {
      title: "Content Management",
      href: "/admin/content",
      icon: <FileText className="h-4 w-4" />,
    },
    {
      title: "Announcements",
      href: "/admin/announcements",
      icon: <Bell className="h-4 w-4" />,
    },
    {
      title: "Reports",
      href: "/admin/reports",
      icon: <Database className="h-4 w-4" />,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: <Settings className="h-4 w-4" />,
    },
  ]

  return (
    <div className="flex min-h-screen flex-col bg-reddish-black">
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <UserCog className="h-6 w-6 text-medium-blue" />
            <Link href="/" className="text-xl text-medium-blue hover:text-blue-400 transition-colors">
              Admin Portal
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/dashboard"
              className="text-sm text-light-greenish-yellow hover:text-medium-blue transition-colors"
            >
              Employee Portal
            </Link>
            <span className="text-sm text-light-greenish-yellow">Admin User</span>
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
      <div className="container flex-1 items-start md:grid md:grid-cols-[220px_1fr] md:gap-6 lg:grid-cols-[240px_1fr] lg:gap-10">
        <aside className="fixed top-16 z-30 -ml-2 hidden h-[calc(100vh-4rem)] w-full shrink-0 md:sticky md:block">
          <div className="h-full py-6 pr-6 lg:py-8 bg-card/50 rounded-r-lg border-r border-border">
            <AdminSidebarNav items={adminNavItems} />
          </div>
        </aside>
        <main className="flex w-full flex-col overflow-hidden py-6">{children}</main>
      </div>
    </div>
  )
}
