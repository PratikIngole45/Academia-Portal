"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-indigo-600 -top-10 -right-20" />

      <div className="animate-slide-up">
        <h1 className="text-3xl font-bold">
          <span className="gradient-text">Settings</span>
        </h1>
        <p className="text-muted-foreground mt-1">Manage your account preferences</p>
      </div>

      {/* Account */}
      <Card className="glass border-white/5 animate-slide-up stagger-1">
        <CardHeader>
          <CardTitle className="text-base">Account</CardTitle>
          <CardDescription>Your account information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Name</p>
              <p className="text-sm text-muted-foreground">{user.displayName}</p>
            </div>
          </div>
          <Separator className="bg-white/5" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Email</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <Separator className="bg-white/5" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Role</p>
              <Badge className="mt-1 gradient-bg text-white border-0 capitalize">
                {user.role === "industry" ? "Industry Partner" : "Student"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="glass border-white/5 animate-slide-up stagger-2">
        <CardHeader>
          <CardTitle className="text-base">Appearance</CardTitle>
          <CardDescription>Customize the look and feel</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">Currently using dark mode</p>
            </div>
            <Badge variant="secondary">Dark Mode</Badge>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="glass border-white/5 animate-slide-up stagger-3">
        <CardHeader>
          <CardTitle className="text-base">About</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p><span className="text-foreground font-medium">Academia Portal</span> — v1.0.0</p>
          <p>Built for Smart India Hackathon 2026</p>
          <p>Problem Statement #26044 — Ministry of Ayush</p>
          <p>All India Institute of Ayurveda</p>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="glass border-red-500/10 animate-slide-up stagger-4">
        <CardHeader>
          <CardTitle className="text-base text-red-400">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="outline"
            onClick={handleLogout}
            className="border-red-500/20 text-red-400 hover:bg-red-500/10"
          >
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
