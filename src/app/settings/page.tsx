"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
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
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Account details and session preferences
        </p>
      </div>

      {/* Account */}
      <Card className="bg-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-base font-medium">Account</CardTitle>
          <CardDescription>Signed-in profile information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Name</p>
              <p className="text-sm font-medium mt-0.5">{user.displayName}</p>
            </div>
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="text-sm font-medium mt-0.5">{user.email}</p>
            </div>
          </div>
          <Separator className="bg-border" />
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Role</p>
              <Badge variant="secondary" className="mt-1">
                {user.role === "industry" ? "Industry Partner" : "Student"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Appearance */}
      <Card className="bg-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-base font-medium">Appearance</CardTitle>
          <CardDescription>Interface theme configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium">Theme</p>
              <p className="text-xs text-muted-foreground">Graphite dark mode</p>
            </div>
            <Badge variant="secondary" className="font-mono text-xs">
              Dark
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* About */}
      <Card className="bg-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-base font-medium">About</CardTitle>
        </CardHeader>
        <CardContent className="space-y-1.5 text-sm text-muted-foreground">
          <p>
            <span className="text-foreground font-medium">Academia Portal</span> — v1.0.0
          </p>
          <p>Ministry of Ayush initiative</p>
          <p>All India Institute of Ayurveda</p>
        </CardContent>
      </Card>

      {/* Session */}
      <Card className="bg-card border-border animate-fade-in">
        <CardHeader>
          <CardTitle className="text-base font-medium">Session</CardTitle>
        </CardHeader>
        <CardContent>
          <Button
            variant="destructive"
            onClick={handleLogout}
          >
            <LogOut className="size-4" strokeWidth={1.5} />
            Sign out
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
