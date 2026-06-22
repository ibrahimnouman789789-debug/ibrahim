"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import {
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
  Bell,
  MessageSquare,
  ChevronDown,
  Search,
} from "lucide-react";
import Button from "../ui/Button";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Skills", href: "/skills" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ];

  const triggerInquiry = () => {
    setIsMobileMenuOpen(false);
    window.dispatchEvent(new Event("open-inquiry-modal"));
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "py-4 bg-nav-bg/80 backdrop-blur-md border-b border-card-border shadow-sm"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Link href="/" className="text-xl md:text-2xl font-bold tracking-tight text-foreground font-heading">
            Ibrahim<span className="text-primary">.</span>Studio
          </Link>

          <div className="hidden lg:flex items-center gap-3 flex-1 max-w-2xl">
            <div className="flex items-center gap-3 w-full rounded-2xl border border-card-border bg-background/80 px-4 py-2 shadow-sm">
              <Search className="w-5 h-5 text-muted" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Projects..."
                className="w-full bg-transparent outline-none text-sm text-foreground placeholder:text-muted"
                aria-label="Search projects"
              />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <button
              className="p-3 rounded-2xl bg-background/80 border border-card-border text-muted hover:text-foreground hover:border-primary transition-all"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
            </button>
            <button
              className="p-3 rounded-2xl bg-background/80 border border-card-border text-muted hover:text-foreground hover:border-primary transition-all"
              aria-label="Messages"
            >
              <MessageSquare className="w-5 h-5" />
            </button>
            <button
              className="flex items-center gap-2 rounded-2xl border border-card-border bg-background/80 px-4 py-2 text-sm text-muted hover:text-foreground hover:border-primary transition-all"
              aria-label="Open profile menu"
            >
              <span>Profile</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-6">
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide hover:text-primary transition-colors relative ${
                    isActive ? "text-primary" : "text-muted"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute left-0 bottom-[-6px] w-4 h-0.5 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all duration-300 border border-transparent hover:border-card-border"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            <Button variant="primary" size="sm" onClick={triggerInquiry} icon={<ArrowRight className="w-4 h-4" />}>
              Hire Me
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all border border-card-border"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all border border-card-border"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        className={`fixed top-[73px] left-0 right-0 bottom-0 z-30 bg-background/95 backdrop-blur-lg border-t border-card-border lg:hidden transition-transform duration-350 ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col p-8 space-y-6">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-xl font-bold font-heading hover:text-primary transition-colors ${
                  isActive ? "text-primary" : "text-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <div className="h-px bg-card-border my-2" />

          <Button variant="primary" size="md" onClick={triggerInquiry}>
            Hire Me (Start Project)
          </Button>
        </nav>
      </div>
    </header>
  );
}
