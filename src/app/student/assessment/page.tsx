"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Target, Check, CheckCircle2, ArrowRight, ArrowLeft } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { SKILL_QUESTIONNAIRE } from "@/lib/data";
import { processAssessment } from "@/lib/matching";

export default function SkillAssessmentPage() {
  const { user, studentProfile, updateStudentProfile } = useAuth();
  const router = useRouter();
  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [completed, setCompleted] = useState(false);

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in to take the assessment.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
        </Card>
      </div>
    );
  }

  const questions = SKILL_QUESTIONNAIRE;
  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const handleAnswer = (answer: string) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: answer }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      const result = processAssessment(answers, questions);
      const allSkills = [
        ...new Set([...studentProfile.skills, ...Object.keys(result.skillScores)]),
      ];
      const mergedScores = { ...studentProfile.skillScores, ...result.skillScores };

      updateStudentProfile({
        skills: allSkills,
        skillScores: mergedScores,
        assessmentCompleted: true,
      });
      setCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prev) => prev - 1);
  };

  // ============ PRE-START SCREEN ============
  if (!started) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Card className="bg-card border-border animate-slide-up">
          <CardHeader className="border-b border-border pb-6">
            <div className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center text-primary mb-3">
              <Target className="size-5" strokeWidth={1.5} />
            </div>
            <CardTitle className="text-2xl font-medium tracking-tight">
              Skill assessment
            </CardTitle>
            <CardDescription>
              Evaluate your technical, domain, and soft skills to generate a verified
              profile
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-secondary border border-border">
                <div className="text-2xl font-mono font-medium tabular">
                  {questions.length}
                </div>
                <div className="text-xs text-muted-foreground mt-1">Questions</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary border border-border">
                <div className="text-2xl font-mono font-medium tabular">15</div>
                <div className="text-xs text-muted-foreground mt-1">Minutes</div>
              </div>
              <div className="p-4 rounded-lg bg-secondary border border-border">
                <div className="text-2xl font-mono font-medium tabular">3</div>
                <div className="text-xs text-muted-foreground mt-1">Categories</div>
              </div>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-sm font-medium">Covered areas</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Technical skills</Badge>
                <Badge variant="secondary">Domain knowledge (AYUSH)</Badge>
                <Badge variant="secondary">Soft skills</Badge>
              </div>
            </div>

            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Check className="size-4 text-primary shrink-0" strokeWidth={1.75} />
                <span>Multiple choice questions for core concepts</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-primary shrink-0" strokeWidth={1.75} />
                <span>Self-assessment ratings for practical experience</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="size-4 text-primary shrink-0" strokeWidth={1.75} />
                <span>Instant skill profile and opportunity matching</span>
              </li>
            </ul>

            <Button onClick={() => setStarted(true)} size="lg" className="w-full">
              Start assessment
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ============ COMPLETED SCREEN ============
  if (completed) {
    const result = processAssessment(answers, questions);
    const overall = Math.round(
      Object.values(result.skillScores).reduce((a, b) => a + b, 0) /
        Math.max(Object.values(result.skillScores).length, 1)
    );
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <Card className="bg-card border-border animate-slide-up">
          <CardHeader className="border-b border-border pb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center text-primary mb-3">
              <CheckCircle2 className="size-5" strokeWidth={1.5} />
            </div>
            <CardTitle className="text-2xl font-medium tracking-tight">
              Assessment complete
            </CardTitle>
            <CardDescription>Your skill profile has been updated</CardDescription>
          </CardHeader>
          <CardContent className="p-6 sm:p-8 space-y-6">
            <div className="p-6 rounded-lg bg-secondary border border-border flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground">Overall score</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Averaged across all evaluated skills
                </p>
              </div>
              <div className="text-4xl font-mono font-medium text-primary tabular">
                {overall}%
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border space-y-2.5">
                <h3 className="text-xs font-medium text-foreground">Strengths</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.strengths.length > 0 ? (
                    result.strengths.map((s) => (
                      <Badge
                        key={s}
                        variant="secondary"
                        className="bg-primary/15 text-primary border-primary/20"
                      >
                        {s}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      Complete more questions to identify strengths
                    </p>
                  )}
                </div>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border space-y-2.5">
                <h3 className="text-xs font-medium text-foreground">Areas to improve</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.gaps.length > 0 ? (
                    result.gaps.map((s) => (
                      <Badge key={s} variant="secondary">
                        {s}
                      </Badge>
                    ))
                  ) : (
                    <p className="text-xs text-muted-foreground">
                      No major gaps identified
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-medium">Detailed scores</h3>
              {Object.entries(result.skillScores).map(([skill, score]) => (
                <div key={skill} className="flex items-center gap-3">
                  <span className="text-sm w-32 truncate">{skill}</span>
                  <div className="flex-1">
                    <Progress value={score} className="h-1.5" />
                  </div>
                  <span className="text-xs font-mono tabular w-12 text-right text-muted-foreground">
                    {score}%
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button onClick={() => router.push("/student/profile")} className="flex-1">
                View skill profile
                <ArrowRight className="size-4" strokeWidth={1.5} />
              </Button>
              <Button
                onClick={() => router.push("/opportunities")}
                variant="outline"
                className="flex-1"
              >
                Browse opportunities
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ============ QUESTION SCREEN ============
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs capitalize">
            {currentQ.category.replace("-", " ")}
          </Badge>
          <span className="text-xs font-mono text-muted-foreground tabular">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-1.5" />
      </div>

      <Card className="bg-card border-border animate-fade-in" key={currentQ.id}>
        <CardHeader>
          <div className="mb-1">
            <Badge variant="outline" className="text-xs">
              {currentQ.skill}
            </Badge>
          </div>
          <CardTitle className="text-lg sm:text-xl font-medium leading-relaxed">
            {currentQ.question}
          </CardTitle>
          {currentQ.type === "rating" && (
            <CardDescription>1 = Beginner, 5 = Expert</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.type === "multiple-choice" && currentQ.options ? (
            currentQ.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-4 rounded-lg border transition-colors ${
                  answers[currentQ.id] === option
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border bg-secondary/40 hover:border-foreground/20 text-muted-foreground hover:text-foreground"
                }`}
              >
                <span className="text-sm">{option}</span>
              </button>
            ))
          ) : (
            <div className="flex gap-3 justify-center py-4">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => handleAnswer(String(rating))}
                  className={`w-12 h-12 rounded-lg border text-base font-mono font-medium tabular transition-colors ${
                    answers[currentQ.id] === String(rating)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-secondary/40 hover:border-foreground/20 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentIndex === 0}
            >
              <ArrowLeft className="size-4" strokeWidth={1.5} />
              Previous
            </Button>
            <Button onClick={handleNext} disabled={!answers[currentQ.id]}>
              {currentIndex === questions.length - 1 ? "Complete" : "Next"}
              {currentIndex === questions.length - 1 ? (
                <Check className="size-4" strokeWidth={1.5} />
              ) : (
                <ArrowRight className="size-4" strokeWidth={1.5} />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
