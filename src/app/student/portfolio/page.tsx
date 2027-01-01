"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  MapPin,
  Mail,
  Check,
  Pencil,
  Save,
  Code2,
  FolderGit2,
  Award,
  Activity,
  FileText,
  Upload,
} from "lucide-react";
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
      <div className="min-h-[60vh] flex items-center justify-center px-4">
        <Card className="bg-card border-border p-8 text-center max-w-md w-full">
          <p className="text-sm text-muted-foreground mb-4">
            Please sign in to view your portfolio.
          </p>
          <Button onClick={() => router.push("/login")}>Sign in</Button>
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

  const avgSkillScore =
    Object.values(studentProfile.skillScores).length > 0
      ? Math.round(
          Object.values(studentProfile.skillScores).reduce((a, b) => a + b, 0) /
            Object.values(studentProfile.skillScores).length
        )
      : 0;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Profile Header */}
      <Card className="bg-card border-border animate-slide-up">
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-secondary border border-border flex items-center justify-center text-foreground font-mono font-semibold text-xl shrink-0">
                {studentProfile.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-2xl font-medium tracking-tight">
                  {studentProfile.name}
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {studentProfile.degree || "Student"}
                  {studentProfile.college ? ` · ${studentProfile.college}` : ""}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  {studentProfile.location && (
                    <Badge variant="secondary" className="text-xs gap-1">
                      <MapPin className="size-3" strokeWidth={1.5} />
                      {studentProfile.location}
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-xs gap-1">
                    <Mail className="size-3" strokeWidth={1.5} />
                    {studentProfile.email}
                  </Badge>
                  {studentProfile.assessmentCompleted && (
                    <Badge className="bg-primary/15 text-primary border-primary/20 text-xs gap-1">
                      <Check className="size-3" strokeWidth={2} />
                      Skill assessed
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={editing ? saveChanges : startEditing}
              className="print-hide shrink-0"
            >
              {editing ? (
                <>
                  <Save className="size-4" strokeWidth={1.5} />
                  Save changes
                </>
              ) : (
                <>
                  <Pencil className="size-4" strokeWidth={1.5} />
                  Edit profile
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
            <CardTitle className="text-base font-medium">Edit profile details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>College / University</Label>
                <Input
                  value={form.college}
                  onChange={(e) => setForm({ ...form, college: e.target.value })}
                  placeholder="e.g., All India Institute of Ayurveda"
                />
              </div>
              <div className="space-y-2">
                <Label>Degree</Label>
                <Input
                  value={form.degree}
                  onChange={(e) => setForm({ ...form, degree: e.target.value })}
                  placeholder="e.g., BAMS, B.Tech CS"
                />
              </div>
              <div className="space-y-2">
                <Label>Year of study</Label>
                <Input
                  type="number"
                  min={1}
                  max={6}
                  value={form.year}
                  onChange={(e) =>
                    setForm({ ...form, year: parseInt(e.target.value) || 1 })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g., New Delhi"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Bio</Label>
              <Textarea
                value={form.bio}
                onChange={(e) => setForm({ ...form, bio: e.target.value })}
                placeholder="Summarize your academic background, interests, and career goals"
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

      {/* Bio */}
      {studentProfile.bio && !editing && (
        <Card className="bg-card border-border">
          <CardContent className="p-6">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {studentProfile.bio}
            </p>
          </CardContent>
        </Card>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        {/* Skills */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Code2 className="size-4 text-muted-foreground" strokeWidth={1.5} />
                Skills
              </span>
              {avgSkillScore > 0 && (
                <span className="text-xs font-mono text-primary tabular">
                  {avgSkillScore}% avg
                </span>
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
                        <Progress value={score} className="h-1.5" />
                      </div>
                      <span className="text-xs font-mono tabular w-10 text-right text-muted-foreground">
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
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <FolderGit2 className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Projects
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.projects.length > 0 ? (
              <div className="space-y-3">
                {studentProfile.projects.map((project) => (
                  <div
                    key={project.id}
                    className="p-3.5 rounded-lg bg-secondary/50 border border-border"
                  >
                    <h4 className="font-medium text-sm">{project.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-2.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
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
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Award className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Certifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            {studentProfile.certifications.length > 0 ? (
              <div className="space-y-2">
                {studentProfile.certifications.map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg bg-secondary/50 border border-border"
                  >
                    <Award className="size-4 text-primary shrink-0" strokeWidth={1.5} />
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
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Activity className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Activity summary
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Applications</span>
              <span className="font-mono font-medium tabular">
                {studentProfile.appliedJobs.length}
              </span>
            </div>
            <Separator className="bg-border" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Skills assessed</span>
              <span className="font-mono font-medium tabular">
                {studentProfile.skills.length}
              </span>
            </div>
            <Separator className="bg-border" />
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Assessment status</span>
              <Badge
                variant="secondary"
                className={
                  studentProfile.assessmentCompleted
                    ? "bg-primary/15 text-primary border-primary/20"
                    : ""
                }
              >
                {studentProfile.assessmentCompleted ? "Completed" : "Pending"}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Document Vault */}
        <Card className="bg-card border-border md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <FileText className="size-4 text-muted-foreground" strokeWidth={1.5} />
              Document vault
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-secondary/40 transition-colors cursor-pointer print-hide">
                <div className="p-2.5 bg-secondary rounded-lg text-muted-foreground mb-3">
                  <Upload className="size-5" strokeWidth={1.5} />
                </div>
                <h4 className="font-medium text-sm">Upload updated resume</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, DOCX up to 5 MB
                </p>
              </div>

              <div className="border border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-secondary/40 transition-colors cursor-pointer print-hide">
                <div className="p-2.5 bg-secondary rounded-lg text-muted-foreground mb-3">
                  <Award className="size-5" strokeWidth={1.5} />
                </div>
                <h4 className="font-medium text-sm">Upload verified certificate</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  PDF, JPG, PNG up to 5 MB
                </p>
              </div>

              <div className="md:col-span-2 mt-2 space-y-2">
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/40 border border-border">
                  <div className="flex items-center gap-3">
                    <FileText className="size-4 text-muted-foreground" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-medium">Resume_2024.pdf</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        Uploaded 2 days ago · 1.2 MB
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    View
                  </Button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/40 border border-border">
                  <div className="flex items-center gap-3">
                    <Award className="size-4 text-primary" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-medium">AWS_Certified_Practitioner.pdf</p>
                      <p className="text-xs text-muted-foreground font-mono">
                        Verified certificate · 2.4 MB
                      </p>
                    </div>
                  </div>
                  <Badge className="bg-primary/15 text-primary border-primary/20">
                    Verified
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
