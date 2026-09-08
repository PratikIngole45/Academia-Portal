"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in as an industry user.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <Card className="glass border-white/10 animate-scale-in overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-8 text-white">
            <span className="text-5xl mb-4 block">🎉</span>
            <h1 className="text-3xl font-bold mb-2">Opportunity Posted!</h1>
            <p className="opacity-80">Your opportunity is now live and visible to students</p>
          </div>
          <CardContent className="p-8 space-y-4">
            <div className="p-4 rounded-xl bg-secondary/20 text-left">
              <h3 className="font-semibold">{form.title}</h3>
              <p className="text-sm text-muted-foreground">{companyProfile.name}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {form.requiredSkills.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs">{s}</Badge>
                ))}
              </div>
            </div>
            <div className="flex gap-3">
              <Button onClick={() => router.push("/industry/dashboard")} className="flex-1 gradient-bg text-white">
                Go to Dashboard
              </Button>
              <Button onClick={() => { setSubmitted(false); setForm({ title: "", description: "", requiredSkills: [], location: "", type: "internship", mode: "hybrid", stipend: "", duration: "", openings: 1, deadline: "" }); }} variant="outline" className="flex-1 border-white/10">
                Post Another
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

    // For the MVP demo, we'll push it to the in-memory JOBS array so it appears instantly
    const newJob = {
      id: `job-${Date.now()}`,
      companyId: companyProfile.uid,
      companyName: companyProfile.name,
      title: form.title,
      description: form.description,
      requiredSkills: form.requiredSkills,
      preferredSkills: [],
      location: form.location,
      type: form.type as any,
      mode: form.mode as any,
      stipend: form.stipend,
      salary: form.stipend,
      duration: form.duration,
      openings: form.openings,
      applicationsCount: 0,
      deadline: form.deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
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
    setForm({ ...form, requiredSkills: form.requiredSkills.filter((s) => s !== skill) });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-indigo-600 -top-10 -right-20" />

      <div className="animate-slide-up">
        <h1 className="text-3xl font-bold">
          <span className="gradient-text">Post Opportunity</span>
        </h1>
        <p className="text-muted-foreground mt-1">Create a new internship or job listing</p>
      </div>

      <form onSubmit={handleSubmit}>
        <Card className="glass border-white/5 animate-slide-up stagger-1">
          <CardHeader>
            <CardTitle className="text-base">Opportunity Details</CardTitle>
            <CardDescription>Fill in the details for your new posting</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Title */}
            <div className="space-y-2">
              <Label>Job Title *</Label>
              <Input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., Frontend Developer Intern"
                className="bg-secondary/30 border-white/10"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label>Description *</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe the role, responsibilities, and what the candidate will learn..."
                className="bg-secondary/30 border-white/10 min-h-[120px]"
                required
              />
            </div>

            {/* Required Skills */}
            <div className="space-y-2">
              <Label>Required Skills *</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {form.requiredSkills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="bg-primary/10 text-primary border-primary/20 cursor-pointer hover:bg-red-500/10 hover:text-red-400 transition-colors"
                    onClick={() => removeSkill(skill)}
                  >
                    {skill} ✕
                  </Badge>
                ))}
              </div>
              <Input
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                placeholder="Search and add skills..."
                className="bg-secondary/30 border-white/10"
              />
              {skillSearch && filteredSkills.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2 p-3 rounded-lg bg-secondary/20 border border-white/5">
                  {filteredSkills.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="cursor-pointer hover:bg-primary/10 hover:text-primary transition-colors"
                      onClick={() => addSkill(skill)}
                    >
                      + {skill}
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Type & Mode */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Type</Label>
                <div className="flex flex-wrap gap-2">
                  {["internship", "full-time", "part-time", "contract"].map((type) => (
                    <Badge
                      key={type}
                      variant={form.type === type ? "default" : "secondary"}
                      className={`cursor-pointer capitalize ${form.type === type ? "gradient-bg text-white" : "hover:bg-primary/10"}`}
                      onClick={() => setForm({ ...form, type })}
                    >
                      {type}
                    </Badge>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label>Mode</Label>
                <div className="flex flex-wrap gap-2">
                  {["remote", "onsite", "hybrid"].map((mode) => (
                    <Badge
                      key={mode}
                      variant={form.mode === mode ? "default" : "secondary"}
                      className={`cursor-pointer capitalize ${form.mode === mode ? "gradient-bg text-white" : "hover:bg-primary/10"}`}
                      onClick={() => setForm({ ...form, mode })}
                    >
                      {mode}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Location, Stipend, Duration */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., Bangalore"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Stipend / Salary</Label>
                <Input
                  value={form.stipend}
                  onChange={(e) => setForm({ ...form, stipend: e.target.value })}
                  placeholder="e.g., ₹15,000/month"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Duration</Label>
                <Input
                  value={form.duration}
                  onChange={(e) => setForm({ ...form, duration: e.target.value })}
                  placeholder="e.g., 6 months"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
            </div>

            {/* Openings & Deadline */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Openings</Label>
                <Input
                  type="number"
                  min={1}
                  value={form.openings}
                  onChange={(e) => setForm({ ...form, openings: parseInt(e.target.value) || 1 })}
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Application Deadline</Label>
                <Input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                  className="bg-secondary/30 border-white/10"
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full gradient-bg text-white text-lg py-6 hover:opacity-90"
              disabled={!form.title || !form.description || form.requiredSkills.length === 0}
            >
              Post Opportunity →
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
