import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Shield, FileText, Activity, AlertTriangle, CheckCircle } from "lucide-react"

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Admin Dashboard</h1>
        <p className="text-muted-foreground">Monitor and manage your employee portal system.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Total Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">1,247</div>
            <p className="text-xs text-muted-foreground">+12 from last month</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Active Sessions</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">342</div>
            <p className="text-xs text-muted-foreground">Currently online</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Security Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">3</div>
            <p className="text-xs text-muted-foreground">Require attention</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">System Health</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">98%</div>
            <p className="text-xs text-muted-foreground">All systems operational</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <Users className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">New user registration</p>
                  <p className="text-sm text-muted-foreground">Sarah Johnson joined the Engineering department</p>
                </div>
                <div className="text-xs text-muted-foreground">2 min ago</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <Shield className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">Security policy updated</p>
                  <p className="text-sm text-muted-foreground">Password requirements strengthened</p>
                </div>
                <div className="text-xs text-muted-foreground">15 min ago</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-full bg-medium-blue/10 p-2">
                  <FileText className="h-4 w-4 text-medium-blue" />
                </div>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none text-light-greenish-yellow">
                    Training module published
                  </p>
                  <p className="text-sm text-muted-foreground">Cybersecurity Awareness 2025 is now available</p>
                </div>
                <div className="text-xs text-muted-foreground">1 hour ago</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3 bg-card border-border">
          <CardHeader>
            <CardTitle className="text-medium-blue">System Status</CardTitle>
            <CardDescription>Current system performance metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-light-greenish-yellow">Database</span>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: "95%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-light-greenish-yellow">API Services</span>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: "98%" }}></div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-light-greenish-yellow">Authentication</span>
                  <span className="text-green-400">Online</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: "100%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
