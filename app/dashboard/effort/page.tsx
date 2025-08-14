"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Clock } from "lucide-react"

export default function EffortTrackingPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  // Sample effort tracking data
  const weeklyEffort = [
    { day: "Monday", hours: 8, projects: ["Customer Portal", "Documentation"] },
    { day: "Tuesday", hours: 7.5, projects: ["Customer Portal", "Internal Meeting"] },
    { day: "Wednesday", hours: 8, projects: ["API Integration", "Documentation"] },
    { day: "Thursday", hours: 8.5, projects: ["API Integration", "Customer Support"] },
    { day: "Friday", hours: 7, projects: ["Bug Fixes", "Planning"] },
  ]

  const totalHours = weeklyEffort.reduce((sum, day) => sum + day.hours, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Effort Tracking</h1>
        <p className="text-muted-foreground">Record and monitor your work hours and activities.</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Select defaultValue="current">
            <SelectTrigger className="w-[180px] bg-muted border-border text-light-greenish-yellow">
              <SelectValue placeholder="Select week" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="current">Current Week</SelectItem>
              <SelectItem value="previous">Previous Week</SelectItem>
              <SelectItem value="twoWeeksAgo">Two Weeks Ago</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
              <Plus className="mr-2 h-4 w-4" /> Log Hours
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-medium-blue">Log Work Hours</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Record your work hours for a specific day and project.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="log-date" className="text-light-greenish-yellow">
                  Date
                </Label>
                <Input id="log-date" type="date" className="bg-muted border-border text-light-greenish-yellow" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="log-hours" className="text-light-greenish-yellow">
                    Hours
                  </Label>
                  <Input
                    id="log-hours"
                    type="number"
                    min="0"
                    step="0.5"
                    placeholder="0.0"
                    className="bg-muted border-border text-light-greenish-yellow"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="log-project" className="text-light-greenish-yellow">
                    Project
                  </Label>
                  <Select>
                    <SelectTrigger id="log-project" className="bg-muted border-border text-light-greenish-yellow">
                      <SelectValue placeholder="Select project" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="customer-portal">Customer Portal</SelectItem>
                      <SelectItem value="api-integration">API Integration</SelectItem>
                      <SelectItem value="documentation">Documentation</SelectItem>
                      <SelectItem value="bug-fixes">Bug Fixes</SelectItem>
                      <SelectItem value="internal-meeting">Internal Meeting</SelectItem>
                      <SelectItem value="customer-support">Customer Support</SelectItem>
                      <SelectItem value="planning">Planning</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="log-description" className="text-light-greenish-yellow">
                  Description
                </Label>
                <Textarea
                  id="log-description"
                  placeholder="Describe the work you did"
                  className="bg-muted border-border text-light-greenish-yellow"
                />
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
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
      <Tabs defaultValue="daily" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="daily">Daily View</TabsTrigger>
          <TabsTrigger value="summary">Weekly Summary</TabsTrigger>
        </TabsList>
        <TabsContent value="daily" className="space-y-4">
          {weeklyEffort.map((day, index) => (
            <Card key={index} className="bg-card border-border hover-accent">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{day.day}</CardTitle>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-light-greenish-yellow">{day.hours} hours</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Projects:</div>
                  <div className="flex flex-wrap gap-2">
                    {day.projects.map((project, i) => (
                      <span key={i} className="px-2 py-1 bg-medium-blue/10 text-medium-blue rounded-md text-xs">
                        {project}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="summary" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-medium-blue">Weekly Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-light-greenish-yellow">Total Hours:</span>
                  <span className="text-2xl font-bold text-medium-blue">{totalHours}</span>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Project Breakdown:</div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-light-greenish-yellow">Customer Portal</span>
                      <span className="text-light-greenish-yellow">15.5 hrs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-light-greenish-yellow">API Integration</span>
                      <span className="text-light-greenish-yellow">8.5 hrs</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-light-greenish-yellow">Documentation</span>
                      <span className="text-light-greenish-yellow">8 hrs</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
