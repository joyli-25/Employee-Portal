import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, CheckCircle } from "lucide-react"

export default function TrainingsPage() {
  const availableTrainings = [
    {
      id: 1,
      title: "Data Security Fundamentals",
      description: "Learn the basics of data security and protection.",
      duration: "2 hours",
      deadline: "July 30, 2025",
      status: "Not Started",
    },
    {
      id: 2,
      title: "Advanced Project Management",
      description: "Master the skills needed to manage complex projects.",
      duration: "4 hours",
      deadline: "August 15, 2025",
      status: "Not Started",
    },
    {
      id: 3,
      title: "Effective Communication",
      description: "Improve your communication skills in a professional environment.",
      duration: "1.5 hours",
      deadline: "July 25, 2025",
      status: "Not Started",
    },
  ]

  const inProgressTrainings = [
    {
      id: 4,
      title: "Leadership Skills",
      description: "Develop essential leadership skills for team management.",
      duration: "3 hours",
      progress: 60,
      deadline: "July 28, 2025",
    },
  ]

  const completedTrainings = [
    {
      id: 5,
      title: "Company Onboarding",
      description: "Introduction to company policies and procedures.",
      completedDate: "June 15, 2025",
      score: "95%",
    },
    {
      id: 6,
      title: "Time Management",
      description: "Learn strategies to manage your time effectively.",
      completedDate: "July 10, 2025",
      score: "90%",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Trainings</h1>
        <p className="text-muted-foreground">Access and complete your required and optional trainings.</p>
      </div>
      <Tabs defaultValue="available" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="available">Available</TabsTrigger>
          <TabsTrigger value="in-progress">In Progress</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        <TabsContent value="available" className="space-y-4">
          {availableTrainings.map((training) => (
            <Card key={training.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{training.title}</CardTitle>
                  <Badge variant="outline" className="border-border text-muted-foreground">
                    {training.status}
                  </Badge>
                </div>
                <CardDescription>{training.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-light-greenish-yellow">{training.duration}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Deadline: </span>
                    <span className="text-light-greenish-yellow">{training.deadline}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto bg-medium-blue hover:bg-blue-600 text-reddish-black">Start Training</Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="in-progress" className="space-y-4">
          {inProgressTrainings.map((training) => (
            <Card key={training.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <CardTitle className="text-medium-blue">{training.title}</CardTitle>
                <CardDescription>{training.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-light-greenish-yellow">{training.duration}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Deadline: </span>
                    <span className="text-light-greenish-yellow">{training.deadline}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-light-greenish-yellow">Progress</span>
                    <span className="text-light-greenish-yellow">{training.progress}%</span>
                  </div>
                  <Progress value={training.progress} className="bg-muted" />
                </div>
              </CardContent>
              <CardFooter>
                <Button className="ml-auto bg-medium-blue hover:bg-blue-600 text-reddish-black">
                  Continue Training
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
        <TabsContent value="completed" className="space-y-4">
          {completedTrainings.map((training) => (
            <Card key={training.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{training.title}</CardTitle>
                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                    <CheckCircle className="mr-1 h-3 w-3" /> Completed
                  </Badge>
                </div>
                <CardDescription>{training.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Completed on: </span>
                    <span className="text-light-greenish-yellow">{training.completedDate}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Score: </span>
                    <span className="text-light-greenish-yellow">{training.score}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  variant="outline"
                  className="ml-auto border-border text-light-greenish-yellow hover-accent bg-transparent"
                >
                  View Certificate
                </Button>
              </CardFooter>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
