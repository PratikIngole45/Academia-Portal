"use client";

import React, { useState, use } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { JOBS, APPLICATIONS } from "@/lib/data";
import { calculateMatchScore, getMatchLabel } from "@/lib/matching";

export default function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, studentProfile, updateStudentProfile } = useAuth();
  const router = useRouter();
  const [applied, setApplied] = useState(false);

  const job = JOBS.find((j) => j.id === id);

  if (!job) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <span className="text-5xl mb-4 block">❌</span>
          <p className="text-muted-foreground mb-4">Opportunity not found.</p>
          <Button onClick={() => router.push("/opportunities")} className="gradient-bg text-white">
            Browse Opportunities
          </Button>
        </Card>
      </div>
    );
  }

  const matchData = studentProfile
    ? calculateMatchScore(studentProfile.skills, job.requiredSkills, job.preferredSkills)
    : null;
  const matchLabel = matchData ? getMatchLabel(matchData.score) : null;
  const alreadyApplied = studentProfile?.appliedJobs.includes(job.id) || applied;

  const handleApply = () => {
    if (!user) {
      router.push("/login");
      return;
    }
    if (studentProfile) {
      // Add to student profile
      updateStudentProfile({
        appliedJobs: [...studentProfile.appliedJobs, job.id],
      });
      
      // Push to global APPLICATIONS array for the demo
      if (!APPLICATIONS.some(a => a.studentId === studentProfile.uid && a.jobId === job.id)) {
        APPLICATIONS.push({
          id: `app-${Date.now()}`,
          studentId: studentProfile.uid,
          studentName: studentProfile.name,
          studentEmail: studentProfile.email,
          studentCollege: studentProfile.college || "Unknown College",
          jobId: job.id,
          jobTitle: job.title,
          companyId: job.companyId,
          companyName: job.companyName,
          status: "applied",
          matchScore: matchData ? matchData.score : 0,
          appliedAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        });
        
        // Also update job application count
        job.applicationsCount += 1;
      }
    }
    setApplied(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-purple-600 -top-10 right-0" />

      {/* Back Button */}
      <Button variant="ghost" onClick={() => router.back()} className="text-muted-foreground -ml-2">
        ← Back to Opportunities
      </Button>

      {/* Job Header */}
      <Card className="glass border-white/10 animate-slide-up overflow-hidden">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-lg shrink-0">
                {job.companyName.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold">{job.title}</h1>
                <p className="text-lg text-muted-foreground mt-1">{job.companyName}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary" className="capitalize">{job.type}</Badge>
                  <Badge variant="secondary" className="capitalize">{job.mode}</Badge>
                  <Badge variant="secondary">📍 {job.location}</Badge>
                </div>
              </div>
            </div>

            {/* Match Score */}
            {matchData && matchLabel && (
              <div className={`p-4 rounded-xl text-center min-w-[120px] ${matchLabel.bgColor}`}>
                <div className={`text-3xl font-bold ${matchLabel.color}`}>
                  {matchData.score}%
                </div>
                <div className={`text-xs ${matchLabel.color}`}>{matchLabel.label}</div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          {/* Description */}
          <Card className="glass border-white/5 animate-slide-up stagger-1">
            <CardHeader>
              <CardTitle className="text-base">About This Role</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{job.description}</p>
            </CardContent>
          </Card>

          {/* Required Skills */}
          <Card className="glass border-white/5 animate-slide-up stagger-2">
            <CardHeader>
              <CardTitle className="text-base">Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {job.requiredSkills.map((skill) => {
                  const matched = matchData?.matchedSkills.includes(skill);
                  return (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className={`text-sm py-1.5 px-3 ${
                        matched
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/10"
                          : "bg-red-500/5 text-red-400 border-red-500/10"
                      }`}
                    >
                      {matched ? "✓" : "✗"} {skill}
                    </Badge>
                  );
                })}
              </div>
              {job.preferredSkills && job.preferredSkills.length > 0 && (
                <>
                  <Separator className="my-4 bg-white/5" />
                  <h4 className="text-sm font-medium mb-2 text-muted-foreground">Preferred Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {job.preferredSkills.map((skill) => {
                      const matched = matchData?.matchedSkills.includes(skill);
                      return (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className={`text-sm py-1.5 px-3 ${
                            matched
                              ? "bg-blue-500/10 text-blue-400 border-blue-500/10"
                              : "bg-secondary/50"
                          }`}
                        >
                          {matched ? "✓ " : ""}{skill}
                        </Badge>
                      );
                    })}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Apply Card */}
          <Card className="glass border-white/5 hover-glow animate-slide-up stagger-2">
            <CardContent className="p-5 space-y-4">
              {alreadyApplied ? (
                <div className="text-center py-2">
                  <span className="text-3xl block mb-2">✅</span>
                  <p className="font-semibold text-emerald-400">Application Submitted!</p>
                  <p className="text-xs text-muted-foreground mt-1">Track your status in My Applications</p>
                  <Button
                    variant="outline"
                    className="w-full mt-3 border-white/10"
                    onClick={() => router.push("/student/applications")}
                  >
                    Track Application →
                  </Button>
                </div>
              ) : (
                <>
                  <Button
                    onClick={handleApply}
                    className="w-full gradient-bg text-white text-lg py-6 hover:opacity-90"
                  >
                    Apply Now →
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">
                    {job.applicationsCount} people have applied
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Job Details */}
          <Card className="glass border-white/5 animate-slide-up stagger-3">
            <CardContent className="p-5 space-y-3">
              <DetailRow label="Type" value={job.type} />
              <DetailRow label="Mode" value={job.mode} />
              <DetailRow label="Location" value={job.location} />
              {job.stipend && <DetailRow label="Stipend" value={job.stipend} />}
              {job.salary && <DetailRow label="Salary" value={job.salary} />}
              {job.duration && <DetailRow label="Duration" value={job.duration} />}
              <DetailRow label="Openings" value={String(job.openings)} />
              <DetailRow label="Deadline" value={new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium capitalize">{value}</span>
    </div>
  );
}
