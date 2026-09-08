import React from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function RoadmapPage() {
  const roadmapItems = [
    {
      title: "Academician Portal & FDPs",
      icon: "👨‍🏫",
      description: "Dedicated portal for faculty to explore industrial training, Faculty Development Programs (FDPs), and consultancy opportunities.",
      status: "In Development",
      color: "from-blue-500/20 to-transparent border-blue-500/30 text-blue-400"
    },
    {
      title: "Institution Analytics Dashboard",
      icon: "🏛️",
      description: "Tools for universities to monitor student skill development, internship participation, and overall placement progress across departments.",
      status: "In Development",
      color: "from-purple-500/20 to-transparent border-purple-500/30 text-purple-400"
    },
    {
      title: "Live Industry Projects & Mentorship",
      icon: "🤝",
      description: "Seamless collaboration features for live projects, long-term mentorship, innovation challenges, and joint research partnerships.",
      status: "Phase 2",
      color: "from-emerald-500/20 to-transparent border-emerald-500/30 text-emerald-400"
    },
    {
      title: "LMS & Certification Integration",
      icon: "🎓",
      description: "Direct API integration with top learning platforms to automatically verify and pull certifications into student digital portfolios.",
      status: "Phase 3",
      color: "from-amber-500/20 to-transparent border-amber-500/30 text-amber-400"
    }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center py-12 px-4 relative overflow-hidden">
      <div className="orb w-[500px] h-[500px] bg-purple-600/20 -top-40 -right-40" />
      <div className="orb w-[400px] h-[400px] bg-blue-600/20 bottom-0 left-0" />

      <div className="max-w-4xl w-full relative z-10 text-center animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          Platform Roadmap
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tight">
          Building the <span className="gradient-text">Future</span> of <br/> Academia-Industry Collaboration
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          We have successfully built the core MVP engine mapping students to industry opportunities. Here is an exclusive look at the massive features coming in the next release cycles.
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-left">
          {roadmapItems.map((item, i) => (
            <Card key={i} className={`glass bg-gradient-to-br ${item.color} hover:-translate-y-1 transition-transform duration-300`}>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <span className="text-4xl">{item.icon}</span>
                  <span className="text-xs font-semibold px-2 py-1 rounded-full bg-white/10 uppercase tracking-wider">
                    {item.status}
                  </span>
                </div>
                <CardTitle className="text-xl mt-4 text-white">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/70 text-sm leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12">
          <Link href="/">
            <Button className="gradient-bg text-white h-12 px-8 rounded-xl text-base hover-glow">
              Return to Core Platform
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
