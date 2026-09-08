"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function SkillProgramsPage() {
  const [activeTab, setActiveTab] = useState("all");

  const programs = [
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
    }
  ];

  const myEnrollments = programs.filter(p => p.enrolled);
  const workshops = programs.filter(p => p.type === "Workshop");
  const certifications = programs.filter(p => p.type === "Certification");
  const mentorships = programs.filter(p => p.type === "Mentorship");

  const ProgramCard = ({ prog }: { prog: any }) => (
    <Card className="glass border-white/5 hover-glow transition-all flex flex-col h-full">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="outline" className="border-white/10">{prog.type}</Badge>
          {prog.enrolled && <Badge className="bg-emerald-500/20 text-emerald-400">Enrolled</Badge>}
        </div>
        <CardTitle className="text-xl">{prog.title}</CardTitle>
        <p className="text-sm text-muted-foreground">by {prog.company}</p>
      </CardHeader>
      <CardContent className="flex flex-col flex-grow justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-4">
            Duration: {prog.duration}
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {prog.tags.map((tag: string) => (
              <Badge key={tag} variant="secondary" className="bg-white/5">{tag}</Badge>
            ))}
          </div>
        </div>
        <Button 
          className={`w-full ${prog.enrolled ? "bg-white/10 text-white hover:bg-white/20 cursor-pointer" : "gradient-bg text-white cursor-pointer"}`}
        >
          {prog.enrolled ? "Go to Course" : "Enroll Now"}
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 relative">
      <div className="orb w-96 h-96 bg-blue-600 -top-20 -left-20" />
      <div className="orb w-72 h-72 bg-emerald-600 bottom-0 right-0" />

      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-slide-up">
        <div>
          <h1 className="text-3xl font-bold">
            <span className="gradient-text">Industry Learning Programs</span>
          </h1>
          <p className="text-muted-foreground mt-1">Upskill yourself with courses and workshops hosted directly by top companies.</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 animate-slide-up bg-white/5 p-1 rounded-xl w-fit">
        {["all", "my-enrollments", "workshops", "certifications", "mentorships"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
              activeTab === tab
                ? "bg-primary/20 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-white/5"
            }`}
          >
            {tab.replace("-", " ")}
          </button>
        ))}
      </div>

      {/* My Enrollments Section */}
      {(activeTab === "all" || activeTab === "my-enrollments") && myEnrollments.length > 0 && (
        <section className="animate-slide-up stagger-1 mb-12">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
            <span className="text-xl">📚</span>
            <h2 className="text-2xl font-semibold">My Active Enrollments</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {myEnrollments.map(prog => <ProgramCard key={prog.id} prog={prog} />)}
          </div>
        </section>
      )}

      {/* Workshops Section */}
      {(activeTab === "all" || activeTab === "workshops") && workshops.length > 0 && (
        <section className="animate-slide-up stagger-2 mb-12">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
            <span className="text-xl">🛠️</span>
            <h2 className="text-2xl font-semibold">Workshops & Bootcamps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workshops.map(prog => <ProgramCard key={prog.id} prog={prog} />)}
          </div>
        </section>
      )}

      {/* Certifications Section */}
      {(activeTab === "all" || activeTab === "certifications") && certifications.length > 0 && (
        <section className="animate-slide-up stagger-3 mb-12">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
            <span className="text-xl">📜</span>
            <h2 className="text-2xl font-semibold">Industry Certifications</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {certifications.map(prog => <ProgramCard key={prog.id} prog={prog} />)}
          </div>
        </section>
      )}

      {/* Mentorship Section */}
      {(activeTab === "all" || activeTab === "mentorships") && mentorships.length > 0 && (
        <section className="animate-slide-up stagger-4 mb-12">
          <div className="flex items-center gap-2 mb-6 border-b border-white/10 pb-2">
            <span className="text-xl">🤝</span>
            <h2 className="text-2xl font-semibold">Mentorship Programs</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mentorships.map(prog => <ProgramCard key={prog.id} prog={prog} />)}
          </div>
        </section>
      )}
    </div>
  );
}
