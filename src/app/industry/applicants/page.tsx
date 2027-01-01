"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Star, Calendar, Check, X, Users } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { APPLICATIONS, JOBS, STUDENTS, NOTIFICATIONS } from "@/lib/data";
import { ApplicationStatus } from "@/lib/types";

const statusStyles: Record<string, string> = {
  applied: "bg-secondary text-foreground border-border",
  shortlisted: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  interview: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  selected: "bg-primary/15 text-primary border-primary/20",
  rejected: "bg-destructive/15 text-destructive border-destructive/20",
};

export default function ApplicantsPage() {
  const { user, companyProfile } = useAuth();
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");
  const [, setAppStatuses] = useState<Record<string, ApplicationStatus>>({});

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

  const companyApps = APPLICATIONS.filter((a) => a.companyId === companyProfile.uid);

  const getStatus = (appId: string, original: ApplicationStatus) => {
    const app = APPLICATIONS.find((a) => a.id === appId);
    return app ? app.status : original;
  };

  const updateStatus = (appId: string, newStatus: ApplicationStatus) => {
    const app = APPLICATIONS.find((a) => a.id === appId);
    if (app) {
      app.status = newStatus;
      app.updatedAt = new Date().toISOString();

      if (newStatus === "rejected") {
        const job = JOBS.find((j) => j.id === app.jobId);
        const gaps = job
          ? job.requiredSkills.slice(0, 2).join(" and ")
          : "core required skills";
        app.feedback = `To improve your chances next time, focus on mastering ${gaps}. Building a small project with these will make your profile stand out!`;
      }

      if (newStatus !== "applied") {
        NOTIFICATIONS.push({
          id: `notif-${Date.now()}`,
          userId: app.studentId,
          title: `Application Update: ${app.jobTitle}`,
          message:
            newStatus === "rejected"
              ? `Your application was reviewed. We have some feedback for you.`
              : `Great news! Your application was moved to ${newStatus}.`,
          type: newStatus === "rejected" ? "warning" : "success",
          read: false,
          createdAt: new Date().toISOString(),
        });
      }

      setFilter(filter);
      setAppStatuses((prev) => ({ ...prev, [appId]: newStatus }));
    }
  };

  const filteredApps =
    filter === "all"
      ? companyApps
      : companyApps.filter((a) => getStatus(a.id, a.status) === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
          Applicants
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Review and manage candidates across your opportunities
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2">
        {["all", "applied", "shortlisted", "interview", "selected", "rejected"].map(
          (status) => (
            <Button
              key={status}
              variant={filter === status ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(status)}
              className="capitalize"
            >
              {status}
              {status !== "all" && (
                <span className="ml-1 font-mono text-xs opacity-70 tabular">
                  (
                  {
                    companyApps.filter((a) => getStatus(a.id, a.status) === status)
                      .length
                  }
                  )
                </span>
              )}
            </Button>
          )
        )}
      </div>

      {/* Applicant Cards */}
      <div className="space-y-4">
        {filteredApps.length > 0 ? (
          filteredApps.map((app) => {
            const student = STUDENTS.find((s) => s.uid === app.studentId);
            const currentStatus = getStatus(app.id, app.status);

            return (
              <Card key={app.id} className="bg-card border-border">
                <CardContent className="p-5">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    {/* Student Info */}
                    <div className="flex items-start gap-4">
                      <div className="w-11 h-11 rounded-lg bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-medium text-base shrink-0">
                        {app.studentName.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-medium text-base">{app.studentName}</h3>
                        <p className="text-sm text-muted-foreground">
                          {app.studentCollege}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Role:{" "}
                          <span className="text-foreground font-medium">
                            {app.jobTitle}
                          </span>
                        </p>

                        {student && (
                          <div className="flex flex-wrap gap-1.5 mt-3">
                            {student.skills.slice(0, 6).map((skill) => (
                              <Badge
                                key={skill}
                                variant="secondary"
                                className="text-xs"
                              >
                                {skill}
                              </Badge>
                            ))}
                            {student.skills.length > 6 && (
                              <Badge
                                variant="outline"
                                className="text-xs font-mono tabular"
                              >
                                +{student.skills.length - 6}
                              </Badge>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex flex-col md:items-end gap-3 shrink-0">
                      <div className="flex items-center gap-3">
                        <div className="md:text-right">
                          <div className="text-2xl font-mono font-medium text-primary tabular">
                            {app.matchScore}%
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Skill match
                          </div>
                        </div>
                        <Badge
                          variant="secondary"
                          className={`border capitalize ${
                            statusStyles[currentStatus] || statusStyles.applied
                          }`}
                        >
                          {currentStatus}
                        </Badge>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-wrap gap-2">
                        {currentStatus === "applied" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateStatus(app.id, "shortlisted")}
                            >
                              <Star className="size-3.5" strokeWidth={1.5} />
                              Shortlist
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => updateStatus(app.id, "rejected")}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {currentStatus === "shortlisted" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateStatus(app.id, "interview")}
                            >
                              <Calendar className="size-3.5" strokeWidth={1.5} />
                              Schedule interview
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => updateStatus(app.id, "rejected")}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {currentStatus === "interview" && (
                          <>
                            <Button
                              size="sm"
                              onClick={() => updateStatus(app.id, "selected")}
                            >
                              <Check className="size-3.5" strokeWidth={2} />
                              Select
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => updateStatus(app.id, "rejected")}
                            >
                              Reject
                            </Button>
                          </>
                        )}
                        {(currentStatus === "selected" ||
                          currentStatus === "rejected") && (
                          <Badge
                            variant="secondary"
                            className={`border text-xs px-3 py-1 gap-1 ${
                              statusStyles[currentStatus]
                            }`}
                          >
                            {currentStatus === "selected" ? (
                              <Check className="size-3" strokeWidth={2} />
                            ) : (
                              <X className="size-3" strokeWidth={2} />
                            )}
                            {currentStatus === "selected" ? "Selected" : "Rejected"}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-16 border border-border rounded-xl bg-card">
            <Users
              className="size-8 text-muted-foreground mx-auto mb-3"
              strokeWidth={1.5}
            />
            <h3 className="text-base font-medium mb-1">No applicants found</h3>
            <p className="text-sm text-muted-foreground">
              {filter === "all"
                ? "Post opportunities to start receiving applications"
                : `No applicants with "${filter}" status`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
