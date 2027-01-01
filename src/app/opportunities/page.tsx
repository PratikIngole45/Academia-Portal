"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, Check } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { JOBS } from "@/lib/data";
import { getRecommendedJobs } from "@/lib/matching";

const jobTypes = ["all", "internship", "full-time", "part-time", "contract"];
const modes = ["all", "remote", "onsite", "hybrid"];

export default function OpportunitiesPage() {
  const { user, studentProfile } = useAuth();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [modeFilter, setModeFilter] = useState("all");
  const [showRecommended, setShowRecommended] = useState(true);

  const recommendedJobs = useMemo(() => {
    if (!studentProfile || studentProfile.skills.length === 0) return null;
    return getRecommendedJobs(studentProfile, JOBS);
  }, [studentProfile]);

  const filteredJobs = useMemo(() => {
    let jobs = JOBS.filter((j) => j.status === "active");

    if (search) {
      const q = search.toLowerCase();
      jobs = jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.companyName.toLowerCase().includes(q) ||
          j.requiredSkills.some((s) => s.toLowerCase().includes(q)) ||
          j.location.toLowerCase().includes(q)
      );
    }
    if (typeFilter !== "all") {
      jobs = jobs.filter((j) => j.type === typeFilter);
    }
    if (modeFilter !== "all") {
      jobs = jobs.filter((j) => j.mode === modeFilter);
    }
    return jobs;
  }, [search, typeFilter, modeFilter]);

  const displayJobs = showRecommended && recommendedJobs ? recommendedJobs : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
          Opportunities
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {user?.role === "student"
            ? "Internships and roles matched against your skill profile"
            : "Browse active internships and job openings"}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 animate-fade-in">
        <div className="relative flex-1">
          <Search
            className="size-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.5}
          />
          <Input
            placeholder="Search by title, company, skill, or location"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {jobTypes.map((type) => (
            <Button
              key={type}
              variant={typeFilter === type ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter(type)}
            >
              {type === "all" ? "All types" : type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Mode Filter + Recommended Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2 flex-wrap">
          {modes.map((mode) => (
            <Button
              key={mode}
              variant={modeFilter === mode ? "default" : "outline"}
              size="sm"
              onClick={() => setModeFilter(mode)}
            >
              {mode === "all" ? "All modes" : mode.charAt(0).toUpperCase() + mode.slice(1)}
            </Button>
          ))}
        </div>
        {recommendedJobs && (
          <Button
            variant={showRecommended ? "default" : "outline"}
            size="sm"
            onClick={() => setShowRecommended(!showRecommended)}
          >
            {showRecommended && <Check className="size-3.5" strokeWidth={2} />}
            {showRecommended ? "Showing recommended" : "Show recommended"}
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-xs font-mono text-muted-foreground tabular">
        {displayJobs
          ? `${displayJobs.length} matched opportunities`
          : `${filteredJobs.length} opportunities`}
      </div>

      {/* Job Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(displayJobs
          ? displayJobs.map((r) => ({
              ...r.job,
              _matchScore: r.matchScore,
              _matchedSkills: r.matchedSkills,
              _missingSkills: r.missingSkills,
            }))
          : filteredJobs.map((j) => ({
              ...j,
              _matchScore: 0,
              _matchedSkills: [] as string[],
              _missingSkills: [] as string[],
            }))
        ).map((job) => (
          <Link key={job.id} href={`/opportunities/${job.id}`} className="block h-full">
            <Card className="bg-card border-border hover:border-foreground/20 transition-colors cursor-pointer h-full group">
              <CardContent className="p-5 flex flex-col justify-between h-full gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-medium text-sm shrink-0">
                      {job.companyName.charAt(0)}
                    </div>
                    <div className="flex items-center gap-2">
                      {job._matchScore > 0 && (
                        <span className="text-xs font-mono font-medium text-primary tabular">
                          {job._matchScore}% match
                        </span>
                      )}
                      <Badge variant="secondary" className="text-xs capitalize">
                        {job.type}
                      </Badge>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-base group-hover:text-primary transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{job.companyName}</p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.requiredSkills.slice(0, 4).map((skill) => {
                      const matched = job._matchedSkills.includes(skill);
                      return (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className={`text-xs ${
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
                    {job.requiredSkills.length > 4 && (
                      <Badge variant="secondary" className="text-xs font-mono tabular">
                        +{job.requiredSkills.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="size-3.5" strokeWidth={1.5} />
                    {job.location}
                  </span>
                  <span className="font-mono tabular">
                    {job.stipend || job.salary || job.mode}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredJobs.length === 0 && !displayJobs && (
        <div className="text-center py-16 border border-border rounded-xl bg-card">
          <Search className="size-8 text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
          <h3 className="text-base font-medium mb-1">No opportunities found</h3>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search query or filters
          </p>
        </div>
      )}
    </div>
  );
}
