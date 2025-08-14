"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { CheckCircle, Clock, Plus, CalendarIcon } from "lucide-react"

export default function AttendancePage() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const attendanceRecords = [
    {
      id: 1,
      date: "2025-07-22",
      checkIn: "09:00 AM",
      checkOut: "05:30 PM",
      status: "Present",
      hours: "8.5",
    },
    {
      id: 2,
      date: "2025-07-21",
      checkIn: "09:15 AM",
      checkOut: "05:45 PM",
      status: "Late",
      hours: "8.5",
    },
    {
      id: 3,
      date: "2025-07-20",
      checkIn: "-",
      checkOut: "-",
      status: "Sick Leave",
      hours: "0",
      reason: "Medical appointment",
    },
    {
      id: 4,
      date: "2025-07-19",
      checkIn: "08:45 AM",
      checkOut: "05:15 PM",
      status: "Present",
      hours: "8.5",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Present":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Present</Badge>
      case "Late":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Late</Badge>
      case "Sick Leave":
        return <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">Sick Leave</Badge>
      case "Absent":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Absent</Badge>
      default:
        return (
          <Badge variant="outline" className="border-border text-muted-foreground">
            {status}
          </Badge>
        )
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Attendance</h1>
        <p className="text-muted-foreground">Track your attendance and manage time-off requests.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-[300px_1fr]">
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Quick Actions</CardTitle>
            <CardDescription>Mark attendance or request time off</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full bg-medium-blue hover:bg-blue-600 text-reddish-black">
              <CheckCircle className="mr-2 h-4 w-4" />
              Check In
            </Button>
            <Button
              variant="outline"
              className="w-full border-border text-light-greenish-yellow hover-accent bg-transparent"
            >
              <Clock className="mr-2 h-4 w-4" />
              Check Out
            </Button>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full border-border text-light-greenish-yellow hover-accent bg-transparent"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Request Time Off
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-card border-border">
                <DialogHeader>
                  <DialogTitle className="text-medium-blue">Request Time Off</DialogTitle>
                  <DialogDescription className="text-muted-foreground">
                    Submit a request for time off or report an absence.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid gap-2">
                    <Label htmlFor="leave-type" className="text-light-greenish-yellow">
                      Leave Type
                    </Label>
                    <Select>
                      <SelectTrigger className="bg-muted border-border text-light-greenish-yellow">
                        <SelectValue placeholder="Select leave type" />
                      </SelectTrigger>
                      <SelectContent className="bg-card border-border">
                        <SelectItem value="sick">Sick Leave</SelectItem>
                        <SelectItem value="vacation">Vacation</SelectItem>
                        <SelectItem value="personal">Personal Leave</SelectItem>
                        <SelectItem value="emergency">Emergency Leave</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                      <Label htmlFor="start-date" className="text-light-greenish-yellow">
                        Start Date
                      </Label>
                      <Input
                        id="start-date"
                        type="date"
                        className="bg-muted border-border text-light-greenish-yellow"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="end-date" className="text-light-greenish-yellow">
                        End Date
                      </Label>
                      <Input id="end-date" type="date" className="bg-muted border-border text-light-greenish-yellow" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="reason" className="text-light-greenish-yellow">
                      Reason
                    </Label>
                    <Textarea
                      id="reason"
                      placeholder="Please provide a reason for your time off request"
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
                    Submit Request
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Attendance Records</CardTitle>
            <CardDescription>Your recent attendance history</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {attendanceRecords.map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover-accent"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-light-greenish-yellow">{record.date}</span>
                    </div>
                    {getStatusBadge(record.status)}
                  </div>
                  <div className="flex items-center gap-6 text-sm">
                    <div className="text-center">
                      <div className="text-muted-foreground">Check In</div>
                      <div className="text-light-greenish-yellow">{record.checkIn}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-muted-foreground">Check Out</div>
                      <div className="text-light-greenish-yellow">{record.checkOut}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-muted-foreground">Hours</div>
                      <div className="text-light-greenish-yellow">{record.hours}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
