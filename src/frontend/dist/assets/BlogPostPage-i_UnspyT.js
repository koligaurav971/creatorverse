import { c as createLucideIcon, g as useParams, h as useActor, i as useQuery, j as jsxRuntimeExports, e as LoadingSpinner, N as NeonButton, L as Link, m as motion, k as createActor } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { A as ArrowLeft } from "./arrow-left-BTFClsVd.js";
import { C as Calendar } from "./calendar-C2LRbvVk.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-BnIgSvnz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }]
];
const Clock = createLucideIcon("clock", __iconNode);
function BlogPostPage() {
  const { id } = useParams({ strict: false });
  const { actor, isFetching } = useActor(createActor);
  const { data: post, isLoading } = useQuery({
    queryKey: ["blogPost", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getPost(BigInt(id));
    },
    enabled: !!actor && !isFetching && !!id
  });
  const FALLBACK_CONTENT = {
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt: "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    content: `## Introduction

Glassmorphism has taken the design world by storm. But there's a fine line between a UI that looks premium and one that looks like a blurry mess.

## The Core Principles

Effective glassmorphism relies on four key elements: background blur (backdrop-filter), semi-transparent backgrounds, subtle borders on the top and left edges, and a vibrant background behind the glass element.

## Implementation in Tailwind CSS

Using Tailwind utilities, you can achieve stunning glass effects with \`backdrop-blur-xl\`, \`bg-card/40\`, and \`border border-white/10\`. The trick is tuning the opacity to match your background contrast.

## Color Considerations

Neon accents—purple, cyan, blue—work exceptionally well with glass because they bleed through the blur, creating a sense of depth and dimensionality.

## Conclusion

Glassmorphism done right is one of the most visually impactful design choices you can make. Done wrong, it's just blurry noise. Use it sparingly, with intentional contrast and vibrant underlays.`,
    publishedAt: 1720000000000000000n
  };
  const displayPost = post ?? (id ? null : FALLBACK_CONTENT);
  const title = (displayPost == null ? void 0 : displayPost.title) ?? FALLBACK_CONTENT.title;
  const content = (displayPost == null ? void 0 : displayPost.content) ?? FALLBACK_CONTENT.content;
  const publishedAt = (displayPost == null ? void 0 : displayPost.publishedAt) ?? FALLBACK_CONTENT.publishedAt;
  const excerpt = (displayPost == null ? void 0 : displayPost.excerpt) ?? FALLBACK_CONTENT.excerpt;
  const readTime = Math.max(1, Math.round(((content == null ? void 0 : content.length) ?? 0) / 1e3));
  const renderContent = (raw) => raw.split("\n\n").map((para) => {
    if (para.startsWith("## "))
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        "h2",
        {
          className: "mt-8 mb-3 font-display text-2xl font-bold text-foreground",
          children: para.slice(3)
        },
        para
      );
    return /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed text-muted-foreground", children: para }, para);
  });
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "blog_post.page", className: "min-h-screen bg-background", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-ocid": "blog_post.loading_state",
      className: "flex justify-center pt-24",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {})
    }
  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative border-b border-border/20 bg-card/20 backdrop-blur-sm py-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0",
          style: {
            background: "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(168,85,247,0.1) 0%, transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-4xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "outline",
            size: "sm",
            asChild: true,
            className: "mb-6",
            "data-ocid": "blog_post.back.button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
              " Back to Blog"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold text-foreground md:text-5xl", children: title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 text-lg text-muted-foreground", children: excerpt }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 14 }),
                  formatDistanceToNow(
                    new Date(Number(publishedAt / 1000000n || 1n)),
                    { addSuffix: true }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 14 }),
                  readTime,
                  " min read"
                ] })
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-4xl px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden rounded-2xl border border-border/20 bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: "/assets/images/placeholder.svg",
        alt: title,
        className: "h-full w-full object-cover"
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl px-6 pb-16", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(GlassCard, { className: "prose-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: renderContent(content) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "purple",
            asChild: true,
            "data-ocid": "blog_post.all_posts.button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 16 }),
              " All Posts"
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "cyan",
            asChild: true,
            "data-ocid": "blog_post.community.button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/chat", children: "Join the Discussion" })
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  BlogPostPage as default
};
