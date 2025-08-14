"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Search, MoreHorizontal, UserPlus, Shield, ShieldOff } from "lucide-react"

export default function UsersManagement() {
  const [searchQuery, setSearchQuery] = useState("")

  const users = [
    {
      id: "1",
      name: "John Doe",
      email: "john.doe@company.com",
      department: "Engineering",
      position: "Senior Developer",
      status: "Active",
      isAdmin: false,
      lastLogin: "2025-07-22 09:30",
      mfaEnabled: true,
    },
    {
      id: "2",
      name: "Sarah Johnson",
      email: "sarah.johnson@company.com",
      department: "Marketing",
      position: "Marketing Manager",
      status: "Active",
      isAdmin: false,
      lastLogin: "2025-07-22 08:15",
      mfaEnabled: true,
    },
    {
      id: "3",
      name: "Michael Chen",
      email: "michael.chen@company.com",
      department: "IT",
      position: "System Administrator",
      status: "Active",
      isAdmin: true,
      lastLogin: "2025-07-22 10:45",
      mfaEnabled: true,
    },
    {
      id: "4",
      name: "Emily Davis",
      email: "emily.davis@company.com",
      department: "HR",
      position: "HR Specialist",
      status: "Inactive",
      isAdmin: false,
      lastLogin: "2025-07-20 16:20",
      mfaEnabled: false,
    },
  ]

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.department.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-medium-blue">User Management</h1>
          <p className="text-muted-foreground">Manage employee accounts and permissions.</p>
        </div>
        <Button className="bg-medium-blue hover:bg-blue-600 text-reddish-black">
          <UserPlus className="mr-2 h-4 w-4" />
          Add User
        </Button>
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-medium-blue">Users</CardTitle>
          <CardDescription>A list of all users in the system.</CardDescription>
          <div className="flex items-center space-x-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 bg-muted border-border text-light-greenish-yellow"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-medium-blue">User</TableHead>
                <TableHead className="text-medium-blue">Department</TableHead>
                <TableHead className="text-medium-blue">Status</TableHead>
                <TableHead className="text-medium-blue">Role</TableHead>
                <TableHead className="text-medium-blue">MFA</TableHead>
                <TableHead className="text-medium-blue">Last Login</TableHead>
                <TableHead className="text-medium-blue">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id} className="border-border hover:bg-hover-accent">
                  <TableCell className="font-medium">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={`/placeholder.svg?height=32&width=32`} />
                        <AvatarFallback className="bg-medium-blue text-reddish-black">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium text-light-greenish-yellow">{user.name}</div>
                        <div className="text-sm text-muted-foreground">{user.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="text-light-greenish-yellow">{user.department}</div>
                      <div className="text-sm text-muted-foreground">{user.position}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={user.status === "Active" ? "default" : "secondary"}
                      className={
                        user.status === "Active"
                          ? "bg-green-500/10 text-green-400 border-green-500/20"
                          : "bg-red-500/10 text-red-400 border-red-500/20"
                      }
                    >
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={user.isAdmin ? "default" : "outline"}
                      className={
                        user.isAdmin
                          ? "bg-medium-blue/10 text-medium-blue border-medium-blue/20"
                          : "border-border text-muted-foreground"
                      }
                    >
                      {user.isAdmin ? "Admin" : "User"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {user.mfaEnabled ? (
                      <Shield className="h-4 w-4 text-green-400" />
                    ) : (
                      <ShieldOff className="h-4 w-4 text-red-400" />
                    )}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{user.lastLogin}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0 hover:bg-hover-accent">
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="bg-card border-border">
                        <DropdownMenuLabel className="text-medium-blue">Actions</DropdownMenuLabel>
                        <DropdownMenuItem className="text-light-greenish-yellow hover:bg-hover-accent">
                          View profile
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-light-greenish-yellow hover:bg-hover-accent">
                          Edit user
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-border" />
                        <DropdownMenuItem className="text-light-greenish-yellow hover:bg-hover-accent">
                          Reset password
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-light-greenish-yellow hover:bg-hover-accent">
                          {user.status === "Active" ? "Deactivate" : "Activate"}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
