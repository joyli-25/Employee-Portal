"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileText, Search, Plus, Clock, User, Tag } from "lucide-react"

export default function DocumentationPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const myDocuments = [
    {
      id: 1,
      title: "Project Proposal",
      description: "Proposal for the new customer portal project",
      createdAt: "July 20, 2025",
      tags: ["Project", "Proposal"],
    },
    {
      id: 2,
      title: "Weekly Report",
      description: "Weekly progress report for the engineering team",
      createdAt: "July 18, 2025",
      tags: ["Report", "Weekly"],
    },
    {
      id: 3,
      title: "Meeting Notes",
      description: "Notes from the product planning meeting",
      createdAt: "July 15, 2025",
      tags: ["Meeting", "Notes"],
    },
  ]

  const sharedDocuments = [
    {
      id: 4,
      title: "Product Roadmap",
      description: "Q3 product development roadmap",
      sharedBy: "Sarah Johnson",
      sharedAt: "July 19, 2025",
      tags: ["Roadmap", "Product"],
    },
    {
      id: 5,
      title: "Design Guidelines",
      description: "Updated design guidelines for the company website",
      sharedBy: "Michael Chen",
      sharedAt: "July 17, 2025",
      tags: ["Design", "Guidelines"],
    },
  ]

  const filteredMyDocs = myDocuments.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredSharedDocs = sharedDocuments.filter(
    (doc) =>
      doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.description.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Documentation</h1>
        <p className="text-muted-foreground">Create, store, and manage your documents.</p>
      </div>
      <div className="flex items-center justify-between">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="pl-8 bg-muted border-border text-light-greenish-yellow"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
          <Plus className="mr-2 h-4 w-4" /> Create Document
        </Button>
      </div>
      <Tabs defaultValue="my-documents" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="my-documents">My Documents</TabsTrigger>
          <TabsTrigger value="shared">Shared with Me</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
        </TabsList>
        <TabsContent value="my-documents" className="space-y-4">
          {filteredMyDocs.length > 0 ? (
            filteredMyDocs.map((doc) => (
              <Card key={doc.id} className="overflow-hidden bg-card border-border hover-accent">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <CardTitle className="text-medium-blue">{doc.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription>{doc.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Created: {doc.createdAt}</span>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between pt-1">
                  <div className="flex flex-wrap gap-2">
                    {doc.tags.map((tag, i) => (
                      <div key={i} className="flex items-center rounded-full bg-muted px-2 py-1 text-xs">
                        <Tag className="mr-1 h-3 w-3" />
                        <span className="text-light-greenish-yellow">{tag}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="text-light-greenish-yellow hover-accent">
                      Edit
                    </Button>
                    <Button variant="ghost" size="sm" className="text-light-greenish-yellow hover-accent">
                      Share
                    </Button>
                  </div>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed border-border">
              <div className="flex flex-col items-center gap-1 text-center">
                <FileText className="h-10 w-10 text-muted-foreground" />
                <h3 className="font-medium text-medium-blue">No documents found</h3>
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? "Try a different search term" : "Create your first document to get started"}
                </p>
              </div>
            </div>
          )}
        </TabsContent>
        <TabsContent value="shared" className="space-y-4">
          {filteredSharedDocs.length > 0 ? (
            filteredSharedDocs.map((doc) => (
              <Card key={doc.id} className="overflow-hidden bg-card border-border hover-accent">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <FileText className="h-5 w-5 text-muted-foreground" />
                      <CardTitle className="text-medium-blue">{doc.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription>{doc.description}</CardDescription>
                </CardHeader>
                <CardContent className="pb-2">
                  <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Shared by: {doc.sharedBy}</span>
                    </div>
                    <div className="hidden sm:block text-muted-foreground">•</div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Shared: {doc.sharedAt}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between pt-1">
                  <div className="flex flex-wrap gap-2">
                    {doc.tags.map((tag, i) => (
                      <div key={i} className="flex items-center rounded-full bg-muted px-2 py-1 text-xs">
                        <Tag className="mr-1 h-3 w-3" />
                        <span className="text-light-greenish-yellow">{tag}</span>
                      </div>
                    ))}
                  </div>
                  <Button variant="ghost" size="sm" className="text-light-greenish-yellow hover-accent">
                    View
                  </Button>
                </CardFooter>
              </Card>
            ))
          ) : (
            <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed border-border">
              <div className="flex flex-col items-center gap-1 text-center">
                <FileText className="h-10 w-10 text-muted-foreground" />
                <h3 className="font-medium text-medium-blue">No shared documents found</h3>
                <p className="text-sm text-muted-foreground">
                  {searchQuery ? "Try a different search term" : "No documents have been shared with you yet"}
                </p>
              </div>
            </div>
          )}
        </TabsContent>
        <TabsContent value="templates" className="space-y-4">
          <div className="flex h-[200px] items-center justify-center rounded-md border border-dashed border-border">
            <div className="flex flex-col items-center gap-1 text-center">
              <FileText className="h-10 w-10 text-muted-foreground" />
              <h3 className="font-medium text-medium-blue">Document Templates</h3>
              <p className="text-sm text-muted-foreground">Document templates coming soon</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
