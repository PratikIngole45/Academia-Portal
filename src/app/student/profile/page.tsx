"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Code2, Users, Stethoscope, Target, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function SkillProfilePage() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in to view your skill profile.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
        </Card>
      </div>
    );
  }

  const skillEntries = Object.entries(studentProfile.skillScores).sort(
    ([, a], [, b]) => b - a
  );
  const strengths = skillEntries.filter(([, score]) => score >= 70);
  const moderate = skillEntries.filter(([, score]) => score >= 40 && score < 70);
  const gaps = skillEntries.filter(([, score]) => score < 40);
  const avgScore =
    skillEntries.length > 0
      ? Math.round(
          skillEntries.reduce((sum, [, s]) => sum + s, 0) / skillEntries.length
        )
      : 0;

  const technicalSkills = [
    "JavaScript",
    "TypeScript",
    "Python",
    "Java",
    "C++",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "SQL",
    "PostgreSQL",
    "Firebase",
    "AWS",
    "Docker",
    "Kubernetes",
    "Git",
    "REST APIs",
    "GraphQL",
    "HTML/CSS",
    "Tailwind CSS",
    "Flutter",
    "React Native",
    "Swift",
    "Machine Learning",
    "Data Science",
    "TensorFlow",
    "PyTorch",
    "Computer Vision",
    "NLP",
    "Deep Learning",
    "Data Analysis",
    "Figma",
    "UI/UX Design",
    "Adobe XD",
  ];
  const softSkills = [
    "Communication",
    "Leadership",
    "Problem Solving",
    "Teamwork",
    "Critical Thinking",
    "Time Management",
    "Adaptability",
  ];

  const techEntries = skillEntries.filter(([skill]) =>
    technicalSkills.includes(skill)
  );
  const softEntries = skillEntries.filter(([skill]) => softSkills.includes(skill));
  const domainEntries = skillEntries.filter(
    ([skill]) => !technicalSkills.includes(skill) && !softSkills.includes(skill)
  );

  if (skillEntries.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <Card className="bg-card border-border p-12 animate-fade-in">
          <Target className="size-8 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
          <h1 className="text-2xl font-medium mb-2">No skill profile yet</h1>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Complete the skill assessment to generate your profile with strengths and
            gap analysis.
          </p>
          <Link href="/student/assessment">
            <Button>
              Take skill assessment
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-border animate-slide-up">
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
            Skill profile
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {studentProfile.name} · {studentProfile.college || "Student"}
          </p>
        </div>
        <div className="flex gap-3">
          <Link href="/student/assessment">
            <Button variant="outline">Retake assessment</Button>
          </Link>
          <Link href="/opportunities">
            <Button>
              Find matching jobs
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </Link>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="text-xs text-muted-foreground">Overall score</div>
            <div className="text-3xl font-mono font-medium text-primary mt-2 tabular">
              {avgScore}%
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="text-xs text-muted-foreground">Strong skills</div>
            <div className="text-3xl font-mono font-medium mt-2 tabular">
              {strengths.length}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="text-xs text-muted-foreground">Moderate</div>
            <div className="text-3xl font-mono font-medium mt-2 tabular">
              {moderate.length}
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-5">
            <div className="text-xs text-muted-foreground">Skill gaps</div>
            <div className="text-3xl font-mono font-medium mt-2 tabular">
              {gaps.length}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* All Skills Overview */}
        <Card className="bg-card border-border md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-medium">All skills overview</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {skillEntries.map(([skill, score]) => (
              <div key={skill} className="flex items-center gap-4">
                <span className="text-sm w-40 truncate">{skill}</span>
                <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      score >= 70
                        ? "bg-primary"
                        : score >= 40
                        ? "bg-amber-500"
                        : "bg-destructive"
                    }`}
                    style={{ width: `${score}%` }}
                  />
                </div>
                <span className="text-xs font-mono tabular w-10 text-right text-muted-foreground">
                  {score}%
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Technical Skills */}
        {techEntries.length > 0 && (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Code2 className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Technical skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {techEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between gap-4">
                  <span className="text-sm truncate">{skill}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <Progress value={score} className="w-24 h-1.5" />
                    <span className="text-xs font-mono tabular w-10 text-right text-muted-foreground">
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
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Users className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Soft skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {softEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between gap-4">
                  <span className="text-sm truncate">{skill}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <Progress value={score} className="w-24 h-1.5" />
                    <span className="text-xs font-mono tabular w-10 text-right text-muted-foreground">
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
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-base font-medium flex items-center gap-2">
                <Stethoscope className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Domain skills (AYUSH)
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {domainEntries.map(([skill, score]) => (
                <div key={skill} className="flex items-center justify-between gap-4">
                  <span className="text-sm truncate">{skill}</span>
                  <div className="flex items-center gap-3 shrink-0">
                    <Progress value={score} className="w-24 h-1.5" />
                    <span className="text-xs font-mono tabular w-10 text-right text-muted-foreground">
                      {score}%
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Strengths & Gaps Summary */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium">
              Summary & recommendations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="text-xs font-medium text-muted-foreground mb-2">
                Strengths
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {strengths.map(([skill]) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-primary/15 text-primary border-primary/20 text-xs"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
            {gaps.length > 0 && (
              <div>
                <h4 className="text-xs font-medium text-muted-foreground mb-2">
                  Focus areas
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {gaps.map(([skill]) => (
                    <Badge key={skill} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
            <p className="text-xs text-muted-foreground leading-relaxed">
              Improve lower-scoring skills through the Skill Programs catalog to
              increase match percentages on target roles.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
