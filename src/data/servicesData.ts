export interface ServicePackage {
  name: string;
  price: string;
  deliveryTime: string;
  description: string;
  features: string[];
  popular: boolean;
  ctaText: string;
}

export interface ServiceDetail {
  title: string;
  description: string;
  icon: string;
}

export const servicesList: ServiceDetail[] = [
  {
    title: "Custom Website Development",
    description: "Tailor-made websites engineered from scratch to match your specific brand identity and complex workflow needs.",
    icon: "Code"
  },
  {
    title: "SaaS & App Development",
    description: "Fully featured Software-as-a-Service platforms with authentication, subscription payments, database engines, and dashboards.",
    icon: "Cpu"
  },
  {
    title: "E-Commerce Solutions",
    description: "Conversion-optimized online stores featuring lightning fast product searches, secure checkouts, and custom inventory management.",
    icon: "ShoppingBag"
  },
  {
    title: "React & Next.js Development",
    description: "Upgrading your stack to modern frameworks for superior responsiveness, static generation, server rendering, and page speeds.",
    icon: "Layers"
  },
  {
    title: "Landing & Portfolio Pages",
    description: "Highly persuasive, stunning, and conversion-focused one-pagers designed to maximize signups, downloads, or direct inquiries.",
    icon: "Compass"
  },
  {
    title: "WordPress Development & Migration",
    description: "Custom headless WordPress setups, tailored block layouts, or full migrations to modern React frameworks.",
    icon: "Globe"
  },
  {
    title: "SEO & Speed Optimization",
    description: "Analyzing Core Web Vitals to optimize rendering, achieve 90+ Lighthouse scores, and rank higher on Google search pages.",
    icon: "Zap"
  },
  {
    title: "Website Support & Maintenance",
    description: "Routine server upgrades, backups, database optimization, security monitoring, and regular content adjustments.",
    icon: "Shield"
  }
];

export const pricingPackages: ServicePackage[] = [
  {
    name: "Starter Package",
    price: "$1,499",
    deliveryTime: "7-10 Days",
    description: "Perfect for startups and small businesses needing a modern, professional web presence to generate leads.",
    features: [
      "Stunning Single-Page / Landing layout",
      "100% Custom Responsive Design",
      "Interactive Contact Form integration",
      "Basic SEO Optimization",
      "Social Media & Domain Integration",
      "Speed Optimized (95+ Mobile Score)",
      "1 Month Free Support & Edits"
    ],
    popular: false,
    ctaText: "Get Started"
  },
  {
    name: "Professional Package",
    price: "$2,999",
    deliveryTime: "14-21 Days",
    description: "A comprehensive multi-page solution with built-in content management to support growing organizations.",
    features: [
      "Multi-Page Setup (Up to 5 custom pages)",
      "Premium Visual Design & Animations",
      "Headless CMS Integration (Sanity / Keystatic)",
      "Advanced SEO Optimization & Schema Setup",
      "Blog / Resource Library setup",
      "Advanced Forms & Lead Capture Systems",
      "2 Months Free Support & Adjustments"
    ],
    popular: true,
    ctaText: "Choose Professional"
  },
  {
    name: "Premium Package",
    price: "$4,999+",
    deliveryTime: "30-45 Days",
    description: "A fully custom web application tailored to automate business workflows, integrations, and complex features.",
    features: [
      "Full Custom Web App (No limit on pages)",
      "Admin Dashboard & User Portal",
      "Stripe / Payment Gateway Integration",
      "Third-party API / CRM Integrations",
      "Database Setup & User Authentication",
      "Advanced Animations & Interactions",
      "3 Months Dedicated Priority Support"
    ],
    popular: false,
    ctaText: "Let's Build It"
  }
];

export const comparisonFeatures = [
  { name: "Responsive Layouts", starter: true, pro: true, premium: true },
  { name: "Google Speed (90+ score)", starter: true, pro: true, premium: true },
  { name: "SEO Structured Schema", starter: "Basic", pro: "Advanced", premium: "Custom Enterprise" },
  { name: "Page Limits", starter: "1 Page", pro: "Up to 5 Pages", premium: "Unlimited" },
  { name: "CMS Integration", starter: false, pro: "Sanity / Contentful", premium: "Custom Headless/CMS" },
  { name: "Database & Auth", starter: false, pro: false, premium: true },
  { name: "Stripe Payment System", starter: false, pro: "Simple Button", premium: "Full Cart & Subscriptions" },
  { name: "Support Period", starter: "1 Month", pro: "2 Months", premium: "3 Months (Priority)" }
];

export const faqs = [
  {
    question: "Do you offer post-launch support and maintenance?",
    answer: "Yes, every package includes a post-launch support period (1-3 months) where I fix any bugs, apply upgrades, and perform minor copy or layout adjustments. After that, you can opt for a monthly retainer package to keep the site updated."
  },
  {
    question: "Which web technologies do you use for development?",
    answer: "I specialize in Next.js 15, React, Tailwind CSS, and Framer Motion on the frontend, and Node.js, Express, and MongoDB on the backend. This modern stack provides extreme loading speeds, SEO flexibility, and easy scalability."
  },
  {
    question: "Will the site be fully editable by me or my team?",
    answer: "Absolutely! For the Professional and Premium packages, I integrate a headless Content Management System (CMS) like Sanity or Strapi. You'll get an intuitive, visual dashboard where you can add blogs, edit team members, write descriptions, and update prices without editing code."
  },
  {
    question: "Do you integrate third-party tools like Stripe, Salesforce, or Mailchimp?",
    answer: "Yes, I have extensive experience integrating Stripe payments, Mailchimp newsletters, HubSpot CRM, Cal.com calendar scheduling, and automated Slack notifications directly into full-stack web applications."
  },
  {
    question: "How does the payments and milestones process work?",
    answer: "Projects are typically divided into milestones (e.g., 25% kickoff, 25% design signoff, 25% development prototype, 25% final launch). Payments can be handled securely through Escrow, Upwork, Fiverr, or direct invoices."
  }
];
