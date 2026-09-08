"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in to take the assessment.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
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
      // Complete the assessment
      const result = processAssessment(answers, questions);
      const allSkills = [...new Set([...studentProfile.skills, ...Object.keys(result.skillScores)])];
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
      <div className="max-w-3xl mx-auto px-4 py-12 relative">
        <div className="orb w-72 h-72 bg-indigo-600 -top-10 -right-20" />

        <Card className="glass border-white/10 animate-scale-in overflow-hidden">
          <div className="gradient-bg p-8 text-center text-white">
            <span className="text-5xl mb-4 block">🎯</span>
            <h1 className="text-3xl font-bold mb-2">Skill Assessment</h1>
            <p className="opacity-80">Discover your strengths and identify skill gaps</p>
          </div>
          <CardContent className="p-8 space-y-6">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-4 rounded-xl bg-secondary/30">
                <div className="text-2xl font-bold gradient-text">{questions.length}</div>
                <div className="text-xs text-muted-foreground mt-1">Questions</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30">
                <div className="text-2xl font-bold gradient-text">15</div>
                <div className="text-xs text-muted-foreground mt-1">Minutes</div>
              </div>
              <div className="p-4 rounded-xl bg-secondary/30">
                <div className="text-2xl font-bold gradient-text">3</div>
                <div className="text-xs text-muted-foreground mt-1">Categories</div>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold">What&apos;s covered:</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/10">
                  Technical Skills
                </Badge>
                <Badge variant="secondary" className="bg-purple-500/10 text-purple-400 border-purple-500/10">
                  Domain Knowledge (AYUSH)
                </Badge>
                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/10">
                  Soft Skills
                </Badge>
              </div>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground">
              <p>✓ Multiple choice questions to test your knowledge</p>
              <p>✓ Self-assessment ratings for practical skills</p>
              <p>✓ Instant skill profile generation after completion</p>
              <p>✓ Personalized job recommendations based on results</p>
            </div>

            <Button
              onClick={() => setStarted(true)}
              className="w-full gradient-bg text-white text-lg py-6 hover:opacity-90 transition-opacity"
            >
              Start Assessment →
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ============ COMPLETED SCREEN ============
  if (completed) {
    const result = processAssessment(answers, questions);
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 relative">
        <div className="orb w-72 h-72 bg-emerald-600 -top-10 -right-20" />

        <Card className="glass border-white/10 animate-scale-in overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-center text-white">
            <span className="text-5xl mb-4 block">🎉</span>
            <h1 className="text-3xl font-bold mb-2">Assessment Complete!</h1>
            <p className="opacity-80">Your skill profile has been updated</p>
          </div>
          <CardContent className="p-8 space-y-6">
            {/* Overall Score */}
            <div className="text-center p-6 rounded-xl bg-secondary/30">
              <div className="text-5xl font-bold gradient-text mb-2">
                {Math.round(Object.values(result.skillScores).reduce((a, b) => a + b, 0) / Math.max(Object.values(result.skillScores).length, 1))}%
              </div>
              <div className="text-sm text-muted-foreground">Overall Score</div>
            </div>

            {/* Strengths & Gaps */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                <h3 className="font-semibold text-emerald-400 text-sm mb-2">💪 Strengths</h3>
                <div className="flex flex-wrap gap-1">
                  {result.strengths.length > 0 ? result.strengths.map((s) => (
                    <Badge key={s} variant="secondary" className="text-[11px] bg-emerald-500/10 text-emerald-400">
                      {s}
                    </Badge>
                  )) : <p className="text-xs text-muted-foreground">Complete more questions to identify strengths</p>}
                </div>
              </div>
              <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10">
                <h3 className="font-semibold text-amber-400 text-sm mb-2">📈 Areas to Improve</h3>
                <div className="flex flex-wrap gap-1">
                  {result.gaps.length > 0 ? result.gaps.map((s) => (
                    <Badge key={s} variant="secondary" className="text-[11px] bg-amber-500/10 text-amber-400">
                      {s}
                    </Badge>
                  )) : <p className="text-xs text-muted-foreground">Great job! No major gaps identified</p>}
                </div>
              </div>
            </div>

            {/* Skill Scores */}
            <div className="space-y-3">
              <h3 className="font-semibold text-sm">Detailed Scores</h3>
              {Object.entries(result.skillScores).map(([skill, score]) => (
                <div key={skill} className="flex items-center gap-3">
                  <span className="text-sm w-28 truncate">{skill}</span>
                  <div className="flex-1">
                    <Progress value={score} className="h-2" />
                  </div>
                  <span className={`text-sm font-medium w-12 text-right ${score >= 60 ? "text-emerald-400" : "text-amber-400"}`}>
                    {score}%
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => router.push("/student/profile")} className="flex-1 gradient-bg text-white">
                View Full Profile →
              </Button>
              <Button onClick={() => router.push("/opportunities")} variant="outline" className="flex-1 border-white/10">
                Browse Jobs →
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // ============ QUESTION SCREEN ============
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 relative">
      <div className="orb w-64 h-64 bg-indigo-600 -top-10 -right-20" />

      {/* Progress Header */}
      <div className="mb-6 animate-fade-in">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="secondary" className="text-xs capitalize bg-primary/5 border-primary/10">
            {currentQ.category.replace("-", " ")}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Card */}
      <Card className="glass border-white/10 animate-slide-up" key={currentQ.id}>
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary" className="text-xs bg-secondary/50">
              {currentQ.skill}
            </Badge>
          </div>
          <CardTitle className="text-xl leading-relaxed">{currentQ.question}</CardTitle>
          {currentQ.type === "rating" && (
            <CardDescription>1 = Beginner, 5 = Expert</CardDescription>
          )}
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.type === "multiple-choice" && currentQ.options ? (
            currentQ.options.map((option) => (
              <button
                key={option}
                onClick={() => handleAnswer(option)}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                  answers[currentQ.id] === option
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-white/5 bg-secondary/20 hover:border-white/20 hover:bg-secondary/40 text-muted-foreground"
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
                  onClick={() => handleAnswer(String(rating))}
                  className={`w-14 h-14 rounded-xl border-2 text-lg font-bold transition-all duration-200 ${
                    answers[currentQ.id] === String(rating)
                      ? "border-primary gradient-bg text-white scale-110"
                      : "border-white/10 bg-secondary/20 hover:border-white/20 text-muted-foreground hover:scale-105"
                  }`}
                >
                  {rating}
                </button>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between pt-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="border-white/10"
            >
              ← Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={!answers[currentQ.id]}
              className="gradient-bg text-white hover:opacity-90"
            >
              {currentIndex === questions.length - 1 ? "Complete ✓" : "Next →"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
