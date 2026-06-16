"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-xl md:text-2xl font-bold tracking-tight text-foreground font-heading">
          Ibrahim<span className="text-primary">.</span>Studio
        </Link>

        {/* Desktop Navigation */}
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

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Light/Dark Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all duration-300 cursor-pointer border border-transparent hover:border-card-border"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <Button variant="primary" size="sm" onClick={triggerInquiry} icon={<ArrowRight className="w-4 h-4" />}>
            Hire Me
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all cursor-pointer border border-card-border"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 rounded-xl hover:bg-muted-bg text-muted hover:text-foreground transition-all cursor-pointer border border-card-border"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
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
