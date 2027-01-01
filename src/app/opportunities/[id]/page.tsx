"use client";

import React, { useState, use } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, MapPin, Check, X, CheckCircle2, AlertCircle } from "lucide-react";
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
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <AlertCircle className="size-8 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
          <p className="text-sm text-muted-foreground mb-4">Opportunity not found.</p>
          <Button onClick={() => router.push("/opportunities")}>
            Browse opportunities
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
      updateStudentProfile({
        appliedJobs: [...studentProfile.appliedJobs, job.id],
      });

      if (!APPLICATIONS.some((a) => a.studentId === studentProfile.uid && a.jobId === job.id)) {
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

        job.applicationsCount += 1;
      }
    }
    setApplied(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => router.back()}
        className="text-muted-foreground -ml-2"
      >
        <ArrowLeft className="size-4" strokeWidth={1.5} />
        Back to opportunities
      </Button>

      {/* Job Header */}
      <Card className="bg-card border-border animate-slide-up">
        <CardContent className="p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-semibold text-base shrink-0">
                {job.companyName.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-medium tracking-tight">
                  {job.title}
                </h1>
                <p className="text-base text-muted-foreground mt-1">{job.companyName}</p>
                <div className="flex flex-wrap gap-2 mt-3">
                  <Badge variant="secondary" className="capitalize">
                    {job.type}
                  </Badge>
                  <Badge variant="secondary" className="capitalize">
                    {job.mode}
                  </Badge>
                  <Badge variant="secondary" className="gap-1">
                    <MapPin className="size-3" strokeWidth={1.5} />
                    {job.location}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Match Score */}
            {matchData && matchLabel && (
              <div className="p-4 rounded-lg bg-secondary border border-border text-center min-w-[120px]">
                <div className="text-2xl font-mono font-medium text-primary tabular">
                  {matchData.score}%
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {matchLabel.label}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="md:col-span-2 space-y-6">
          <Card className="bg-card border-border animate-fade-in">
            <CardHeader>
              <CardTitle className="text-base font-medium">About this role</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {job.description}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border animate-fade-in">
            <CardHeader>
              <CardTitle className="text-base font-medium">Required skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {job.requiredSkills.map((skill) => {
                  const matched = matchData?.matchedSkills.includes(skill);
                  return (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className={`text-xs py-1 px-2.5 ${
                        matched
                          ? "bg-primary/15 text-primary border-primary/20"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {matched ? (
                        <Check className="size-3" strokeWidth={2} />
                      ) : (
                        <X className="size-3" strokeWidth={1.5} />
                      )}
                      {skill}
                    </Badge>
                  );
                })}
              </div>
              {job.preferredSkills && job.preferredSkills.length > 0 && (
                <>
                  <Separator className="my-4 bg-border" />
                  <h4 className="text-xs font-medium mb-2.5 text-muted-foreground">
                    Preferred skills
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {job.preferredSkills.map((skill) => {
                      const matched = matchData?.matchedSkills.includes(skill);
                      return (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className={`text-xs py-1 px-2.5 ${
                            matched
                              ? "bg-primary/15 text-primary border-primary/20"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {matched && <Check className="size-3" strokeWidth={2} />}
                          {skill}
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
          <Card className="bg-card border-border animate-fade-in">
            <CardContent className="p-5 space-y-4">
              {alreadyApplied ? (
                <div className="text-center py-2 space-y-2">
                  <CheckCircle2 className="size-7 text-primary mx-auto" strokeWidth={1.5} />
                  <p className="text-sm font-medium text-foreground">Application submitted</p>
                  <p className="text-xs text-muted-foreground">
                    Track your status in My Applications
                  </p>
                  <Button
                    variant="outline"
                    className="w-full mt-2"
                    onClick={() => router.push("/student/applications")}
                  >
                    Track application
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </Button>
                </div>
              ) : (
                <>
                  <Button onClick={handleApply} size="lg" className="w-full">
                    Apply now
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </Button>
                  <p className="text-xs text-center text-muted-foreground font-mono tabular">
                    {job.applicationsCount} applicants
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          <Card className="bg-card border-border animate-fade-in">
            <CardContent className="p-5 space-y-3">
              <DetailRow label="Type" value={job.type} />
              <DetailRow label="Mode" value={job.mode} />
              <DetailRow label="Location" value={job.location} />
              {job.stipend && <DetailRow label="Stipend" value={job.stipend} />}
              {job.salary && <DetailRow label="Salary" value={job.salary} />}
              {job.duration && <DetailRow label="Duration" value={job.duration} />}
              <DetailRow label="Openings" value={String(job.openings)} />
              <DetailRow
                label="Deadline"
                value={new Date(job.deadline).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              />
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
