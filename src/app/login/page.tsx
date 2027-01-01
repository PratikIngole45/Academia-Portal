"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { GraduationCap, Building2 } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/lib/types";

export default function LoginPage() {
  const { login, isLoading } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      await login(
        email || (role === "student" ? "aarav.sharma@email.com" : "hr@technova.com"),
        password,
        role
      );
      router.push(role === "student" ? "/student/dashboard" : "/industry/dashboard");
    } catch {
      setError("Login failed. Please try again.");
    }
  };

  const handleDemoLogin = async (demoRole: UserRole) => {
    setError("");
    try {
      await login(
        demoRole === "student" ? "aarav.sharma@email.com" : "hr@technova.com",
        "demo",
        demoRole
      );
      router.push(demoRole === "student" ? "/student/dashboard" : "/industry/dashboard");
    } catch {
      setError("Demo login failed.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md bg-card border-border animate-slide-up">
        <CardHeader className="text-center pb-2">
          <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-mono font-semibold text-sm mx-auto mb-3">
            AP
          </div>
          <CardTitle className="text-xl font-medium">Sign in to Academia Portal</CardTitle>
          <CardDescription>Choose your role and enter your credentials</CardDescription>
        </CardHeader>
        <CardContent className="pt-4">
          {/* Role Toggle */}
          <div className="grid grid-cols-2 rounded-lg bg-secondary p-1 mb-6 border border-border">
            <button
              type="button"
              onClick={() => setRole("student")}
              className={`h-8 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                role === "student"
                  ? "bg-card text-foreground border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <GraduationCap className="size-4" strokeWidth={1.5} />
              Student
            </button>
            <button
              type="button"
              onClick={() => setRole("industry")}
              className={`h-8 rounded-md text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors ${
                role === "industry"
                  ? "bg-card text-foreground border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Building2 className="size-4" strokeWidth={1.5} />
              Industry
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-card px-2 text-muted-foreground">Demo accounts</span>
            </div>
          </div>

          {/* Demo Login Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              className="text-sm"
              onClick={() => handleDemoLogin("student")}
              disabled={isLoading}
            >
              <GraduationCap className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Student demo
            </Button>
            <Button
              type="button"
              variant="outline"
              className="text-sm"
              onClick={() => handleDemoLogin("industry")}
              disabled={isLoading}
            >
              <Building2 className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Industry demo
            </Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Create one
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
