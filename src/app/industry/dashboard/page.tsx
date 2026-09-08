"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JOBS, APPLICATIONS } from "@/lib/data";

export default function IndustryDashboard() {
  const { user, companyProfile } = useAuth();
  const router = useRouter();

  if (!user || !companyProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in as an industry user.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  const companyJobs = JOBS.filter((j) => j.companyId === companyProfile.uid);
  const companyApps = APPLICATIONS.filter((a) => a.companyId === companyProfile.uid);
  const activeJobs = companyJobs.filter((j) => j.status === "active");

  const stats = [
    { label: "Total Jobs", value: companyJobs.length, icon: "💼", color: "text-blue-400" },
    { label: "Active Jobs", value: activeJobs.length, icon: "🟢", color: "text-emerald-400" },
    { label: "Applications", value: companyApps.length, icon: "📄", color: "text-purple-400" },
    { label: "Shortlisted", value: companyApps.filter((a) => a.status === "shortlisted").length, icon: "⭐", color: "text-amber-400" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 relative">
      <div className="orb w-64 h-64 bg-purple-600 -top-10 -right-20" />

      {/* Welcome */}
      <div className="glass rounded-2xl p-6 md:p-8 border border-white/5 animate-slide-up">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">
              <span className="gradient-text">{companyProfile.name}</span> Dashboard
            </h1>
            <p className="text-muted-foreground">{companyProfile.industry || "Industry Partner"}</p>
          </div>
          <Link 
            href="/industry/post" 
            className="inline-flex shrink-0 items-center justify-center rounded-lg h-9 px-4 text-sm font-medium gradient-bg text-white hover:opacity-90 transition-all cursor-pointer"
          >
            + Post New Opportunity
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up stagger-1">
        {stats.map((stat, i) => (
          <Card key={i} className="glass border-white/5 hover-glow transition-all">
            <CardContent className="p-5 text-center">
              <span className="text-2xl">{stat.icon}</span>
              <div className={`text-3xl font-bold mt-2 ${stat.color}`}>{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Active Jobs */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center justify-between">
              Active Opportunities
              <Link href="/industry/post">
                <Button variant="ghost" size="sm" className="text-xs text-primary">+ New</Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeJobs.length > 0 ? activeJobs.map((job) => (
              <div key={job.id} className="p-3 rounded-lg bg-secondary/20 border border-white/5 hover:bg-secondary/30 transition-colors">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-sm">{job.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {job.applicationsCount} applicants · {job.openings} openings
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-[10px] capitalize">{job.type}</Badge>
                    <Link href="/industry/applicants">
                      <Button variant="ghost" size="sm" className="text-xs text-primary h-7">
                        View →
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )) : (
              <div className="text-center py-6 text-muted-foreground">
                <p className="text-3xl mb-2">📋</p>
                <p className="text-sm">No active opportunities yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-3">
          <CardHeader>
            <CardTitle className="text-base flex items-center justify-between">
              Recent Applications
              <Link href="/industry/applicants">
                <Button variant="ghost" size="sm" className="text-xs text-primary">View All →</Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {companyApps.length > 0 ? companyApps.slice(0, 5).map((app) => {
              const statusColors: Record<string, string> = {
                applied: "text-blue-400 bg-blue-500/10",
                shortlisted: "text-amber-400 bg-amber-500/10",
                interview: "text-purple-400 bg-purple-500/10",
                selected: "text-emerald-400 bg-emerald-500/10",
                rejected: "text-red-400 bg-red-500/10",
              };
              return (
                <div key={app.id} className="p-3 rounded-lg bg-secondary/20 border border-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-sm">{app.studentName}</h4>
                      <p className="text-xs text-muted-foreground">{app.jobTitle}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`border-0 text-xs capitalize ${statusColors[app.status] || ""}`}>
                        {app.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{app.matchScore}%</span>
                    </div>
                  </div>
                </div>
              );
            }) : (
              <div className="text-center py-6 text-muted-foreground">
                <p className="text-3xl mb-2">👥</p>
                <p className="text-sm">No applications received yet</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass border-white/5 hover-glow md:col-span-2 animate-slide-up stagger-4">
          <CardHeader>
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Link href="/industry/post">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-1 border-white/10 hover:bg-primary/5">
                  <span className="text-xl">➕</span>
                  <span className="text-xs">Post Opportunity</span>
                </Button>
              </Link>
              <Link href="/industry/applicants">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-1 border-white/10 hover:bg-primary/5">
                  <span className="text-xl">👥</span>
                  <span className="text-xs">View Applicants</span>
                </Button>
              </Link>
              <Link href="/industry/profile">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-1 border-white/10 hover:bg-primary/5">
                  <span className="text-xl">🏢</span>
                  <span className="text-xs">Company Profile</span>
                </Button>
              </Link>
              <Link href="/settings">
                <Button variant="outline" className="w-full h-20 flex flex-col gap-1 border-white/10 hover:bg-primary/5">
                  <span className="text-xl">⚙️</span>
                  <span className="text-xs">Settings</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
