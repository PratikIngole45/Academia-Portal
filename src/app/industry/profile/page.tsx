"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { JOBS } from "@/lib/data";

export default function CompanyProfilePage() {
  const { user, companyProfile, updateCompanyProfile } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    industry: "", description: "", website: "", location: "", size: "1-50",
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

  const companyJobs = JOBS.filter((j) => j.companyId === companyProfile.uid);

  const startEditing = () => {
    setForm({
      industry: companyProfile.industry,
      description: companyProfile.description,
      website: companyProfile.website,
      location: companyProfile.location,
      size: companyProfile.size,
    });
    setEditing(true);
  };

  const saveChanges = () => {
    updateCompanyProfile(form);
    setEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-purple-600 -top-10 -right-20" />

      {/* Header Card */}
      <Card className="glass border-white/10 overflow-hidden animate-slide-up">
        <div className="h-32 gradient-bg relative">
          <div className="absolute -bottom-10 left-6">
            <div className="w-20 h-20 rounded-2xl gradient-bg border-4 border-background flex items-center justify-center text-white font-bold text-3xl shadow-xl">
              {companyProfile.name.charAt(0)}
            </div>
          </div>
        </div>
        <CardContent className="pt-14 pb-6 px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">{companyProfile.name}</h1>
              <p className="text-muted-foreground">{companyProfile.industry || "Industry Partner"}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {companyProfile.location && (
                  <Badge variant="secondary" className="text-xs">📍 {companyProfile.location}</Badge>
                )}
                {companyProfile.size && (
                  <Badge variant="secondary" className="text-xs">👥 {companyProfile.size} employees</Badge>
                )}
                <Badge variant="secondary" className="text-xs">💼 {companyJobs.length} job postings</Badge>
              </div>
            </div>
            <Button variant="outline" onClick={editing ? saveChanges : startEditing} className="border-white/10">
              {editing ? "💾 Save" : "✏️ Edit"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {editing && (
        <Card className="glass border-white/5 border-primary/20 animate-scale-in">
          <CardHeader><CardTitle className="text-base">Edit Company Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Industry</Label>
                <Input value={form.industry} onChange={(e) => setForm({ ...form, industry: e.target.value })} placeholder="e.g., Information Technology" className="bg-secondary/30 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="e.g., Bangalore" className="bg-secondary/30 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Website</Label>
                <Input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://yourcompany.com" className="bg-secondary/30 border-white/10" />
              </div>
              <div className="space-y-2">
                <Label>Company Size</Label>
                <div className="flex gap-2">
                  {["1-50", "51-200", "201-500", "500+"].map((s) => (
                    <Badge key={s} variant={form.size === s ? "default" : "secondary"} className={`cursor-pointer ${form.size === s ? "gradient-bg text-white" : ""}`} onClick={() => setForm({ ...form, size: s })}>
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Tell us about your company..." className="bg-secondary/30 border-white/10 min-h-[100px]" />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setEditing(false)} className="border-white/10">Cancel</Button>
              <Button onClick={saveChanges} className="gradient-bg text-white">Save Changes</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* About */}
      {companyProfile.description && !editing && (
        <Card className="glass border-white/5 animate-slide-up stagger-1">
          <CardHeader><CardTitle className="text-base">About</CardTitle></CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed">{companyProfile.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Active Listings */}
      <Card className="glass border-white/5 hover-glow animate-slide-up stagger-2">
        <CardHeader><CardTitle className="text-base">Active Listings</CardTitle></CardHeader>
        <CardContent className="space-y-3">
          {companyJobs.filter((j) => j.status === "active").map((job) => (
            <div key={job.id} className="p-3 rounded-lg bg-secondary/20 border border-white/5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-sm">{job.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{job.type} · {job.mode} · {job.location}</p>
                </div>
                <Badge variant="secondary" className="text-xs">{job.applicationsCount} applicants</Badge>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
