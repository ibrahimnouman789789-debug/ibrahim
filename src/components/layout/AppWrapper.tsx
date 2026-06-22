"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/context/ThemeContext";
import Header from "./Header";
import Footer from "./Footer";
import LiveChat from "../ui/LiveChat";
import BackToTop from "../ui/BackToTop";
import InquiryModal from "../ui/InquiryModal";
import LoadingScreen from "../ui/LoadingScreen";
import { SITE } from "@/lib/site";

export default function AppWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const isDashboard = pathname?.startsWith("/dashboard");

  useEffect(() => {
    const handleOpenInquiry = () => {
      setIsInquiryOpen(true);
    };

    window.addEventListener("open-inquiry-modal", handleOpenInquiry);
    return () => window.removeEventListener("open-inquiry-modal", handleOpenInquiry);
  }, []);

  return (
    <ThemeProvider>
      <LoadingScreen />

      {/* Main layout wrapper */}
      <div className="min-h-screen flex flex-col relative bg-background text-foreground">
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[10000] -translate-y-20 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white shadow-lg focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-primary/50"
        >
          Skip to content
        </a>

        {/* Animated Background Gradients */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 dark:bg-primary/10 blur-[120px] animate-pulse [animation-duration:12s]" />
          <div className="absolute bottom-[20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-accent/5 dark:bg-accent/10 blur-[150px] animate-pulse [animation-duration:15s]" />
        </div>

        {/* Global sticky header - hidden on dashboard */}
        {!isDashboard && <Header />}

        {/* Page Content */}
        <main id="main-content" className={`flex-grow z-10 relative ${!isDashboard ? "pt-24" : ""}`}>{children}</main>

        {/* Global footer - hidden on dashboard */}
        {!isDashboard && <Footer />}

        {/* Global widgets - hidden on dashboard */}
        {!isDashboard && <LiveChat />}
        <BackToTop />
        <InquiryModal isOpen={isInquiryOpen} onClose={() => setIsInquiryOpen(false)} />
      </div>
    </ThemeProvider>
  );
}
