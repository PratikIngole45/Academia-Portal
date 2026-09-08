"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserRole } from "@/lib/types";

export default function RegisterPage() {
  const { register, isLoading } = useAuth();
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      await register(name, email, password, role);
      router.push(role === "student" ? "/student/dashboard" : "/industry/dashboard");
    } catch {
      setError("Registration failed. Please try again.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12 relative">
      <div className="orb w-80 h-80 bg-purple-600 -top-20 right-0" />
      <div className="orb w-64 h-64 bg-indigo-600 bottom-0 -left-20" />

      <Card className="w-full max-w-md glass border-white/10 animate-scale-in">
        <CardHeader className="text-center pb-2">
          <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
            A
          </div>
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Join the Academia-Industry collaboration platform</CardDescription>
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
              <Label htmlFor="name">
                {role === "student" ? "Full Name" : "Company Name"}
              </Label>
              <Input
                id="name"
                placeholder={role === "student" ? "Aarav Sharma" : "TechNova Solutions"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-secondary/30 border-white/10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-email">Email</Label>
              <Input
                id="reg-email"
                type="email"
                placeholder={role === "student" ? "student@email.com" : "hr@company.com"}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-secondary/30 border-white/10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-password">Password</Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-secondary/30 border-white/10"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-secondary/30 border-white/10"
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button
              type="submit"
              className="w-full gradient-bg text-white hover:opacity-90 transition-opacity"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
