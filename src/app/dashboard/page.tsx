"use client";

import React from "react";
import {
    TrendingUp,
    TrendingDown,
    Users,
    Eye,
    MousePointerClick,
    Clock,
    MoreHorizontal,
} from "lucide-react";

const stats = [
    {
        label: "Total Visitors",
        value: "24,891",
        change: "+12.5%",
        trend: "up",
        icon: Users,
        bg: "bg-indigo-50 dark:bg-indigo-500/10",
    },
    {
        label: "Page Views",
        value: "89,432",
        change: "+8.2%",
        trend: "up",
        icon: Eye,
        bg: "bg-emerald-50 dark:bg-emerald-500/10",
    },
    {
        label: "Click Rate",
        value: "4.67%",
        change: "-2.4%",
        trend: "down",
        icon: MousePointerClick,
        bg: "bg-amber-50 dark:bg-amber-500/10",
    },
    {
        label: "Avg. Session",
        value: "3m 42s",
        change: "+5.7%",
        trend: "up",
        icon: Clock,
        bg: "bg-rose-50 dark:bg-rose-500/10",
    },
];

const recentProjects = [
    {
        name: "SaaS Dashboard Pro",
        status: "Completed",
        statusColor: "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10",
        progress: 100,
        date: "Jun 15",
    },
    {
        name: "E-Commerce Platform",
        status: "In Progress",
        statusColor: "text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-500/10",
        progress: 65,
        date: "Jun 12",
    },
    {
        name: "Portfolio Redesign",
        status: "Review",
        statusColor: "text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-500/10",
        progress: 90,
        date: "Jun 10",
    },
    {
        name: "Mobile App UI Kit",
        status: "Planning",
        statusColor: "text-purple-600 bg-purple-50 dark:text-purple-400 dark:bg-purple-500/10",
        progress: 25,
        date: "Jun 8",
    },
];

const recentMessages = [
    {
        name: "Sarah Johnson",
        message: "Hey, I'm interested in your web development services...",
        time: "2 min ago",
        avatar: "SJ",
        unread: true,
    },
    {
        name: "Mike Chen",
        message: "The dashboard looks amazing! Can we schedule a call?",
        time: "1 hour ago",
        avatar: "MC",
        unread: true,
    },
    {
        name: "Emily Davis",
        message: "Thanks for the quick response on the project...",
        time: "3 hours ago",
        avatar: "ED",
        unread: false,
    },
    {
        name: "Alex Kumar",
        message: "I've reviewed the proposal and I'm ready to move forward.",
        time: "Yesterday",
        avatar: "AK",
        unread: false,
    },
];

export default function DashboardOverview() {
    return (
        <div className="space-y-6">
            {/* Page header */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
                    Dashboard Overview
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                    Welcome back, Ibrahim. Here's what's happening today.
                </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div
                            key={stat.label}
                            className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/20 transition-all duration-300"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                                    <Icon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                                </div>
                                <span
                                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${stat.trend === "up"
                                            ? "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10"
                                            : "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10"
                                        }`}
                                >
                                    {stat.trend === "up" ? (
                                        <TrendingUp className="w-3 h-3" />
                                    ) : (
                                        <TrendingDown className="w-3 h-3" />
                                    )}
                                    {stat.change}
                                </span>
                            </div>
                            <p className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
                                {stat.value}
                            </p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                {stat.label}
                            </p>
                        </div>
                    );
                })}
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {/* Traffic Overview */}
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold font-heading">Traffic Overview</h2>
                        <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all">
                            <MoreHorizontal className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { label: "Direct", value: 45, color: "bg-indigo-500" },
                            { label: "Organic Search", value: 28, color: "bg-emerald-500" },
                            { label: "Referral", value: 15, color: "bg-amber-500" },
                            { label: "Social Media", value: 12, color: "bg-rose-500" },
                        ].map((item) => (
                            <div key={item.label}>
                                <div className="flex items-center justify-between text-sm mb-1.5">
                                    <span className="font-medium text-gray-700 dark:text-gray-300">
                                        {item.label}
                                    </span>
                                    <span className="text-gray-500 dark:text-gray-400">
                                        {item.value}%
                                    </span>
                                </div>
                                <div className="w-full h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${item.color}`}
                                        style={{ width: `${item.value}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold font-heading">Recent Activity</h2>
                        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                            View All
                        </button>
                    </div>
                    <div className="space-y-4">
                        {[
                            { action: "New project created", desc: "SaaS Dashboard Pro", time: "2 hours ago" },
                            { action: "Message received", desc: "From Sarah Johnson", time: "4 hours ago" },
                            { action: "Portfolio updated", desc: "Added 3 new projects", time: "Yesterday" },
                            { action: "Analytics report", desc: "Weekly report generated", time: "Yesterday" },
                            { action: "System backup", desc: "Database backed up", time: "2 days ago" },
                        ].map((activity, i) => (
                            <div
                                key={i}
                                className="flex items-start gap-3 pb-4 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
                            >
                                <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2 shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                        {activity.action}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                        {activity.desc}
                                    </p>
                                </div>
                                <span className="text-xs text-gray-400 shrink-0">{activity.time}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom row: Projects + Messages */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                {/* Projects */}
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold font-heading">Recent Projects</h2>
                        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                            View All
                        </button>
                    </div>
                    <div className="space-y-4">
                        {recentProjects.map((project) => (
                            <div
                                key={project.name}
                                className="flex items-center justify-between pb-4 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                                        {project.name}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1.5">
                                        <div className="w-full max-w-[120px] h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full rounded-full bg-indigo-500"
                                                style={{ width: `${project.progress}%` }}
                                            />
                                        </div>
                                        <span className="text-xs text-gray-400">{project.progress}%</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 ml-3">
                                    <span
                                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${project.statusColor}`}
                                    >
                                        {project.status}
                                    </span>
                                    <span className="text-xs text-gray-400">{project.date}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Messages */}
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <div className="flex items-center justify-between mb-5">
                        <h2 className="text-lg font-bold font-heading">Recent Messages</h2>
                        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                            View All
                        </button>
                    </div>
                    <div className="space-y-3">
                        {recentMessages.map((msg) => (
                            <div
                                key={msg.name}
                                className="flex items-start gap-3 pb-3 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800/30 -mx-2 px-2 rounded-lg transition-all"
                            >
                                <div
                                    className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${msg.unread
                                            ? "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400"
                                            : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
                                        }`}
                                >
                                    {msg.avatar}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p
                                            className={`text-sm ${msg.unread
                                                    ? "font-semibold text-gray-900 dark:text-gray-100"
                                                    : "font-medium text-gray-700 dark:text-gray-300"
                                                }`}
                                        >
                                            {msg.name}
                                        </p>
                                        {msg.unread && (
                                            <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0" />
                                        )}
                                    </div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                                        {msg.message}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-0.5">{msg.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}