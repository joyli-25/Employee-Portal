import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckSquare, Clock, Calendar, AlertCircle } from "lucide-react"

export default function AssessmentsPage() {
  const upcomingAssessments = [
    {
      id: 1,
      title: "Quarterly Skills Assessment",
      description: "Evaluate your technical skills and knowledge.",
      dueDate: "July 30, 2025",
      duration: "45 minutes",
      status: "Not Started",
    },
    {
      id: 2,
      title: "Project Management Certification",
      description: "Assessment for project management certification.",
      dueDate: "August 15, 2025",
      duration: "90 minutes",
      status: "Not Started",
    },
  ]

  const completedAssessments = [
    {
      id: 3,
      title: "Annual Performance Review",
      description: "Annual employee performance evaluation.",
      completedDate: "June 15, 2025",
      score: "92%",
      feedback: "Excellent performance across all areas. Consider focusing on leadership skills for further growth.",
    },
    {
      id: 4,
      title: "Security Training Assessment",
      description: "Evaluation of security awareness and practices.",
      completedDate: "July 10, 2025",
      score: "88%",
      feedback: "Good understanding of security principles. Review the section on data protection for improvement.",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Assessments</h1>
        <p className="text-muted-foreground">Take tests and evaluations to measure your skills and knowledge.</p>
      </div>
      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="upcoming" className="space-y-4">
          {upcomingAssessments.map((assessment) => (
            <Card key={assessment.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{assessment.title}</CardTitle>
                  <Badge variant="outline" className="border-border text-muted-foreground">
                    {assessment.status}
                  </Badge>
                </div>
                <CardDescription>{assessment.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Due: {assessment.dueDate}</span>
                  </div>
                  <div className="hidden sm:block text-muted-foreground">•</div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Duration: {assessment.duration}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto bg-medium-blue hover:bg-blue-600 text-reddish-black">
                  Start Assessment
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-4">
          {completedAssessments.map((assessment) => (
            <Card key={assessment.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{assessment.title}</CardTitle>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    Completed
                  </Badge>
                </div>
                <CardDescription>{assessment.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Completed: {assessment.completedDate}</span>
                  </div>
                  <div className="hidden sm:block text-muted-foreground">•</div>
                  <div className="flex items-center gap-1">
                    <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Score: {assessment.score}</span>
                  </div>
                </div>
                <div className="rounded-md bg-muted p-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-medium-blue">Feedback</p>
                      <p className="text-sm text-muted-foreground">{assessment.feedback}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="ml-auto border-border text-light-greenish-yellow hover-accent bg-transparent"
                >
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
