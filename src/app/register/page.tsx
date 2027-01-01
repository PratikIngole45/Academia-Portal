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
    <div className="min-h-[calc(100vh-3.5rem)] flex items-center justify-center px-4 py-12">
      <Card className="w-full max-w-md bg-card border-border animate-slide-up">
        <CardHeader className="text-center pb-2">
          <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-mono font-semibold text-sm mx-auto mb-3">
            AP
          </div>
          <CardTitle className="text-xl font-medium">Create an account</CardTitle>
          <CardDescription>Register as a student or industry partner</CardDescription>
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
              <Label htmlFor="name">
                {role === "student" ? "Full name" : "Company name"}
              </Label>
              <Input
                id="name"
                placeholder={role === "student" ? "Aarav Sharma" : "TechNova Solutions"}
                value={name}
                onChange={(e) => setName(e.target.value)}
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
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reg-password">Password</Label>
              <Input
                id="reg-password"
                type="password"
                placeholder="At least 6 characters"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm password</Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create account"}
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
