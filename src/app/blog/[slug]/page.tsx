import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, Share2, MessageCircle } from "lucide-react";
import { blogPosts, BlogPost } from "@/data/blogData";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

interface PageProps {
  params: Promise<{ slug: string }>;
}

// Simple custom compiler to parse markdown-like body content into styled HTML components
function renderContent(content: string) {
  const parts = content.split("```");
  
  return parts.map((part, index) => {
    // If odd index, it represents a fenced code block
    if (index % 2 === 1) {
      const lines = part.trim().split("\n");
      const language = lines[0].toLowerCase();
      const code = lines.slice(1).join("\n");
      
      return (
        <pre key={index} className="my-6 p-4 rounded-xl bg-card-border/30 dark:bg-muted-bg text-xs md:text-sm font-mono overflow-x-auto border border-card-border text-foreground">
          <div className="flex justify-between items-center text-[10px] text-muted uppercase pb-2 border-b border-card-border/50 mb-2 font-sans font-bold">
            <span>{language || "code"}</span>
          </div>
          <code>{code}</code>
        </pre>
      );
    }

    // Process standard text blocks (paragraphs, headers, lists)
    return part.split("\n\n").map((block, bIdx) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      // H2 headers
      if (trimmed.startsWith("## ")) {
        return (
          <h3 key={`${index}-${bIdx}`} className="text-xl md:text-2xl font-bold font-heading text-foreground mt-8 mb-4">
            {trimmed.replace("## ", "")}
          </h3>
        );
      }

      // H1 headers
      if (trimmed.startsWith("# ")) {
        return (
          <h2 key={`${index}-${bIdx}`} className="text-2xl md:text-3xl font-extrabold font-heading text-foreground mt-10 mb-6">
            {trimmed.replace("# ", "")}
          </h2>
        );
      }

      // Bullet Lists
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split(/\n[*-]\s/);
        return (
          <ul key={`${index}-${bIdx}`} className="list-disc pl-5 my-4 space-y-2 text-xs md:text-sm text-muted">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="leading-relaxed">
                {item.replace(/^[*-]\s/, "")}
              </li>
            ))}
          </ul>
        );
      }

      // Numbered Lists
      if (/^\d+\.\s/.test(trimmed)) {
        const items = trimmed.split(/\n\d+\.\s/);
        return (
          <ol key={`${index}-${bIdx}`} className="list-decimal pl-5 my-4 space-y-2 text-xs md:text-sm text-muted">
            {items.map((item, iIdx) => (
              <li key={iIdx} className="leading-relaxed">
                {item.replace(/^\d+\.\s/, "")}
              </li>
            ))}
          </ol>
        );
      }

      // Standard text paragraph
      return (
        <p key={`${index}-${bIdx}`} className="text-xs md:text-sm text-muted leading-relaxed mb-4 whitespace-pre-line">
          {trimmed}
        </p>
      );
    });
  });
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Find 2 related articles matching the same category or random
  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-6 py-8 md:py-16 space-y-12">
      {/* Back button */}
      <Link href="/blog" className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted hover:text-foreground transition-colors cursor-pointer">
        <ArrowLeft className="w-4 h-4" />
        Back to articles
      </Link>

      {/* Article Header info */}
      <header className="space-y-6">
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary border border-primary/20">
          {post.category}
        </span>
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold font-heading text-foreground leading-tight">
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-b border-card-border py-4">
          <div className="flex items-center gap-3">
            <img src={post.author.avatarUrl} alt={post.author.name} className="w-10 h-10 rounded-full object-cover border border-card-border" />
            <div>
              <div className="text-xs font-bold text-foreground">{post.author.name}</div>
              <div className="text-[10px] text-muted">{post.author.role}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-xs text-muted font-medium">
            <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.publishedAt}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Cover Image */}
      <div className="aspect-video w-full rounded-2xl overflow-hidden bg-muted-bg border border-card-border shadow-md">
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Main post contents */}
      <article className="prose dark:prose-invert max-w-none">
        {renderContent(post.content)}
      </article>

      {/* Share / Support bar */}
      <div className="h-px bg-card-border my-8" />

      {/* Related Articles section */}
      <section className="space-y-6">
        <h4 className="text-lg font-bold font-heading text-foreground">Related Articles</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {relatedPosts.map((rel) => (
            <Link key={rel.slug} href={`/blog/${rel.slug}`}>
              <Card className="p-4 flex gap-4 bg-card-bg/20 border-card-border hover:border-primary/20 transition-all cursor-pointer items-center">
                <img src={rel.imageUrl} alt={rel.title} className="w-20 h-20 rounded-xl object-cover shrink-0 bg-muted-bg" />
                <div className="space-y-1 min-w-0">
                  <span className="text-[9px] font-bold text-primary uppercase">{rel.category}</span>
                  <h5 className="text-xs font-bold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                    {rel.title}
                  </h5>
                  <span className="text-[9px] text-muted font-medium block">{rel.publishedAt}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
