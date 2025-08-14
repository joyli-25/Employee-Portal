"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Profile</h1>
        <p className="text-muted-foreground">Manage your personal information and preferences.</p>
      </div>
      <Tabs defaultValue="personal" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="personal">Personal Information</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="skills">Skills & Experience</TabsTrigger>
        </TabsList>
        <TabsContent value="personal" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader className="space-y-1">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-medium-blue">Personal Information</CardTitle>
                  <CardDescription>Update your personal details and contact information.</CardDescription>
                </div>
                <Button
                  variant={isEditing ? "outline" : "default"}
                  onClick={() => setIsEditing(!isEditing)}
                  className={
                    isEditing
                      ? "border-border text-light-greenish-yellow hover-accent"
                      : "bg-medium-blue hover:bg-blue-600 text-reddish-black"
                  }
                >
                  {isEditing ? "Cancel" : "Edit Profile"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col items-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="/placeholder.svg?height=96&width=96" alt="Profile picture" />
                  <AvatarFallback className="bg-medium-blue text-reddish-black">JD</AvatarFallback>
                </Avatar>
                {isEditing && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-border text-light-greenish-yellow hover-accent bg-transparent"
                  >
                    Change Photo
                  </Button>
                )}
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="first-name" className="text-light-greenish-yellow">
                    First name
                  </Label>
                  <Input
                    id="first-name"
                    defaultValue="John"
                    readOnly={!isEditing}
                    className={
                      !isEditing
                        ? "bg-muted border-border text-light-greenish-yellow"
                        : "bg-muted border-border text-light-greenish-yellow"
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="last-name" className="text-light-greenish-yellow">
                    Last name
                  </Label>
                  <Input
                    id="last-name"
                    defaultValue="Doe"
                    readOnly={!isEditing}
                    className={
                      !isEditing
                        ? "bg-muted border-border text-light-greenish-yellow"
                        : "bg-muted border-border text-light-greenish-yellow"
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-light-greenish-yellow">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    defaultValue="john.doe@example.com"
                    readOnly={!isEditing}
                    className={
                      !isEditing
                        ? "bg-muted border-border text-light-greenish-yellow"
                        : "bg-muted border-border text-light-greenish-yellow"
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-light-greenish-yellow">
                    Phone number
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    defaultValue="+1 (555) 123-4567"
                    readOnly={!isEditing}
                    className={
                      !isEditing
                        ? "bg-muted border-border text-light-greenish-yellow"
                        : "bg-muted border-border text-light-greenish-yellow"
                    }
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="bio" className="text-light-greenish-yellow">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    defaultValue="Software engineer with 5 years of experience in web development."
                    readOnly={!isEditing}
                    className={
                      !isEditing
                        ? "bg-muted border-border text-light-greenish-yellow resize-none"
                        : "bg-muted border-border text-light-greenish-yellow resize-none"
                    }
                  />
                </div>
              </div>
            </CardContent>
            {isEditing && (
              <CardFooter>
                <Button
                  className="ml-auto bg-medium-blue hover:bg-blue-600 text-reddish-black"
                  onClick={() => setIsEditing(false)}
                >
                  Save Changes
                </Button>
              </CardFooter>
            )}
          </Card>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-medium-blue">Employment Information</CardTitle>
              <CardDescription>Your current employment details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-medium-blue">Department</Label>
                  <p className="text-light-greenish-yellow">Engineering</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-medium-blue">Position</Label>
                  <p className="text-light-greenish-yellow">Senior Software Engineer</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-medium-blue">Employee ID</Label>
                  <p className="text-light-greenish-yellow">EMP-2023-0042</p>
                </div>
                <div className="space-y-1">
                  <Label className="text-sm font-medium text-medium-blue">Join Date</Label>
                  <p className="text-light-greenish-yellow">January 15, 2023</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="preferences" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-medium-blue">Preferences</CardTitle>
              <CardDescription>Customize your portal experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Preferences settings coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="skills" className="space-y-4">
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-medium-blue">Skills & Experience</CardTitle>
              <CardDescription>Manage your skills, certifications, and work experience.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Skills management coming soon.</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
