"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { JOBS, APPLICATIONS } from "@/lib/data";
import { getRecommendedJobs, getMatchLabel } from "@/lib/matching";

export default function StudentDashboard() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in as a student to access the dashboard.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  const recommended = getRecommendedJobs(studentProfile, JOBS).slice(0, 3);
  const myApps = APPLICATIONS.filter((a) => a.studentId === studentProfile.uid);
  const profileCompletion = calculateProfileCompletion(studentProfile);

  const stats = [
    { label: "Applications", value: myApps.length, icon: "📄", color: "text-blue-400" },
    { label: "Shortlisted", value: myApps.filter((a) => a.status === "shortlisted").length, icon: "⭐", color: "text-amber-400" },
    { label: "Interviews", value: myApps.filter((a) => a.status === "interview").length, icon: "🎙️", color: "text-purple-400" },
    { label: "Selected", value: myApps.filter((a) => a.status === "selected").length, icon: "🎉", color: "text-emerald-400" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 relative">
      <div className="orb w-64 h-64 bg-indigo-600 -top-10 -right-20" />

      {/* Welcome Banner */}
      <div className="glass rounded-2xl p-6 md:p-8 border border-white/5 animate-slide-up">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold mb-1">
              Welcome back, <span className="gradient-text">{studentProfile.name.split(" ")[0]}</span>! 👋
            </h1>
            <p className="text-muted-foreground">
              {studentProfile.college || "Complete your profile to get started"}
            </p>
          </div>
          {!studentProfile.assessmentCompleted && (
            <Link href="/student/assessment">
              <Button className="gradient-bg text-white hover:opacity-90 animate-glow">
                Take Skill Assessment →
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Stats Grid */}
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

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Completion */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Profile Completion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-bold gradient-text">{profileCompletion}%</span>
              <Badge variant={profileCompletion === 100 ? "default" : "secondary"} className={profileCompletion === 100 ? "bg-emerald-500/10 text-emerald-400" : ""}>
                {profileCompletion === 100 ? "Complete" : "In Progress"}
              </Badge>
            </div>
            <Progress value={profileCompletion} className="h-2" />
            <div className="space-y-2 text-sm">
              {!studentProfile.college && (
                <p className="text-muted-foreground flex items-center gap-2">
                  <span className="text-amber-400">○</span> Add college details
                </p>
              )}
              {studentProfile.skills.length === 0 && (
                <p className="text-muted-foreground flex items-center gap-2">
                  <span className="text-amber-400">○</span> Complete skill assessment
                </p>
              )}
              {studentProfile.projects.length === 0 && (
                <p className="text-muted-foreground flex items-center gap-2">
                  <span className="text-amber-400">○</span> Add projects to portfolio
                </p>
              )}
            </div>
            <Link href="/student/portfolio">
              <Button variant="outline" size="sm" className="w-full border-white/10 mt-2">
                Edit Profile
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Skill Overview */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center justify-between">
              Skills
              <Link href="/student/profile">
                <Button variant="ghost" size="sm" className="text-xs text-primary">
                  View All →
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {studentProfile.skills.slice(0, 8).map((skill) => (
                  <Badge key={skill} variant="secondary" className="bg-primary/5 border border-primary/10 text-xs">
                    {skill}
                    {studentProfile.skillScores[skill] && (
                      <span className="ml-1 text-primary">{studentProfile.skillScores[skill]}%</span>
                    )}
                  </Badge>
                ))}
                {studentProfile.skills.length > 8 && (
                  <Badge variant="secondary" className="text-xs">
                    +{studentProfile.skills.length - 8} more
                  </Badge>
                )}
              </div>
            ) : (
              <div className="text-center py-6 text-muted-foreground">
                <p className="text-3xl mb-2">🎯</p>
                <p className="text-sm">Take the skill assessment to build your profile</p>
                <Link href="/student/assessment" className="mt-3 inline-block">
                  <Button size="sm" className="gradient-bg text-white text-xs">
                    Start Assessment
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/student/assessment" className="block">
              <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-primary/5 text-sm">
                🎯 Take Skill Assessment
              </Button>
            </Link>
            <Link href="/opportunities" className="block">
              <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-primary/5 text-sm">
                💼 Browse Opportunities
              </Button>
            </Link>
            <Link href="/student/portfolio" className="block">
              <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-primary/5 text-sm">
                📊 Edit Portfolio
              </Button>
            </Link>
            <Link href="/student/applications" className="block">
              <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-primary/5 text-sm">
                📄 Track Applications
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Jobs */}
      <div className="animate-slide-up stagger-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recommended For You</h2>
          <Link href="/opportunities">
            <Button variant="ghost" size="sm" className="text-primary text-sm">
              View All →
            </Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {recommended.map(({ job, matchScore, matchedSkills }) => {
            const match = getMatchLabel(matchScore);
            return (
              <Link key={job.id} href={`/opportunities/${job.id}`}>
                <Card className="glass border-white/5 hover-glow transition-all cursor-pointer h-full">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center text-white font-bold text-sm">
                        {job.companyName.charAt(0)}
                      </div>
                      <Badge className={`${match.bgColor} ${match.color} border-0 text-xs`}>
                        {matchScore}% Match
                      </Badge>
                    </div>
                    <h3 className="font-semibold text-sm mb-1">{job.title}</h3>
                    <p className="text-xs text-muted-foreground mb-3">{job.companyName}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {matchedSkills.slice(0, 3).map((s) => (
                        <Badge key={s} variant="secondary" className="text-[10px] bg-emerald-500/5 text-emerald-400 border-emerald-500/10">
                          ✓ {s}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{job.location}</span>
                      <Badge variant="secondary" className="text-[10px]">{job.type}</Badge>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function calculateProfileCompletion(profile: { name: string; college: string; skills: string[]; projects: { id: string }[]; bio: string; assessmentCompleted: boolean }): number {
  let score = 0;
  if (profile.name) score += 15;
  if (profile.college) score += 15;
  if (profile.bio) score += 10;
  if (profile.skills.length > 0) score += 20;
  if (profile.assessmentCompleted) score += 20;
  if (profile.projects.length > 0) score += 20;
  return score;
}
