"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Users, Briefcase, Pencil, Save } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { JOBS } from "@/lib/data";

export default function CompanyProfilePage() {
  const { user, companyProfile, updateCompanyProfile } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    industry: "",
    description: "",
    website: "",
    location: "",
    size: "1-50",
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
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header Card */}
      <Card className="bg-card border-border animate-slide-up">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-semibold text-xl shrink-0">
                {companyProfile.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-medium tracking-tight">
                  {companyProfile.name}
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {companyProfile.industry || "Industry partner"}
                </p>
                <div className="flex flex-wrap gap-2 mt-3">
                  {companyProfile.location && (
                    <Badge variant="secondary" className="text-xs gap-1">
                      <MapPin className="size-3" strokeWidth={1.5} />
                      {companyProfile.location}
                    </Badge>
                  )}
                  {companyProfile.size && (
                    <Badge variant="secondary" className="text-xs gap-1">
                      <Users className="size-3" strokeWidth={1.5} />
                      {companyProfile.size} employees
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-xs gap-1 font-mono tabular">
                    <Briefcase className="size-3" strokeWidth={1.5} />
                    {companyJobs.length} postings
                  </Badge>
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={editing ? saveChanges : startEditing}
              className="shrink-0"
            >
              {editing ? (
                <>
                  <Save className="size-4" strokeWidth={1.5} />
                  Save
                </>
              ) : (
                <>
                  <Pencil className="size-4" strokeWidth={1.5} />
                  Edit
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {editing && (
        <Card className="bg-card border-primary/30 animate-fade-in">
          <CardHeader>
            <CardTitle className="text-base font-medium">Edit company profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Industry</Label>
                <Input
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  placeholder="e.g., Information Technology"
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., Bengaluru"
                />
              </div>
              <div className="space-y-2">
                <Label>Website</Label>
                <Input
                  value={form.website}
                  onChange={(e) => setForm({ ...form, website: e.target.value })}
                  placeholder="https://yourcompany.com"
                />
              </div>
              <div className="space-y-2">
                <Label>Company size</Label>
                <div className="flex flex-wrap gap-1.5">
                  {["1-50", "51-200", "201-500", "500+"].map((s) => (
                    <Button
                      key={s}
                      type="button"
                      size="xs"
                      variant={form.size === s ? "default" : "outline"}
                      onClick={() => setForm({ ...form, size: s })}
                    >
                      {s}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe your organization and areas of collaboration"
                className="min-h-[100px]"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setEditing(false)}>
                Cancel
              </Button>
              <Button onClick={saveChanges}>Save changes</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* About */}
      {companyProfile.description && !editing && (
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium">About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {companyProfile.description}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Active Listings */}
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-base font-medium">Active listings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {companyJobs
            .filter((j) => j.status === "active")
            .map((job) => (
              <div
                key={job.id}
                className="p-3.5 rounded-lg bg-secondary/40 border border-border flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-medium text-sm">{job.title}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5 capitalize">
                    {job.type} · {job.mode} · {job.location}
                  </p>
                </div>
                <Badge variant="secondary" className="text-xs font-mono tabular">
                  {job.applicationsCount} applicants
                </Badge>
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
