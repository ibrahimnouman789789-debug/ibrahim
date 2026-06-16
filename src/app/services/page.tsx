"use client";

import React, { useState } from "react";
import { Check, HelpCircle, ChevronDown, ChevronUp, Star, Calendar, Clock, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeading from "@/components/ui/SectionHeading";
import { pricingPackages, comparisonFeatures, faqs } from "@/data/servicesData";

// FAQ Accordion Component
function FaqItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-card-border py-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left py-2 text-foreground font-semibold font-heading hover:text-primary transition-colors cursor-pointer text-sm md:text-base"
      >
        <span>{question}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
      </button>
      
      {isOpen && (
        <div className="text-xs md:text-sm text-muted leading-relaxed pt-2 pb-4 pr-6">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function ServicesPage() {
  const triggerInquiry = () => {
    window.dispatchEvent(new Event("open-inquiry-modal"));
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-24">
      {/* Packages Grid */}
      <section className="space-y-12">
        <SectionHeading
          badge="Pricing Tiers"
          title="Premium Development Packages"
          subtitle="Select a package designed to scale your brand presence, attract customers, and automate workflow operations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {pricingPackages.map((pkg, idx) => (
            <Card
              key={idx}
              hoverGlow={pkg.popular}
              className={`flex flex-col justify-between p-8 relative ${
                pkg.popular
                  ? "border-primary bg-primary/5 dark:bg-primary/5 lg:-translate-y-4 shadow-xl"
                  : "bg-card-bg/25 border-card-border"
              }`}
            >
              {/* Popular Tag badge */}
              {pkg.popular && (
                <span className="absolute top-4 right-4 bg-primary text-white text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow-md shadow-primary/20">
                  Most Popular
                </span>
              )}

              {/* Package Header */}
              <div className="space-y-4">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">{pkg.name}</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl md:text-5xl font-extrabold font-heading text-foreground">{pkg.price}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-muted font-semibold bg-muted-bg/50 px-2.5 py-1.5 rounded-lg w-max">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Delivery: {pkg.deliveryTime}</span>
                </div>
                <p className="text-xs text-muted leading-relaxed pt-2">
                  {pkg.description}
                </p>
                
                <div className="h-px bg-card-border my-6" />

                {/* Features List */}
                <ul className="space-y-3.5">
                  {pkg.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-muted">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="pt-8 mt-auto">
                <Button
                  variant={pkg.popular ? "primary" : "outline"}
                  onClick={triggerInquiry}
                  className="w-full cursor-pointer"
                >
                  {pkg.ctaText}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Comparison Matrix Table */}
      <section className="space-y-12">
        <SectionHeading
          badge="The Matrix"
          title="Compare Package Deliverables"
          subtitle="Explore the exact features included in each tier to select the best fit for your project requirements."
        />

        <div className="overflow-x-auto rounded-2xl glass border border-card-border shadow-md">
          <table className="w-full border-collapse text-left text-xs md:text-sm">
            <thead>
              <tr className="bg-card-bg/20 border-b border-card-border font-bold font-heading text-foreground">
                <th className="p-4 md:p-5">Core Features</th>
                <th className="p-4 md:p-5">Starter</th>
                <th className="p-4 md:p-5">Professional</th>
                <th className="p-4 md:p-5">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-card-border text-muted">
              {comparisonFeatures.map((feat, idx) => (
                <tr key={idx} className="hover:bg-muted-bg/20 transition-colors">
                  <td className="p-4 font-semibold text-foreground">{feat.name}</td>
                  <td className="p-4">
                    {typeof feat.starter === "boolean" ? (
                      feat.starter ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <span className="text-muted-bg">—</span>
                    ) : (
                      feat.starter
                    )}
                  </td>
                  <td className="p-4">
                    {typeof feat.pro === "boolean" ? (
                      feat.pro ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <span className="text-muted-bg">—</span>
                    ) : (
                      feat.pro
                    )}
                  </td>
                  <td className="p-4">
                    {typeof feat.premium === "boolean" ? (
                      feat.premium ? <Check className="w-4.5 h-4.5 text-emerald-500" /> : <span className="text-muted-bg">—</span>
                    ) : (
                      feat.premium
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="max-w-4xl mx-auto space-y-12">
        <SectionHeading
          badge="FAQs"
          title="Frequently Asked Questions"
          subtitle="Got questions about milestones, support, stack details, or project delivery? Check my quick replies below."
        />

        <div className="glass border border-card-border p-6 md:p-8 rounded-3xl bg-card-bg/10 divide-y divide-card-border">
          {faqs.map((faq, idx) => (
            <FaqItem key={idx} question={faq.question} answer={faq.answer} />
          ))}
        </div>
      </section>
    </div>
  );
}
