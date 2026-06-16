"use client";

import React from "react";
import { Award, Code, Database, Layout, ShieldAlert, Cpu } from "lucide-react";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";

interface SkillItemProps {
  name: string;
  percentage: number;
}

function SkillProgress({ name, percentage }: SkillItemProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center text-xs font-semibold text-foreground">
        <span>{name}</span>
        <span className="font-mono text-muted">{percentage}%</span>
      </div>
      <div className="w-full h-1.5 bg-card-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default function SkillsPage() {
  const frontendSkills = [
    { name: "React / React 19", percentage: 95 },
    { name: "Next.js 15 (App Router)", percentage: 95 },
    { name: "TypeScript", percentage: 90 },
    { name: "Tailwind CSS", percentage: 95 },
    { name: "JavaScript (ES6+)", percentage: 95 },
    { name: "HTML5 & CSS3 Layouts", percentage: 98 },
  ];

  const backendSkills = [
    { name: "Node.js Environment", percentage: 90 },
    { name: "Express.js Framework", percentage: 90 },
    { name: "RESTful API Engineering", percentage: 95 },
    { name: "Next.js Server Actions & API", percentage: 90 },
    { name: "Socket.io WebSockets", percentage: 80 },
  ];

  const databaseSkills = [
    { name: "MongoDB NoSQL", percentage: 88 },
    { name: "PostgreSQL relational DB", percentage: 85 },
    { name: "MySQL databases", percentage: 85 },
    { name: "Redis Caching", percentage: 75 },
    { name: "Prisma & Mongoose ORMs", percentage: 90 },
  ];

  const softSkills = [
    { name: "Client Communication", percentage: 95 },
    { name: "Project Scope & Scoping", percentage: 90 },
    { name: "Problem Solving", percentage: 95 },
    { name: "Time Management (Agile)", percentage: 90 },
  ];

  const certifications = [
    { name: "Next.js Certified Developer", issuer: "Vercel Inc.", year: "2025" },
    { name: "AWS Solutions Architect Associates", issuer: "Amazon Web Services", year: "2024" },
    { name: "MongoDB Associate Developer", issuer: "MongoDB University", year: "2023" },
    { name: "Advanced React Patterns Certificate", issuer: "Frontend Masters", year: "2023" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-20">
      {/* Page Header */}
      <SectionHeading
        badge="Competencies"
        title="Technical Expertise & Skills"
        subtitle="Detailed breakdown of my coding competencies, database layouts, soft skills, and certifications."
      />

      {/* Skills Progress Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Frontend Competency */}
        <Card hoverGlow={false} className="p-6 md:p-8 bg-card-bg/25 space-y-6">
          <h3 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
            <Layout className="w-5 h-5 text-primary" />
            Frontend Core Stacks
          </h3>
          <div className="space-y-4">
            {frontendSkills.map((sk) => (
              <SkillProgress key={sk.name} name={sk.name} percentage={sk.percentage} />
            ))}
          </div>
        </Card>

        {/* Backend & API Competency */}
        <Card hoverGlow={false} className="p-6 md:p-8 bg-card-bg/25 space-y-6">
          <h3 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
            <Cpu className="w-5 h-5 text-primary" />
            Backend & API Systems
          </h3>
          <div className="space-y-4">
            {backendSkills.map((sk) => (
              <SkillProgress key={sk.name} name={sk.name} percentage={sk.percentage} />
            ))}
          </div>
        </Card>

        {/* Database & ORMs */}
        <Card hoverGlow={false} className="p-6 md:p-8 bg-card-bg/25 space-y-6">
          <h3 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            Database & Data Storage
          </h3>
          <div className="space-y-4">
            {databaseSkills.map((sk) => (
              <SkillProgress key={sk.name} name={sk.name} percentage={sk.percentage} />
            ))}
          </div>
        </Card>

        {/* Soft Skills & Onboarding */}
        <Card hoverGlow={false} className="p-6 md:p-8 bg-card-bg/25 space-y-6">
          <h3 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
            <Code className="w-5 h-5 text-primary" />
            Product & Project Soft Skills
          </h3>
          <div className="space-y-4">
            {softSkills.map((sk) => (
              <SkillProgress key={sk.name} name={sk.name} percentage={sk.percentage} />
            ))}
          </div>
        </Card>
      </section>

      {/* Certifications grid */}
      <section className="space-y-10">
        <h3 className="text-xl font-bold font-heading text-foreground flex items-center gap-2 justify-center">
          <Award className="w-5 h-5 text-primary" />
          Verified Certifications
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, idx) => (
            <Card key={idx} hoverGlow={false} className="p-6 text-center space-y-3 bg-card-bg/15 border-card-border">
              <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-foreground leading-snug">{cert.name}</h4>
                <p className="text-[10px] text-muted font-medium mt-1">{cert.issuer}</p>
              </div>
              <span className="inline-block text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-full mt-2">
                {cert.year}
              </span>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
