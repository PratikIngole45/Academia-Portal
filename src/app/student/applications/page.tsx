"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { APPLICATIONS, JOBS } from "@/lib/data";
import Link from "next/link";

const statusConfig: Record<string, { color: string; bg: string; icon: string }> = {
  applied: { color: "text-blue-400", bg: "bg-blue-500/10", icon: "📄" },
  shortlisted: { color: "text-amber-400", bg: "bg-amber-500/10", icon: "⭐" },
  interview: { color: "text-purple-400", bg: "bg-purple-500/10", icon: "🎙️" },
  selected: { color: "text-emerald-400", bg: "bg-emerald-500/10", icon: "🎉" },
  rejected: { color: "text-red-400", bg: "bg-red-500/10", icon: "✗" },
};

const statusOrder = ["applied", "shortlisted", "interview", "selected"];

export default function ApplicationsPage() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in to view applications.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  const allApps = APPLICATIONS.filter((a) => a.studentId === studentProfile.uid);

  if (allApps.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="glass rounded-2xl p-12 border-white/5 animate-scale-in">
          <span className="text-6xl mb-6 block">📄</span>
          <h1 className="text-3xl font-bold mb-3">No Applications Yet</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Start applying to opportunities and track your application status here.
          </p>
          <Link href="/opportunities">
            <Button className="gradient-bg text-white text-lg px-8 py-6">
              Browse Opportunities →
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-blue-600 -top-10 right-0" />

      <div className="animate-slide-up">
        <h1 className="text-3xl font-bold">
          <span className="gradient-text">My Applications</span>
        </h1>
        <p className="text-muted-foreground mt-1">Track your application status across all opportunities</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 animate-slide-up stagger-1">
        {Object.entries(statusConfig).map(([status, config]) => (
          <Card key={status} className="glass border-white/5">
            <CardContent className="p-4 text-center">
              <span className="text-lg">{config.icon}</span>
              <div className={`text-2xl font-bold ${config.color} mt-1`}>
                {allApps.filter((a) => a!.status === status).length}
              </div>
              <div className="text-xs text-muted-foreground capitalize">{status}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Application Cards */}
      <div className="space-y-4 animate-slide-up stagger-2">
        {allApps.map((app) => {
          if (!app) return null;
          const config = statusConfig[app.status] || statusConfig.applied;
          const currentStep = statusOrder.indexOf(app.status);

          return (
            <Card key={app.id} className="glass border-white/5 hover-glow transition-all">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white font-bold shrink-0">
                      {app.companyName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold">{app.jobTitle}</h3>
                      <p className="text-sm text-muted-foreground">{app.companyName}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Applied: {new Date(app.appliedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={`${config.bg} ${config.color} border-0 capitalize`}>
                      {config.icon} {app.status}
                    </Badge>
                    <Link href={`/opportunities/${app.jobId}`}>
                      <Button variant="outline" size="sm" className="border-white/10 text-xs">
                        View Job →
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Action / Next Steps & AI Feedback */}
                <div className="flex flex-col gap-4 items-end">
                  {app.status === "applied" && (
                    <Button variant="outline" className="border-white/10" disabled>Application Under Review</Button>
                  )}
                  {app.status === "shortlisted" && (
                    <Button className="gradient-bg text-white">Complete Next Steps</Button>
                  )}
                  {app.status === "interview" && (
                    <Button className="bg-purple-600 hover:bg-purple-700 text-white">Join Interview Link</Button>
                  )}
                  {app.status === "selected" && (
                    <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Accept Offer</Button>
                  )}
                  
                  {app.status === "rejected" && app.feedback && (
                    <div className="mt-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20 max-w-sm">
                      <div className="flex items-start gap-2">
                        <span className="text-red-400 mt-0.5">✨</span>
                        <div>
                          <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-1">AI Upskilling Insights</p>
                          <p className="text-sm text-red-200/80 leading-relaxed">{app.feedback}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Progress Pipeline */}
                {app.status !== "rejected" && (
                  <div className="mt-4 flex items-center gap-1">
                    {statusOrder.map((step, i) => (
                      <React.Fragment key={step}>
                        <div
                          className={`flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium ${
                            i <= currentStep
                              ? "gradient-bg text-white"
                              : "bg-secondary/30 text-muted-foreground"
                          }`}
                        >
                          {i <= currentStep ? "✓" : i + 1}
                        </div>
                        {i < statusOrder.length - 1 && (
                          <div
                            className={`flex-1 h-1 rounded ${
                              i < currentStep
                                ? "gradient-bg"
                                : "bg-secondary/30"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
