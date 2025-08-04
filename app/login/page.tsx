"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, User, Lock, Mail, Eye, EyeOff, Shield, CheckCircle } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useI18n } from "@/lib/i18n-context"

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "signup" | "forgot">("login")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    firstName: "",
    lastName: "",
  })

  const { t } = useI18n()

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage(null)

    // Simulate API call
    setTimeout(() => {
      if (mode === "login") {
        setMessage({ type: "success", text: "Login successful! Redirecting..." })
        setTimeout(() => {
          window.location.href = "/"
        }, 1500)
      } else if (mode === "signup") {
        if (formData.password !== formData.confirmPassword) {
          setMessage({ type: "error", text: "Passwords do not match" })
          setIsLoading(false)
          return
        }
        setMessage({
          type: "success",
          text: "Account created successfully! Please check your email to verify your account.",
        })
      } else if (mode === "forgot") {
        setMessage({ type: "success", text: "Password reset link sent to your email address." })
      }
      setIsLoading(false)
    }, 1500)
  }

  const getTitle = () => {
    switch (mode) {
      case "signup":
        return "Create Account"
      case "forgot":
        return "Reset Password"
      default:
        return "Welcome Back"
    }
  }

  const getSubtitle = () => {
    switch (mode) {
      case "signup":
        return ""
      case "forgot":
        return "Enter your email to receive a password reset link"
      default:
        return "Sign in to your Yemeni Scabbard account"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#1a3d2e] via-[#2d5a47] to-[#1a3d2e] text-white py-4 shadow-xl">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-green-200 hover:text-white transition-colors">
              <ArrowLeft className="h-5 w-5" />
              <span className="font-medium">Back to Shop</span>
            </Link>

            <div className="flex items-center gap-3">
              <Image
                src="/images/new-logo.jpg"
                alt="Yemeni Scabbard Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <div>
                <div className="font-bold text-lg">YEMENI SCABBARD</div>
                <div className="text-yellow-300 text-xs">Account Access</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-green-300" />
              <span className="text-sm font-medium">Secure Login</span>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center min-h-[calc(100vh-80px)] p-6">
        <div className="w-full max-w-md">
          {/* Main Login Card */}
          <Card className="border-0 shadow-2xl bg-white/90 backdrop-blur-sm">
            <CardHeader className="text-center space-y-4 pb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] rounded-full flex items-center justify-center mx-auto shadow-lg">
                <User className="h-10 w-10 text-white" />
              </div>

              <div>
                <CardTitle className="text-2xl font-bold text-[#1a3d2e] mb-2">{getTitle()}</CardTitle>
                <p className="text-[#2d5a47] text-sm">{getSubtitle()}</p>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {message && (
                <Alert
                  className={`${message.type === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}`}
                >
                  {message.type === "success" ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : (
                    <Shield className="h-4 w-4 text-red-600" />
                  )}
                  <AlertDescription className={message.type === "success" ? "text-green-800" : "text-red-800"}>
                    {message.text}
                  </AlertDescription>
                </Alert>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-[#1a3d2e] font-medium">
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                        placeholder="Enter your first name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-[#1a3d2e] font-medium">
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl"
                        placeholder="Enter your last name"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-[#1a3d2e] font-medium">
                    Email Address *
                  </Label>
                  <div className="relative">
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl pl-10"
                      placeholder="Enter your email address"
                    />
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#2d5a47]" />
                  </div>
                </div>

                {mode !== "forgot" && (
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-[#1a3d2e] font-medium">
                      Password *
                    </Label>
                    <div className="relative">
                      <Input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={handleInputChange}
                        required
                        className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl pl-10 pr-10"
                        placeholder="Enter your password"
                      />
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#2d5a47]" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#2d5a47] hover:text-[#1a3d2e]"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                )}

                {mode === "signup" && (
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-[#1a3d2e] font-medium">
                      Confirm Password *
                    </Label>
                    <div className="relative">
                      <Input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        required
                        className="border-2 border-[#1a3d2e]/30 focus:border-[#1a3d2e] rounded-xl pl-10 pr-10"
                        placeholder="Confirm your password"
                      />
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-[#2d5a47]" />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#2d5a47] hover:text-[#1a3d2e]"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-gradient-to-r from-[#1a3d2e] to-[#2d5a47] hover:from-[#2d5a47] hover:to-[#1a3d2e] text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  {isLoading ? (
                    <div className="flex items-center gap-3">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                      Processing...
                    </div>
                  ) : (
                    <>
                      {mode === "login" && "Sign In"}
                      {mode === "signup" && "Create Account"}
                      {mode === "forgot" && "Send Reset Link"}
                    </>
                  )}
                </Button>
              </form>

              {/* Mode Switching */}
              <div className="space-y-4">
                <Separator className="bg-[#1a3d2e]/20" />

                {mode === "login" && (
                  <div className="space-y-3 text-center">
                    <button
                      onClick={() => setMode("forgot")}
                      className="text-[#2d5a47] hover:text-[#1a3d2e] text-sm font-medium underline"
                    >
                      Forgot your password?
                    </button>
                    <div className="text-sm text-[#2d5a47]">
                      Don't have an account?{" "}
                      <button
                        onClick={() => setMode("signup")}
                        className="text-[#1a3d2e] font-semibold hover:underline"
                      >
                        Sign up here
                      </button>
                    </div>
                  </div>
                )}

                {mode === "signup" && (
                  <div className="text-center text-sm text-[#2d5a47]">
                    Already have an account?{" "}
                    <button onClick={() => setMode("login")} className="text-[#1a3d2e] font-semibold hover:underline">
                      Sign in here
                    </button>
                  </div>
                )}

                {mode === "forgot" && (
                  <div className="text-center text-sm text-[#2d5a47]">
                    Remember your password?{" "}
                    <button onClick={() => setMode("login")} className="text-[#1a3d2e] font-semibold hover:underline">
                      Sign in here
                    </button>
                  </div>
                )}
              </div>

              {/* Trust Indicators */}
              <div className="bg-gradient-to-r from-green-100 to-emerald-100 rounded-xl p-4 border border-[#1a3d2e]/20">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-[#1a3d2e] text-sm">
                    <Shield className="h-4 w-4" />
                    <span>Your data is encrypted and secure</span>
                  </div>
                  <div className="flex items-center gap-2 text-[#1a3d2e] text-sm">
                    <CheckCircle className="h-4 w-4" />
                    <span>Join 5000+ satisfied customers</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Info */}
          <div className="text-center mt-6 text-sm text-[#2d5a47]">
            By continuing, you agree to our{" "}
            <a href="#" className="text-[#1a3d2e] font-medium hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-[#1a3d2e] font-medium hover:underline">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
