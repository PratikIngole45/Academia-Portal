"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { JOBS } from "@/lib/data";
import { getRecommendedJobs, getMatchLabel } from "@/lib/matching";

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
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-indigo-600 -top-10 right-0" />

      {/* Header */}
      <div className="animate-slide-up">
        <h1 className="text-3xl font-bold">
          <span className="gradient-text">Opportunities</span>
        </h1>
        <p className="text-muted-foreground mt-1">
          {user?.role === "student"
            ? "Discover internships and jobs matched to your skills"
            : "Browse all available opportunities"}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 animate-slide-up stagger-1">
        <div className="flex-1">
          <Input
            placeholder="Search by title, company, skill, or location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-secondary/30 border-white/10"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {/* Type Filter */}
          {jobTypes.map((type) => (
            <Button
              key={type}
              variant={typeFilter === type ? "default" : "outline"}
              size="sm"
              onClick={() => setTypeFilter(type)}
              className={typeFilter === type ? "gradient-bg text-white" : "border-white/10 text-xs"}
            >
              {type === "all" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Mode Filter + Recommended Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 animate-slide-up stagger-2">
        <div className="flex gap-2">
          {modes.map((mode) => (
            <Button
              key={mode}
              variant={modeFilter === mode ? "default" : "outline"}
              size="sm"
              onClick={() => setModeFilter(mode)}
              className={modeFilter === mode ? "gradient-bg text-white" : "border-white/10 text-xs"}
            >
              {mode === "all" ? "All Modes" : mode.charAt(0).toUpperCase() + mode.slice(1)}
            </Button>
          ))}
        </div>
        {recommendedJobs && (
          <Button
            variant={showRecommended ? "default" : "outline"}
            size="sm"
            onClick={() => setShowRecommended(!showRecommended)}
            className={showRecommended ? "bg-emerald-600 text-white hover:bg-emerald-700" : "border-white/10"}
          >
            {showRecommended ? "✓ Showing Recommended" : "Show Recommended"}
          </Button>
        )}
      </div>

      {/* Results Count */}
      <div className="text-sm text-muted-foreground">
        {displayJobs
          ? `${displayJobs.length} opportunities matched to your skills`
          : `${filteredJobs.length} opportunities found`}
      </div>

      {/* Job Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {(displayJobs
          ? displayJobs.map((r) => ({ ...r.job, _matchScore: r.matchScore, _matchedSkills: r.matchedSkills, _missingSkills: r.missingSkills }))
          : filteredJobs.map((j) => ({ ...j, _matchScore: 0, _matchedSkills: [] as string[], _missingSkills: [] as string[] }))
        ).map((job) => {
          const match = getMatchLabel(job._matchScore);
          return (
            <Link key={job.id} href={`/opportunities/${job.id}`}>
              <Card className="glass border-white/5 hover-glow transition-all cursor-pointer h-full group">
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-11 h-11 rounded-xl gradient-bg flex items-center justify-center text-white font-bold text-sm shrink-0">
                      {job.companyName.charAt(0)}
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      {job._matchScore > 0 && (
                        <Badge className={`${match.bgColor} ${match.color} border-0 text-xs`}>
                          {job._matchScore}% Match
                        </Badge>
                      )}
                      <Badge variant="secondary" className="text-[10px] capitalize">
                        {job.type}
                      </Badge>
                    </div>
                  </div>

                  <h3 className="font-semibold mb-1 group-hover:text-primary transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{job.companyName}</p>

                  {/* Required Skills */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {job.requiredSkills.slice(0, 4).map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className={`text-[10px] ${
                          job._matchedSkills.includes(skill)
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/10"
                            : "bg-secondary/50"
                        }`}
                      >
                        {job._matchedSkills.includes(skill) ? "✓ " : ""}{skill}
                      </Badge>
                    ))}
                    {job.requiredSkills.length > 4 && (
                      <Badge variant="secondary" className="text-[10px]">
                        +{job.requiredSkills.length - 4}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-white/5">
                    <span>📍 {job.location}</span>
                    <span>{job.stipend || job.salary || job.mode}</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {filteredJobs.length === 0 && !displayJobs && (
        <div className="text-center py-16">
          <span className="text-5xl mb-4 block">🔍</span>
          <h3 className="text-xl font-semibold mb-2">No opportunities found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}
