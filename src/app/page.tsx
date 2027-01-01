"use client";

import Link from "next/link";
import {
  ClipboardCheck,
  Compass,
  Briefcase,
  FolderKanban,
  Building2,
  GraduationCap,
  Check,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const capabilities = [
  {
    icon: ClipboardCheck,
    title: "Skill assessment",
    description:
      "Evaluate technical, analytical, and domain skills through structured questionnaires with automatic gap reporting.",
  },
  {
    icon: Compass,
    title: "Role matching",
    description:
      "Compare your verified skill scores against live internship and job requirements to see exact fit percentages.",
  },
  {
    icon: Briefcase,
    title: "Internships and jobs",
    description:
      "Browse roles posted directly by partner organizations, apply in one click, and follow every stage of review.",
  },
  {
    icon: FolderKanban,
    title: "Digital portfolio",
    description:
      "Maintain a structured record of projects, certifications, and assessed skills ready to share or print.",
  },
  {
    icon: Building2,
    title: "Industry pipeline",
    description:
      "Publish openings, inspect skill-matched candidates, and move applicants from shortlisted to selected.",
  },
  {
    icon: Stethoscope,
    title: "AYUSH domains",
    description:
      "Includes dedicated tracks for Ayurveda, Yoga, Naturopathy, Unani, and Siddha clinical and research roles.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Register",
    desc: "Create a student or industry partner account",
  },
  {
    step: "02",
    title: "Assess skills",
    desc: "Complete the skill questionnaire to build your profile",
  },
  {
    step: "03",
    title: "Review matches",
    desc: "See roles ranked by required and preferred skill overlap",
  },
  {
    step: "04",
    title: "Apply and track",
    desc: "Submit applications and follow status updates in real time",
  },
];

const previewMatchedSkills = ["React", "TypeScript", "Next.js", "REST APIs"];

export default function LandingPage() {
  return (
    <div className="bg-background text-foreground">
      {/* ========== HERO SECTION ========== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left: Calm, specific copy */}
            <div className="lg:col-span-7 space-y-6 animate-slide-up">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span>Academia–Industry Collaboration Platform</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-medium tracking-tight leading-[1.06]">
                Skill mapping and internship matching for students and industry
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-xl leading-relaxed">
                Assess technical and AYUSH domain competencies, compare profiles against
                live role requirements, and manage applications in one place.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link href="/register">
                  <Button size="lg">
                    Create account
                    <ArrowRight className="size-4" strokeWidth={1.5} />
                  </Button>
                </Link>
                <Link href="/opportunities">
                  <Button size="lg" variant="outline">
                    Browse opportunities
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Real-data product match preview */}
            <div className="lg:col-span-5 animate-fade-in">
              <Card className="bg-card border-border">
                <CardContent className="p-6 space-y-5">
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
                    <div>
                      <p className="text-xs font-mono text-muted-foreground">
                        Skill match preview
                      </p>
                      <h2 className="text-base font-medium mt-1">
                        Full-Stack Developer Intern
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        TechNova Solutions · Bengaluru · Hybrid
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-2xl font-mono font-medium text-primary tabular">
                        92%
                      </div>
                      <p className="text-xs text-muted-foreground">Match</p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">Candidate profile</span>
                      <span className="font-medium text-foreground">
                        Aarav Sharma · B.Tech CS
                      </span>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs text-muted-foreground">
                        Verified skill overlap
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {previewMatchedSkills.map((skill) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-secondary text-xs text-foreground border border-border"
                          >
                            <Check className="size-3 text-primary" strokeWidth={2} />
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground font-mono tabular">
                    <span>Stipend: ₹25,000/mo</span>
                    <span>Status: Open</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-mono text-muted-foreground mb-2">Workflow</p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
              Four steps from registration to placement
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflow.map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-card border border-border flex flex-col justify-between gap-4"
              >
                <span className="text-xs font-mono text-primary tabular">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-base font-medium mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CAPABILITIES ========== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="max-w-xl mb-12">
            <p className="text-xs font-mono text-muted-foreground mb-2">Platform</p>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
              Tools for skill verification and recruitment
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0 text-muted-foreground">
                    <Icon className="size-4" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-medium mb-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== FOR STUDENTS & INDUSTRY ========== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                    <GraduationCap className="size-4" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-medium">For students</h3>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Complete skill assessments and build a verified profile</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>View internships and jobs ranked by skill match</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Track applications from submission to selection</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Maintain a printable digital portfolio of projects</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Identify missing skills with program recommendations</span>
                  </li>
                </ul>
                <div>
                  <Link href="/register">
                    <Button>
                      Register as student
                      <ArrowRight className="size-4" strokeWidth={1.5} />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                    <Building2 className="size-4" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-medium">For industry</h3>
                </div>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Publish internships, fellowships, and full-time roles</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Review applicants scored against required skills</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Shortlist, schedule interviews, and record selections</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Manage active openings and applicant counts in one view</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="size-4 text-primary shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span>Connect with skill-assessed candidates across institutions</span>
                  </li>
                </ul>
                <div>
                  <Link href="/register">
                    <Button variant="outline">
                      Register as industry
                      <ArrowRight className="size-4" strokeWidth={1.5} />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="rounded-xl bg-card border border-border p-8 md:p-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
                Start with a student or industry account
              </h2>
              <p className="text-sm sm:text-base text-muted-foreground">
                Explore the skill assessment, opportunity matching, and applicant pipeline
                with built-in demo accounts or a new profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link href="/register">
                <Button size="lg">Create account</Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Sign in
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2 space-y-3">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-md bg-primary text-primary-foreground flex items-center justify-center font-mono font-semibold text-xs">
                  AP
                </div>
                <span className="font-medium text-base">Academia Portal</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
                Centralized platform for academia–industry collaboration, skill mapping,
                internships, and placements under the Ministry of Ayush initiative.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/student/assessment" className="hover:text-foreground transition-colors">
                    Skill Assessment
                  </Link>
                </li>
                <li>
                  <Link href="/opportunities" className="hover:text-foreground transition-colors">
                    Opportunities
                  </Link>
                </li>
                <li>
                  <Link href="/student/portfolio" className="hover:text-foreground transition-colors">
                    Digital Portfolio
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-3 text-sm">Roadmap</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/roadmap" className="hover:text-foreground transition-colors">
                    Academician Portal
                  </Link>
                </li>
                <li>
                  <Link href="/roadmap" className="hover:text-foreground transition-colors">
                    Institution Dashboard
                  </Link>
                </li>
                <li>
                  <Link href="/roadmap" className="hover:text-foreground transition-colors">
                    Analytics & Reports
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <p>© 2026 Academia Portal · Ministry of Ayush initiative</p>
            <p>All India Institute of Ayurveda</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
