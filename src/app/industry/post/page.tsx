"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Plus, X, ArrowRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ALL_SKILLS, JOBS } from "@/lib/data";

export default function PostOpportunityPage() {
  const { user, companyProfile } = useAuth();
  const router = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [skillSearch, setSkillSearch] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    requiredSkills: [] as string[],
    location: "",
    type: "internship",
    mode: "hybrid",
    stipend: "",
    duration: "",
    openings: 1,
    deadline: "",
  });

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

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <Card className="bg-card border-border animate-fade-in">
          <CardHeader className="border-b border-border pb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/15 border border-primary/20 flex items-center justify-center text-primary mb-3">
              <CheckCircle2 className="size-5" strokeWidth={1.5} />
            </div>
            <CardTitle className="text-2xl font-medium">Opportunity posted</CardTitle>
            <CardDescription>
              Your listing is active and visible to students
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 space-y-5">
            <div className="p-4 rounded-lg bg-secondary/50 border border-border">
              <h3 className="font-medium text-base">{form.title}</h3>
              <p className="text-sm text-muted-foreground">{companyProfile.name}</p>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {form.requiredSkills.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => router.push("/industry/dashboard")}
                className="flex-1"
              >
                Go to dashboard
              </Button>
              <Button
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    title: "",
                    description: "",
                    requiredSkills: [],
                    location: "",
                    type: "internship",
                    mode: "hybrid",
                    stipend: "",
                    duration: "",
                    openings: 1,
                    deadline: "",
                  });
                }}
                variant="outline"
                className="flex-1"
              >
                Post another
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const filteredSkills = ALL_SKILLS.filter(
    (s) =>
      s.toLowerCase().includes(skillSearch.toLowerCase()) &&
      !form.requiredSkills.includes(s)
  ).slice(0, 10);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.description || form.requiredSkills.length === 0) return;

    const newJob = {
      id: `job-${Date.now()}`,
      companyId: companyProfile.uid,
      companyName: companyProfile.name,
      title: form.title,
      description: form.description,
      requiredSkills: form.requiredSkills,
      preferredSkills: [],
      location: form.location,
      type: form.type as "internship" | "full-time" | "part-time" | "contract",
      mode: form.mode as "remote" | "onsite" | "hybrid",
      stipend: form.stipend,
      salary: form.stipend,
      duration: form.duration,
      openings: form.openings,
      applicationsCount: 0,
      deadline:
        form.deadline ||
        new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      status: "active" as const,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    JOBS.push(newJob);
    setSubmitted(true);
  };

  const addSkill = (skill: string) => {
    setForm({ ...form, requiredSkills: [...form.requiredSkills, skill] });
    setSkillSearch("");
  };

  const removeSkill = (skill: string) => {
    setForm({
      ...form,
      requiredSkills: form.requiredSkills.filter((s) => s !== skill),
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
          Post opportunity
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Create an internship or full-time role listing
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="bg-card border-border animate-fade-in">
          <CardHeader>
            <CardTitle className="text-base font-medium">Opportunity details</CardTitle>
            <CardDescription>
              Fields marked with * are required to publish
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label>Job title *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Frontend Developer Intern"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Description *</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe responsibilities, deliverables, and learning outcomes"
                className="min-h-[120px]"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Required skills *</Label>
              {form.requiredSkills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {form.requiredSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="bg-primary/15 text-primary border-primary/20 cursor-pointer gap-1"
                      onClick={() => removeSkill(skill)}
                    >
                      {skill}
                      <X className="size-3" strokeWidth={2} />
                    </Badge>
                  ))}
                </div>
              )}
              <Input
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                placeholder="Search and select skills"
              />
              {skillSearch && filteredSkills.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-2 p-3 rounded-lg bg-secondary/50 border border-border">
                  {filteredSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary/15 hover:text-primary gap-1"
                      onClick={() => addSkill(skill)}
                    >
                      <Plus className="size-3" strokeWidth={2} />
                      {skill}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <div className="flex flex-wrap gap-1.5">
                  {["internship", "full-time", "part-time", "contract"].map((type) => (
                    <Button
                      key={type}
                      type="button"
                      size="xs"
                      variant={form.type === type ? "default" : "outline"}
                      className="capitalize"
                      onClick={() => setForm({ ...form, type })}
                    >
                      {type}
                    </Button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Mode</Label>
                <div className="flex flex-wrap gap-1.5">
                  {["remote", "onsite", "hybrid"].map((mode) => (
                    <Button
                      key={mode}
                      type="button"
                      size="xs"
                      variant={form.mode === mode ? "default" : "outline"}
                      className="capitalize"
                      onClick={() => setForm({ ...form, mode })}
                    >
                      {mode}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., Bengaluru"
                />
              </div>
              <div className="space-y-2">
                <Label>Stipend / Salary</Label>
                <Input
                  value={form.stipend}
                  onChange={(e) => setForm({ ...form, stipend: e.target.value })}
                  placeholder="e.g., ₹15,000/month"
                />
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  placeholder="e.g., 6 months"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Openings</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.openings}
                  onChange={(e) =>
                    setForm({ ...form, openings: parseInt(e.target.value) || 1 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Application deadline</Label>
                <Input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                />
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={
                !form.title || !form.description || form.requiredSkills.length === 0
              }
            >
              Post opportunity
              <ArrowRight className="size-4" strokeWidth={1.5} />
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
