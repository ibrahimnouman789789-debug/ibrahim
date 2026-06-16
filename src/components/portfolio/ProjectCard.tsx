"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "@/data/portfolioData";
import Card from "../ui/Card";

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export default function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <Card
      onClick={() => onSelect(project)}
      hoverGlow
      className="p-0 border border-card-border overflow-hidden h-full flex flex-col group cursor-pointer"
    >
      {/* Visual cover container */}
      <div className="relative aspect-video overflow-hidden bg-muted-bg">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Floating Category badge */}
        <span className="absolute top-4 left-4 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-background/90 text-foreground border border-card-border backdrop-blur-sm">
          {project.category}
        </span>
      </div>

      {/* Info details */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between items-start">
            <h4 className="text-lg font-bold font-heading text-foreground group-hover:text-primary transition-colors duration-300">
              {project.title}
            </h4>
            <ArrowUpRight className="w-5 h-5 text-muted group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
          </div>
          <p className="text-xs text-muted line-clamp-2 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech Badges */}
        <div className="flex flex-wrap gap-1 pt-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="text-[9px] font-semibold text-muted bg-muted-bg px-2 py-0.5 rounded"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="text-[9px] font-semibold text-muted bg-muted-bg px-2 py-0.5 rounded">
              +{project.technologies.length - 4} more
            </span>
          )}
        </div>
      </div>
    </Card>
  );
}
