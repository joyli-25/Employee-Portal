import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, CheckSquare, Calendar, Timer, UserCheck, Receipt, Bell, FileText } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back, John! Here's an overview of your activities.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Pending Trainings</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">3</div>
            <p className="text-xs text-muted-foreground">2 due this week</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Upcoming Assessments</CardTitle>
            <CheckSquare className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">2</div>
            <p className="text-xs text-muted-foreground">Next on July 25</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Weekly Tasks</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">8</div>
            <p className="text-xs text-muted-foreground">3 completed</p>
          </CardContent>
        </Card>
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Hours Logged</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">32.5</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <BookOpen className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    Completed "Data Security" training
                  </p>
                  <p className="text-sm text-muted-foreground">July 21, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <FileText className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    Created "Project Proposal" document
                  </p>
                  <p className="text-sm text-muted-foreground">July 20, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <Receipt className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    Submitted expense report
                  </p>
                  <p className="text-sm text-muted-foreground">July 19, 2025</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <UserCheck className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">Marked attendance</p>
                  <p className="text-sm text-muted-foreground">July 19, 2025</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Notifications</CardTitle>
            <CardDescription>Your recent notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Bell className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    New assessment available
                  </p>
                  <p className="text-sm text-muted-foreground">Complete the quarterly skills assessment by July 30</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Bell className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    Weekly planning reminder
                  </p>
                  <p className="text-sm text-muted-foreground">Don't forget to plan your activities for next week</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Bell className="mt-0.5 h-5 w-5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">Expense report approved</p>
                  <p className="text-sm text-muted-foreground">Your expense report from July 15 has been approved</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
