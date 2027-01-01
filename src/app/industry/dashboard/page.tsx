"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Users, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JOBS, APPLICATIONS } from "@/lib/data";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const statusStyles: Record<string, string> = {
  applied: "bg-secondary text-foreground border-border",
  shortlisted: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  interview: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  selected: "bg-primary/15 text-primary border-primary/20",
  rejected: "bg-destructive/15 text-destructive border-destructive/20",
};

export default function IndustryDashboard() {
  const { user, companyProfile } = useAuth();
  const router = useRouter();

  if (!user || !companyProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in as an industry partner.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
        </Card>
      </div>
    );
  }

  const companyJobs = JOBS.filter((j) => j.companyId === companyProfile.uid);
  const companyApps = APPLICATIONS.filter((a) => a.companyId === companyProfile.uid);
  const activeJobs = companyJobs.filter((j) => j.status === "active");

  const stats = [
    { label: "Total jobs", value: companyJobs.length },
    { label: "Active jobs", value: activeJobs.length },
    { label: "Applications", value: companyApps.length },
    {
      label: "Shortlisted",
      value: companyApps.filter((a) => a.status === "shortlisted").length,
    },
  ];

  const pipelineData = [
    { name: "Applied", count: companyApps.filter((a) => a.status === "applied").length },
    {
      name: "Shortlisted",
      count: companyApps.filter((a) => a.status === "shortlisted").length,
    },
    {
      name: "Interview",
      count: companyApps.filter((a) => a.status === "interview").length,
    },
    {
      name: "Selected",
      count: companyApps.filter((a) => a.status === "selected").length,
    },
    {
      name: "Rejected",
      count: companyApps.filter((a) => a.status === "rejected").length,
    },
  ];

  const roleBreakdown = companyJobs
    .map((job) => ({
      id: job.id,
      name: job.title,
      count: companyApps.filter((a) => a.jobId === job.id).length,
    }))
    .filter((d) => d.count > 0)
    .sort((a, b) => b.count - a.count);

  const maxRoleCount = Math.max(...roleBreakdown.map((r) => r.count), 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border animate-slide-up">
        <div>
          <p className="text-xs font-mono text-muted-foreground">Industry partner</p>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight mt-1">
            {companyProfile.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {companyProfile.industry || "Recruitment & collaboration overview"}
          </p>
        </div>
        <Link href="/industry/post">
          <Button>
            <Plus className="size-4" strokeWidth={1.5} />
            Post opportunity
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
        {stats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">{stat.label}</div>
              <div className="text-3xl font-mono font-medium mt-2 tabular">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pipeline Chart (2/3) + Role Breakdown List (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="bg-card border-border lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-medium">Application pipeline</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pipelineData}
                margin={{ top: 12, right: 16, left: -12, bottom: 4 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(237,237,237,0.08)"
                  vertical={false}
                />
                <XAxis
                  dataKey="name"
                  stroke="#a1a1a6"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#a1a1a6"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  allowDecimals={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(255, 255, 255, 0.04)" }}
                  contentStyle={{
                    backgroundColor: "#19191b",
                    border: "1px solid rgba(237,237,237,0.12)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="count" fill="#14b8a6" radius={[4, 4, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium">Applications by role</CardTitle>
          </CardHeader>
          <CardContent>
            {roleBreakdown.length > 0 ? (
              <div className="space-y-4">
                {roleBreakdown.map((role) => (
                  <div key={role.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm gap-2">
                      <span className="truncate text-foreground">{role.name}</span>
                      <span className="font-mono text-xs text-muted-foreground tabular shrink-0">
                        {role.count}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-secondary overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${(role.count / maxRoleCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground py-8 text-center">
                No role applications yet
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Active Opportunities & Recent Applications */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-medium">Active opportunities</CardTitle>
            <Link href="/industry/post">
              <Button variant="outline" size="sm">
                Post new
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-3">
            {activeJobs.length > 0 ? (
              activeJobs.slice(0, 3).map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg bg-secondary/40 border border-border gap-3"
                >
                  <div>
                    <h3 className="font-medium text-sm">{job.title}</h3>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <Badge variant="outline" className="text-xs capitalize">
                        {job.type}
                      </Badge>
                      <Badge variant="outline" className="text-xs capitalize">
                        {job.mode}
                      </Badge>
                      <span className="text-xs font-mono text-muted-foreground self-center ml-1 tabular">
                        {job.applicationsCount} applicants
                      </span>
                    </div>
                  </div>
                  <Link href="/industry/applicants">
                    <Button variant="secondary" size="sm">
                      Review
                    </Button>
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-6">
                No active opportunities
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base font-medium">Recent applications</CardTitle>
            <Link href="/industry/applicants">
              <Button variant="ghost" size="sm" className="text-primary">
                View all
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </Button>
            </Link>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {companyApps.length > 0 ? (
              companyApps.slice(0, 5).map((app) => (
                <div
                  key={app.id}
                  className="p-3 rounded-lg bg-secondary/40 border border-border flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-medium text-sm truncate">{app.studentName}</h4>
                    <p className="text-xs text-muted-foreground truncate">
                      {app.jobTitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <Badge
                      variant="secondary"
                      className={`border text-xs capitalize ${
                        statusStyles[app.status] || statusStyles.applied
                      }`}
                    >
                      {app.status}
                    </Badge>
                    <span className="text-xs font-mono text-muted-foreground tabular">
                      {app.matchScore}%
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="size-6 mx-auto mb-2" strokeWidth={1.5} />
                <p className="text-sm">No applications received yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Learning & Mentorship Programs */}
      <Card className="bg-card border-border">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-base font-medium">
            Learning & mentorship programs
          </CardTitle>
          <Button variant="outline" size="sm">
            <Plus className="size-3.5" strokeWidth={1.5} />
            Create program
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg bg-secondary/40 border border-border">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-sm">Cybersecurity Bootcamp</h3>
                <Badge className="bg-primary/15 text-primary border-primary/20 text-xs">
                  Active
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                4-week intensive training on network security and ethical hacking.
              </p>
              <div className="flex justify-between text-xs font-mono text-muted-foreground tabular">
                <span>124 enrolled</span>
                <span>12 days left</span>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-secondary/40 border border-border">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-sm">AyurTech AI Workshop</h3>
                <Badge variant="secondary" className="text-xs">
                  Draft
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                Integrating AI models with traditional Ayurvedic diagnostic methods.
              </p>
              <div className="flex justify-between text-xs font-mono text-muted-foreground tabular">
                <span>0 enrolled</span>
                <span>Starts next month</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
