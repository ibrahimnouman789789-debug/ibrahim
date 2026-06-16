"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Send, CheckCircle2, MessageCircle } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "../ui/Icons";
import Button from "../ui/Button";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setIsSubscribed(true);
        setEmail("");
      } else {
        const data = await response.json();
        alert(data.error || "Subscription failed. Please try again.");
      }
    } catch (err) {
      console.error("Newsletter error:", err);
      alert("Something went wrong. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-card-border bg-card-bg/10 relative overflow-hidden py-16">
      {/* Decorative Blur Circle */}
      <div className="absolute right-[-100px] bottom-[-100px] w-[300px] h-[300px] rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute left-[-100px] top-[-100px] w-[300px] h-[300px] rounded-full bg-accent/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        {/* Brand Section */}
        <div className="lg:col-span-5 space-y-6">
          <Link href="/" className="text-2xl font-bold tracking-tight text-foreground font-heading">
            Ibrahim<span className="text-primary">.</span>Studio
          </Link>
          <p className="text-sm text-muted max-w-sm leading-relaxed">
            Building modern, premium, and conversion-focused full-stack web applications for startups, businesses, and entrepreneurs.
          </p>

          {/* Newsletter Box */}
          <div className="space-y-3 max-w-md">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Subscribe to my newsletter</h4>
            <p className="text-xs text-muted">Weekly coding tutorials, freelancing strategies, and conversion blueprints.</p>
            
            {isSubscribed ? (
              <div className="flex items-center gap-2 text-emerald-500 text-sm font-semibold bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 max-w-sm">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed! Check your inbox soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 max-w-sm">
                <input
                  type="email"
                  required
                  placeholder="name@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow rounded-xl border border-card-border bg-background px-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-primary hover:bg-primary-hover text-white p-2.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Navigation Grid Links */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
          {/* Sitemap */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Sitemap</h4>
            <ul className="space-y-2.5 text-xs text-muted">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Me</Link></li>
              <li><Link href="/services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-primary transition-colors">My Portfolio</Link></li>
              <li><Link href="/skills" className="hover:text-primary transition-colors">Technical Skills</Link></li>
            </ul>
          </div>

          {/* Hire Me Profiles */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Freelance Profiles</h4>
            <ul className="space-y-2.5 text-xs text-muted">
              <li>
                <a href="https://upwork.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  Upwork Profile ↗
                </a>
              </li>
              <li>
                <a href="https://fiverr.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  Fiverr Profile ↗
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center gap-1.5">
                  GitHub Profile ↗
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Methods */}
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-foreground">Direct Lines</h4>
            <ul className="space-y-2.5 text-xs text-muted">
              <li>
                <a href="mailto:ibrahimnouman789789@gmail.com" className="hover:text-primary transition-colors">
                  ibrahimnouman789789@gmail.com
                </a>
              </li>
              <li>
                <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
                  WhatsApp: Chat Now
                </a>
              </li>
              <li>
                <span className="block text-[10px] text-emerald-500 font-semibold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded w-max mt-2">
                  🟢 Available for work
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyrights and Social Icons */}
      <div className="max-w-7xl mx-auto px-6 border-t border-card-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 relative z-10 text-xs text-muted">
        <div>
          © {new Date().getFullYear()} Ibrahim Studio. Built with Next.js, React, Tailwind CSS, & Framer Motion.
        </div>
        
        {/* Social Icons */}
        <div className="flex gap-4">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors" aria-label="LinkedIn">
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors" aria-label="GitHub">
            <GithubIcon className="w-4 h-4" />
          </a>
          <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" className="hover:text-foreground transition-colors" aria-label="WhatsApp">
            <MessageCircle className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
