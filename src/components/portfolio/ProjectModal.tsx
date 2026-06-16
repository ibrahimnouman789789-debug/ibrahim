"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Globe, CheckCircle2, Calendar, Target, Code } from "lucide-react";
import { GithubIcon } from "../ui/Icons";
import { Project } from "@/data/portfolioData";
import Button from "../ui/Button";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        />

        {/* Modal Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl glass rounded-3xl overflow-hidden border border-card-border shadow-2xl z-10 flex flex-col max-h-[90vh]"
        >
          {/* Scrollable Container */}
          <div className="overflow-y-auto flex-grow">
            {/* Cover Image & Close Button */}
            <div className="relative aspect-video w-full bg-muted-bg">
              <img
                src={project.imageUrl}
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/30" />
              
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/50 hover:bg-black/80 text-white transition-colors cursor-pointer border border-white/10"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title Overlay */}
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary text-white mb-2 shadow-lg shadow-primary/20">
                  {project.category}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-heading text-white drop-shadow-md">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Core Info & Case Study */}
            <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Story & Features */}
              <div className="lg:col-span-8 space-y-6">
                {/* Description */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
                    <Target className="w-5 h-5 text-primary" />
                    Project Case Study
                  </h4>
                  <p className="text-sm text-muted leading-relaxed whitespace-pre-line">
                    {project.longDescription}
                  </p>
                </div>

                {/* Features List */}
                <div className="space-y-3">
                  <h4 className="text-lg font-bold font-heading text-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    Key Features Developed
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start text-xs text-muted">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Metrics & Stack */}
              <div className="lg:col-span-4 space-y-6">
                {/* Project Specs */}
                <div className="glass border border-card-border p-5 rounded-2xl space-y-4 bg-card-bg/20">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-muted flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Completed</span>
                    <span className="font-semibold text-foreground">{project.completionDate}</span>
                  </div>
                  <div className="h-px bg-card-border" />
                  <div className="space-y-2">
                    <span className="text-xs text-muted flex items-center gap-1.5"><Code className="w-4 h-4" /> Tech Stack</span>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="text-[10px] font-semibold text-foreground bg-muted-bg px-2.5 py-1 rounded-lg">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Client Results Card */}
                {project.clientResults && (
                  <div className="border border-emerald-500/20 bg-emerald-500/5 p-5 rounded-2xl space-y-2">
                    <h5 className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Client Outcomes</h5>
                    <p className="text-xs font-semibold text-foreground leading-relaxed">
                      "{project.clientResults}"
                    </p>
                  </div>
                )}

                {/* Links */}
                <div className="flex gap-3">
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="primary" size="sm" className="w-full" icon={<Globe className="w-4 h-4" />}>
                      Live Demo
                    </Button>
                  </a>
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full" icon={<GithubIcon className="w-4 h-4" />}>
                      GitHub
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
