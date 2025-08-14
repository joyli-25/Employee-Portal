"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Clock, Plus } from "lucide-react"

export default function PlannerPage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Sample tasks for the selected day
  const tasks = [
    {
      id: 1,
      title: "Team Meeting",
      description: "Weekly team sync-up",
      time: "10:00 AM - 11:00 AM",
      priority: "Medium",
      completed: false,
    },
    {
      id: 2,
      title: "Project Review",
      description: "Review the current status of the customer portal project",
      time: "1:00 PM - 2:30 PM",
      priority: "High",
      completed: false,
    },
    {
      id: 3,
      title: "Documentation Update",
      description: "Update the API documentation",
      time: "3:00 PM - 4:00 PM",
      priority: "Low",
      completed: true,
    },
  ]

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "High":
        return (
          <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
            High
          </Badge>
        )
      case "Medium":
        return (
          <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
            Medium
          </Badge>
        )
      case "Low":
        return (
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            Low
          </Badge>
        )
      default:
        return (
          <Badge variant="outline" className="border-border text-muted-foreground">
            Unknown
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Weekly Planner</h1>
        <p className="text-muted-foreground">Plan and organize your weekly activities.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Calendar</CardTitle>
            <CardDescription>Select a date to view or add tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border border-border" />
          </CardContent>
        </Card>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-medium-blue">
              Tasks for {date?.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
            </h2>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
                  <Plus className="mr-2 h-4 w-4" /> Add Task
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-medium-blue">Add New Task</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Create a new task for your schedule.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="task-title" className="text-light-greenish-yellow">
                      Title
                    </Label>
                    <Input
                      id="task-title"
                      placeholder="Enter task title"
                      className="bg-muted border-border text-light-greenish-yellow"
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="task-description" className="text-light-greenish-yellow">
                      Description
                    </Label>
                    <Textarea
                      id="task-description"
                      placeholder="Enter task description"
                      className="bg-muted border-border text-light-greenish-yellow"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="task-time" className="text-light-greenish-yellow">
                        Time
                      </Label>
                      <Input
                        id="task-time"
                        placeholder="e.g., 10:00 AM - 11:00 AM"
                        className="bg-muted border-border text-light-greenish-yellow"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="task-priority" className="text-light-greenish-yellow">
                        Priority
                      </Label>
                      <Select>
                        <SelectTrigger id="task-priority" className="bg-muted border-border text-light-greenish-yellow">
                          <SelectValue placeholder="Select priority" />
                        </SelectTrigger>
                        <SelectContent className="bg-card border-border">
                          <SelectItem value="high">High</SelectItem>
                          <SelectItem value="medium">Medium</SelectItem>
                          <SelectItem value="low">Low</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    variant="outline"
                    onClick={() => setIsDialogOpen(false)}
                    className="border-border text-light-greenish-yellow hover-accent"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setIsDialogOpen(false)}
                    className="bg-medium-blue hover:bg-blue-600 text-reddish-black"
                  >
                    Add Task
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          {tasks.map((task) => (
            <Card key={task.id} className={`bg-card border-border hover-accent ${task.completed ? "opacity-70" : ""}`}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle className={`text-medium-blue ${task.completed ? "line-through" : ""}`}>
                      {task.title}
                    </CardTitle>
                    {task.completed && <CheckCircle className="h-4 w-4 text-green-600" />}
                  </div>
                  {getPriorityBadge(task.priority)}
                </div>
                <CardDescription className={task.completed ? "line-through" : ""}>{task.description}</CardDescription>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="flex items-center gap-1 text-sm">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-light-greenish-yellow">{task.time}</span>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end gap-2">
                {!task.completed && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-border text-light-greenish-yellow hover-accent bg-transparent"
                  >
                    <CheckCircle className="mr-2 h-4 w-4" /> Mark Complete
                  </Button>
                )}
                <Button variant="ghost" size="sm" className="text-light-greenish-yellow hover-accent">
                  Edit
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
