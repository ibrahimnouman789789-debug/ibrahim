"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Heart, Milestone, Sparkles } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

export default function AboutPage() {
  const timelineItems = [
    {
      year: "2024 - Present",
      role: "Lead Full-Stack Web Freelancer",
      company: "Self-Employed (Direct & Platforms)",
      description: "Partnering with global clients to engineer SaaS dashboards, custom payment integrations, and fast e-commerce setups. Achieved Upwork Top-Rated status and maintained 100% customer satisfaction.",
    },
    {
      year: "2022 - 2024",
      role: "Senior Frontend Engineer",
      company: "PixelCraft Agency",
      description: "Designed responsive components and migrated corporate layouts to Next.js App Router. Improved landing page Core Web Vital ratings from 40 to 95+ across all agency products.",
    },
    {
      year: "2020 - 2022",
      role: "Full-Stack Web Developer",
      company: "LaunchPad Systems",
      description: "Maintained React apps, set up Express API schemas, and connected MongoDB backend queries. Coordinated with design teams to structure customized UI/UX style systems.",
    },
  ];

  const values = [
    {
      title: "Clean Design & Logic",
      desc: "Beautiful UI is useless without clean, readable, and well-documented code. I write code that lasts and scales easily.",
      icon: <Sparkles className="w-5 h-5 text-primary" />,
    },
    {
      title: "Conversion Priority",
      desc: "Websites are business tools. Every animation, form layout, and CTA is optimized to turn visitors into leads and customers.",
      icon: <Heart className="w-5 h-5 text-primary" />,
    },
    {
      title: "Consistent Support",
      desc: "A launch is just the beginning. I prioritize quick feedback loops, clear reporting, and dedicated post-launch maintenance.",
      icon: <Milestone className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-24">
      {/* Bio / Who I Am Header */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <SectionHeading
            align="left"
            badge="My Story"
            title="I'm Ibrahim Studio, a Full-Stack Engineering Studio crafting high-end digital products"
            className="mb-0"
          />
          <p className="text-sm text-muted leading-relaxed">
            I lead a full-stack engineering studio specializing in building modern web applications. Over the past 5+ years, we have collaborated with startups and agencies to engineer dashboards, e-commerce stores, and conversion-focused marketing sites.
          </p>
          <p className="text-sm text-muted leading-relaxed">
            I believe a successful website combines visual beauty with performant engineering. By utilizing React, Next.js, and Node.js, I build sites that not only load instantly but also reflect the premium quality of the brand they represent.
          </p>
          <div className="border-l-4 border-primary pl-4 py-1.5 italic text-sm text-muted">
            "My goal is simple: to help startups and companies grow by delivering web systems that load fast, look gorgeous, and convert visitors into clients."
          </div>
        </div>

        {/* Story Illustration Grid */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <Card hoverGlow={false} className="p-4 bg-primary/5 border-primary/10">
              <span className="text-2xl font-bold font-heading text-primary">50+</span>
              <p className="text-[10px] text-muted uppercase font-bold tracking-wider">Completed Projects</p>
            </Card>
            <Card hoverGlow={false} className="p-4 bg-accent/5 border-accent/10">
              <span className="text-2xl font-bold font-heading text-accent">30+</span>
              <p className="text-[10px] text-muted uppercase font-bold tracking-wider">Happy Founders</p>
            </Card>
          </div>
          <div className="pt-8 space-y-4">
            <Card hoverGlow={false} className="p-4 bg-emerald-500/5 border-emerald-500/10">
              <span className="text-2xl font-bold font-heading text-emerald-500">100%</span>
              <p className="text-[10px] text-muted uppercase font-bold tracking-wider">Success Rating</p>
            </Card>
            <Card hoverGlow={false} className="p-4 bg-amber-500/5 border-amber-500/10">
              <span className="text-2xl font-bold font-heading text-amber-500">12h</span>
              <p className="text-[10px] text-muted uppercase font-bold tracking-wider">Average Reply Time</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values / Mission */}
      <section className="space-y-12">
        <SectionHeading
          badge="Guiding Principles"
          title="Mission & Core Values"
          subtitle="How I approach web design and developer-client partnerships."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val, idx) => (
            <Card key={idx} className="space-y-4 bg-card-bg/25">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                {val.icon}
              </div>
              <h4 className="text-lg font-bold font-heading text-foreground">{val.title}</h4>
              <p className="text-xs text-muted leading-relaxed">{val.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="space-y-12">
        <SectionHeading
          badge="Timeline"
          title="My Career Journey"
          subtitle="A summary of the companies I've code for and roles I've held."
        />

        <div className="max-w-3xl mx-auto relative border-l border-card-border pl-6 md:pl-10 space-y-12">
          {timelineItems.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Dot marker */}
              <div className="absolute left-[-31px] md:left-[-47px] top-1.5 w-4.5 h-4.5 rounded-full border-4 border-background bg-primary group-hover:scale-110 transition-transform duration-300" />
              
              <div className="space-y-1.5">
                <span className="text-xs font-mono font-bold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded">
                  {item.year}
                </span>
                <h4 className="text-lg font-bold font-heading text-foreground pt-1">
                  {item.role}
                </h4>
                <div className="text-xs font-semibold text-muted flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  {item.company}
                </div>
                <p className="text-xs text-muted leading-relaxed pt-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education & Certs */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Education */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-primary" />
            Education
          </h3>
          <div className="space-y-4">
            <Card hoverGlow={false} className="p-5 bg-card-bg/20">
              <span className="text-xs text-primary font-bold">2016 - 2020</span>
              <h4 className="text-sm font-bold text-foreground mt-1">B.S. in Computer Science</h4>
              <p className="text-xs text-muted">New York University (NYU)</p>
            </Card>
          </div>
        </div>

        {/* Certifications */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Certifications
          </h3>
          <div className="space-y-4">
            <Card hoverGlow={false} className="p-5 bg-card-bg/20 space-y-4">
              <div className="flex justify-between items-start text-xs">
                <div>
                  <h4 className="font-bold text-foreground">Next.js Certified Developer</h4>
                  <span className="text-[10px] text-muted">Vercel Inc.</span>
                </div>
                <span className="text-[10px] font-mono text-primary font-semibold">2025</span>
              </div>
              <div className="h-px bg-card-border" />
              <div className="flex justify-between items-start text-xs">
                <div>
                  <h4 className="font-bold text-foreground">AWS Certified Solutions Architect</h4>
                  <span className="text-[10px] text-muted">Amazon Web Services</span>
                </div>
                <span className="text-[10px] font-mono text-primary font-semibold">2024</span>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
