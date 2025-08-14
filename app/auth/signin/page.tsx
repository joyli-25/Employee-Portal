"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Eye, EyeOff, Smartphone, Mail } from "lucide-react"

export default function SignInPage() {
  const [showPassword, setShowPassword] = useState(false)
  const [step, setStep] = useState<"credentials" | "mfa">("credentials")
  const [mfaMethod, setMfaMethod] = useState<"sms" | "email" | "app">("app")

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault()
    // Simulate moving to MFA step
    setStep("mfa")
  }

  const handleMfaVerification = (e: React.FormEvent) => {
    e.preventDefault()
    // Redirect to dashboard after successful MFA
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-reddish-black p-4">
      <Card className="w-full max-w-md bg-card border-border">
        <CardHeader className="space-y-1 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-8 w-8 text-medium-blue" />
            <span className="text-2xl font-bold text-medium-blue">SecurePortal</span>
          </div>
          <CardTitle className="text-2xl text-medium-blue">
            {step === "credentials" ? "Sign In" : "Verify Identity"}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {step === "credentials"
              ? "Enter your credentials to access your account"
              : "Complete multi-factor authentication to continue"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === "credentials" ? (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-light-greenish-yellow">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john.doe@company.com"
                  required
                  className="bg-muted border-border text-light-greenish-yellow"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-light-greenish-yellow">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="bg-muted border-border text-light-greenish-yellow pr-10"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>
              <Button type="submit" className="w-full bg-medium-blue hover:bg-blue-600 text-reddish-black">
                Continue to MFA
              </Button>
            </form>
          ) : (
            <div className="space-y-4">
              <Tabs value={mfaMethod} onValueChange={(value) => setMfaMethod(value as any)} className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-muted">
                  <TabsTrigger value="app" className="text-xs">
                    Authenticator
                  </TabsTrigger>
                  <TabsTrigger value="sms" className="text-xs">
                    SMS
                  </TabsTrigger>
                  <TabsTrigger value="email" className="text-xs">
                    Email
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="app" className="space-y-4">
                  <div className="text-center space-y-2">
                    <Smartphone className="h-12 w-12 text-medium-blue mx-auto" />
                    <p className="text-sm text-muted-foreground">Enter the 6-digit code from your authenticator app</p>
                  </div>
                  <form onSubmit={handleMfaVerification} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="mfa-code" className="text-light-greenish-yellow">
                        Verification Code
                      </Label>
                      <Input
                        id="mfa-code"
                        type="text"
                        placeholder="000000"
                        maxLength={6}
                        className="bg-muted border-border text-light-greenish-yellow text-center text-lg tracking-widest"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-medium-blue hover:bg-blue-600 text-reddish-black">
                      Verify & Sign In
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="sms" className="space-y-4">
                  <div className="text-center space-y-2">
                    <Smartphone className="h-12 w-12 text-medium-blue mx-auto" />
                    <p className="text-sm text-muted-foreground">We've sent a code to your phone ending in ****1234</p>
                  </div>
                  <form onSubmit={handleMfaVerification} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="sms-code" className="text-light-greenish-yellow">
                        SMS Code
                      </Label>
                      <Input
                        id="sms-code"
                        type="text"
                        placeholder="000000"
                        maxLength={6}
                        className="bg-muted border-border text-light-greenish-yellow text-center text-lg tracking-widest"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-medium-blue hover:bg-blue-600 text-reddish-black">
                      Verify & Sign In
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="email" className="space-y-4">
                  <div className="text-center space-y-2">
                    <Mail className="h-12 w-12 text-medium-blue mx-auto" />
                    <p className="text-sm text-muted-foreground">Check your email for the verification code</p>
                  </div>
                  <form onSubmit={handleMfaVerification} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="email-code" className="text-light-greenish-yellow">
                        Email Code
                      </Label>
                      <Input
                        id="email-code"
                        type="text"
                        placeholder="000000"
                        maxLength={6}
                        className="bg-muted border-border text-light-greenish-yellow text-center text-lg tracking-widest"
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full bg-medium-blue hover:bg-blue-600 text-reddish-black">
                      Verify & Sign In
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex flex-col space-y-2">
          {step === "credentials" && (
            <>
              <div className="text-sm text-center">
                <Link href="/auth/forgot-password" className="text-medium-blue hover:underline">
                  Forgot your password?
                </Link>
              </div>
              <div className="text-sm text-center text-muted-foreground">
                Need help? Contact{" "}
                <Link href="/support" className="text-medium-blue hover:underline">
                  IT Support
                </Link>
              </div>
            </>
          )}
          {step === "mfa" && (
            <Button
              variant="ghost"
              onClick={() => setStep("credentials")}
              className="text-medium-blue hover:bg-hover-accent"
            >
              ← Back to Sign In
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
