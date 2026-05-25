import type { BlogPost } from "@/backend";
import { GlassCard } from "@/components/GlassCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { Input } from "@/components/ui/input";
import { useBlogPosts } from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { ArrowRight, Calendar, Search } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const FALLBACK_POSTS: BlogPost[] = [
  {
    id: 1n,
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt:
      "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    content: "",
    isDraft: false,
    publishedAt: 1720000000000000000n,
  },
  {
    id: 2n,
    title: "How I Got 18K YouTube Subscribers in 12 Months",
    excerpt:
      "Lessons from growing a developer content channel from zero to a thriving audience.",
    content: "",
    isDraft: false,
    publishedAt: 1715000000000000000n,
  },
  {
    id: 3n,
    title: "The Future of Web Dev: AI-Assisted Coding in 2026",
    excerpt:
      "Exploring how AI pair programmers are changing the development workflow forever.",
    content: "",
    isDraft: false,
    publishedAt: 1710000000000000000n,
  },
  {
    id: 4n,
    title: "Discord Bot Development: From Zero to 10K Servers",
    excerpt:
      "A technical deep dive into building scalable Discord bots using Node.js and TypeScript.",
    content: "",
    isDraft: false,
    publishedAt: 1705000000000000000n,
  },
  {
    id: 5n,
    title: "Why I Switched to Dark Mode First Design",
    excerpt:
      "How designing for dark mode first transformed my workflow and resulted in better UIs.",
    content: "",
    isDraft: false,
    publishedAt: 1700000000000000000n,
  },
  {
    id: 6n,
    title: "Three.js Particles: Creating Stunning Background Effects",
    excerpt:
      "Step-by-step tutorial on building interactive particle systems with WebGL and React.",
    content: "",
    isDraft: false,
    publishedAt: 1695000000000000000n,
  },
];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const { data: posts, isLoading } = useBlogPosts();

  const list = (posts?.length ? posts : FALLBACK_POSTS).filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(search.toLowerCase()),
  );

  const [featured, ...rest] = list;

  return (
    <div data-ocid="blog.page" className="min-h-screen bg-background">
      {/* Header */}
      <div className="relative border-b border-border/20 bg-card/20 backdrop-blur-sm py-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(168,85,247,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
              Blog & News
            </p>
            <h1 className="font-display text-5xl font-bold text-foreground">
              The Feed
            </h1>
            <p className="mt-3 text-muted-foreground">
              Tutorials, insights, and behind-the-scenes from the studio.
            </p>
          </motion.div>
          <div className="mt-8 relative max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              data-ocid="blog.search_input"
              placeholder="Search posts…"
              className="pl-9 border-border/40 bg-card/40 backdrop-blur-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {isLoading ? (
          <div
            data-ocid="blog.loading_state"
            className="flex justify-center py-20"
          >
            <LoadingSpinner />
          </div>
        ) : !list.length ? (
          <div
            data-ocid="blog.empty_state"
            className="flex flex-col items-center justify-center gap-4 py-20 text-center"
          >
            <Search size={40} className="text-muted-foreground" />
            <p className="font-display text-lg font-semibold text-foreground">
              No posts found
            </p>
            <NeonButton variant="outline" onClick={() => setSearch("")}>
              Clear Search
            </NeonButton>
          </div>
        ) : (
          <>
            {/* Featured post */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-10"
              >
                <GlassCard
                  data-ocid="blog.featured.item.1"
                  className="group cursor-pointer transition-smooth hover:-translate-y-1 overflow-hidden"
                >
                  <div className="flex flex-col gap-6 md:flex-row">
                    <div className="aspect-video md:aspect-square overflow-hidden rounded-xl bg-muted/40 md:w-72 shrink-0">
                      <img
                        src="/assets/images/placeholder.svg"
                        alt={featured.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center gap-3">
                      <span className="inline-flex w-fit rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                        Featured
                      </span>
                      <h2 className="font-display text-2xl font-bold text-foreground">
                        {featured.title}
                      </h2>
                      <p className="text-muted-foreground">
                        {featured.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar size={12} />
                        {formatDistanceToNow(
                          new Date(
                            Number(featured.publishedAt / 1_000_000n || 1n),
                          ),
                          { addSuffix: true },
                        )}
                      </div>
                      <Link
                        to="/blog/$id"
                        params={{ id: String(featured.id) }}
                        className="mt-2 flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-smooth"
                        data-ocid="blog.featured.read_more.link"
                      >
                        Read Article <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            )}

            {/* Grid */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((post, i) => (
                <motion.div
                  key={String(post.id)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                >
                  <Link
                    to="/blog/$id"
                    params={{ id: String(post.id) }}
                    className="block h-full"
                  >
                    <GlassCard
                      data-ocid={`blog.item.${i + 2}`}
                      className="group flex flex-col gap-3 cursor-pointer transition-smooth hover:-translate-y-1 h-full"
                    >
                      <div className="aspect-video overflow-hidden rounded-xl bg-muted/40">
                        <img
                          src="/assets/images/placeholder.svg"
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <h3 className="font-display font-semibold text-foreground line-clamp-2">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-2">
                        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Calendar size={11} />
                          {formatDistanceToNow(
                            new Date(
                              Number(post.publishedAt / 1_000_000n || 1n),
                            ),
                            { addSuffix: true },
                          )}
                        </div>
                        <span className="flex items-center gap-1 text-xs font-medium text-primary">
                          Read <ArrowRight size={12} />
                        </span>
                      </div>
                    </GlassCard>
                  </Link>
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
