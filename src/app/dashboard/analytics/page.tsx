"use client";
import React from "react";
import { TrendingUp, TrendingDown, Users, Eye, MousePointerClick, Clock, ArrowUpRight, Calendar, Download, MoreHorizontal } from "lucide-react";

const metrics = [
    { label: "Bounce Rate", value: "32.4%", change: "-3.2%", trend: "up", icon: TrendingDown, bg: "bg-emerald-50 dark:bg-emerald-500/10" },
    { label: "Session Duration", value: "4m 12s", change: "+8.1%", trend: "up", icon: Clock, bg: "bg-indigo-50 dark:bg-indigo-500/10" },
    { label: "Pages / Session", value: "3.8", change: "+2.3%", trend: "up", icon: Eye, bg: "bg-amber-50 dark:bg-amber-500/10" },
    { label: "Conversion Rate", value: "5.2%", change: "+1.4%", trend: "up", icon: TrendingUp, bg: "bg-rose-50 dark:bg-rose-500/10" },
];

const pageViewsData = [
    { page: "/", views: 12450, change: "+15%" },
    { page: "/portfolio", views: 8930, change: "+22%" },
    { page: "/services", views: 6540, change: "+8%" },
    { page: "/blog", views: 5120, change: "+31%" },
    { page: "/about", views: 3890, change: "-5%" },
    { page: "/contact", views: 2760, change: "+12%" },
];

const weeklyData = [
    { day: "Mon", visitors: 1200, pageviews: 3400 },
    { day: "Tue", visitors: 1350, pageviews: 3800 },
    { day: "Wed", visitors: 1100, pageviews: 3200 },
    { day: "Thu", visitors: 1500, pageviews: 4200 },
    { day: "Fri", visitors: 1400, pageviews: 3900 },
    { day: "Sat", visitors: 900, pageviews: 2500 },
    { day: "Sun", visitors: 850, pageviews: 2300 },
];

export default function AnalyticsPage() {
    const maxVisitors = Math.max(...weeklyData.map((d) => d.visitors));
    const maxPageviews = Math.max(...weeklyData.map((d) => d.pageviews));
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Analytics</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">Track your website performance and traffic metrics.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"><Calendar className="w-4 h-4" /> Last 7 Days</button>
                    <button className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-[#111827] border border-gray-200 dark:border-gray-800 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"><Download className="w-4 h-4" /> Export</button>
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {metrics.map((metric) => {
                    const Icon = metric.icon;
                    return (
                        <div key={metric.label} className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:shadow-lg hover:shadow-gray-200/50 dark:hover:shadow-black/20 transition-all duration-300">
                            <div className="flex items-center justify-between mb-3">
                                <div className={`w-10 h-10 rounded-xl ${metric.bg} flex items-center justify-center`}><Icon className="w-5 h-5 text-gray-700 dark:text-gray-300" /></div>
                                <span className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${metric.trend === "up" ? "text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10" : "text-red-600 bg-red-50 dark:text-red-400 dark:bg-red-500/10"}`}>
                                    {metric.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                    {metric.change}
                                </span>
                            </div>
                            <p className="text-2xl md:text-3xl font-bold font-heading tracking-tight">{metric.value}</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{metric.label}</p>
                        </div>
                    );
                })}
            </div>
            <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                <div className="flex items-center justify-between mb-6"><h2 className="text-lg font-bold font-heading">Weekly Traffic</h2><button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"><MoreHorizontal className="w-5 h-5" /></button></div>
                <div className="flex items-end justify-between gap-2 md:gap-4 h-48">
                    {weeklyData.map((day) => (
                        <div key={day.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                            <div className="flex items-end gap-1 w-full h-40">
                                <div className="flex-1 bg-indigo-500/80 rounded-t-md hover:bg-indigo-500 transition-all" style={{ height: `${(day.visitors / maxVisitors) * 100}%` }} />
                                <div className="flex-1 bg-cyan-500/80 rounded-t-md hover:bg-cyan-500 transition-all" style={{ height: `${(day.pageviews / maxPageviews) * 100}%` }} />
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">{day.day}</span>
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400"><span className="w-3 h-3 rounded bg-indigo-500/80" /> Visitors</div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400"><span className="w-3 h-3 rounded bg-cyan-500/80" /> Page Views</div>
                </div>
            </div>
            <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                <div className="flex items-center justify-between mb-5"><h2 className="text-lg font-bold font-heading">Top Pages</h2><button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">View All</button></div>
                <table className="w-full text-sm">
                    <thead><tr className="border-b border-gray-100 dark:border-gray-800">
                        <th className="text-left py-3 px-2 font-medium text-gray-500 dark:text-gray-400">Page</th>
                        <th className="text-right py-3 px-2 font-medium text-gray-500 dark:text-gray-400">Views</th>
                        <th className="text-right py-3 px-2 font-medium text-gray-500 dark:text-gray-400">Change</th>
                    </tr></thead>
                    <tbody>{pageViewsData.map((item) => (
                        <tr key={item.page} className="border-b border-gray-50 dark:border-gray-800/50 hover:bg-gray-50 dark:hover:bg-gray-800/30 transition-all">
                            <td className="py-3 px-2 font-medium text-gray-900 dark:text-gray-100">{item.page}</td>
                            <td className="py-3 px-2 text-right text-gray-700 dark:text-gray-300">{item.views.toLocaleString()}</td>
                            <td className={`py-3 px-2 text-right font-medium ${item.change.startsWith("+") ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"}`}>{item.change}</td>
                        </tr>
                    ))}</tbody>
                </table>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <h2 className="text-lg font-bold font-heading mb-5">Devices</h2>
                    <div className="space-y-4">
                        {[{ label: "Desktop", value: 55, color: "bg-indigo-500" }, { label: "Mobile", value: 32, color: "bg-emerald-500" }, { label: "Tablet", value: 13, color: "bg-amber-500" }].map((device) => (
                            <div key={device.label}>
                                <div className="flex items-center justify-between text-sm mb-1.5"><span className="font-medium text-gray-700 dark:text-gray-300">{device.label}</span><span className="text-gray-500 dark:text-gray-400">{device.value}%</span></div>
                                <div className="w-full h-2.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden"><div className={`h-full rounded-full ${device.color}`} style={{ width: `${device.value}%` }} /></div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                    <h2 className="text-lg font-bold font-heading mb-5">Top Locations</h2>
                    <div className="space-y-4">
                        {[{ country: "United States", flag: "🇺🇸", visitors: 12450, percent: 42 }, { country: "United Kingdom", flag: "🇬🇧", visitors: 4320, percent: 18 }, { country: "Germany", flag: "🇩🇪", visitors: 2890, percent: 12 }, { country: "Canada", flag: "🇨🇦", visitors: 2450, percent: 10 }, { country: "Australia", flag: "🇦🇺", visitors: 1870, percent: 8 }].map((location) => (
                            <div key={location.country} className="flex items-center gap-3 pb-3 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0">
                                <span className="text-xl">{location.flag}</span>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between text-sm mb-1"><span className="font-medium text-gray-700 dark:text-gray-300">{location.country}</span><span className="text-gray-500 dark:text-gray-400">{location.visitors.toLocaleString()}</span></div>
                                    <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden"><div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500" style={{ width: `${location.percent}%` }} /></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}