"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { JOBS, APPLICATIONS } from "@/lib/data";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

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

  // Prepare chart data
  const pipelineData = [
    { name: "Applied", count: companyApps.filter(a => a.status === "applied").length },
    { name: "Shortlisted", count: companyApps.filter(a => a.status === "shortlisted").length },
    { name: "Interview", count: companyApps.filter(a => a.status === "interview").length },
    { name: "Selected", count: companyApps.filter(a => a.status === "selected").length },
    { name: "Rejected", count: companyApps.filter(a => a.status === "rejected").length },
  ];

  const pieData = companyJobs.map(job => ({
    name: job.title,
    value: companyApps.filter(a => a.jobId === job.id).length
  })).filter(d => d.value > 0);

  const COLORS = ['#8b5cf6', '#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-slide-up stagger-2 mt-8">
        <Card className="glass border-white/5">
          <CardHeader>
            <CardTitle>Application Pipeline</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" vertical={false} />
                <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255, 255, 255, 0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
                <Bar dataKey="count" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="glass border-white/5">
          <CardHeader>
            <CardTitle>Applications by Job</CardTitle>
          </CardHeader>
          <CardContent className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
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
        {/* Active Opportunities */}
        <Card className="glass border-white/5 md:col-span-2 hover-glow animate-slide-up stagger-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Active Opportunities</CardTitle>
            <Link href="/industry/post">
              <Button variant="outline" size="sm" className="border-white/10">Manage All</Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeJobs.length > 0 ? activeJobs.slice(0, 3).map((job) => (
                <div key={job.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors gap-4">
                  <div>
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                      <Badge variant="outline" className="border-white/10">{job.type}</Badge>
                      <Badge variant="outline" className="border-white/10">{job.mode}</Badge>
                      <Badge variant="outline" className="border-white/10 text-muted-foreground">{job.applicationsCount} Applicants</Badge>
                    </div>
                  </div>
                  <Link href="/industry/applicants">
                    <Button variant="secondary" className="w-full md:w-auto">View Applicants</Button>
                  </Link>
                </div>
              )) : (
                <p className="text-muted-foreground text-center py-4">No active opportunities.</p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Learning & Mentorship Programs (Mock) */}
        <Card className="glass border-white/5 md:col-span-2 hover-glow animate-slide-up stagger-3">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Learning & Mentorship Programs</CardTitle>
            <Button variant="outline" size="sm" className="border-white/10">+ Create Program</Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-purple-100">Cybersecurity Bootcamp</h3>
                  <Badge className="bg-purple-500/20 text-purple-300">Active</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">4-week intensive training on network security and ethical hacking.</p>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Enrolled: 124 Students</span>
                  <span>Ends in 12 days</span>
                </div>
              </div>
              
              <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-lg text-emerald-100">AyurTech AI Workshop</h3>
                  <Badge className="bg-emerald-500/20 text-emerald-300">Draft</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-4">Integrating AI models with traditional Ayurvedic diagnostic methods.</p>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Enrolled: 0 Students</span>
                  <span>Starts next month</span>
                </div>
              </div>
            </div>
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
