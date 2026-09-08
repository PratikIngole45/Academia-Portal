"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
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
      await login(email || (role === "student" ? "aarav.sharma@email.com" : "hr@technova.com"), password, role);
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
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative">
      {/* Background */}
      <div className="orb w-80 h-80 bg-indigo-600 -top-20 -left-20" />
      <div className="orb w-64 h-64 bg-purple-600 bottom-0 right-0" />

      <Card className="w-full max-w-md glass border-white/10 animate-scale-in">
        <CardHeader className="text-center pb-2">
          <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
            A
          </div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your Academia Portal account</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Role Toggle */}
          <div className="flex rounded-xl bg-secondary/50 p-1 mb-6">
            <button
              onClick={() => setRole("student")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                role === "student"
                  ? "gradient-bg text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              🎓 Student
            </button>
            <button
              onClick={() => setRole("industry")}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                role === "industry"
                  ? "gradient-bg text-white shadow-md"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              🏢 Industry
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
                className="bg-white/5 border-white/10"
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
                className="bg-white/5 border-white/10"
              />
            </div>

            {error && (
              <p className="text-sm text-destructive">{error}</p>
            )}

            <Button
              type="submit"
              className="w-full gradient-bg text-white hover:opacity-90 transition-opacity"
              disabled={isLoading}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          {/* 
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-sm text-muted-foreground text-center mb-4">Other Portal Access</p>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/roadmap" className="w-full">
                <Button variant="outline" className="w-full border-white/10 text-xs">
                  👨‍🏫 Academician Login
                </Button>
              </Link>
              <Link href="/roadmap" className="w-full">
                <Button variant="outline" className="w-full border-white/10 text-xs">
                  🏛️ Institution Login
                </Button>
              </Link>
            </div>
          </div>
          */}

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don&apos;t have an account?{" "}
            <Link href="/register" className="text-primary hover:underline">
              Register here
            </Link>
          </p>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Quick Demo</span>
            </div>
          </div>

          {/* Demo Login Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="border-blue-500/20 hover:bg-blue-500/10 text-sm"
              onClick={() => handleDemoLogin("student")}
              disabled={isLoading}
            >
              <Badge variant="secondary" className="mr-2 bg-blue-500/10 text-blue-400">
                Demo
              </Badge>
              Student
            </Button>
            <Button
              variant="outline"
              className="border-purple-500/20 hover:bg-purple-500/10 text-sm"
              onClick={() => handleDemoLogin("industry")}
              disabled={isLoading}
            >
              <Badge variant="secondary" className="mr-2 bg-purple-500/10 text-purple-400">
                Demo
              </Badge>
              Industry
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
