"use client";

import React, { useState } from "react";
import { BookOpen, Wrench, Award, Handshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Program {
  id: number;
  title: string;
  company: string;
  duration: string;
  type: string;
  tags: string[];
  enrolled: boolean;
}

export default function SkillProgramsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const programs: Program[] = [
    {
      id: 1,
      title: "Cybersecurity Bootcamp",
      company: "SecureNet Cyber",
      duration: "4 Weeks",
      type: "Workshop",
      tags: ["Network Security", "Ethical Hacking"],
      enrolled: false,
    },
    {
      id: 2,
      title: "AyurTech AI Diagnostics",
      company: "AyurTech Innovations",
      duration: "2 Weeks",
      type: "Certification",
      tags: ["AI/ML", "Healthcare"],
      enrolled: false,
    },
    {
      id: 3,
      title: "Frontend Masterclass",
      company: "TechNova Solutions",
      duration: "6 Weeks",
      type: "Mentorship",
      tags: ["React", "Next.js", "Tailwind"],
      enrolled: true,
    },
    {
      id: 4,
      title: "Cloud Infrastructure 101",
      company: "CloudScale Inc",
      duration: "3 Weeks",
      type: "Workshop",
      tags: ["AWS", "DevOps"],
      enrolled: true,
    },
    {
      id: 5,
      title: "Data Science for Business",
      company: "QuantAnalytics",
      duration: "8 Weeks",
      type: "Certification",
      tags: ["Python", "Data Analysis", "SQL"],
      enrolled: false,
    },
    {
      id: 6,
      title: "Senior Developer Mentorship",
      company: "GlobalTech",
      duration: "3 Months",
      type: "Mentorship",
      tags: ["System Design", "Leadership"],
      enrolled: false,
    },
  ];

  const myEnrollments = programs.filter((p) => p.enrolled);
  const workshops = programs.filter((p) => p.type === "Workshop");
  const certifications = programs.filter((p) => p.type === "Certification");
  const mentorships = programs.filter((p) => p.type === "Mentorship");

  const ProgramCard = ({ prog }: { prog: Program }) => (
    <Card className="bg-card border-border flex flex-col h-full">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center gap-2 mb-2">
          <Badge variant="outline" className="text-xs">
            {prog.type}
          </Badge>
          {prog.enrolled && (
            <Badge className="bg-primary/15 text-primary border-primary/20 text-xs">
              Enrolled
            </Badge>
          )}
        </div>
        <CardTitle className="text-base font-medium">{prog.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{prog.company}</p>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between gap-4">
        <div className="space-y-3">
          <p className="text-xs font-mono text-muted-foreground">
            Duration: {prog.duration}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {prog.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <Button
          variant={prog.enrolled ? "outline" : "default"}
          className="w-full"
        >
          {prog.enrolled ? "Go to course" : "Enroll now"}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="animate-slide-up">
        <h1 className="text-2xl sm:text-3xl font-medium tracking-tight">
          Industry learning programs
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Courses, workshops, and mentorships hosted by partner organizations
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-1 bg-secondary p-1 rounded-lg border border-border w-fit">
        {["all", "my-enrollments", "workshops", "certifications", "mentorships"].map(
          (tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`h-8 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors capitalize ${
                activeTab === tab
                  ? "bg-card text-foreground border border-border"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.replace("-", " ")}
            </button>
          )
        )}
      </div>

      {/* My Enrollments Section */}
      {(activeTab === "all" || activeTab === "my-enrollments") &&
        myEnrollments.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <BookOpen className="size-4 text-muted-foreground" strokeWidth={1.5} />
              <h2 className="text-lg font-medium">My active enrollments</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {myEnrollments.map((prog) => (
                <ProgramCard key={prog.id} prog={prog} />
              ))}
            </div>
          </section>
        )}

      {/* Workshops Section */}
      {(activeTab === "all" || activeTab === "workshops") &&
        workshops.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <Wrench className="size-4 text-muted-foreground" strokeWidth={1.5} />
              <h2 className="text-lg font-medium">Workshops & bootcamps</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {workshops.map((prog) => (
                <ProgramCard key={prog.id} prog={prog} />
              ))}
            </div>
          </section>
        )}

      {/* Certifications Section */}
      {(activeTab === "all" || activeTab === "certifications") &&
        certifications.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <Award className="size-4 text-muted-foreground" strokeWidth={1.5} />
              <h2 className="text-lg font-medium">Industry certifications</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {certifications.map((prog) => (
                <ProgramCard key={prog.id} prog={prog} />
              ))}
            </div>
          </section>
        )}

      {/* Mentorship Section */}
      {(activeTab === "all" || activeTab === "mentorships") &&
        mentorships.length > 0 && (
          <section className="space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-border">
              <Handshake className="size-4 text-muted-foreground" strokeWidth={1.5} />
              <h2 className="text-lg font-medium">Mentorship programs</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mentorships.map((prog) => (
                <ProgramCard key={prog.id} prog={prog} />
              ))}
            </div>
          </section>
        )}
    </div>
  );
}
