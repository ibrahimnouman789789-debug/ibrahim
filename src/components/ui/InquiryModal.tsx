"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronRight, ChevronLeft, Upload, CheckCircle } from "lucide-react";
import Button from "./Button";
import confetti from "canvas-confetti";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    description: "",
    budgetRange: "$3,000 - $5,000",
    timeline: "2 - 4 weeks",
    name: "",
    email: "",
    additionalRequirements: "",
    fileName: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const budgetOptions = [
    "< $1,500",
    "$1,500 - $3,000",
    "$3,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000+"
  ];

  const timelineOptions = [
    "Urgent (< 2 weeks)",
    "Standard (2 - 4 weeks)",
    "Flexible (1 - 2 months)",
    "Ongoing retainer"
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, fileName: e.target.files[0].name });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 4) {
      handleNext();
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSuccess(true);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } else {
        alert("Failed to submit inquiry. Please try again.");
      }
    } catch (error) {
      console.error("Inquiry submission failed:", error);
      alert("Something went wrong. Please check your network connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStep(1);
    setFormData({
      description: "",
      budgetRange: "$3,000 - $5,000",
      timeline: "2 - 4 weeks",
      name: "",
      email: "",
      additionalRequirements: "",
      fileName: ""
    });
    setIsSuccess(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { resetForm(); onClose(); }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl glass rounded-3xl overflow-hidden border border-card-border shadow-2xl z-10 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-6 border-b border-card-border flex justify-between items-center bg-card-bg/20">
              <div>
                <h3 className="text-xl font-bold font-heading">Start Your Project</h3>
                <p className="text-xs text-muted">Let's craft something premium together</p>
              </div>
              <button
                onClick={() => { resetForm(); onClose(); }}
                className="p-1.5 rounded-full hover:bg-muted-bg text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Success State */}
            {isSuccess ? (
              <div className="p-8 text-center flex flex-col items-center justify-center flex-grow overflow-y-auto">
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-6"
                >
                  <CheckCircle className="w-10 h-10" />
                </motion.div>
                <h4 className="text-2xl font-bold font-heading mb-2 text-foreground">Inquiry Received!</h4>
                <p className="text-muted max-w-md mb-8">
                  Thank you, <span className="font-semibold text-foreground">{formData.name}</span>. I have received your request and will review the requirements. Expect a reply in your inbox within 12 hours.
                </p>
                <Button variant="primary" onClick={() => { resetForm(); onClose(); }}>
                  Close Window
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col flex-grow overflow-hidden">
                {/* Progress Bar */}
                <div className="h-1.5 bg-card-border w-full">
                  <motion.div
                    className="h-full bg-gradient-to-r from-primary to-accent"
                    initial={{ width: "25%" }}
                    animate={{ width: `${(step / 4) * 100}%` }}
                    transition={{ duration: 0.3 }}
                  />
                </div>

                {/* Form Fields container (scrollable) */}
                <div className="p-6 md:p-8 flex-grow overflow-y-auto">
                  <AnimatePresence mode="wait">
                    {/* STEP 1 */}
                    {step === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <label className="block text-lg font-semibold font-heading text-foreground">
                          Tell me about your project & goals
                        </label>
                        <p className="text-xs text-muted">What are you looking to build? (e.g. SaaS Dashboard, E-commerce storefront, Business website)</p>
                        <textarea
                          required
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          rows={6}
                          placeholder="Describe the project scope, main goal, key features, and reference websites you like..."
                          className="w-full rounded-2xl border border-card-border bg-background/50 px-4 py-3 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-transparent resize-none h-44 text-sm"
                        />
                      </motion.div>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <label className="block text-lg font-semibold font-heading text-foreground">
                          What is your estimated budget?
                        </label>
                        <p className="text-xs text-muted">Select the pricing tier that matches your investment plans.</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {budgetOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, budgetRange: opt })}
                              className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                                formData.budgetRange === opt
                                  ? "border-primary bg-primary/5 text-foreground font-semibold shadow-sm"
                                  : "border-card-border bg-background/30 text-muted hover:border-muted/50"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                      >
                        <label className="block text-lg font-semibold font-heading text-foreground">
                          What is your desired project timeline?
                        </label>
                        <p className="text-xs text-muted">How fast do you need the final launch?</p>
                        <div className="space-y-3">
                          {timelineOptions.map((opt) => (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setFormData({ ...formData, timeline: opt })}
                              className={`w-full p-4 rounded-2xl text-left border transition-all cursor-pointer flex justify-between items-center ${
                                formData.timeline === opt
                                  ? "border-primary bg-primary/5 text-foreground font-semibold"
                                  : "border-card-border bg-background/30 text-muted hover:border-muted/50"
                              }`}
                            >
                              <span>{opt}</span>
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.timeline === opt ? 'border-primary' : 'border-muted'}`}>
                                {formData.timeline === opt && <div className="w-2.5 h-2.5 rounded-full bg-primary" />}
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <label className="block text-lg font-semibold font-heading text-foreground">
                          Your contact information
                        </label>
                        <p className="text-xs text-muted">Complete the details to finalize the proposal.</p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-muted">Full Name</label>
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              placeholder="John Doe"
                              className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-muted">Email Address</label>
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              placeholder="john@example.com"
                              className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-muted">File Upload / Brief (Mock)</label>
                          <div className="border border-dashed border-card-border hover:border-primary/50 transition-colors rounded-xl p-4 flex flex-col items-center justify-center cursor-pointer relative bg-background/20">
                            <input
                              type="file"
                              onChange={handleFileChange}
                              className="absolute inset-0 opacity-0 cursor-pointer"
                            />
                            <Upload className="w-5 h-5 text-muted mb-1" />
                            <span className="text-xs font-medium text-foreground">
                              {formData.fileName ? formData.fileName : "Drag & drop file or click to browse"}
                            </span>
                            <span className="text-[10px] text-muted mt-1">PDF, DOC, ZIP up to 10MB</span>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-muted">Additional details or integrations</label>
                          <input
                            type="text"
                            value={formData.additionalRequirements}
                            onChange={(e) => setFormData({ ...formData, additionalRequirements: e.target.value })}
                            placeholder="Stripe, user auth, Multi-language support, etc."
                            className="w-full rounded-xl border border-card-border bg-background/50 px-4 py-2.5 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 text-sm"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Footer buttons */}
                <div className="p-6 border-t border-card-border bg-card-bg/20 flex justify-between items-center">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={step === 1}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-muted hover:text-foreground disabled:opacity-30 disabled:pointer-events-none cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Back
                  </button>

                  <Button
                    type="submit"
                    disabled={
                      isSubmitting ||
                      (step === 1 && !formData.description.trim()) ||
                      (step === 4 && (!formData.name.trim() || !formData.email.trim()))
                    }
                    icon={step < 4 ? <ChevronRight className="w-4 h-4" /> : undefined}
                    className="cursor-pointer"
                  >
                    {step < 4 ? "Continue" : isSubmitting ? "Submitting..." : "Send Proposal"}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
