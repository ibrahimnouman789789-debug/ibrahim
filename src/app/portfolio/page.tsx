"use client";

import React, { useState, useMemo } from "react";
import { Search } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { portfolioProjects, Project } from "@/data/portfolioData";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ProjectModal from "@/components/portfolio/ProjectModal";

type CategoryFilter = "All" | "Business Websites" | "E-commerce" | "SaaS" | "Portfolio Websites" | "Landing Pages" | "Dashboards";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: CategoryFilter[] = [
    "All",
    "Business Websites",
    "E-commerce",
    "SaaS",
    "Portfolio Websites",
    "Landing Pages",
    "Dashboards",
  ];

  // Filtering projects based on category and search query
  const filteredProjects = useMemo(() => {
    return portfolioProjects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;
      
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.technologies.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-12">
      {/* Header info */}
      <SectionHeading
        badge="My Gallery"
        title="Recent Client Achievements"
        subtitle="Explore case studies of responsive websites, full-stack applications, and dashboard setups engineered to perform."
      />

      {/* Filters and Search Bar Container */}
      <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-card-bg/10 glass border border-card-border p-4 rounded-2xl">
        {/* Category pills */}
        <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-sm shadow-primary/20"
                  : "bg-background/40 text-muted hover:text-foreground hover:bg-muted-bg/50 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search by title, stack, etc..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-card-border bg-background text-xs text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-transparent"
          />
        </div>
      </div>

      {/* Projects Grid list */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 glass border border-card-border rounded-2xl bg-card-bg/5 space-y-2">
          <p className="text-sm font-semibold text-foreground">No projects match your criteria.</p>
          <p className="text-xs text-muted">Try clearing the search query or selecting a different category.</p>
        </div>
      )}

      {/* Case studies details Modal popup */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
