"use client";
import React from "react";
import { Plus, Search, Filter, FolderKanban, Clock, CheckCircle2, AlertCircle } from "lucide-react";

const projects = [
  { name: "SaaS Dashboard Pro", description: "A comprehensive analytics dashboard for SaaS businesses with real-time data visualization.", status: "Completed", statusColor: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10", statusIcon: CheckCircle2, progress: 100, team: ["JD", "AK", "ML"], tasks: { total: 24, completed: 24 }, dueDate: "Jun 15, 2026", priority: "High", priorityColor: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10" },
  { name: "E-Commerce Platform", description: "Full-featured e-commerce solution with payment integration and inventory management.", status: "In Progress", statusColor: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/10", statusIcon: Clock, progress: 65, team: ["SN", "RK"], tasks: { total: 32, completed: 21 }, dueDate: "Aug 10, 2026", priority: "High", priorityColor: "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10" },
  { name: "Portfolio Redesign", description: "Modern portfolio website redesign with improved UX, dark mode, and performance optimization.", status: "Review", statusColor: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10", statusIcon: AlertCircle, progress: 90, team: ["JD"], tasks: { total: 18, completed: 16 }, dueDate: "Jun 22, 2026", priority: "Medium", priorityColor: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/10" },
  { name: "Mobile App UI Kit", description: "Comprehensive UI component library for mobile applications with Figma source files.", status: "Planning", statusColor: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-500/10", statusIcon: AlertCircle, progress: 25, team: ["ML", "SN", "RK", "AK"], tasks: { total: 40, completed: 10 }, dueDate: "Sep 5, 2026", priority: "Low", priorityColor: "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-500/10" },
  { name: "Blog Engine CMS", description: "Headless CMS for blog management with markdown support, SEO tools, and media library.", status: "In Progress", statusColor: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/10", statusIcon: Clock, progress: 45, team: ["AK", "JD"], tasks: { total: 28, completed: 13 }, dueDate: "Jul 28, 2026", priority: "Medium", priorityColor: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/10" },
  { name: "Analytics Dashboard", description: "Real-time analytics dashboard with customizable widgets, reports, and data export features.", status: "Planning", statusColor: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-500/10", statusIcon: AlertCircle, progress: 10, team: ["RK", "ML", "SN"], tasks: { total: 36, completed: 4 }, dueDate: "Oct 1, 2026", priority: "Low", priorityColor: "text-green-600 bg-green-50 dark:text-green-400 dark:bg-green-500/10" },
];

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div><h1 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Projects</h1><p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Manage and track all your ongoing projects.</p></div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"><Plus className="w-4 h-4" /> New Project</button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2 flex-1 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-xl px-3 py-2"><Search className="w-4 h-4 text-gray-400" /><input type="text" placeholder="Search projects..." className="bg-transparent outline-none w-full text-sm text-gray-600 dark:text-gray-300 placeholder:text-gray-400" /></div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"><Filter className="w-4 h-4" /> Filters</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6">
        {projects.map((project) => {
          const StatusIcon = project.statusIcon;
          return (
            <div key={project.name} className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/20 transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 flex items-center justify-center"><FolderKanban className="w-5 h-5 text-indigo-600 dark:text-indigo-400" /></div>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${project.priorityColor}`}>{project.priority}</span>
              </div>
              <h3 className="text-base font-bold font-heading text-gray-900 dark:text-gray-100">{project.name}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5 line-clamp-2">{project.description}</p>
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1.5"><span className="text-gray-500 dark:text-gray-400">Progress</span><span className="font-medium text-gray-700 dark:text-gray-300">{project.progress}%</span></div>
                <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 transition-all duration-500" style={{ width: `${project.progress}%` }} /></div>
              </div>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                <div className="flex items-center gap-1.5"><StatusIcon className="w-4 h-4" /><span className={`text-xs font-medium ${project.statusColor.split(" ").slice(0, 2).join(" ")}`}>{project.status}</span></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">{project.tasks.completed}/{project.tasks.total} tasks</span>
              </div>
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center"><div className="flex -space-x-2">{project.team.map((initial, i) => (<div key={i} className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-500/20 border-2 border-white dark:border-gray-900 flex items-center justify-center text-[10px] font-bold text-indigo-600 dark:text-indigo-400">{initial}</div>))}</div></div>
                <span className="text-xs text-gray-500 dark:text-gray-400">Due {project.dueDate}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}