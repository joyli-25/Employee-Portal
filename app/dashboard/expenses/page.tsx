"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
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
import { Plus, Receipt, Upload, DollarSign } from "lucide-react"

export default function ExpensesPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const pendingExpenses = [
    {
      id: 1,
      title: "Client Lunch Meeting",
      amount: 85.5,
      category: "Meals",
      date: "2025-07-20",
      status: "Pending",
      description: "Lunch meeting with potential client",
    },
    {
      id: 2,
      title: "Conference Registration",
      amount: 299.0,
      category: "Training",
      date: "2025-07-18",
      status: "Pending",
      description: "Registration for Tech Conference 2025",
    },
  ]

  const approvedExpenses = [
    {
      id: 3,
      title: "Flight to New York",
      amount: 450.0,
      category: "Travel",
      date: "2025-07-15",
      status: "Approved",
      description: "Business trip to NYC office",
      approvedDate: "2025-07-16",
    },
    {
      id: 4,
      title: "Office Supplies",
      amount: 67.25,
      category: "Office",
      date: "2025-07-12",
      status: "Approved",
      description: "Notebooks and pens for team",
      approvedDate: "2025-07-13",
    },
  ]

  const rejectedExpenses = [
    {
      id: 5,
      title: "Personal Coffee",
      amount: 15.0,
      category: "Meals",
      date: "2025-07-10",
      status: "Rejected",
      description: "Coffee during personal time",
      rejectedReason: "Personal expense not eligible for reimbursement",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return <Badge className="bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Pending</Badge>
      case "Approved":
        return <Badge className="bg-green-500/10 text-green-400 border-green-500/20">Approved</Badge>
      case "Rejected":
        return <Badge className="bg-red-500/10 text-red-400 border-red-500/20">Rejected</Badge>
      default:
        return (
          <Badge variant="outline" className="border-border text-muted-foreground">
            {status}
          </Badge>
        )
    }
  }

  const totalPending = pendingExpenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalApproved = approvedExpenses.reduce((sum, expense) => sum + expense.amount, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-medium-blue">Expenses</h1>
        <p className="text-muted-foreground">Submit and track your expense reimbursements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Pending</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">${totalPending.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{pendingExpenses.length} expenses</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">Approved</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">${totalApproved.toFixed(2)}</div>
            <p className="text-xs text-muted-foreground">{approvedExpenses.length} expenses</p>
          </CardContent>
        </Card>

        <Card className="bg-card border-border hover-accent">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-medium-blue">This Month</CardTitle>
            <Receipt className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-light-greenish-yellow">
              ${(totalPending + totalApproved).toFixed(2)}
            </div>
            <p className="text-xs text-muted-foreground">Total submitted</p>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
              <Plus className="mr-2 h-4 w-4" />
              Add Expense
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-card border-border max-w-md">
            <DialogHeader>
              <DialogTitle className="text-medium-blue">Add New Expense</DialogTitle>
              <DialogDescription className="text-muted-foreground">
                Submit a new expense for reimbursement.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="expense-title" className="text-light-greenish-yellow">
                  Title
                </Label>
                <Input
                  id="expense-title"
                  placeholder="Enter expense title"
                  className="bg-muted border-border text-light-greenish-yellow"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="expense-amount" className="text-light-greenish-yellow">
                    Amount
                  </Label>
                  <Input
                    id="expense-amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="bg-muted border-border text-light-greenish-yellow"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="expense-category" className="text-light-greenish-yellow">
                    Category
                  </Label>
                  <Select>
                    <SelectTrigger className="bg-muted border-border text-light-greenish-yellow">
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent className="bg-card border-border">
                      <SelectItem value="meals">Meals</SelectItem>
                      <SelectItem value="travel">Travel</SelectItem>
                      <SelectItem value="office">Office Supplies</SelectItem>
                      <SelectItem value="training">Training</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expense-date" className="text-light-greenish-yellow">
                  Date
                </Label>
                <Input id="expense-date" type="date" className="bg-muted border-border text-light-greenish-yellow" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expense-description" className="text-light-greenish-yellow">
                  Description
                </Label>
                <Textarea
                  id="expense-description"
                  placeholder="Describe the expense"
                  className="bg-muted border-border text-light-greenish-yellow"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="expense-receipt" className="text-light-greenish-yellow">
                  Receipt
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="expense-receipt"
                    type="file"
                    accept="image/*,.pdf"
                    className="bg-muted border-border text-light-greenish-yellow"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-border text-light-greenish-yellow hover-accent bg-transparent"
                  >
                    <Upload className="h-4 w-4" />
                  </Button>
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
                Submit Expense
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="pending" className="space-y-4">
        <TabsList className="bg-muted">
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-4">
          {pendingExpenses.map((expense) => (
            <Card key={expense.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{expense.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-light-greenish-yellow">${expense.amount.toFixed(2)}</span>
                    {getStatusBadge(expense.status)}
                  </div>
                </div>
                <CardDescription>{expense.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Category: </span>
                    <span className="text-light-greenish-yellow">{expense.category}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Date: </span>
                    <span className="text-light-greenish-yellow">{expense.date}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4">
          {approvedExpenses.map((expense) => (
            <Card key={expense.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{expense.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-light-greenish-yellow">${expense.amount.toFixed(2)}</span>
                    {getStatusBadge(expense.status)}
                  </div>
                </div>
                <CardDescription>{expense.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Category: </span>
                    <span className="text-light-greenish-yellow">{expense.category}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Submitted: </span>
                    <span className="text-light-greenish-yellow">{expense.date}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Approved: </span>
                    <span className="text-light-greenish-yellow">{expense.approvedDate}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          {rejectedExpenses.map((expense) => (
            <Card key={expense.id} className="bg-card border-border hover-accent">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-medium-blue">{expense.title}</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-light-greenish-yellow">${expense.amount.toFixed(2)}</span>
                    {getStatusBadge(expense.status)}
                  </div>
                </div>
                <CardDescription>{expense.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Category: </span>
                      <span className="text-light-greenish-yellow">{expense.category}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Date: </span>
                      <span className="text-light-greenish-yellow">{expense.date}</span>
                    </div>
                  </div>
                  <div className="rounded-md bg-red-500/10 p-3 border border-red-500/20">
                    <p className="text-sm text-red-400">
                      <strong>Rejection Reason:</strong> {expense.rejectedReason}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
