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
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function PortfolioPage() {
  const { user, studentProfile, updateStudentProfile } = useAuth();
  const router = useRouter();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    college: "",
    degree: "",
    year: 1,
    location: "",
    bio: "",
  });

  if (!user || !studentProfile) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Card className="glass border-white/10 p-8 text-center">
          <p className="text-muted-foreground mb-4">Please log in to view your portfolio.</p>
          <Button onClick={() => router.push("/login")} className="gradient-bg text-white">Sign In</Button>
        </Card>
      </div>
    );
  }

  const startEditing = () => {
    setForm({
      college: studentProfile.college,
      degree: studentProfile.degree,
      year: studentProfile.year,
      location: studentProfile.location,
      bio: studentProfile.bio,
    });
    setEditing(true);
  };

  const saveChanges = () => {
    updateStudentProfile(form);
    setEditing(false);
  };

  const avgSkillScore = Object.values(studentProfile.skillScores).length > 0
    ? Math.round(Object.values(studentProfile.skillScores).reduce((a, b) => a + b, 0) / Object.values(studentProfile.skillScores).length)
    : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6 relative">
      <div className="orb w-64 h-64 bg-purple-600 -top-10 -right-20" />

      {/* Profile Header */}
      <Card className="glass border-white/10 overflow-hidden animate-slide-up">
        {/* Banner */}
        <div className="h-32 gradient-bg relative">
          <div className="absolute -bottom-10 left-6">
            <div className="w-20 h-20 rounded-2xl gradient-bg border-4 border-background flex items-center justify-center text-white font-bold text-3xl shadow-xl">
              {studentProfile.name.charAt(0)}
            </div>
          </div>
        </div>
        <CardContent className="pt-14 pb-6 px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">{studentProfile.name}</h1>
              <p className="text-muted-foreground">
                {studentProfile.degree || "Student"} {studentProfile.college ? `at ${studentProfile.college}` : ""}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {studentProfile.location && (
                  <Badge variant="secondary" className="text-xs">📍 {studentProfile.location}</Badge>
                )}
                <Badge variant="secondary" className="text-xs">📧 {studentProfile.email}</Badge>
                {studentProfile.assessmentCompleted && (
                  <Badge className="bg-emerald-500/10 text-emerald-400 border-0 text-xs">✓ Skill Assessed</Badge>
                )}
              </div>
            </div>
            <Button
              variant="outline"
              onClick={editing ? saveChanges : startEditing}
              className="border-white/10"
            >
              {editing ? "💾 Save Changes" : "✏️ Edit Profile"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Edit Form */}
      {editing && (
        <Card className="glass border-white/5 border-primary/20 animate-scale-in">
          <CardHeader>
            <CardTitle className="text-base">Edit Profile Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>College / University</Label>
                <Input
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  placeholder="e.g., All India Institute of Ayurveda"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Degree</Label>
                <Input
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  placeholder="e.g., BAMS, B.Tech CS"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Year of Study</Label>
                <Input
                  type="number"
                  min={1}
                  max={6}
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: parseInt(e.target.value) || 1 })}
                  className="bg-secondary/30 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., New Delhi"
                  className="bg-secondary/30 border-white/10"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Tell us about yourself, your interests, and career goals..."
                className="bg-secondary/30 border-white/10 min-h-[100px]"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setEditing(false)} className="border-white/10">
                Cancel
              </Button>
              <Button onClick={saveChanges} className="gradient-bg text-white">
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Bio */}
      {studentProfile.bio && !editing && (
        <Card className="glass border-white/5 animate-slide-up stagger-1">
          <CardContent className="p-6">
            <p className="text-muted-foreground leading-relaxed">{studentProfile.bio}</p>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-2">
          <CardHeader>
            <CardTitle className="text-base flex items-center justify-between">
              <span>💻 Skills</span>
              {avgSkillScore > 0 && (
                <Badge className="bg-primary/10 text-primary border-0">{avgSkillScore}% avg</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.skills.length > 0 ? (
              <div className="space-y-3">
                {Object.entries(studentProfile.skillScores)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 8)
                  .map(([skill, score]) => (
                    <div key={skill} className="flex items-center gap-3">
                      <span className="text-sm w-28 truncate">{skill}</span>
                      <div className="flex-1">
                        <Progress value={score} className="h-2" />
                      </div>
                      <span className={`text-xs font-medium w-10 text-right ${score >= 70 ? "text-emerald-400" : score >= 40 ? "text-amber-400" : "text-red-400"}`}>
                        {score}%
                      </span>
                    </div>
                  ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Complete skill assessment to populate this section
              </p>
            )}
          </CardContent>
        </Card>

        {/* Projects */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-3">
          <CardHeader>
            <CardTitle className="text-base">🚀 Projects</CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.projects.length > 0 ? (
              <div className="space-y-4">
                {studentProfile.projects.map((project) => (
                  <div key={project.id} className="p-3 rounded-lg bg-secondary/20 border border-white/5">
                    <h4 className="font-medium text-sm">{project.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-[10px]">{tech}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No projects added yet
              </p>
            )}
          </CardContent>
        </Card>

        {/* Certifications */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-4">
          <CardHeader>
            <CardTitle className="text-base">🏆 Certifications</CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.certifications.length > 0 ? (
              <div className="space-y-2">
                {studentProfile.certifications.map((cert, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-secondary/20">
                    <span className="text-amber-400">🏅</span>
                    <span className="text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                No certifications added yet
              </p>
            )}
          </CardContent>
        </Card>

        {/* Activity */}
        <Card className="glass border-white/5 hover-glow animate-slide-up stagger-5">
          <CardHeader>
            <CardTitle className="text-base">📈 Activity Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Applications</span>
              <span className="font-medium">{studentProfile.appliedJobs.length}</span>
            </div>
            <Separator className="bg-white/5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Skills Assessed</span>
              <span className="font-medium">{studentProfile.skills.length}</span>
            </div>
            <Separator className="bg-white/5" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Assessment Status</span>
              <Badge className={studentProfile.assessmentCompleted ? "bg-emerald-500/10 text-emerald-400 border-0" : "bg-amber-500/10 text-amber-400 border-0"}>
                {studentProfile.assessmentCompleted ? "Completed" : "Pending"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Document Vault (Mock) */}
        <Card className="glass border-white/5 md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>📁</span> Secure Document Vault
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer print-hide">
                <div className="p-3 bg-purple-500/10 text-purple-400 rounded-full mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                </div>
                <h4 className="font-medium text-sm">Upload Updated Resume</h4>
                <p className="text-xs text-muted-foreground mt-1">PDF, DOCX up to 5MB</p>
              </div>

              <div className="border border-dashed border-white/20 rounded-xl p-6 flex flex-col items-center justify-center text-center hover:bg-white/5 transition-colors cursor-pointer print-hide">
                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-full mb-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                </div>
                <h4 className="font-medium text-sm">Upload Verified Certificate</h4>
                <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG up to 5MB</p>
              </div>

              {/* Uploaded Documents List */}
              <div className="md:col-span-2 mt-4 space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="text-purple-400">📄</span>
                    <div>
                      <p className="text-sm font-medium">Resume_2024.pdf</p>
                      <p className="text-xs text-muted-foreground">Uploaded 2 days ago • 1.2 MB</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">View</Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-400">📜</span>
                    <div>
                      <p className="text-sm font-medium">AWS_Certified_Practitioner.pdf</p>
                      <p className="text-xs text-muted-foreground">Verified Certificate • 2.4 MB</p>
                    </div>
                  </div>
                  <Badge className="bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30">Verified</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
