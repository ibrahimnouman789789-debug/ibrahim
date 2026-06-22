"use client";

import React from "react";
import {
    User,
    Bell,
    Shield,
    Palette,
    Globe,
    CreditCard,
    Save,
    ChevronRight,
    Smartphone,
    Mail,
} from "lucide-react";

const settingsSections = [
    {
        id: "profile",
        label: "Profile",
        icon: User,
        description: "Manage your personal information and public profile.",
    },
    {
        id: "notifications",
        label: "Notifications",
        icon: Bell,
        description: "Configure how you receive notifications and alerts.",
    },
    {
        id: "security",
        label: "Security",
        icon: Shield,
        description: "Password, 2FA, and security preferences.",
    },
    {
        id: "appearance",
        label: "Appearance",
        icon: Palette,
        description: "Customize the dashboard theme and layout.",
    },
    {
        id: "billing",
        label: "Billing",
        icon: CreditCard,
        description: "Manage your subscription and payment methods.",
    },
];

export default function SettingsPage() {
    const [activeSection, setActiveSection] = React.useState("profile");
    const [formData, setFormData] = React.useState({
        name: "Ibrahim Nouman",
        email: "hello@ibrahimdigital.studio",
        bio: "Premium full-stack web developer specializing in Next.js, React, and modern web technologies.",
        website: "https://ibrahimdigital.studio",
        location: "New York, USA",
        language: "English",
        timezone: "America/New_York",
        emailNotifications: true,
        pushNotifications: false,
        weeklyDigest: true,
        marketingEmails: false,
    });

    const handleChange = (field: string, value: string | boolean) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className="space-y-6">
            {/* Page header */}
            <div>
                <h1 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">
                    Settings
                </h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
                    Manage your account settings and preferences.
                </p>
            </div>

            <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                {/* Sidebar navigation */}
                <div className="lg:w-64 shrink-0">
                    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-3">
                        <nav className="space-y-1">
                            {settingsSections.map((section) => {
                                const Icon = section.icon;
                                const isActive = activeSection === section.id;
                                return (
                                    <button
                                        key={section.id}
                                        onClick={() => setActiveSection(section.id)}
                                        className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${isActive
                                            ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                                            : "text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-gray-200"
                                            }`}
                                    >
                                        <Icon className="w-5 h-5" />
                                        <div className="flex-1 text-left">
                                            <p className="font-medium">{section.label}</p>
                                            <p className="text-xs text-gray-400 hidden md:block mt-0.5">
                                                {section.description}
                                            </p>
                                        </div>
                                        <ChevronRight className="w-4 h-4 opacity-50" />
                                    </button>
                                );
                            })}
                        </nav>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="bg-white dark:bg-[#111827] rounded-2xl border border-gray-200 dark:border-gray-800 p-5 md:p-6">
                        {/* Profile Section */}
                        {activeSection === "profile" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold font-heading">Profile</h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Update your personal details and public profile.
                                    </p>
                                </div>

                                {/* Avatar */}
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                                        IN
                                    </div>
                                    <div>
                                        <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all">
                                            Change Photo
                                        </button>
                                        <p className="text-xs text-gray-500 mt-1">
                                            JPG, PNG or GIF. Max 2MB.
                                        </p>
                                    </div>
                                </div>

                                {/* Form fields */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Full Name
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => handleChange("name", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => handleChange("email", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Bio
                                        </label>
                                        <textarea
                                            rows={3}
                                            value={formData.bio}
                                            onChange={(e) => handleChange("bio", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Website
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.website}
                                            onChange={(e) => handleChange("website", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Location
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.location}
                                            onChange={(e) => handleChange("location", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Language
                                        </label>
                                        <select
                                            value={formData.language}
                                            onChange={(e) => handleChange("language", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        >
                                            <option>English</option>
                                            <option>Spanish</option>
                                            <option>French</option>
                                            <option>German</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                                            Timezone
                                        </label>
                                        <select
                                            value={formData.timezone}
                                            onChange={(e) => handleChange("timezone", e.target.value)}
                                            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                        >
                                            <option value="America/New_York">America/New_York (EST)</option>
                                            <option value="America/Chicago">America/Chicago (CST)</option>
                                            <option value="America/Denver">America/Denver (MST)</option>
                                            <option value="America/Los_Angeles">America/Los_Angeles (PST)</option>
                                            <option value="Europe/London">Europe/London (GMT)</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
                                    <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20">
                                        <Save className="w-4 h-4" />
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Notifications Section */}
                        {activeSection === "notifications" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold font-heading">Notifications</h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Choose how you receive notifications.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {[
                                        {
                                            id: "emailNotifications",
                                            label: "Email Notifications",
                                            description: "Receive notifications via email for important updates.",
                                            icon: Mail,
                                            checked: formData.emailNotifications,
                                        },
                                        {
                                            id: "pushNotifications",
                                            label: "Push Notifications",
                                            description: "Receive push notifications on your browser.",
                                            icon: Smartphone,
                                            checked: formData.pushNotifications,
                                        },
                                        {
                                            id: "weeklyDigest",
                                            label: "Weekly Digest",
                                            description: "Receive a weekly summary of your activity.",
                                            icon: Mail,
                                            checked: formData.weeklyDigest,
                                        },
                                        {
                                            id: "marketingEmails",
                                            label: "Marketing Emails",
                                            description: "Receive emails about new features and promotions.",
                                            icon: Mail,
                                            checked: formData.marketingEmails,
                                        },
                                    ].map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.id}
                                                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800"
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="w-9 h-9 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex items-center justify-center">
                                                        <Icon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                            {item.label}
                                                        </p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                            {item.description}
                                                        </p>
                                                    </div>
                                                </div>
                                                <label className="relative inline-flex items-center cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={item.checked}
                                                        onChange={(e) =>
                                                            handleChange(item.id, e.target.checked)
                                                        }
                                                        className="sr-only peer"
                                                    />
                                                    <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                                </label>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="flex justify-end pt-4 border-t border-gray-100 dark:border-gray-800">
                                    <button className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all shadow-lg shadow-indigo-500/20">
                                        <Save className="w-4 h-4" />
                                        Save Preferences
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Security Section */}
                        {activeSection === "security" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold font-heading">Security</h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Manage your password and security settings.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {/* Password */}
                                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
                                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                            Change Password
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                                    Current Password
                                                </label>
                                                <input
                                                    type="password"
                                                    className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                                    placeholder="Enter current password"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                                    New Password
                                                </label>
                                                <input
                                                    type="password"
                                                    className="w-full px-3 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                                                    placeholder="Enter new password"
                                                />
                                            </div>
                                        </div>
                                        <button className="mt-3 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all">
                                            Update Password
                                        </button>
                                    </div>

                                    {/* 2FA */}
                                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                                                    Two-Factor Authentication
                                                </h3>
                                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                    Add an extra layer of security to your account.
                                                </p>
                                            </div>
                                            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-medium transition-all">
                                                Enable
                                            </button>
                                        </div>
                                    </div>

                                    {/* Sessions */}
                                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
                                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                            Active Sessions
                                        </h3>
                                        <div className="space-y-3">
                                            {[
                                                { device: "Chrome on Windows", location: "New York, US", active: true },
                                                { device: "Safari on iPhone", location: "New York, US", active: false },
                                            ].map((session) => (
                                                <div
                                                    key={session.device}
                                                    className="flex items-center justify-between py-2"
                                                >
                                                    <div>
                                                        <p className="text-sm text-gray-700 dark:text-gray-300">
                                                            {session.device}
                                                        </p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-400">
                                                            {session.location}
                                                        </p>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        {session.active && (
                                                            <span className="text-xs text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium">
                                                                Active
                                                            </span>
                                                        )}
                                                        <button className="text-xs text-red-500 hover:text-red-600 font-medium">
                                                            Revoke
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Appearance Section */}
                        {activeSection === "appearance" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold font-heading">Appearance</h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Customize the look and feel of your dashboard.
                                    </p>
                                </div>

                                <div className="space-y-4">
                                    {/* Theme */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                            Theme
                                        </label>
                                        <div className="grid grid-cols-3 gap-3">
                                            {["Light", "Dark", "System"].map((theme) => (
                                                <button
                                                    key={theme}
                                                    className={`p-4 rounded-xl border-2 transition-all ${theme === "Dark"
                                                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10"
                                                        : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                                                        }`}
                                                >
                                                    <div
                                                        className={`w-full h-16 rounded-lg mb-2 ${theme === "Light"
                                                            ? "bg-gray-100 border border-gray-200"
                                                            : theme === "Dark"
                                                                ? "bg-gray-900 border border-gray-700"
                                                                : "bg-gradient-to-r from-gray-100 to-gray-900 border border-gray-300"
                                                            }`}
                                                    />
                                                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                                                        {theme}
                                                    </p>
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Color Scheme */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                                            Color Scheme
                                        </label>
                                        <div className="flex gap-3">
                                            {[
                                                { color: "Indigo", hex: "#6366f1" },
                                                { color: "Emerald", hex: "#10b981" },
                                                { color: "Rose", hex: "#f43f5e" },
                                                { color: "Amber", hex: "#f59e0b" },
                                                { color: "Violet", hex: "#8b5cf6" },
                                            ].map((scheme) => (
                                                <button
                                                    key={scheme.color}
                                                    className={`w-10 h-10 rounded-full transition-all ${scheme.color === "Indigo"
                                                        ? "ring-2 ring-offset-2 ring-indigo-500 dark:ring-offset-gray-900 scale-110"
                                                        : "hover:scale-110"
                                                        }`}
                                                    style={{ backgroundColor: scheme.hex }}
                                                    title={scheme.color}
                                                />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Sidebar Settings */}
                                    <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
                                        <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                            Sidebar
                                        </h3>
                                        <label className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                                    Collapsed by default
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    Start with the sidebar minimized.
                                                </p>
                                            </div>
                                            <label className="relative inline-flex items-center cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    className="sr-only peer"
                                                />
                                                <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                            </label>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Billing Section */}
                        {activeSection === "billing" && (
                            <div className="space-y-6">
                                <div>
                                    <h2 className="text-xl font-bold font-heading">Billing</h2>
                                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                                        Manage your subscription and payment methods.
                                    </p>
                                </div>

                                {/* Current Plan */}
                                <div className="p-5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="text-sm font-medium text-white/80">Current Plan</p>
                                            <h3 className="text-xl font-bold mt-1">Professional</h3>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold">$29</p>
                                            <p className="text-xs text-white/80">/month</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        {[
                                            "Unlimited projects",
                                            "Advanced analytics",
                                            "Priority support",
                                            "Custom domain",
                                        ].map((feature) => (
                                            <div key={feature} className="flex items-center gap-2 text-sm">
                                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                {feature}
                                            </div>
                                        ))}
                                    </div>
                                    <button className="mt-4 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-xl text-sm font-medium transition-all">
                                        Upgrade Plan
                                    </button>
                                </div>

                                {/* Payment Method */}
                                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800">
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                        Payment Method
                                    </h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                                                VISA
                                            </div>
                                            <div>
                                                <p className="text-sm text-gray-700 dark:text-gray-300">
                                                    Visa ending in 4242
                                                </p>
                                                <p className="text-xs text-gray-500 dark:text-gray-400">
                                                    Expires 12/28
                                                </p>
                                            </div>
                                        </div>
                                        <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                                            Change
                                        </button>
                                    </div>
                                </div>

                                {/* Billing History */}
                                <div>
                                    <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-3">
                                        Billing History
                                    </h3>
                                    <div className="space-y-2">
                                        {[
                                            { date: "Jun 1, 2026", amount: "$29.00", status: "Paid" },
                                            { date: "May 1, 2026", amount: "$29.00", status: "Paid" },
                                            { date: "Apr 1, 2026", amount: "$29.00", status: "Paid" },
                                        ].map((invoice) => (
                                            <div
                                                key={invoice.date}
                                                className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/30 border border-gray-100 dark:border-gray-800"
                                            >
                                                <div>
                                                    <p className="text-sm text-gray-700 dark:text-gray-300">
                                                        {invoice.date}
                                                    </p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                                                        {invoice.amount}
                                                    </span>
                                                    <span className="text-xs text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium">
                                                        {invoice.status}
                                                    </span>
                                                    <button className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline font-medium">
                                                        Download
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
