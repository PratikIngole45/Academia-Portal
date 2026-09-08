"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const features = [
  {
    icon: "🎯",
    title: "Skill Assessment",
    description:
      "Take industry-designed questionnaires to evaluate your technical and soft skills. Get a comprehensive skill profile with gap analysis.",
  },
  {
    icon: "🗺️",
    title: "Skill Mapping",
    description:
      "Discover the perfect career path based on your skills. Our matching engine recommends roles and industries aligned with your profile.",
  },
  {
    icon: "💼",
    title: "Internships & Jobs",
    description:
      "Browse opportunities posted directly by industries. Apply with one click and track your application status in real-time.",
  },
  {
    icon: "📊",
    title: "Digital Portfolio",
    description:
      "Showcase your verified skills, certifications, projects, and achievements in a professional digital portfolio.",
  },
  {
    icon: "🤝",
    title: "Industry Connect",
    description:
      "Industries can post opportunities, review skill-matched candidates, and manage the entire recruitment pipeline.",
  },
  {
    icon: "🎓",
    title: "AYUSH Integration",
    description:
      "Specialized skill domains for Ayurveda, Yoga, Naturopathy, Unani, and Siddha medicine career paths.",
  },
];

const stats = [
  { value: "10+", label: "Industry Partners" },
  { value: "25+", label: "Active Opportunities" },
  { value: "30+", label: "Registered Students" },
  { value: "95%", label: "Skill Match Rate" },
];

const workflow = [
  { step: "01", title: "Register", desc: "Create your account as a Student or Industry partner" },
  { step: "02", title: "Assess Skills", desc: "Complete the skill questionnaire to build your profile" },
  { step: "03", title: "Get Matched", desc: "Receive AI-powered recommendations for opportunities" },
  { step: "04", title: "Apply & Track", desc: "Apply to matched roles and track your progress" },
];

export default function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb w-96 h-96 bg-indigo-600 top-20 -left-48" />
      <div className="orb w-80 h-80 bg-purple-600 top-60 right-0" />
      <div className="orb w-64 h-64 bg-blue-600 bottom-20 left-1/3" />

      {/* ========== HERO SECTION ========== */}
      <section className="relative pt-20 pb-32 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6 px-4 py-1.5 text-sm border border-primary/20">
            🏆 Smart India Hackathon 2026 — Problem #26044
          </Badge>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 animate-slide-up">
            Bridging{" "}
            <span className="gradient-text">Academia</span>
            <br />
            &{" "}
            <span className="gradient-text">Industry</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up stagger-1">
            A centralized platform for skill mapping, internships, and placements.
            Connecting students, industries, and institutions through intelligent
            skill-based matching.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up stagger-2">
            <Link href="/register">
              <Button size="lg" className="gradient-bg text-white text-lg px-8 py-6 hover:opacity-90 hover:scale-105 transition-all duration-300 shadow-lg shadow-indigo-500/25">
                Get Started Free
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 border-primary/20 hover:bg-primary/5 transition-all">
                Sign In →
              </Button>
            </Link>
          </div>

          {/* Hero visual - glowing card */}
          <div className="mt-16 relative max-w-4xl mx-auto animate-fade-in stagger-3">
            <div className="glass rounded-2xl p-8 hover-glow">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== HOW IT WORKS ========== */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs border border-primary/20">
              How It Works
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Your Journey in{" "}
              <span className="gradient-text">4 Simple Steps</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {workflow.map((item, i) => (
              <div key={i} className="relative group">
                <Card className="glass border-white/5 hover-glow h-full transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl font-black gradient-text mb-3 opacity-50 group-hover:opacity-100 transition-opacity">
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </CardContent>
                </Card>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-muted-foreground/30 text-2xl">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FEATURES ========== */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4 px-3 py-1 text-xs border border-primary/20">
              Features
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold">
              Everything You Need to{" "}
              <span className="gradient-text">Succeed</span>
            </h2>
            <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
              A comprehensive platform designed to bridge the gap between academic
              skills and industry requirements.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card
                key={i}
                className="glass border-white/5 hover-glow group transition-all duration-300 cursor-default"
              >
                <CardContent className="p-6">
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform inline-block">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ========== FOR STUDENTS & INDUSTRY ========== */}
      <section className="relative py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Student Card */}
            <Card className="glass border-white/5 hover-glow overflow-hidden">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                  <span className="text-2xl">🎓</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">For Students</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Take skill assessments and build your profile
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Get matched to internships and jobs automatically
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Track applications from applied to selected
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Create a verified digital portfolio
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Identify skill gaps and get learning recommendations
                  </li>
                </ul>
                <Link href="/register" className="mt-6 inline-block">
                  <Button className="gradient-bg text-white">
                    Join as Student →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Industry Card */}
            <Card className="glass border-white/5 hover-glow overflow-hidden">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6">
                  <span className="text-2xl">🏢</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">For Industry</h3>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Post internships and job opportunities
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    View skill-matched student profiles
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Shortlist, interview, and select candidates
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Manage recruitment pipeline efficiently
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">✓</span>
                    Access a pool of skill-assessed talent
                  </li>
                </ul>
                <Link href="/register" className="mt-6 inline-block">
                  <Button variant="outline" className="border-primary/20 hover:bg-primary/5">
                    Join as Industry →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass rounded-3xl p-12 hover-glow gradient-border">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Bridge the{" "}
              <span className="gradient-text">Skill Gap</span>?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Join thousands of students and industry partners on India&apos;s most
              intelligent academia-industry collaboration platform.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="gradient-bg text-white text-lg px-8 hover:opacity-90 transition-opacity">
                  Create Free Account
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="ghost" className="text-lg">
                  Explore Demo →
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-white/5 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-white font-bold text-sm">
                  A
                </div>
                <span className="font-bold text-lg">
                  <span className="gradient-text">Academia</span>
                  <span className="text-muted-foreground font-normal ml-1">Portal</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground max-w-sm">
                A centralized platform for Academia–Industry collaboration,
                empowering skill development, internships, and placements under the
                Ministry of Ayush initiative.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/register" className="hover:text-foreground transition-colors">Skill Assessment</Link></li>
                <li><Link href="/opportunities" className="hover:text-foreground transition-colors">Opportunities</Link></li>
                <li><Link href="/register" className="hover:text-foreground transition-colors">Digital Portfolio</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 text-sm">Future Roadmap</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Academician Portal</li>
                <li>Institution Dashboard</li>
                <li>AI Recommendations</li>
                <li>Analytics & Reports</li>
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2026 Academia Portal. Built for SIH 2026 — Ministry of Ayush.</p>
            <p>All India Institute of Ayurveda</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
