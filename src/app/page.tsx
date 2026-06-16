"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Globe,
  Star,
  Layers,
  ShoppingBag,
  Cpu,
  Code2,
  CheckCircle,
  Briefcase,
  Users,
  Award,
  Zap,
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolioProjects, Project } from "@/data/portfolioData";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectModal from "@/components/portfolio/ProjectModal";

// Client counters component
function StatCounter({ value, label, icon }: { value: string; label: string; icon: React.ReactNode }) {
  return (
    <Card hoverGlow={false} className="p-6 text-center space-y-3 bg-card-bg/25">
      <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
        {icon}
      </div>
      <div className="text-3xl md:text-4xl font-extrabold font-heading text-foreground tracking-tight">
        {value}
      </div>
      <div className="text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </div>
    </Card>
  );
}

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const featuredProjects = portfolioProjects.filter((p) => p.featured);

  const servicesSummary = [
    {
      title: "Custom Web Applications",
      description: "Scale your business with tailor-made dashboards, user authentication, and third-party APIs.",
      icon: <Cpu className="w-6 h-6" />,
    },
    {
      title: "Headless E-Commerce Stores",
      description: "Blazing fast online checkout experiences integrated with Shopify or Stripe payment gateways.",
      icon: <ShoppingBag className="w-6 h-6" />,
    },
    {
      title: "React & Next.js Setup",
      description: "Upgrading legacy sites to server-side rendering, static builds, and optimized layouts.",
      icon: <Layers className="w-6 h-6" />,
    },
    {
      title: "Conversion Landing Pages",
      description: "Focused single-page layouts designed to convert cold advertising traffic into signups.",
      icon: <Code2 className="w-6 h-6" />,
    },
  ];

  const workProcess = [
    { step: "01", name: "Discovery", desc: "Consultation, project mapping, target audiences, and core feature definition." },
    { step: "02", name: "Planning", desc: "Sitemap blueprints, database architectures, wireframes, and milestone schedules." },
    { step: "03", name: "Design", desc: "High-fidelity Figma mockups, dark/light theme adjustments, and custom UI style guides." },
    { step: "04", name: "Development", desc: "Clean Next.js coding, Tailwind styling, backend integration, and state control." },
    { step: "05", name: "Testing", desc: "Lighthouse audit checkups, mobile viewport checks, form validation, and database logs." },
    { step: "06", name: "Launch", desc: "DNS setup, Vercel deployment, structured search schema tags, sitemap config, and handoff." },
  ];

  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Founder, Zenith Apparel",
      photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "Working with Ibrahim Studio was a game-changer for our streetwear brand. The studio took our designs and built an e-commerce shop that loads instantly. Our checkout conversions increased by 35% within the first month. An absolute professional!",
    },
    {
      name: "David Chen",
      role: "CTO, Nova Consulting",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "We needed a corporate web presence that stood out to enterprise clients. Ibrahim Studio delivered a gorgeous, fully customized Next.js solution with scheduling integrations. Leads coming from our site have increased by 65%. Highly recommended!",
    },
    {
      name: "Elena Rostova",
      role: "Product Manager, Apex Analytics",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&h=150&q=80",
      rating: 5,
      text: "The real-time analytics panel from Ibrahim Studio is incredibly responsive. The team handles complex Tailwind styling and database interactions with ease. Their work has streamlined our reporting workflows.",
    },
  ];

  const skillsPills = [
    "HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js 15", "Tailwind CSS",
    "Node.js", "Express.js", "MongoDB", "PostgreSQL", "MySQL", "Git & GitHub", "Figma", "VS Code", "Vercel"
  ];

  const heroTextPrefix = "Building Modern Websites That Help ";
  const heroTextHighlight = "Businesses Grow";
  const heroText = heroTextPrefix + heroTextHighlight;
  const [typedText, setTypedText] = useState("");
  const [typingTrigger, setTypingTrigger] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const scrollDirRef = useRef<"down" | "up">("down");

  useEffect(() => {
    let index = 0;
    setTypedText("");
    setShowCursor(true);

    const interval = window.setInterval(() => {
      if (index < heroText.length) {
        setTypedText((prev) => prev + heroText.charAt(index));
        index += 1;
      } else {
        window.clearInterval(interval);
        setTimeout(() => setShowCursor(false), 800);
      }
    }, 55);

    return () => window.clearInterval(interval);
  }, [typingTrigger]);

  useEffect(() => {
    setTypingTrigger((prev) => prev + 1);

    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const newDirection = currentY > lastY ? "down" : "up";

      if (newDirection !== scrollDirRef.current) {
        scrollDirRef.current = newDirection;
        setTypingTrigger((prev) => prev + 1);
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const triggerInquiry = () => {
    window.dispatchEvent(new Event("open-inquiry-modal"));
  };

  return (
    <div className="space-y-28 pb-16">
      {/* 1. HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8 md:pt-16">
        {/* Intro copy */}
        <div className="lg:col-span-7 space-y-6">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-xs font-semibold"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Available for Hire & Remote Contracts</span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight font-heading text-foreground leading-tight"
          >
            {(() => {
              const typedPrefix = heroText.slice(0, Math.min(typedText.length, heroTextPrefix.length));
              const typedHighlight = typedText.length > heroTextPrefix.length
                ? heroText.slice(heroTextPrefix.length, typedText.length)
                : "";

              return (
                <>
                  {typedPrefix}
                  <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {typedHighlight}
                  </span>
                </>
              );
            })()}
            <span className={`inline-block w-[1px] h-[1.1em] bg-foreground ml-1 ${showCursor ? "animate-pulse opacity-100" : "opacity-0"}`} />
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base md:text-lg text-muted max-w-xl leading-relaxed"
          >
            I help startups, businesses, and entrepreneurs create fast, modern, and conversion-focused websites. Let's turn your vision into a premium digital product.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <Button variant="primary" onClick={triggerInquiry} icon={<ArrowRight className="w-4 h-4" />}>
              Hire Me
            </Button>
            <Link href="/portfolio">
              <Button variant="outline">View Portfolio</Button>
            </Link>
            <Link href="/contact">
              <Button variant="glass">Contact Me</Button>
            </Link>
          </motion.div>

          {/* Trust Metrics Badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="pt-6 border-t border-card-border grid grid-cols-3 gap-4 text-left"
          >
            <div>
              <div className="text-xl md:text-2xl font-bold font-heading text-foreground">5+ Years</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-muted">Experience</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold font-heading text-foreground">50+ Completed</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-muted">Projects</div>
            </div>
            <div>
              <div className="text-xl md:text-2xl font-bold font-heading text-foreground">100% Rate</div>
              <div className="text-[10px] uppercase font-bold tracking-wider text-muted">Satisfaction</div>
            </div>
          </motion.div>
        </div>

        {/* Hero Visual Mockups */}
        <div className="lg:col-span-5 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.6 }}
            className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl overflow-hidden glass border-2 border-card-border p-3 shadow-2xl"
          >
            {/* Inner avatar background */}
            <motion.div
              initial={{ y: 0, rotate: 0 }}
              animate={{ y: [0, -8, 0, -5, 0], rotate: [0, -1.5, 0, 1, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="w-full h-full rounded-2xl overflow-hidden relative bg-gradient-to-br from-primary/20 via-accent/20 to-background"
            >
              <img
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80"
                alt="Professional developer profile"
                className="w-full h-full object-cover grayscale brightness-95 contrast-105 hover:grayscale-0 transition-all duration-500"
              />
              {/* Overlay elements */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              
              {/* Floating badges */}
              <div className="absolute bottom-4 left-4 right-4 glass p-3.5 rounded-xl border border-card-border flex justify-between items-center text-xs">
                <div>
                  <div className="font-bold text-foreground">Ibrahim Studio</div>
                  <div className="text-[10px] text-muted font-medium">Full-Stack Engineering Services</div>
                </div>
                <div className="flex gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <Star className="w-3.5 h-3.5 fill-current" />
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Decorative shapes */}
          <div className="absolute top-[-20px] right-[-20px] w-24 h-24 rounded-full bg-primary/10 blur-xl animate-float-slow" />
          <div className="absolute bottom-[-20px] left-[-20px] w-24 h-24 rounded-full bg-accent/10 blur-xl animate-float-medium" />
        </div>
      </section>

      {/* 2. STATISTICS SECTION */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCounter value="50+" label="Projects Completed" icon={<Briefcase className="w-6 h-6" />} />
          <StatCounter value="30+" label="Happy Clients" icon={<Users className="w-6 h-6" />} />
          <StatCounter value="5+" label="Years Experience" icon={<Award className="w-6 h-6" />} />
          <StatCounter value="15+" label="Tech Stack Mastered" icon={<Zap className="w-6 h-6" />} />
        </div>
      </section>

      {/* 3. SERVICES OVERVIEW */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="Services Offered"
          title="Conversion-Focused Services For Fast Growth"
          subtitle="I specialize in building high-performance websites that look premium and function flawlessly under heavy traffic."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesSummary.map((srv, idx) => (
            <Card key={idx} className="space-y-4 bg-card-bg/20">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20">
                {srv.icon}
              </div>
              <h3 className="text-lg font-bold font-heading text-foreground">{srv.title}</h3>
              <p className="text-xs text-muted leading-relaxed">{srv.description}</p>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              Explore Packages & Pricing
            </Button>
          </Link>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION */}
      <section className="max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="Portfolio Highlights"
          title="Featured Projects & Case Studies"
          subtitle="A selection of recent projects built to drive client metrics, sales, and modern design standards."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/portfolio">
            <Button variant="outline" icon={<ArrowRight className="w-4 h-4" />}>
              View All Works
            </Button>
          </Link>
        </div>
      </section>

      {/* 5. WORK PROCESS TIMELINE */}
      <section className="max-w-7xl mx-auto px-6 relative">
        <SectionHeading
          badge="My Blueprint"
          title="How We Build Successful Products"
          subtitle="A battle-tested 6-step workflow that ensures your project completes on time, on budget, and to premium standards."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {workProcess.map((proc, idx) => (
            <Card key={idx} hoverGlow={false} className="p-8 relative bg-card-bg/25 border-card-border">
              {/* Number indicator */}
              <div className="absolute top-4 right-4 text-3xl font-extrabold font-mono text-primary/10">
                {proc.step}
              </div>
              <h4 className="text-lg font-bold font-heading text-foreground mb-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {proc.name}
              </h4>
              <p className="text-xs text-muted leading-relaxed">
                {proc.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 6. TRUST & FREELANCE PLATFORMS */}
      <section className="max-w-5xl mx-auto px-6">
        <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/5 via-accent/5 to-background border-primary/20 space-y-8">
          <div className="text-center space-y-4">
            <span className="px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold font-heading uppercase">
              Trust & Badges
            </span>
            <h3 className="text-2xl md:text-3xl font-extrabold font-heading text-foreground">
              Top-Rated Freelance Performance
            </h3>
            <p className="text-xs text-muted max-w-xl mx-auto">
              I partner with businesses both directly and through leading freelance platforms. Here is my current standing across platforms as of 2026.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {/* Upwork */}
            <div className="p-6 rounded-2xl glass border border-card-border text-center space-y-3">
              <h4 className="text-lg font-bold font-heading text-[#14a800]">Upwork</h4>
              <div className="inline-flex px-3 py-1 rounded bg-[#14a800]/10 text-[#14a800] text-[10px] font-bold uppercase">
                Top Rated Plus
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-semibold text-foreground">100% Job Success Rate</div>
                <div className="text-muted">40+ Successful Milestones</div>
              </div>
            </div>

            {/* Fiverr */}
            <div className="p-6 rounded-2xl glass border border-card-border text-center space-y-3">
              <h4 className="text-lg font-bold font-heading text-[#1dbf73]">Fiverr</h4>
              <div className="inline-flex px-3 py-1 rounded bg-[#1dbf73]/10 text-[#1dbf73] text-[10px] font-bold uppercase">
                Fiverr Pro Verified
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-semibold text-foreground">5.0 Star average ratings</div>
                <div className="text-muted">20+ verified agency delivery</div>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="p-6 rounded-2xl glass border border-card-border text-center space-y-3">
              <h4 className="text-lg font-bold font-heading text-[#0a66c2]">LinkedIn</h4>
              <div className="inline-flex px-3 py-1 rounded bg-[#0a66c2]/10 text-[#0a66c2] text-[10px] font-bold uppercase">
                Open to Network
              </div>
              <div className="space-y-1 text-xs">
                <div className="font-semibold text-foreground">2,500+ Industry Contacts</div>
                <div className="text-muted">Direct recommendation letters</div>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 7. TESTIMONIALS SECTION */}
      <section id="testimonials" className="max-w-7xl mx-auto px-6">
        <SectionHeading
          badge="Reviews"
          title="What My Clients Say"
          subtitle="Hear from the founders, operators, and developers who I've partner with to design and engineer premium solutions."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, idx) => (
            <Card key={idx} hoverGlow={false} className="flex flex-col justify-between p-6 bg-card-bg/20">
              <div className="space-y-4">
                {/* Rating stars */}
                <div className="flex gap-1 text-amber-500">
                  {Array.from({ length: test.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                {/* Quote text */}
                <p className="text-xs text-muted leading-relaxed italic">
                  "{test.text}"
                </p>
              </div>

              {/* Client Info */}
              <div className="flex items-center gap-3 pt-6 border-t border-card-border mt-6">
                <img
                  src={test.photo}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h5 className="text-xs font-bold text-foreground">{test.name}</h5>
                  <span className="text-[10px] text-muted">{test.role}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* 8. TECHNOLOGIES PILLS SECTION */}
      <section className="max-w-5xl mx-auto px-6">
        <SectionHeading
          badge="My Toolkit"
          title="Languages, Frameworks & Core Environments"
          subtitle="I keep my stack up-to-date with modern toolkits to optimize build times, page speeds, and responsive performance."
        />

        <div className="flex flex-wrap justify-center gap-3 max-w-3xl mx-auto">
          {skillsPills.map((skill) => (
            <span
              key={skill}
              className="px-4 py-2 text-xs font-semibold rounded-xl glass border border-card-border text-foreground hover:border-primary/30 transition-all hover:bg-primary/5"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* CASE STUDY MODAL DRAWER */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
