"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Calendar, Clock, ArrowRight, User } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { blogPosts, BlogPost } from "@/data/blogData";

type BlogCategory = "All" | "Web Development" | "Freelancing" | "SEO" | "React" | "Next.js" | "Business Growth";

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState<BlogCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: BlogCategory[] = [
    "All",
    "Web Development",
    "Freelancing",
    "SEO",
    "React",
    "Next.js",
    "Business Growth"
  ];

  const filteredPosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        post.title.toLowerCase().includes(query) ||
        post.summary.toLowerCase().includes(query) ||
        post.content.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Find the featured post (only one banner on top)
  const featuredPost = useMemo(() => {
    return blogPosts.find((p) => p.featured);
  }, []);

  // Filter posts that are not featured for the lower grid
  const regularPosts = useMemo(() => {
    return filteredPosts.filter((p) => !p.featured || activeCategory !== "All" || searchQuery !== "");
  }, [filteredPosts, activeCategory, searchQuery]);

  return (
    <div className="max-w-7xl mx-auto px-6 py-8 md:py-16 space-y-12">
      {/* Page Header */}
      <SectionHeading
        badge="Resources & Insights"
        title="Web Insights & Freelance Blueprints"
        subtitle="Articles on Next.js architectures, conversion landing styles, SEO optimization strategies, and value-based rates."
      />

      {/* Filter and Search controls */}
      <div className="flex flex-col lg:flex-row gap-6 justify-between items-center bg-card-bg/10 glass border border-card-border p-4 rounded-2xl">
        <div className="flex flex-wrap gap-1.5 justify-center lg:justify-start w-full lg:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-primary text-white shadow-sm shadow-primary/20"
                  : "bg-background/40 text-muted hover:text-foreground hover:bg-muted-bg/50 border border-transparent"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72 shrink-0">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-card-border bg-background text-xs text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-transparent"
          />
        </div>
      </div>

      {/* Featured Banner (only show when not actively filtering by category or query) */}
      {!searchQuery && activeCategory === "All" && featuredPost && (
        <section className="space-y-6">
          <h3 className="text-sm font-bold uppercase tracking-wider text-primary">Featured Post</h3>
          <Link href={`/blog/${featuredPost.slug}`}>
            <Card className="p-0 border border-card-border overflow-hidden group hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 cursor-pointer">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-6 relative aspect-video lg:aspect-auto h-full min-h-[300px] bg-muted-bg">
                  <img
                    src={featuredPost.imageUrl}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-101"
                  />
                  <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-background/90 text-foreground border border-card-border backdrop-blur-sm">
                    {featuredPost.category}
                  </span>
                </div>
                
                <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-4">
                    <div className="flex gap-4 text-xs text-muted font-medium">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {featuredPost.publishedAt}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {featuredPost.readTime}</span>
                    </div>
                    <h4 className="text-xl md:text-2xl font-bold font-heading text-foreground group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h4>
                    <p className="text-xs md:text-sm text-muted leading-relaxed">
                      {featuredPost.summary}
                    </p>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-card-border">
                    <div className="flex items-center gap-2.5">
                      <img src={featuredPost.author.avatarUrl} alt={featuredPost.author.name} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <div className="text-xs font-bold text-foreground">{featuredPost.author.name}</div>
                        <div className="text-[10px] text-muted">{featuredPost.author.role}</div>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-primary flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Article <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        </section>
      )}

      {/* Grid of articles */}
      <section className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
          {searchQuery || activeCategory !== "All" ? "Search Results" : "Latest Articles"}
        </h3>
        
        {regularPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className="group h-full flex flex-col">
                <Card className="p-0 border border-card-border overflow-hidden h-full flex flex-col justify-between hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 cursor-pointer">
                  <div className="relative aspect-video overflow-hidden bg-muted-bg">
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                    />
                    <span className="absolute top-4 left-4 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-background/90 text-foreground border border-card-border backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex gap-3 text-[10px] text-muted font-medium">
                        <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.publishedAt}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      </div>
                      <h4 className="text-base font-bold font-heading text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h4>
                      <p className="text-xs text-muted line-clamp-3 leading-relaxed">
                        {post.summary}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 pt-4 border-t border-card-border">
                      <img src={post.author.avatarUrl} alt={post.author.name} className="w-6 h-6 rounded-full object-cover" />
                      <div className="text-[10px]">
                        <span className="font-bold text-foreground block">{post.author.name}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 glass border border-card-border rounded-2xl bg-card-bg/5 space-y-2">
            <p className="text-sm font-semibold text-foreground">No articles match your criteria.</p>
            <p className="text-xs text-muted">Try clearing the search query or selecting a different category.</p>
          </div>
        )}
      </section>
    </div>
  );
}
