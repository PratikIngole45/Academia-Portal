"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export default function SkillProfilePage() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in to view your profile.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  const skillEntries = Object.entries(studentProfile.skillScores).sort(([, a], [, b]) => b - a);
  const strengths = skillEntries.filter(([, score]) => score >= 70);
  const moderate = skillEntries.filter(([, score]) => score >= 40 && score < 70);
  const gaps = skillEntries.filter(([, score]) => score < 40);
  const avgScore = skillEntries.length > 0
    ? Math.round(skillEntries.reduce((sum, [, s]) => sum + s, 0) / skillEntries.length)
    : 0;

  // Group skills by category
  const technicalSkills = ["JavaScript", "TypeScript", "Python", "Java", "C++", "React", "Next.js", "Node.js", "Express.js", "MongoDB", "SQL", "PostgreSQL", "Firebase", "AWS", "Docker", "Kubernetes", "Git", "REST APIs", "GraphQL", "HTML/CSS", "Tailwind CSS", "Flutter", "React Native", "Swift", "Machine Learning", "Data Science", "TensorFlow", "PyTorch", "Computer Vision", "NLP", "Deep Learning", "Data Analysis", "Figma", "UI/UX Design", "Adobe XD"];
  const softSkills = ["Communication", "Leadership", "Problem Solving", "Teamwork", "Critical Thinking", "Time Management", "Adaptability"];

  const techEntries = skillEntries.filter(([skill]) => technicalSkills.includes(skill));
  const softEntries = skillEntries.filter(([skill]) => softSkills.includes(skill));
  const domainEntries = skillEntries.filter(([skill]) => !technicalSkills.includes(skill) && !softSkills.includes(skill));

  if (skillEntries.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <div className="glass rounded-2xl p-12 border-white/5 animate-scale-in">
          <span className="text-6xl mb-6 block">🎯</span>
          <h1 className="text-3xl font-bold mb-3">No Skill Profile Yet</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Complete the skill assessment to generate your comprehensive skill profile with strengths and gap analysis.
          </p>
          <Link href="/student/assessment">
            <Button className="gradient-bg text-white text-lg px-8 py-6">
              Take Skill Assessment →
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-purple-600 -top-10 -right-20" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-slide-up">
        <div>
          <h1 className="text-3xl font-bold">
            <span className="gradient-text">Skill Profile</span>
          </h1>
          <p className="text-muted-foreground mt-1">{studentProfile.name} — {studentProfile.college || "Student"}</p>
        </div>
        <div className="flex gap-3">
          <Link href="/student/assessment">
            <Button variant="outline" className="border-white/10">
              Retake Assessment
            </Button>
          </Link>
          <Link href="/opportunities">
            <Button className="gradient-bg text-white">
              Find Matching Jobs →
            </Button>
          </Link>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-slide-up stagger-1">
        <Card className="glass border-white/5 hover-glow">
          <CardContent className="p-5 text-center">
            <div className="text-3xl font-bold gradient-text">{avgScore}%</div>
            <div className="text-xs text-muted-foreground mt-1">Overall Score</div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5 hover-glow">
          <CardContent className="p-5 text-center">
            <div className="text-3xl font-bold text-emerald-400">{strengths.length}</div>
            <div className="text-xs text-muted-foreground mt-1">Strong Skills</div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5 hover-glow">
          <CardContent className="p-5 text-center">
            <div className="text-3xl font-bold text-amber-400">{moderate.length}</div>
            <div className="text-xs text-muted-foreground mt-1">Moderate</div>
          </CardContent>
        </Card>
        <Card className="glass border-white/5 hover-glow">
          <CardContent className="p-5 text-center">
            <div className="text-3xl font-bold text-red-400">{gaps.length}</div>
            <div className="text-xs text-muted-foreground mt-1">Skill Gaps</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* All Skills Bar Chart */}
        <Card className="glass border-white/5 hover-glow md:col-span-2 animate-slide-up stagger-2">
          <CardHeader>
            <CardTitle className="text-base">All Skills Overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {skillEntries.map(([skill, score]) => (
              <div key={skill} className="flex items-center gap-3">
                <span className="text-sm w-36 truncate">{skill}</span>
                <div className="flex-1 h-6 bg-secondary/30 rounded-full overflow-hidden relative">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${
                      score >= 70
                        ? "bg-gradient-to-r from-emerald-500 to-emerald-400"
                        : score >= 40
                        ? "bg-gradient-to-r from-amber-500 to-amber-400"
                        : "bg-gradient-to-r from-red-500 to-red-400"
                    }`}
                    style={{ width: `${score}%` }}
                  />
                  <span className="absolute inset-0 flex items-center justify-end pr-2 text-xs font-medium">
                    {score}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Technical Skills */}
        {techEntries.length > 0 && (
          <Card className="glass border-white/5 hover-glow animate-slide-up stagger-3">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <span className="text-lg">💻</span> Technical Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {techEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={score} className="w-24 h-2" />
                    <span className={`text-xs font-medium w-10 text-right ${score >= 70 ? "text-emerald-400" : score >= 40 ? "text-amber-400" : "text-red-400"}`}>
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Soft Skills */}
        {softEntries.length > 0 && (
          <Card className="glass border-white/5 hover-glow animate-slide-up stagger-4">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <span className="text-lg">🧠</span> Soft Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {softEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={score} className="w-24 h-2" />
                    <span className={`text-xs font-medium w-10 text-right ${score >= 70 ? "text-emerald-400" : score >= 40 ? "text-amber-400" : "text-red-400"}`}>
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Domain Skills */}
        {domainEntries.length > 0 && (
          <Card className="glass border-white/5 hover-glow animate-slide-up stagger-5">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <span className="text-lg">🌿</span> Domain Skills (AYUSH)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {domainEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">{skill}</Badge>
                  <div className="flex items-center gap-2">
                    <Progress value={score} className="w-24 h-2" />
                    <span className={`text-xs font-medium w-10 text-right ${score >= 70 ? "text-emerald-400" : score >= 40 ? "text-amber-400" : "text-red-400"}`}>
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Strengths & Gaps Summary */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-5">
          <CardHeader>
            <CardTitle className="text-base">Summary & Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-sm font-medium text-emerald-400 mb-2">💪 Your Strengths</h4>
              <div className="flex flex-wrap gap-1">
                {strengths.map(([skill]) => (
                  <Badge key={skill} variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/10 text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            {gaps.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-amber-400 mb-2">📈 Focus Areas</h4>
                <div className="flex flex-wrap gap-1">
                  {gaps.map(([skill]) => (
                    <Badge key={skill} variant="secondary" className="bg-amber-500/10 text-amber-400 border-amber-500/10 text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              Based on your profile, we recommend focusing on improving your weaker skills to unlock more job opportunities.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
