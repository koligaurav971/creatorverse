import { createActor } from "@/backend";
import { GlassCard } from "@/components/GlassCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import { formatDistanceToNow } from "date-fns";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { motion } from "motion/react";

export default function BlogPostPage() {
  const { id } = useParams({ strict: false }) as { id: string };
  const { actor, isFetching } = useActor(createActor);

  const { data: post, isLoading } = useQuery({
    queryKey: ["blogPost", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getPost(BigInt(id));
    },
    enabled: !!actor && !isFetching && !!id,
  });

  const FALLBACK_CONTENT = {
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt:
      "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    content: `## Introduction\n\nGlassmorphism has taken the design world by storm. But there's a fine line between a UI that looks premium and one that looks like a blurry mess.\n\n## The Core Principles\n\nEffective glassmorphism relies on four key elements: background blur (backdrop-filter), semi-transparent backgrounds, subtle borders on the top and left edges, and a vibrant background behind the glass element.\n\n## Implementation in Tailwind CSS\n\nUsing Tailwind utilities, you can achieve stunning glass effects with \`backdrop-blur-xl\`, \`bg-card/40\`, and \`border border-white/10\`. The trick is tuning the opacity to match your background contrast.\n\n## Color Considerations\n\nNeon accents—purple, cyan, blue—work exceptionally well with glass because they bleed through the blur, creating a sense of depth and dimensionality.\n\n## Conclusion\n\nGlassmorphism done right is one of the most visually impactful design choices you can make. Done wrong, it's just blurry noise. Use it sparingly, with intentional contrast and vibrant underlays.`,
    publishedAt: 1720000000000000000n,
  };

  const displayPost = post ?? (id ? null : FALLBACK_CONTENT);
  const title = displayPost?.title ?? FALLBACK_CONTENT.title;
  const content = displayPost?.content ?? FALLBACK_CONTENT.content;
  const publishedAt = displayPost?.publishedAt ?? FALLBACK_CONTENT.publishedAt;
  const excerpt =
    (displayPost as { excerpt?: string })?.excerpt ?? FALLBACK_CONTENT.excerpt;

  const readTime = Math.max(1, Math.round((content?.length ?? 0) / 1000));

  const renderContent = (raw: string) =>
    raw.split("\n\n").map((para) => {
      if (para.startsWith("## "))
        return (
          <h2
            key={para}
            className="mt-8 mb-3 font-display text-2xl font-bold text-foreground"
          >
            {para.slice(3)}
          </h2>
        );
      return (
        <p key={para} className="leading-relaxed text-muted-foreground">
          {para}
        </p>
      );
    });

  return (
    <div data-ocid="blog_post.page" className="min-h-screen bg-background">
      {isLoading ? (
        <div
          data-ocid="blog_post.loading_state"
          className="flex justify-center pt-24"
        >
          <LoadingSpinner />
        </div>
      ) : (
        <>
          {/* Hero */}
          <div className="relative border-b border-border/20 bg-card/20 backdrop-blur-sm py-16">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(168,85,247,0.1) 0%, transparent 70%)",
              }}
            />
            <div className="relative mx-auto max-w-4xl px-6">
              <NeonButton
                variant="outline"
                size="sm"
                asChild
                className="mb-6"
                data-ocid="blog_post.back.button"
              >
                <Link to="/blog">
                  <ArrowLeft size={14} /> Back to Blog
                </Link>
              </NeonButton>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="font-display text-4xl font-bold text-foreground md:text-5xl">
                  {title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">{excerpt}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    {formatDistanceToNow(
                      new Date(Number(publishedAt / 1_000_000n || 1n)),
                      { addSuffix: true },
                    )}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock size={14} />
                    {readTime} min read
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Cover image */}
          <div className="mx-auto max-w-4xl px-6 py-8">
            <div className="aspect-video overflow-hidden rounded-2xl border border-border/20 bg-muted/40">
              <img
                src="/assets/images/placeholder.svg"
                alt={title}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="mx-auto max-w-4xl px-6 pb-16">
            <GlassCard className="prose-sm">
              <div className="space-y-4">{renderContent(content)}</div>
            </GlassCard>

            {/* Next steps */}
            <div className="mt-10 flex flex-wrap gap-4">
              <NeonButton
                variant="purple"
                asChild
                data-ocid="blog_post.all_posts.button"
              >
                <Link to="/blog">
                  <ArrowLeft size={16} /> All Posts
                </Link>
              </NeonButton>
              <NeonButton
                variant="cyan"
                asChild
                data-ocid="blog_post.community.button"
              >
                <Link to="/chat">Join the Discussion</Link>
              </NeonButton>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
