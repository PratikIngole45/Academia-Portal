"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { APPLICATIONS, JOBS, STUDENTS, NOTIFICATIONS } from "@/lib/data";
import { ApplicationStatus } from "@/lib/types";

const statusConfig: Record<string, { color: string; bg: string }> = {
  applied: { color: "text-blue-400", bg: "bg-blue-500/10" },
  shortlisted: { color: "text-amber-400", bg: "bg-amber-500/10" },
  interview: { color: "text-purple-400", bg: "bg-purple-500/10" },
  selected: { color: "text-emerald-400", bg: "bg-emerald-500/10" },
  rejected: { color: "text-red-400", bg: "bg-red-500/10" },
};

export default function ApplicantsPage() {
  const { user, companyProfile } = useAuth();
  const router = useRouter();
  const [filter, setFilter] = useState<string>("all");
  const [appStatuses, setAppStatuses] = useState<Record<string, ApplicationStatus>>({});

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

  const getStatus = (appId: string, original: ApplicationStatus) => {
    const app = APPLICATIONS.find(a => a.id === appId);
    return app ? app.status : original;
  };

  const updateStatus = (appId: string, newStatus: ApplicationStatus) => {
    const app = APPLICATIONS.find(a => a.id === appId);
    if (app) {
      app.status = newStatus;
      app.updatedAt = new Date().toISOString();
      
      // Mock AI Feedback Generation on Reject
      if (newStatus === "rejected") {
        // Quick mock logic to guess gaps
        const job = JOBS.find(j => j.id === app.jobId);
        const gaps = job ? job.requiredSkills.slice(0, 2).join(" and ") : "core required skills";
        app.feedback = `To improve your chances next time, focus on mastering ${gaps}. Building a small project with these will make your profile stand out!`;
      }
      
      // Push Smart Notification
      if (newStatus !== "applied") {
        NOTIFICATIONS.push({
          id: `notif-${Date.now()}`,
          userId: app.studentId,
          title: `Application Update: ${app.jobTitle}`,
          message: newStatus === "rejected" 
            ? `Your application was reviewed. We have some feedback for you.` 
            : `Great news! Your application was moved to ${newStatus}.`,
          type: newStatus === "rejected" ? "warning" : "success",
          read: false,
          createdAt: new Date().toISOString()
        });
      }

      // Force re-render
      setFilter(filter);
      // Just a dummy state update to force re-render since we mutated
      setAppStatuses((prev) => ({ ...prev, [appId]: newStatus }));
    }
  };

  const filteredApps = filter === "all"
    ? companyApps
    : companyApps.filter((a) => getStatus(a.id, a.status) === filter);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-amber-600 -top-10 right-0" />

      <div className="animate-slide-up">
        <h1 className="text-3xl font-bold">
          <span className="gradient-text">Applicants</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          Review and manage applications for your opportunities
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-wrap gap-2 animate-slide-up stagger-1">
        {["all", "applied", "shortlisted", "interview", "selected", "rejected"].map((status) => (
          <Button
            key={status}
            variant={filter === status ? "default" : "outline"}
            size="sm"
            onClick={() => setFilter(status)}
            className={filter === status ? "gradient-bg text-white" : "border-white/10 capitalize text-xs"}
          >
            {status === "all" ? "All" : status.charAt(0).toUpperCase() + status.slice(1)}
            {status !== "all" && (
              <span className="ml-1 opacity-60">
                ({companyApps.filter((a) => getStatus(a.id, a.status) === status).length})
              </span>
            )}
          </Button>
        ))}
      </div>

      {/* Applicant Cards */}
      <div className="space-y-4 animate-slide-up stagger-2">
        {filteredApps.length > 0 ? filteredApps.map((app) => {
          const student = STUDENTS.find((s) => s.uid === app.studentId);
          const currentStatus = getStatus(app.id, app.status);
          const config = statusConfig[currentStatus] || statusConfig.applied;

          return (
            <Card key={app.id} className="glass border-white/5 hover-glow transition-all">
              <CardContent className="p-5">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  {/* Student Info */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-lg shrink-0">
                      {app.studentName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{app.studentName}</h3>
                      <p className="text-sm text-muted-foreground">{app.studentCollege}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Applied for: <span className="text-foreground">{app.jobTitle}</span>
                      </p>

                      {/* Student Skills */}
                      {student && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {student.skills.slice(0, 6).map((skill) => (
                            <Badge key={skill} variant="secondary" className="text-[10px]">
                              {skill}
                            </Badge>
                          ))}
                          {student.skills.length > 6 && (
                            <Badge variant="secondary" className="text-[10px]">
                              +{student.skills.length - 6}
                            </Badge>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Side */}
                  <div className="flex flex-col items-end gap-3">
                    {/* Match Score */}
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-2xl font-bold gradient-text">{app.matchScore}%</div>
                        <div className="text-xs text-muted-foreground">Skill Match</div>
                      </div>
                      <Badge className={`${config.bg} ${config.color} border-0 capitalize`}>
                        {currentStatus}
                      </Badge>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      {currentStatus === "applied" && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => updateStatus(app.id, "shortlisted")}
                            className="bg-amber-600 hover:bg-amber-700 text-white text-xs"
                          >
                            ⭐ Shortlist
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus(app.id, "rejected")}
                            className="border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs"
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
                            className="bg-purple-600 hover:bg-purple-700 text-white text-xs"
                          >
                            🎙️ Schedule Interview
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus(app.id, "rejected")}
                            className="border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs"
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
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs"
                          >
                            🎉 Select
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStatus(app.id, "rejected")}
                            className="border-red-500/20 text-red-400 hover:bg-red-500/10 text-xs"
                          >
                            Reject
                          </Button>
                        </>
                      )}
                      {(currentStatus === "selected" || currentStatus === "rejected") && (
                        <Badge className={`${config.bg} ${config.color} border-0 text-sm px-4 py-2`}>
                          {currentStatus === "selected" ? "✓ Selected" : "✗ Rejected"}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        }) : (
          <div className="text-center py-16">
            <span className="text-5xl block mb-4">👥</span>
            <h3 className="text-xl font-semibold mb-2">No applicants found</h3>
            <p className="text-muted-foreground">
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
