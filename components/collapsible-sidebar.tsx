"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface CollapsibleSidebarProps {
  items: {
    href: string
    title: string
    icon: React.ReactNode
  }[]
  className?: string
}

export function CollapsibleSidebar({ items, className }: CollapsibleSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isHovered, setIsHovered] = useState(false)
  const pathname = usePathname()

  // Auto-hide functionality - collapse after 3 seconds of inactivity
  useEffect(() => {
    let timeout: NodeJS.Timeout

    if (!isHovered && !isCollapsed) {
      timeout = setTimeout(() => {
        setIsCollapsed(true)
      }, 3000)
    }

    return () => {
      if (timeout) {
        clearTimeout(timeout)
      }
    }
  }, [isHovered, isCollapsed])

  const handleMouseEnter = () => {
    setIsHovered(true)
    if (isCollapsed) {
      setIsCollapsed(false)
    }
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
  }

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed)
  }

  return (
    <div
      className={cn(
        "fixed top-16 z-30 h-[calc(100vh-4rem)] bg-card/95 backdrop-blur border-r border-border transition-all duration-300 ease-in-out",
        isCollapsed ? "w-16" : "w-64",
        className,
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex flex-col h-full">
        {/* Toggle Button */}
        <div className="flex justify-end p-2 border-b border-border">
          <Button variant="ghost" size="icon" onClick={toggleCollapse} className="h-8 w-8 hover:bg-hover-accent">
            {isCollapsed ? (
              <ChevronRight className="h-4 w-4 text-light-greenish-yellow" />
            ) : (
              <ChevronLeft className="h-4 w-4 text-light-greenish-yellow" />
            )}
          </Button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 py-4 px-2 space-y-1 overflow-hidden">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-hover-accent hover:text-light-greenish-yellow",
                pathname === item.href ? "bg-accent text-light-greenish-yellow" : "text-muted-foreground",
                isCollapsed && "justify-center px-2",
              )}
              title={isCollapsed ? item.title : undefined}
            >
              <div className="flex-shrink-0">{item.icon}</div>
              {!isCollapsed && <span className="truncate transition-opacity duration-200">{item.title}</span>}
            </Link>
          ))}
        </nav>

        {/* Collapse Indicator */}
        {isCollapsed && (
          <div className="p-2 border-t border-border">
            <div className="flex justify-center">
              <div className="w-2 h-2 bg-medium-blue rounded-full animate-pulse"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
