import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import AppWrapper from "@/components/layout/AppWrapper";
import { SITE } from "@/lib/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${SITE.name}`,
    default: `${SITE.name} | Premium Full-Stack Web Development & Design`,
  },
  description: SITE.description,
  keywords: [
    "Full-Stack Developer",
    "Next.js Developer",
    "React Developer",
    "Web Application Development",
    "SaaS Dashboard Design",
    "E-commerce Developer",
    "Web Performance Optimization",
    "UI/UX Design",
  ],
  authors: [{ name: "Ibrahim Studio", url: SITE.baseUrl }],
  creator: "Ibrahim Studio",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.baseUrl,
    title: `${SITE.name} | Premium Full-Stack Web Development & Design`,
    description: SITE.description,
    siteName: SITE.name,
    images: [
      {
        url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80",
        width: 1200,
        height: 630,
        alt: `${SITE.name} portfolio website banner`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Premium Full-Stack Web Development & Design`,
    description: SITE.description,
    images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80",
    ],
    creator: "@ibrahimstudio",
  },
  metadataBase: new URL(SITE.baseUrl),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema markup data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": SITE.name,
    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&h=630&q=80",
    "url": SITE.baseUrl,
    "email": SITE.email,
    "priceRange": "$$$",
    "areaServed": "Global",
    "sameAs": [
      SITE.social.linkedin,
      SITE.social.github
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body bg-background text-foreground transition-colors duration-300">
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
