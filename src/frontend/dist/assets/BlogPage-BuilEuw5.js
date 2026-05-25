import { r as reactExports, d as useBlogPosts, j as jsxRuntimeExports, m as motion, e as LoadingSpinner, N as NeonButton, L as Link } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { I as Input } from "./input-BPEK1yt_.js";
import { S as Search } from "./search-BXF9sVKh.js";
import { C as Calendar } from "./calendar-C2LRbvVk.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-BnIgSvnz.js";
import { A as ArrowRight } from "./arrow-right-BWmvAMP5.js";
const FALLBACK_POSTS = [
  {
    id: 1n,
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt: "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    content: "",
    isDraft: false,
    publishedAt: 1720000000000000000n
  },
  {
    id: 2n,
    title: "How I Got 18K YouTube Subscribers in 12 Months",
    excerpt: "Lessons from growing a developer content channel from zero to a thriving audience.",
    content: "",
    isDraft: false,
    publishedAt: 1715000000000000000n
  },
  {
    id: 3n,
    title: "The Future of Web Dev: AI-Assisted Coding in 2026",
    excerpt: "Exploring how AI pair programmers are changing the development workflow forever.",
    content: "",
    isDraft: false,
    publishedAt: 1710000000000000000n
  },
  {
    id: 4n,
    title: "Discord Bot Development: From Zero to 10K Servers",
    excerpt: "A technical deep dive into building scalable Discord bots using Node.js and TypeScript.",
    content: "",
    isDraft: false,
    publishedAt: 1705000000000000000n
  },
  {
    id: 5n,
    title: "Why I Switched to Dark Mode First Design",
    excerpt: "How designing for dark mode first transformed my workflow and resulted in better UIs.",
    content: "",
    isDraft: false,
    publishedAt: 1700000000000000000n
  },
  {
    id: 6n,
    title: "Three.js Particles: Creating Stunning Background Effects",
    excerpt: "Step-by-step tutorial on building interactive particle systems with WebGL and React.",
    content: "",
    isDraft: false,
    publishedAt: 1695000000000000000n
  }
];
function BlogPage() {
  const [search, setSearch] = reactExports.useState("");
  const { data: posts, isLoading } = useBlogPosts();
  const list = ((posts == null ? void 0 : posts.length) ? posts : FALLBACK_POSTS).filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase())
  );
  const [featured, ...rest] = list;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "blog.page", className: "min-h-screen bg-background", children: [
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
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6 },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-2 text-sm font-semibold uppercase tracking-widest text-primary", children: "Blog & News" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold text-foreground", children: "The Feed" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Tutorials, insights, and behind-the-scenes from the studio." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 relative max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 16,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              "data-ocid": "blog.search_input",
              placeholder: "Search posts…",
              className: "pl-9 border-border/40 bg-card/40 backdrop-blur-sm",
              value: search,
              onChange: (e) => setSearch(e.target.value)
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 py-12", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "blog.loading_state",
        className: "flex justify-center py-20",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {})
      }
    ) : !list.length ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "blog.empty_state",
        className: "flex flex-col items-center justify-center gap-4 py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 40, className: "text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-semibold text-foreground", children: "No posts found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(NeonButton, { variant: "outline", onClick: () => setSearch(""), children: "Clear Search" })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          className: "mb-10",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            GlassCard,
            {
              "data-ocid": "blog.featured.item.1",
              className: "group cursor-pointer transition-smooth hover:-translate-y-1 overflow-hidden",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-6 md:flex-row", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video md:aspect-square overflow-hidden rounded-xl bg-muted/40 md:w-72 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/images/placeholder.svg",
                    alt: featured.title,
                    className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col justify-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex w-fit rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary", children: "Featured" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold text-foreground", children: featured.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: featured.excerpt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-xs text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 12 }),
                    formatDistanceToNow(
                      new Date(
                        Number(featured.publishedAt / 1000000n || 1n)
                      ),
                      { addSuffix: true }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/blog/$id",
                      params: { id: String(featured.id) },
                      className: "mt-2 flex items-center gap-1 text-sm font-medium text-primary hover:gap-2 transition-smooth",
                      "data-ocid": "blog.featured.read_more.link",
                      children: [
                        "Read Article ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                      ]
                    }
                  )
                ] })
              ] })
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: rest.map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.08 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/blog/$id",
              params: { id: String(post.id) },
              className: "block h-full",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassCard,
                {
                  "data-ocid": `blog.item.${i + 2}`,
                  className: "group flex flex-col gap-3 cursor-pointer transition-smooth hover:-translate-y-1 h-full",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-video overflow-hidden rounded-xl bg-muted/40", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: "/assets/images/placeholder.svg",
                        alt: post.title,
                        className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground line-clamp-2", children: post.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 flex-1", children: post.excerpt }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-auto pt-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 11 }),
                        formatDistanceToNow(
                          new Date(
                            Number(post.publishedAt / 1000000n || 1n)
                          ),
                          { addSuffix: true }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs font-medium text-primary", children: [
                        "Read ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 12 })
                      ] })
                    ] })
                  ]
                }
              )
            }
          )
        },
        String(post.id)
      )) })
    ] }) })
  ] });
}
export {
  BlogPage as default
};
