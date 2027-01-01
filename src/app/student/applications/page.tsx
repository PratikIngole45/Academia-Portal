"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileText, Check, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { APPLICATIONS } from "@/lib/data";

const statusStyles: Record<string, string> = {
  applied: "bg-secondary text-foreground border-border",
  shortlisted: "bg-amber-500/15 text-amber-400 border-amber-500/20",
  interview: "bg-sky-500/15 text-sky-400 border-sky-500/20",
  selected: "bg-primary/15 text-primary border-primary/20",
  rejected: "bg-destructive/15 text-destructive border-destructive/20",
};

const statusOrder = ["applied", "shortlisted", "interview", "selected"];

export default function ApplicationsPage() {
  const { user, studentProfile } = useAuth();
  const router = useRouter();

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in to view applications.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
        </Card>
      </div>
    );
  }

  const allApps = APPLICATIONS.filter((a) => a.studentId === studentProfile.uid);

  if (allApps.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center">
        <Card className="bg-card border-border p-12 animate-fade-in">
          <FileText className="size-8 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
          <h1 className="text-2xl font-medium mb-2">No applications yet</h1>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Apply to internships and roles to track your application status here.
          </p>
          <Link href="/opportunities">
            <Button>
              Browse opportunities
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
          My applications
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Track status across all submitted opportunities
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 animate-fade-in">
        {Object.keys(statusStyles).map((status) => (
          <Card key={status} className="bg-card border-border">
            <CardContent className="p-4">
              <div className="text-xs text-muted-foreground capitalize">{status}</div>
              <div className="text-2xl font-mono font-medium mt-1 tabular">
                {allApps.filter((a) => a.status === status).length}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Application Cards */}
      <div className="space-y-4">
        {allApps.map((app) => {
          const currentStep = statusOrder.indexOf(app.status);

          return (
            <Card key={app.id} className="bg-card border-border">
              <CardContent className="p-5 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-medium text-sm shrink-0">
                      {app.companyName.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-medium text-base">{app.jobTitle}</h3>
                      <p className="text-sm text-muted-foreground">{app.companyName}</p>
                      <p className="text-xs font-mono text-muted-foreground mt-1 tabular">
                        Applied{" "}
                        {new Date(app.appliedAt).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="secondary"
                      className={`capitalize border ${statusStyles[app.status] || statusStyles.applied}`}
                    >
                      {app.status}
                    </Badge>
                    <Link href={`/opportunities/${app.jobId}`}>
                      <Button variant="outline" size="sm">
                        View role
                      </Button>
                    </Link>
                  </div>
                </div>

                {/* Action / Feedback */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                  <div className="text-xs font-mono text-muted-foreground tabular">
                    Match score: {app.matchScore}%
                  </div>
                  <div>
                    {app.status === "applied" && (
                      <Button variant="outline" size="sm" disabled>
                        Under review
                      </Button>
                    )}
                    {app.status === "shortlisted" && (
                      <Button size="sm">Complete next steps</Button>
                    )}
                    {app.status === "interview" && (
                      <Button size="sm">Join interview</Button>
                    )}
                    {app.status === "selected" && (
                      <Button size="sm">Accept offer</Button>
                    )}
                  </div>
                </div>

                {app.status === "rejected" && app.feedback && (
                  <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                    <p className="text-xs font-medium text-destructive mb-1">
                      Upskilling feedback
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {app.feedback}
                    </p>
                  </div>
                )}

                {/* Progress Pipeline */}
                {app.status !== "rejected" && (
                  <div className="pt-1 flex items-center gap-1.5">
                    {statusOrder.map((step, i) => (
                      <React.Fragment key={step}>
                        <div
                          title={step}
                          className={`flex items-center justify-center w-7 h-7 rounded-md text-xs font-mono tabular ${
                            i <= currentStep
                              ? "bg-primary text-primary-foreground"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {i <= currentStep ? (
                            <Check className="size-3.5" strokeWidth={2} />
                          ) : (
                            i + 1
                          )}
                        </div>
                        {i < statusOrder.length - 1 && (
                          <div
                            className={`flex-1 h-1 rounded-full ${
                              i < currentStep ? "bg-primary" : "bg-secondary"
                            }`}
                          />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
