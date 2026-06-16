export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  category: "Business Websites" | "E-commerce" | "SaaS" | "Portfolio Websites" | "Landing Pages" | "Dashboards";
  technologies: string[];
  features: string[];
  clientResults: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  completionDate: string;
}

export const portfolioProjects: Project[] = [
  {
    id: "apex-saas",
    title: "Apex Analytics Dashboard",
    description: "A premium, real-time analytics platform for enterprise SaaS businesses featuring complex data visualization.",
    longDescription: "Apex Analytics is a high-performance dashboard that integrates with Stripe, Salesforce, and Google Analytics. It provides companies with real-time financial dashboards, user growth statistics, and AI-powered retention forecasting. The client needed a platform that could process 10,000+ operations/sec while keeping the interface extremely smooth and readable.",
    category: "Dashboards",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "MongoDB", "Express.js"],
    features: [
      "Real-time data visualization with clean responsive charts",
      "Stripe payment gateway and subscription tracking metrics",
      "Dynamic data exporting (CSV, PDF, Excel)",
      "Multi-tenant workspace organization and advanced RBAC permissions",
      "Light and dark mode responsive canvas layouts"
    ],
    clientResults: "Boosted client retention by 22% and reduced reporting generation time from hours to single-click exports.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://apex-demo.vercel.app",
    githubUrl: "https://github.com/developer/apex-analytics",
    featured: true,
    completionDate: "April 2026"
  },
  {
    id: "zenith-ecommerce",
    title: "Zenith Apparel E-Commerce Store",
    description: "A headless shop with ultra-fast page speeds, localized shopping carts, and dynamic inventory sync.",
    longDescription: "Zenith is a premium streetwear brand requiring a custom-built, blazing-fast shop experience. We implemented a headless commerce solution using Stripe and Next.js ISR (Incremental Static Regeneration), reducing initial page loading from 4.2 seconds to under 0.6 seconds. Integrated inventory synchronization with a backend dashboard.",
    category: "E-commerce",
    technologies: ["Next.js", "React", "Tailwind CSS", "Stripe API", "Node.js", "MongoDB", "Framer Motion"],
    features: [
      "Instant page search and multi-facet filtering",
      "Dynamic cart state with local validation and server-side pricing check",
      "One-page optimized checkout flow with Apple Pay and credit cards",
      "Self-updating stock levels using background webhooks",
      "Fully customized Admin panel to add/edit products"
    ],
    clientResults: "Generated $45,000 in revenue in the first two weeks post-launch, increasing checkout conversion rates by 35%.",
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://zenith-shop.vercel.app",
    githubUrl: "https://github.com/developer/zenith-ecommerce",
    featured: true,
    completionDate: "March 2026"
  },
  {
    id: "nova-business",
    title: "Nova Tech Consulting Site",
    description: "A clean, modern corporate presence focused on conversion, interactive services sliders, and live scheduling.",
    longDescription: "Nova Tech requested a modern, authoritative corporate presence to capture high-value enterprise consulting leads. We engineered a gorgeous marketing website featuring smooth interactive parallax scrolling, animated service blueprints, and a customized Cal.com appointment scheduler integration.",
    category: "Business Websites",
    technologies: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "Nodemailer", "TypeScript"],
    features: [
      "Conversion-focused copy layouts with prominent CTAs",
      "Interactive core service card explorer with animations",
      "Seamless Cal.com scheduling embed",
      "Optimized load times with 99+ Lighthouse performance score",
      "Enterprise security compliance layout"
    ],
    clientResults: "Consulting lead capture increased by 65% within the first month of deploying the new design.",
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://nova-consulting.vercel.app",
    githubUrl: "https://github.com/developer/nova-tech",
    featured: true,
    completionDate: "January 2026"
  },
  {
    id: "saas-flow-landing",
    title: "SaaSFlow Conversion Landing Page",
    description: "A highly optimized landing page focused on converting cold traffic into registered SaaS trial users.",
    longDescription: "SaaSFlow is a task management startup that needed an optimized landing page for Google Ads traffic. Every pixel was calibrated for visual persuasion: interactive pricing toggles, customer testimonial slider, detailed FAQ, and a multi-step user onboarding flow simulation.",
    category: "Landing Pages",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "TypeScript", "Vercel"],
    features: [
      "Highly optimized above-the-fold layout structure",
      "Interactive package tier pricing toggles",
      "Animated custom SVG illustrations showcasing features",
      "SEO schema structured markup for local product listings",
      "Full mobile layout scaling to fit tiny screens"
    ],
    clientResults: "Achieved a conversion rate of 18.4% on inbound ad traffic, compared to the industry average of 4%.",
    imageUrl: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://saasflow-page.vercel.app",
    githubUrl: "https://github.com/developer/saas-flow",
    featured: false,
    completionDate: "May 2026"
  },
  {
    id: "ayyangoc-website",
    title: "Ayyango Creative Website",
    description: "A polished client-facing website for Ayyango, showcasing brand storytelling with a modern responsive layout.",
    longDescription: "Ayyango was built to present a strong brand presence with a custom creative website, smooth scrolling sections, and a clear services showcase. The project highlights strategic messaging, clean portfolio presentation, and a mobile-first experience designed to attract high-value leads.",
    category: "Business Websites",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"],
    features: [
      "Modern responsive landing sections with smooth scroll interactions",
      "Client showcase and service highlights with animated cards",
      "Conversion-focused contact CTA and inquiry workflow",
      "Performance-optimized images and fast page load experience",
      "SEO-friendly metadata structure for brand visibility"
    ],
    clientResults: "Delivered a polished brand website that elevated the client's professional image and improved lead confidence through a strong digital presence.",
    imageUrl: "https://images.unsplash.com/photo-1494475673543-6a25f7d1d68f?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://www.ayyangoc.com",
    githubUrl: "https://github.com/developer/ayyangoc",
    featured: true,
    completionDate: "June 2026"
  },
  {
    id: "quantum-crm-saas",
    title: "Quantum SaaS CRM Dashboard",
    description: "A complex customer relationship system with real-time kanban boards, lead tracking, and activity streams.",
    longDescription: "Quantum is a CRM platform designed for scaling sales teams. The application requires real-time synchronization across teams, task scheduling, client records management, and detailed conversion reports.",
    category: "SaaS",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Express.js", "Socket.io"],
    features: [
      "Interactive drag-and-drop sales funnel kanban board",
      "Lead conversion analytics with dynamic filters",
      "Real-time notifications and team chat updates",
      "Automated email templates and logging tracker",
      "Secure JSON Web Token session management"
    ],
    clientResults: "Improved sales workflow speed by 40% and enhanced sales rep efficiency.",
    imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    liveUrl: "https://quantum-saas.vercel.app",
    githubUrl: "https://github.com/developer/quantum-crm",
    featured: true,
    completionDate: "February 2026"
  }
];
