"use client";

import React, { useState } from "react";
import { Mail, MessageSquare, PhoneCall, CheckCircle2, MapPin, Clock, Calendar, Sparkles } from "lucide-react";
import { LinkedinIcon } from "@/components/ui/Icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import confetti from "canvas-confetti";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "Custom Website Development",
    budget: "$3,000 - $5,000",
    timeline: "2 - 4 weeks",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const projectTypes = [
    "Custom Website Development",
    "SaaS / Dashboard Development",
    "E-commerce Storefront",
    "Landing Page Design",
    "Website Redesign",
    "SEO & Speed Optimization",
    "Website Support & Maintenance",
    "Other Custom Application",
  ];

  const budgetTiers = [
    "< $1,500",
    "$1,500 - $3,000",
    "$3,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000+",
  ];

  const timelineTiers = [
    "Urgent (< 2 weeks)",
    "Standard (2 - 4 weeks)",
    "Flexible (1 - 2 months)",
    "Ongoing Retainer",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
        setFormData({
          name: "",
          email: "",
          company: "",
          projectType: "Custom Website Development",
          budget: "$3,000 - $5,000",
          timeline: "2 - 4 weeks",
          message: "",
        });
      } else {
        const errorData = await response.json();
        alert(errorData.error || "Form submission failed. Please try again.");
      }
    } catch (err) {
      console.error("Contact form error:", err);
      alert("Something went wrong. Please check your network and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-16">
      {/* Page Heading */}
      <SectionHeading
        badge="Get In Touch"
        title="Let's Build Something Premium"
        subtitle="Submit the inquiry form below or schedule a call, and I will get back to you with a custom proposal within 12 hours."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct info and map placeholder */}
        <div className="lg:col-span-5 space-y-8">
          <Card hoverGlow={false} className="bg-card-bg/20 border-card-border p-6 md:p-8 space-y-6">
            <h3 className="text-xl font-bold font-heading text-foreground">Direct Connections</h3>
            
            {/* Status indicator */}
            <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 w-max text-xs text-emerald-500 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for new projects</span>
            </div>

            {/* Direct Lines */}
            <div className="space-y-4 text-xs md:text-sm">
              <a href="mailto:ibrahimnouman789789@gmail.com" className="flex items-center gap-3.5 text-muted hover:text-primary transition-colors">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Write an email</div>
                  <span>ibrahimnouman789789@gmail.com</span>
                </div>
              </a>

              <a href="tel:03020434911" className="flex items-center gap-3.5 text-muted hover:text-primary transition-colors">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0 border border-primary/20">
                  <PhoneCall className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="font-bold text-foreground">Call / Message</div>
                  <span>03020434911</span>
                </div>
              </a>

              <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="flex items-center gap-3.5 text-muted hover:text-primary transition-colors">
                <div className="w-9 h-9 rounded-lg bg-[#25d366]/10 flex items-center justify-center text-[#25d366] shrink-0 border border-[#25d366]/20">
                  <MessageSquare className="w-4.5 h-4.5" />
                </div>
                <div>
                  <div className="font-bold text-foreground">WhatsApp Chat</div>
                  <span>Typically replies in minutes</span>
                </div>
              </a>

              {/* LinkedIn entry removed per user request */}
            </div>
          </Card>

          {/* Location Vector map card */}
          <Card hoverGlow={false} className="bg-card-bg/25 border-card-border p-6 md:p-8 space-y-6 relative overflow-hidden">
            <h3 className="text-xl font-bold font-heading text-foreground flex items-center gap-2">
              <MapPin className="w-5 h-5 text-primary" />
              Geographic Location
            </h3>
            
            <div className="relative aspect-video w-full rounded-xl bg-muted-bg/50 border border-card-border overflow-hidden flex flex-col items-center justify-center p-4 text-center">
              {/* Styled radial radar animation overlay representing city location */}
              <div className="absolute w-24 h-24 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center animate-ping [animation-duration:4s]" />
              <div className="relative w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white border-2 border-background shadow-lg z-10 shadow-primary/20">
                <MapPin className="w-5 h-5" />
              </div>
              
              <div className="mt-4 z-10 space-y-1">
                <div className="text-xs font-bold text-foreground">New York, USA</div>
                <div className="text-[10px] text-muted">Remote-ready for global collaborations</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="flex gap-2 items-center text-muted">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>Response: Under 12h</span>
              </div>
              <div className="flex gap-2 items-center text-muted">
                <Calendar className="w-4 h-4 text-primary shrink-0" />
                <span>Meetings: Mon - Fri</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="lg:col-span-7">
          <Card hoverGlow={false} className="bg-card-bg/25 border-card-border p-6 md:p-8 space-y-6">
            {isSuccess ? (
              <div className="py-12 text-center flex flex-col items-center justify-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-heading text-foreground">Message Dispatched!</h3>
                <p className="text-xs text-muted max-w-sm">
                  Thanks for getting in touch. I have received your contact details and project details. Expect a structured reply in your inbox shortly.
                </p>
                <Button variant="outline" onClick={() => setIsSuccess(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="text-xl font-bold font-heading text-foreground">Project Inquiry Form</h3>
                
                {/* Personal fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted">Company Name (Optional)</label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  />
                </div>

                {/* Dropdowns selectors */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted">Project Type</label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full rounded-xl border border-card-border bg-background px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-background text-foreground">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted">Investment Budget</label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full rounded-xl border border-card-border bg-background px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      {budgetTiers.map((t) => (
                        <option key={t} value={t} className="bg-background text-foreground">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-muted">Desired Timeline</label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full rounded-xl border border-card-border bg-background px-3 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      {timelineTiers.map((t) => (
                        <option key={t} value={t} className="bg-background text-foreground">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message text area */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-muted">Project message / details *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Briefly describe the features, objectives, and integrations you require..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer"
                  icon={isSubmitting ? undefined : <Sparkles className="w-4 h-4 text-white" />}
                >
                  {isSubmitting ? "Sending inquiry..." : "Send Project Inquiry"}
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
