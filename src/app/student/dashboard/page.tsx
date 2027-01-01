"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Target,
  Briefcase,
  FolderKanban,
  FileText,
  Check,
  Circle,
  MapPin,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { JOBS, APPLICATIONS } from "@/lib/data";
import { getRecommendedJobs } from "@/lib/matching";

export default function StudentDashboard() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in as a student to access the dashboard.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
        </Card>
      </div>
    );
  }

  const recommended = getRecommendedJobs(studentProfile, JOBS).slice(0, 3);
  const myApps = APPLICATIONS.filter((a) => a.studentId === studentProfile.uid);
  const profileCompletion = calculateProfileCompletion(studentProfile);

  const stats = [
    { label: "Applications", value: myApps.length },
    { label: "Shortlisted", value: myApps.filter((a) => a.status === "shortlisted").length },
    { label: "Interviews", value: myApps.filter((a) => a.status === "interview").length },
    { label: "Selected", value: myApps.filter((a) => a.status === "selected").length },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border animate-slide-up">
        <div>
          <p className="text-xs font-mono text-muted-foreground">Student overview</p>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight mt-1">
            {studentProfile.name}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {studentProfile.college || "Complete your profile to begin matching"}
          </p>
        </div>
        {!studentProfile.assessmentCompleted && (
          <Link href="/student/assessment">
            <Button>
              Take skill assessment
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </Link>
        )}
      </div>

      {/* Stats Grid (numbers only, tabular) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
        {stats.map((stat) => (
          <Card key={stat.label} className="bg-card border-border">
            <CardContent className="p-5">
              <div className="text-xs text-muted-foreground">{stat.label}</div>
              <div className="text-3xl font-mono font-medium mt-2 tabular text-foreground">
                {stat.value}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Profile, Skills & Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Completion */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Profile completion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-3xl font-mono font-medium tabular text-primary">
                {profileCompletion}%
              </span>
              <Badge variant="secondary" className="text-xs">
                {profileCompletion === 100 ? "Complete" : "In progress"}
              </Badge>
            </div>
            <Progress value={profileCompletion} className="h-1.5" />
            <div className="space-y-2 text-xs text-muted-foreground">
              {!studentProfile.college && (
                <p className="flex items-center gap-2">
                  <Circle className="size-3 shrink-0" strokeWidth={1.5} />
                  Add college details
                </p>
              )}
              {studentProfile.skills.length === 0 && (
                <p className="flex items-center gap-2">
                  <Circle className="size-3 shrink-0" strokeWidth={1.5} />
                  Complete skill assessment
                </p>
              )}
              {studentProfile.projects.length === 0 && (
                <p className="flex items-center gap-2">
                  <Circle className="size-3 shrink-0" strokeWidth={1.5} />
                  Add projects to portfolio
                </p>
              )}
            </div>
            <Link href="/student/portfolio" className="block pt-1">
              <Button variant="outline" size="sm" className="w-full">
                Edit portfolio
              </Button>
            </Link>
          </CardContent>
        </Card>

        {/* Skill Overview */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium flex items-center justify-between">
              <span>Skills</span>
              <Link href="/student/profile">
                <Button variant="ghost" size="xs" className="text-primary">
                  View all
                  <ArrowRight className="size-3" strokeWidth={1.5} />
                </Button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {studentProfile.skills.slice(0, 8).map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs gap-1.5">
                    <span>{skill}</span>
                    {studentProfile.skillScores[skill] && (
                      <span className="font-mono text-primary tabular">
                        {studentProfile.skillScores[skill]}%
                      </span>
                    )}
                  </Badge>
                ))}
                {studentProfile.skills.length > 8 && (
                  <Badge variant="outline" className="text-xs font-mono tabular">
                    +{studentProfile.skills.length - 8}
                  </Badge>
                )}
              </div>
            ) : (
              <div className="text-center py-6 space-y-3">
                <Target className="size-6 text-muted-foreground mx-auto" strokeWidth={1.5} />
                <p className="text-sm text-muted-foreground">
                  Take the skill assessment to build your profile
                </p>
                <Link href="/student/assessment" className="inline-block">
                  <Button size="sm">Start assessment</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="bg-card border-border">
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-medium">Quick links</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link href="/student/assessment" className="block">
              <Button variant="outline" className="w-full justify-start">
                <Target className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Skill assessment
              </Button>
            </Link>
            <Link href="/opportunities" className="block">
              <Button variant="outline" className="w-full justify-start">
                <Briefcase className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Browse opportunities
              </Button>
            </Link>
            <Link href="/student/portfolio" className="block">
              <Button variant="outline" className="w-full justify-start">
                <FolderKanban className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Edit portfolio
              </Button>
            </Link>
            <Link href="/student/applications" className="block">
              <Button variant="outline" className="w-full justify-start">
                <FileText className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Track applications
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recommended Jobs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-medium">Recommended opportunities</h2>
          <Link href="/opportunities">
            <Button variant="ghost" size="sm" className="text-primary">
              View all
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {recommended.map(({ job, matchScore, matchedSkills }) => (
            <Link key={job.id} href={`/opportunities/${job.id}`} className="block h-full">
              <Card className="bg-card border-border hover:border-foreground/20 transition-colors cursor-pointer h-full">
                <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-medium text-sm">
                        {job.companyName.charAt(0)}
                      </div>
                      <span className="text-xs font-mono font-medium text-primary tabular">
                        {matchScore}% match
                      </span>
                    </div>
                    <div>
                      <h3 className="font-medium text-sm">{job.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {job.companyName}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {matchedSkills.slice(0, 3).map((s) => (
                        <Badge
                          key={s}
                          variant="secondary"
                          className="text-xs bg-primary/15 text-primary border-primary/20"
                        >
                          <Check className="size-3" strokeWidth={2} />
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3" strokeWidth={1.5} />
                      {job.location}
                    </span>
                    <Badge variant="secondary" className="text-xs capitalize">
                      {job.type}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function calculateProfileCompletion(profile: {
  name: string;
  college: string;
  skills: string[];
  projects: { id: string }[];
  bio: string;
  assessmentCompleted: boolean;
}): number {
  let score = 0;
  if (profile.name) score += 15;
  if (profile.college) score += 15;
  if (profile.bio) score += 10;
  if (profile.skills.length > 0) score += 20;
  if (profile.assessmentCompleted) score += 20;
  if (profile.projects.length > 0) score += 20;
  return score;
}
