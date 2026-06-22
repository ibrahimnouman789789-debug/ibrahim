"use client";

import React, { useState, useEffect } from "react";
import { Search, Star, Trash2, Archive, Inbox, Send, DollarSign, Clock, ExternalLink } from "lucide-react";

interface InquiryData {
    id: string;
    name: string;
    email: string;
    description: string;
    budgetRange: string;
    timeline: string;
    fileName?: string;
    additionalRequirements?: string;
    submittedAt: string;
}

interface Message {
    id: string;
    name: string;
    email: string;
    subject: string;
    preview: string;
    date: string;
    read: boolean;
    starred: boolean;
    budgetRange: string;
    timeline: string;
    description: string;
    additionalRequirements: string;
    rawDate: string;
}

const tabs = [
    { id: "inbox", label: "Inbox", icon: Inbox },
    { id: "sent", label: "Sent", icon: Send },
    { id: "archived", label: "Archived", icon: Archive },
];

function formatTimeAgo(dateStr: string): string {
    const now = new Date();
    const date = new Date(dateStr);
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function inquiryToMessage(inquiry: InquiryData): Message {
    return {
        id: inquiry.id,
        name: inquiry.name,
        email: inquiry.email,
        subject: `New Project Inquiry — ${inquiry.budgetRange}`,
        preview: inquiry.description.slice(0, 120) + (inquiry.description.length > 120 ? "..." : ""),
        date: formatTimeAgo(inquiry.submittedAt),
        read: false,
        starred: false,
        budgetRange: inquiry.budgetRange,
        timeline: inquiry.timeline,
        description: inquiry.description,
        additionalRequirements: inquiry.additionalRequirements || "",
        rawDate: inquiry.submittedAt,
    };
}

export default function MessagesPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("inbox");
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

    // Fetch inquiries from the API
    useEffect(() => {
        const fetchInquiries = async () => {
            try {
                const res = await fetch("/api/inquiry");
                const json = await res.json();
                if (json.data && Array.isArray(json.data)) {
                    const inquiryMessages = json.data.map(inquiryToMessage);
                    // Sort by most recent first
                    inquiryMessages.sort((a: Message, b: Message) =>
                        new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime()
                    );
                    setMessages(inquiryMessages);
                }
            } catch (err) {
                console.error("Failed to load inquiries:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchInquiries();
    }, []);

    const toggleSelect = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const toggleStar = (id: string) => {
        setMessages((prev) =>
            prev.map((m) => (m.id === id ? { ...m, starred: !m.starred } : m))
        );
    };

    const markAsRead = (id: string) => {
        setMessages((prev) =>
            prev.map((m) => (m.id === id ? { ...m, read: true } : m))
        );
    };

    const deleteSelected = () => {
        setMessages((prev) => prev.filter((m) => !selectedIds.has(m.id)));
        setSelectedIds(new Set());
    };

    const filteredMessages = messages.filter((m) => {
        if (activeTab === "sent") return false;
        const q = searchQuery.toLowerCase();
        return (
            m.name.toLowerCase().includes(q) ||
            m.email.toLowerCase().includes(q) ||
            m.subject.toLowerCase().includes(q) ||
            m.description.toLowerCase().includes(q)
        );
    });

    const unreadCount = messages.filter((m) => !m.read).length;

    return (
        <div className="space-y-4">
            {/* Page header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Messages</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                        Manage your conversations and project inquiries.
                    </p>
                </div>
            </div>

            <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
                {/* Toolbar */}
                <div className="p-3 md:p-4 border-b border-gray-200 dark:border-gray-800 flex flex-col sm:flex-row gap-3">
                    <div className="flex items-center gap-2 flex-1 bg-gray-100 dark:bg-gray-800/50 rounded-xl px-3 py-2 text-sm text-gray-400">
                        <Search className="w-4 h-4" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search messages..."
                            className="bg-transparent outline-none w-full text-gray-600 dark:text-gray-300 placeholder:text-gray-400"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            onClick={deleteSelected}
                            disabled={selectedIds.size === 0}
                            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <Trash2 className="w-4 h-4" />
                            Delete
                        </button>
                        <span className="text-xs text-gray-500 dark:text-gray-400 px-2">
                            {unreadCount} unread
                        </span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-gray-200 dark:border-gray-800">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-all border-b-2 ${isActive
                                    ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                                    : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                                    }`}
                            >
                                <Icon className="w-4 h-4" />
                                {tab.label}
                            </button>
                        );
                    })}
                </div>

                {/* Message list */}
                <div className="divide-y divide-gray-100 dark:divide-gray-800/50 min-h-[200px]">
                    {loading ? (
                        <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                            <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                            <p className="text-sm">Loading messages...</p>
                        </div>
                    ) : filteredMessages.length === 0 ? (
                        <div className="p-12 text-center text-gray-500 dark:text-gray-400">
                            <Inbox className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p className="font-medium">No messages found</p>
                            <p className="text-sm mt-1">
                                {messages.length === 0
                                    ? "No project inquiries yet. When someone submits the inquiry form, their message will appear here."
                                    : "Try a different search or tab."}
                            </p>
                        </div>
                    ) : (
                        filteredMessages.map((message) => (
                            <div
                                key={message.id}
                                onClick={() => {
                                    setSelectedMessage(message);
                                    markAsRead(message.id);
                                }}
                                className={`flex items-start gap-3 p-4 cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-800/30 ${!message.read ? "bg-indigo-50/50 dark:bg-indigo-500/5" : ""
                                    }`}
                            >
                                <input
                                    type="checkbox"
                                    checked={selectedIds.has(message.id)}
                                    onChange={() => toggleSelect(message.id)}
                                    onClick={(e) => e.stopPropagation()}
                                    className="mt-1 rounded border-gray-300 dark:border-gray-600 text-indigo-600 focus:ring-indigo-500"
                                />
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        toggleStar(message.id);
                                    }}
                                    className={`mt-1 shrink-0 transition-all ${message.starred
                                        ? "text-amber-500 fill-amber-500"
                                        : "text-gray-300 dark:text-gray-600 hover:text-amber-400"
                                        }`}
                                >
                                    <Star className={`w-4 h-4 ${message.starred ? "fill-current" : ""}`} />
                                </button>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className={`text-sm ${!message.read ? "font-bold text-gray-900 dark:text-gray-100" : "font-medium text-gray-700 dark:text-gray-300"}`}>
                                            {message.name}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400 shrink-0">{message.date}</span>
                                    </div>
                                    <p className={`text-sm truncate ${!message.read ? "font-semibold text-gray-800 dark:text-gray-200" : "text-gray-600 dark:text-gray-400"}`}>
                                        {message.subject}
                                    </p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
                                        {message.preview}
                                    </p>
                                </div>
                                {!message.read && (
                                    <span className="w-2 h-2 rounded-full bg-indigo-500 shrink-0 mt-2" />
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Message Detail Modal */}
            {selectedMessage && (
                <div
                    className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setSelectedMessage(null)}
                >
                    <div
                        className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <h2 className="text-lg font-bold font-heading text-gray-900 dark:text-gray-100">
                                    {selectedMessage.subject}
                                </h2>
                                <button
                                    onClick={() => setSelectedMessage(null)}
                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-all"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            </div>

                            {/* Contact Info */}
                            <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-800">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold">
                                    {selectedMessage.name.split(" ").map((n: string) => n[0]).join("")}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">{selectedMessage.name}</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">{selectedMessage.email}</p>
                                </div>
                                <span className="ml-auto text-xs text-gray-500 dark:text-gray-400">{selectedMessage.date}</span>
                            </div>

                            {/* Budget & Timeline badges */}
                            <div className="flex flex-wrap gap-2">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20">
                                    <DollarSign className="w-3 h-3" />
                                    {selectedMessage.budgetRange}
                                </span>
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-500/20">
                                    <Clock className="w-3 h-3" />
                                    {selectedMessage.timeline}
                                </span>
                            </div>

                            {/* Project Description */}
                            <div>
                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Project Description</h3>
                                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                                    {selectedMessage.description}
                                </p>
                            </div>

                            {/* Additional Requirements */}
                            {selectedMessage.additionalRequirements && (
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-2">Additional Requirements</h3>
                                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                                        {selectedMessage.additionalRequirements}
                                    </p>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                                <a
                                    href={`mailto:${selectedMessage.email}`}
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Reply via Email
                                </a>
                                <button className="px-4 py-2 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all ml-auto">
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}