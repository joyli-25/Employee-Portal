import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { FileText, BookOpen, CheckSquare, Users, Shield, MessageCircle } from "lucide-react"

export default function Home() {
  const flashNews = [
    "🎉 New employee benefits package available starting August 1st",
    "📅 Quarterly all-hands meeting scheduled for July 30th at 2 PM",
    "🏆 Congratulations to the Engineering team for completing the Q2 project ahead of schedule",
    "🔒 Security training mandatory for all employees - deadline July 31st",
  ]

  return (
    <div className="flex min-h-screen flex-col bg-reddish-black">
      {/* Flash News Banner */}
      <div className="news-banner overflow-hidden whitespace-nowrap py-2 text-light-greenish-yellow">
        <div className="inline-block">
          {flashNews.map((news, index) => (
            <span key={index} className="mx-8 text-sm font-medium">
              {news}
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-semibold">
            <Shield className="h-6 w-6 text-medium-blue" />
            <span className="text-xl text-medium-blue">SecurePortal</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="/auth/signin" className="text-sm font-medium hover:text-medium-blue transition-colors">
              Sign In
            </Link>
            <Link href="/admin" className="text-sm font-medium hover:text-medium-blue transition-colors">
              Admin
            </Link>
          </nav>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" asChild className="hover-accent bg-transparent">
              <Link href="/auth/signin">Sign In</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-reddish-black to-hover-accent">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-medium-blue">
                  Welcome to SecurePortal
                </h1>
                <p className="mx-auto max-w-[700px] text-light-greenish-yellow md:text-xl">
                  Your comprehensive employee management system with advanced security, training, and collaboration
                  tools.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
                  <Link href="/auth/signin">Get Started</Link>
                </Button>
                <Button
                  variant="outline"
                  asChild
                  className="border-medium-blue text-medium-blue hover-accent bg-transparent"
                >
                  <Link href="#features">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="mx-auto grid max-w-5xl items-center gap-6 lg:grid-cols-2 lg:gap-12">
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-medium-blue">
                  Everything You Need in One Secure Place
                </h2>
                <p className="text-light-greenish-yellow md:text-xl">
                  Our employee portal provides all the tools you need with enterprise-grade security and AI-powered
                  assistance.
                </p>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-medium-blue" />
                    <span className="text-light-greenish-yellow">Multi-Factor Authentication</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-medium-blue" />
                    <span className="text-light-greenish-yellow">AI-Powered Employee Chatbot</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-5 w-5 text-medium-blue" />
                    <span className="text-light-greenish-yellow">Advanced Admin Controls</span>
                  </div>
                </div>
              </div>
              <div className="grid gap-6">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="bg-card border-border hover-accent">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-medium-blue">Profile</CardTitle>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        className="h-4 w-4 text-muted-foreground"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="4" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                      </svg>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-light-greenish-yellow">Manage</div>
                      <p className="text-xs text-muted-foreground">Secure profile management</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border hover-accent">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-medium-blue">Trainings</CardTitle>
                      <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-light-greenish-yellow">Learn</div>
                      <p className="text-xs text-muted-foreground">Interactive training modules</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border hover-accent">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-medium-blue">Documentation</CardTitle>
                      <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-light-greenish-yellow">Create</div>
                      <p className="text-xs text-muted-foreground">Collaborative document system</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-card border-border hover-accent">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium text-medium-blue">Assessments</CardTitle>
                      <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold text-light-greenish-yellow">Evaluate</div>
                      <p className="text-xs text-muted-foreground">Comprehensive skill assessment</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-hover-accent">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-medium-blue">
                  Ready to Get Started?
                </h2>
                <p className="mx-auto max-w-[600px] text-light-greenish-yellow md:text-xl">
                  Join thousands of employees already using SecurePortal to streamline their work experience.
                </p>
              </div>
              <div className="space-x-4">
                <Button asChild className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
                  <Link href="/auth/signin">Sign In Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border bg-background">
        <div className="container flex flex-col gap-4 py-10 md:flex-row md:gap-8">
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm text-muted-foreground">© 2025 SecurePortal. All rights reserved.</p>
          </div>
          <div className="flex gap-4 text-sm">
            <Link href="/privacy" className="text-muted-foreground hover:text-medium-blue transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-muted-foreground hover:text-medium-blue transition-colors">
              Terms of Service
            </Link>
            <Link href="/support" className="text-muted-foreground hover:text-medium-blue transition-colors">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
