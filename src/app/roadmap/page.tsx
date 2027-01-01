import React from "react";
import Link from "next/link";
import { BookOpen, Building2, Handshake, GraduationCap, ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const roadmapItems = [
  {
    title: "Academician Portal & FDPs",
    icon: BookOpen,
    description:
      "Dedicated portal for faculty to explore industrial training, Faculty Development Programs (FDPs), and consultancy opportunities.",
    status: "In development",
  },
  {
    title: "Institution Analytics Dashboard",
    icon: Building2,
    description:
      "Tools for universities to monitor student skill development, internship participation, and overall placement progress across departments.",
    status: "In development",
  },
  {
    title: "Live Industry Projects & Mentorship",
    icon: Handshake,
    description:
      "Collaboration workflows for live projects, long-term mentorship, innovation challenges, and joint research partnerships.",
    status: "Phase 2",
  },
  {
    title: "LMS & Certification Integration",
    icon: GraduationCap,
    description:
      "Direct API integration with learning platforms to verify and import certifications into student digital portfolios.",
    status: "Phase 3",
  },
];

export default function RoadmapPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="space-y-3 max-w-2xl animate-slide-up">
        <p className="text-xs font-mono text-primary">Platform roadmap</p>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight">
          Upcoming capabilities for institutions and faculty
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          The core student and industry matching engine is live. These modules extend
          the platform to faculty development, institutional analytics, and verified
          credential imports.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 animate-fade-in">
        {roadmapItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.title} className="bg-card border-border">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-4">
                  <div className="w-9 h-9 rounded-lg bg-secondary border border-border flex items-center justify-center text-muted-foreground">
                    <Icon className="size-4" strokeWidth={1.5} />
                  </div>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {item.status}
                  </Badge>
                </div>
                <CardTitle className="text-base font-medium mt-3">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div>
        <Link href="/">
          <Button variant="outline">
            <ArrowLeft className="size-4" strokeWidth={1.5} />
            Return to home
          </Button>
        </Link>
      </div>
    </div>
  );
}
