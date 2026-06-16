"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, Check, Sparkles } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  timestamp: string;
}

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Default Q&A options
  const chatOptions = [
    { label: "💰 Pricing estimate", action: "pricing" },
    { label: "⏱️ Typical timeline", action: "timeline" },
    { label: "🛠️ Stack details", action: "stack" },
    { label: "📅 Schedule call", action: "call" }
  ];

  useEffect(() => {
    // Initial welcome message
    setMessages([
      {
        sender: "bot",
        text: "Hi there! I'm Ibrahim Studio's virtual assistant. 🚀 How can I help you accelerate your project today?",
        timestamp: getFormattedTime()
      }
    ]);
  }, []);

  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
    }
    scrollToBottom();
  }, [messages, isOpen, isTyping]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const getFormattedTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleOptionClick = (option: { label: string; action: string }) => {
    // 1. Add user message
    const userMsg: Message = {
      sender: "user",
      text: option.label,
      timestamp: getFormattedTime()
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Simulate bot typing & reply
    setTimeout(() => {
      let botResponse = "";
      if (option.action === "pricing") {
        botResponse = "We work primarily on custom packages starting from $1,499 (Starter landing pages) up to $4,999+ (custom full-stack dashboards or SaaS apps). Feel free to click 'Start Your Project' in the header to get an exact custom proposal!";
      } else if (option.action === "timeline") {
        botResponse = "Standard landing pages take 7-10 days. Multi-page websites with CMS take 2-3 weeks, and complex full-stack web applications with dashboards take 4-6 weeks. Expedited options are available for urgent launches!";
      } else if (option.action === "stack") {
        botResponse = "We build with a modern stack: Next.js 15, React 19, TypeScript, Tailwind CSS on the frontend. For backends, Node.js + Express.js, and MongoDB / PostgreSQL for databases. All deployed on high-speed Vercel or AWS platforms.";
      } else if (option.action === "call") {
        botResponse = "Let's schedule a call to align on details! Drop your contact information in the 'Contact' page, and I'll send an invitation within 12 hours.";
      }

      const botMsg: Message = {
        sender: "bot",
        text: botResponse,
        timestamp: getFormattedTime()
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 select-none">
      {/* Floating Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-primary to-accent text-white shadow-xl shadow-primary/20 cursor-pointer outline-none focus:ring-2 focus:ring-primary/40"
        aria-label="Toggle live chat"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
        
        {/* Unread badge */}
        {!isOpen && unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center border border-background">
            {unreadCount}
          </span>
        )}
      </motion.button>

      {/* Chat Box panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: -20, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50, x: 20 }}
            className="absolute bottom-16 right-0 w-[350px] sm:w-[380px] h-[500px] glass rounded-3xl overflow-hidden border border-card-border shadow-2xl flex flex-col"
          >
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-primary to-accent p-4 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center relative border border-white/10">
                  <Bot className="w-5 h-5" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-primary" />
                </div>
                <div>
                  <div className="font-bold text-sm flex items-center gap-1.5 font-heading">
                    Studio AI Assistant
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] text-white/80">Typically replies instantly</span>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 bg-background/20">
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`flex gap-2.5 max-w-[80%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                    {msg.sender === "bot" && (
                      <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 text-xs">
                        IB
                      </div>
                    )}
                    <div>
                      <div
                        className={`p-3 rounded-2xl text-xs leading-relaxed ${
                          msg.sender === "user"
                            ? "bg-primary text-white rounded-tr-none"
                            : "glass border border-card-border text-foreground rounded-tl-none"
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[9px] text-muted block mt-1 px-1">{msg.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex gap-2.5 max-w-[80%]">
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 border border-primary/20 text-xs">
                      IB
                    </div>
                    <div className="glass border border-card-border p-3.5 rounded-2xl rounded-tl-none flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.2s]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Chat Quick Answers */}
            <div className="p-3 border-t border-card-border bg-card-bg/25">
              <span className="text-[10px] text-muted block mb-2 px-1">Choose a topic to ask:</span>
              <div className="flex flex-wrap gap-1.5">
                {chatOptions.map((opt) => (
                  <button
                    key={opt.action}
                    onClick={() => handleOptionClick(opt)}
                    className="px-2.5 py-1.5 rounded-lg border border-card-border hover:border-primary/40 bg-background/50 hover:bg-primary/5 text-muted hover:text-foreground text-[10px] transition-all cursor-pointer font-medium"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Footer links */}
            <div className="p-3 border-t border-card-border bg-card-bg/10 flex justify-between items-center text-[10px] text-muted px-4">
              <span>Looking for a direct line?</span>
              <a
                href="https://wa.me/1234567890" // placeholder whatsapp number
                target="_blank"
                rel="noreferrer"
                className="font-bold text-primary hover:underline cursor-pointer"
              >
                Chat on WhatsApp ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
