import { r as reactExports, u as useProjects, a as useMembershipTier, b as useAuth, R as RoomTier, j as jsxRuntimeExports, m as motion, Z as Zap, A as AnimatePresence, N as NeonButton, G as GlowBadge, L as Link } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { I as Input } from "./input-BPEK1yt_.js";
import { L as Lock, S as Skeleton } from "./skeleton-C2UbQVsK.js";
import { S as Sparkles } from "./sparkles-DVISr1pU.js";
import { S as Star } from "./star-rTvDPi4W.js";
import { C as Crown } from "./crown-24BUvQbf.js";
import { S as Search } from "./search-BXF9sVKh.js";
import { C as ChevronRight } from "./chevron-right-BoYy6l7-.js";
const TIER_ORDER = { Free: 0, Premium: 1, Elite: 2 };
const TIER_TABS = [
  { id: "all", label: "All Projects", icon: Sparkles },
  { id: "Free", label: "Free", icon: Zap },
  { id: "Premium", label: "Premium", icon: Star },
  { id: "Elite", label: "Elite", icon: Crown }
];
const FALLBACK = [
  {
    id: 1n,
    title: "NeonUI Kit",
    description: "Premium React component library with glassmorphism effects, neon glows, and 50+ production-ready components.",
    tier: RoomTier.Premium,
    tags: ["React", "Tailwind", "UI Kit"],
    isFeatured: true,
    createdAt: 1700000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 2n,
    title: "Discord Bot Pro",
    description: "Feature-rich Discord bot with moderation, leveling, giveaways, and custom slash commands built for communities.",
    tier: RoomTier.Elite,
    tags: ["Node.js", "Discord"],
    isFeatured: true,
    createdAt: 1710000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 3n,
    title: "Portfolio Starter",
    description: "Animated Next.js portfolio template with Framer Motion, dark mode, and integrated MDX blog support.",
    tier: RoomTier.Free,
    tags: ["Next.js", "Tailwind"],
    isFeatured: false,
    createdAt: 1715000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 4n,
    title: "3D Hero Canvas",
    description: "Interactive Three.js hero section with floating particles, WebGL shaders, and parallax depth effects.",
    tier: RoomTier.Premium,
    tags: ["3D", "React"],
    isFeatured: false,
    createdAt: 1718000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 5n,
    title: "SaaS Starter Kit",
    description: "Full-stack SaaS boilerplate with auth, billing dashboard, team management, and REST API layer.",
    tier: RoomTier.Elite,
    tags: ["Next.js", "Node.js"],
    isFeatured: true,
    createdAt: 1720000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 6n,
    title: "Glassmorphism Dashboard",
    description: "Analytics dashboard template with glass cards, live charts, dark futuristic theme, and responsive grid.",
    tier: RoomTier.Free,
    tags: ["React", "Tailwind", "UI Kit"],
    isFeatured: false,
    createdAt: 1721000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  }
];
const TIER_STYLES = {
  Free: {
    card: "hover:border-border/60",
    badge: "border-border/40 text-muted-foreground",
    lock: "text-muted-foreground",
    icon: "text-muted-foreground"
  },
  Premium: {
    card: "hover:border-primary/40 hover:shadow-glow",
    badge: "border-primary/50 text-primary bg-primary/10",
    lock: "text-primary",
    icon: "text-primary"
  },
  Elite: {
    card: "hover:border-accent/40 hover:shadow-glow-cyan",
    badge: "border-accent/50 text-accent bg-accent/10",
    lock: "text-accent",
    icon: "text-accent"
  }
};
const PROJECT_PREVIEW_COLORS = {
  0: "from-primary/30 via-background to-accent/20",
  1: "from-accent/30 via-background to-primary/20",
  2: "from-primary/20 via-accent/10 to-background",
  3: "from-background via-primary/25 to-accent/30",
  4: "from-accent/20 via-primary/15 to-background",
  5: "from-primary/15 via-background to-accent/25"
};
function ProjectCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3 rounded-2xl border border-border/20 bg-card/20 p-0 overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-none" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-5/6" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-14 rounded-full" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full rounded-lg mt-2" })
    ] })
  ] });
}
function ProjectsPage() {
  const [search, setSearch] = reactExports.useState("");
  const [activeTag, setActiveTag] = reactExports.useState("All");
  const [activeTier, setActiveTier] = reactExports.useState("all");
  const { data: projects, isLoading } = useProjects();
  const { data: userTier } = useMembershipTier();
  const { isAuthenticated, login } = useAuth();
  const sourceList = (projects == null ? void 0 : projects.length) ? projects : FALLBACK;
  const allTags = reactExports.useMemo(() => {
    const tagSet = /* @__PURE__ */ new Set();
    for (const p of sourceList) for (const t of p.tags) tagSet.add(t);
    return ["All", ...Array.from(tagSet).sort()];
  }, [sourceList]);
  const list = reactExports.useMemo(
    () => sourceList.filter((p) => {
      const tierStr = p.tier;
      const tierMatch = activeTier === "all" || tierStr === activeTier;
      const tagMatch = activeTag === "All" || p.tags.includes(activeTag);
      const searchLower = search.toLowerCase();
      const textMatch = !search || p.title.toLowerCase().includes(searchLower) || p.description.toLowerCase().includes(searchLower);
      return tierMatch && tagMatch && textMatch;
    }),
    [sourceList, activeTier, activeTag, search]
  );
  const canAccess = (tier) => {
    if (!isAuthenticated) return tier === "Free";
    const userLevel = TIER_ORDER[userTier ?? "Free"] ?? 0;
    return TIER_ORDER[tier] <= userLevel;
  };
  const tierCounts = reactExports.useMemo(() => {
    const counts = { all: sourceList.length };
    for (const p of sourceList) {
      const t = p.tier;
      counts[t] = (counts[t] ?? 0) + 1;
    }
    return counts;
  }, [sourceList]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "projects.page", className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden border-b border-border/20 bg-card/20 backdrop-blur-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0",
          style: {
            background: "radial-gradient(ellipse 80% 100% at 50% -10%, rgba(168,85,247,0.18) 0%, rgba(0,240,255,0.06) 50%, transparent 75%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0 opacity-20",
          style: {
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 80px, rgba(168,85,247,0.05) 80px, rgba(168,85,247,0.05) 81px), repeating-linear-gradient(0deg, transparent, transparent 80px, rgba(0,240,255,0.04) 80px, rgba(0,240,255,0.04) 81px)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl px-6 py-16", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.65, ease: "easeOut" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 11 }),
                "Digital Marketplace"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-5xl font-bold tracking-tight text-foreground lg:text-6xl", children: "Projects & Assets" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 max-w-xl text-muted-foreground", children: "Premium tools, templates, and digital assets crafted for forward-thinking creators and developers." })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.55, delay: 0.15 },
            className: "mt-8 flex flex-wrap gap-2",
            children: TIER_TABS.map(({ id, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `projects.tier.${id}.tab`,
                onClick: () => setActiveTier(id),
                className: `relative inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200 ${activeTier === id ? id === "Elite" ? "border-accent/60 bg-accent/15 text-accent shadow-[0_0_20px_rgba(0,240,255,0.2)]" : id === "Premium" ? "border-primary/60 bg-primary/15 text-primary shadow-[0_0_20px_rgba(168,85,247,0.2)]" : id === "Free" ? "border-border/60 bg-muted/30 text-foreground" : "border-primary/50 bg-primary/10 text-primary" : "border-border/30 bg-card/30 text-muted-foreground hover:border-border/60 hover:text-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 13 }),
                  label,
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "rounded-full bg-muted/40 px-1.5 py-0.5 text-xs text-muted-foreground", children: id === "all" ? tierCounts.all : tierCounts[id] ?? 0 })
                ]
              },
              id
            ))
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            transition: { duration: 0.5, delay: 0.25 },
            className: "mt-5 flex flex-wrap items-center gap-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative min-w-[220px] max-w-xs flex-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Search,
                  {
                    size: 15,
                    className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "projects.search_input",
                    placeholder: "Search projects…",
                    className: "pl-9 border-border/40 bg-card/40 backdrop-blur-sm focus:border-primary/50",
                    value: search,
                    onChange: (e) => setSearch(e.target.value)
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: allTags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `projects.tag.${tag.toLowerCase().replace(/[^a-z0-9]/g, "-")}.tab`,
                  onClick: () => setActiveTag(tag),
                  className: `rounded-lg border px-2.5 py-1 text-xs font-medium transition-all duration-200 ${activeTag === tag ? "border-accent/50 bg-accent/10 text-accent" : "border-border/25 bg-card/25 text-muted-foreground hover:border-border/50 hover:text-foreground"}`,
                  children: tag
                },
                tag
              )) })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 py-12", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "projects.loading_state",
        className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
        children: [1, 2, 3, 4, 5, 6].map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProjectCardSkeleton, {}, `skeleton-${n}`))
      }
    ) : list.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "projects.empty_state",
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        className: "flex flex-col items-center justify-center gap-5 py-24 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-20 w-20 items-center justify-center rounded-3xl border border-primary/20 bg-primary/5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 32, className: "text-primary/60" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-xl font-semibold text-foreground", children: "No projects found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-muted-foreground", children: "Try different filters or search terms." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "outline",
              onClick: () => {
                setSearch("");
                setActiveTag("All");
                setActiveTier("all");
              },
              children: "Clear All Filters"
            }
          )
        ]
      }
    ) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: list.map((project, i) => {
      const tierStr = project.tier;
      const accessible = canAccess(tierStr);
      const tierStyle = TIER_STYLES[tierStr] ?? TIER_STYLES.Free;
      const previewGradient = PROJECT_PREVIEW_COLORS[i % 6];
      return /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          exit: { opacity: 0, scale: 0.95 },
          transition: {
            delay: Math.min(i * 0.06, 0.4),
            duration: 0.45
          },
          "data-ocid": `projects.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassCard,
            {
              className: `group flex h-full flex-col overflow-hidden p-0 transition-all duration-300 ${tierStyle.card}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: `relative aspect-video overflow-hidden bg-gradient-to-br ${previewGradient}`,
                    children: [
                      project.previewImageBlob ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: project.previewImageBlob.getDirectURL(),
                          alt: project.title,
                          className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex h-full w-full items-center justify-center", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            "aria-hidden": true,
                            className: "pointer-events-none absolute inset-0 opacity-30",
                            style: {
                              backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.02) 10px, rgba(255,255,255,0.02) 11px)"
                            }
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative flex flex-col items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "div",
                          {
                            className: `text-3xl font-display font-bold opacity-40 ${tierStyle.icon}`,
                            children: project.title.charAt(0)
                          }
                        ) })
                      ] }),
                      !accessible && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        motion.div,
                        {
                          initial: { opacity: 0 },
                          animate: { opacity: 1 },
                          className: "absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/70 backdrop-blur-md",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: `flex h-10 w-10 items-center justify-center rounded-full border bg-card/50 ${tierStr === "Elite" ? "border-accent/40" : "border-primary/40"}`,
                                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18, className: tierStyle.lock })
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground", children: [
                              tierStr,
                              " tier required"
                            ] })
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-2 top-2 flex gap-1.5", children: project.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/20 px-2 py-0.5 text-xs font-semibold text-primary backdrop-blur-sm", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 9, fill: "currentColor" }),
                        " Featured"
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute right-2 top-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(GlowBadge, { tier: project.tier }) })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col gap-3 p-4", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-base font-semibold leading-snug text-foreground", children: project.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "line-clamp-2 flex-1 text-sm leading-relaxed text-muted-foreground", children: project.description }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5", children: [
                    project.tags.slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "rounded-md border border-border/25 bg-muted/30 px-2 py-0.5 text-xs text-muted-foreground",
                        children: tag
                      },
                      tag
                    )),
                    project.tags.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "rounded-md border border-border/20 bg-muted/20 px-2 py-0.5 text-xs text-muted-foreground", children: [
                      "+",
                      project.tags.length - 3
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1 flex gap-2", children: accessible ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NeonButton,
                    {
                      variant: "purple",
                      size: "sm",
                      className: "flex-1",
                      asChild: true,
                      "data-ocid": `projects.view.${i + 1}.button`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/project/$id",
                          params: { id: String(project.id) },
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14 }),
                            " View Project"
                          ]
                        }
                      )
                    }
                  ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      NeonButton,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "flex-1",
                        onClick: () => !isAuthenticated && login(),
                        "data-ocid": `projects.unlock.${i + 1}.button`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 13 }),
                          " Unlock"
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      NeonButton,
                      {
                        variant: "outline",
                        size: "sm",
                        asChild: true,
                        "data-ocid": `projects.preview.${i + 1}.button`,
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Link,
                          {
                            to: "/project/$id",
                            params: { id: String(project.id) },
                            children: "Preview"
                          }
                        )
                      }
                    )
                  ] }) })
                ] })
              ]
            }
          )
        },
        String(project.id)
      );
    }) }) }) })
  ] });
}
export {
  ProjectsPage as default
};
