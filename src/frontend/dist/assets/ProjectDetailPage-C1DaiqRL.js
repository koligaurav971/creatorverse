import { c as createLucideIcon, g as useParams, h as useActor, b as useAuth, a as useMembershipTier, u as useProjects, i as useQuery, R as RoomTier, j as jsxRuntimeExports, m as motion, N as NeonButton, L as Link, G as GlowBadge, k as createActor } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { D as Download, S as Separator } from "./separator-D464bONB.js";
import { L as Lock, S as Skeleton } from "./skeleton-C2UbQVsK.js";
import { A as ArrowLeft } from "./arrow-left-BTFClsVd.js";
import { S as Star } from "./star-rTvDPi4W.js";
import { C as Calendar } from "./calendar-C2LRbvVk.js";
import { S as Sparkles } from "./sparkles-DVISr1pU.js";
import { C as CircleCheck, E as ExternalLink } from "./external-link-d4FE4lEn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M10 12.5 8 15l2 2.5", key: "1tg20x" }],
  ["path", { d: "m14 12.5 2 2.5-2 2.5", key: "yinavb" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z", key: "1mlx9k" }]
];
const FileCode = createLucideIcon("file-code", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",
      key: "zw3jo"
    }
  ],
  [
    "path",
    {
      d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",
      key: "1wduqc"
    }
  ],
  [
    "path",
    {
      d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",
      key: "kqbvx6"
    }
  ]
];
const Layers = createLucideIcon("layers", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
const TIER_ORDER = { Free: 0, Premium: 1, Elite: 2 };
const CREATOR_NOTES = {
  "NeonUI Kit": [
    "50+ glassmorphism components ready to drop in",
    "Full TypeScript support with exported types",
    "Tailwind v3 + CSS variables for easy theming",
    "Dark mode first, light mode optional"
  ],
  "Discord Bot Pro": [
    "Slash commands with autocomplete",
    "Leveling system with XP and rank cards",
    "Auto-moderation with AI content filtering",
    "Fully documented with deploy guide"
  ],
  "Portfolio Starter": [
    "MDX blog with syntax highlighting",
    "Animated page transitions",
    "Contact form with validation",
    "Lighthouse score 95+ out of the box"
  ],
  "3D Hero Canvas": [
    "WebGL shaders for real-time effects",
    "Mobile-optimized fallback included",
    "Particle system with physics",
    "React Three Fiber setup guide"
  ],
  "SaaS Starter Kit": [
    "Auth with Internet Identity",
    "Multi-tenant dashboard architecture",
    "Stripe billing integration ready",
    "CI/CD pipeline pre-configured"
  ],
  "Glassmorphism Dashboard": [
    "6 chart types with real-time updates",
    "Drag-and-drop widget layout",
    "CSV data export built in",
    "Mobile responsive grid system"
  ]
};
const DEFAULT_NOTES = [
  "Full source code included",
  "Detailed setup documentation",
  "Lifetime access after purchase",
  "Discord support channel access"
];
const FALLBACK_PROJECT = {
  id: 1n,
  title: "NeonUI Kit",
  description: "Premium React component library with glassmorphism effects, neon glows, and 50+ production-ready components. Built with Tailwind CSS, Framer Motion, and shadcn/ui. Perfect for futuristic SaaS apps, dashboards, and creator websites. Includes a comprehensive design system with OKLCH color tokens, animated utilities, and fully typed component APIs.",
  tier: RoomTier.Premium,
  tags: ["React", "Tailwind", "UI Kit", "Framer Motion", "TypeScript"],
  isFeatured: true,
  createdAt: 1720000000n,
  downloadBlob: void 0,
  previewImageBlob: void 0
};
const RELATED_FALLBACK = [
  {
    id: 3n,
    title: "Portfolio Starter",
    description: "Animated Next.js portfolio template with Framer Motion and MDX blog.",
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
    description: "Interactive Three.js hero with floating particles and WebGL shaders.",
    tier: RoomTier.Premium,
    tags: ["3D", "React"],
    isFeatured: false,
    createdAt: 1718000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  },
  {
    id: 6n,
    title: "Glassmorphism Dashboard",
    description: "Analytics dashboard with glass cards, charts, and dark futuristic theme.",
    tier: RoomTier.Free,
    tags: ["React", "Tailwind"],
    isFeatured: false,
    createdAt: 1721000000n,
    downloadBlob: void 0,
    previewImageBlob: void 0
  }
];
const TIER_GLOW = {
  Premium: "shadow-[0_0_40px_rgba(168,85,247,0.2)]",
  Elite: "shadow-[0_0_40px_rgba(0,240,255,0.2)]",
  Free: ""
};
const PROJECT_BG_GRADIENTS = [
  "from-primary/30 via-background to-accent/20",
  "from-accent/30 via-background to-primary/20",
  "from-primary/20 via-accent/10 to-background"
];
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6 py-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "mb-6 h-8 w-32" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-video w-full rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full rounded-2xl" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-2xl" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-xl" })
      ] })
    ] })
  ] });
}
function ProjectDetailPage() {
  const { id } = useParams({ strict: false });
  const { actor, isFetching } = useActor(createActor);
  const { isAuthenticated, login } = useAuth();
  const { data: userTier } = useMembershipTier();
  const { data: allProjects } = useProjects();
  const { data: project, isLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      if (!actor || !id) return null;
      return actor.getProject(BigInt(id));
    },
    enabled: !!actor && !isFetching && !!id
  });
  const displayProject = project ?? FALLBACK_PROJECT;
  const tierStr = displayProject.tier;
  const canAccess = isAuthenticated ? (TIER_ORDER[userTier ?? "Free"] ?? 0) >= (TIER_ORDER[tierStr] ?? 0) : tierStr === "Free";
  const notes = CREATOR_NOTES[displayProject.title] ?? DEFAULT_NOTES;
  const related = ((allProjects == null ? void 0 : allProjects.length) ? allProjects : RELATED_FALLBACK).filter((p) => String(p.id) !== id).slice(0, 3);
  const bgGradient = PROJECT_BG_GRADIENTS[Number(displayProject.id) % 3];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "project_detail.page", className: "min-h-screen bg-background", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "project_detail.loading_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {}) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative overflow-hidden border-b border-border/20 bg-card/20 backdrop-blur-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0",
          style: {
            background: tierStr === "Elite" ? "radial-gradient(ellipse 70% 100% at 50% -10%, rgba(0,240,255,0.12) 0%, rgba(168,85,247,0.08) 50%, transparent 80%)" : "radial-gradient(ellipse 70% 100% at 50% -10%, rgba(168,85,247,0.14) 0%, rgba(0,240,255,0.05) 50%, transparent 80%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0 opacity-10",
          style: {
            backgroundImage: "repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(168,85,247,0.08) 60px, rgba(168,85,247,0.08) 61px)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl px-6 pb-10 pt-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -10 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.4 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "outline",
                size: "sm",
                asChild: true,
                className: "mb-8",
                "data-ocid": "project_detail.back.button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 14 }),
                  " All Projects"
                ] })
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 24 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.6, delay: 0.1 },
            className: "flex flex-wrap items-start justify-between gap-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-3 flex flex-wrap items-center gap-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(GlowBadge, { tier: displayProject.tier, animated: true }),
                  displayProject.isFeatured && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { size: 10, fill: "currentColor" }),
                    " Featured"
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl", children: displayProject.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 13 }),
                    "Added",
                    " ",
                    new Date(
                      Number(displayProject.createdAt / 1000000n || 1000n)
                    ).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long"
                    })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { size: 13 }),
                    displayProject.tags.length,
                    " categories"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-3", children: [
                canAccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  NeonButton,
                  {
                    variant: "purple",
                    size: "lg",
                    "data-ocid": "project_detail.download.button",
                    onClick: () => {
                      if (displayProject.downloadBlob) {
                        window.open(
                          displayProject.downloadBlob.getDirectURL(),
                          "_blank"
                        );
                      }
                    },
                    className: TIER_GLOW[tierStr],
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 18 }),
                      " Download Project"
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  NeonButton,
                  {
                    variant: "outline",
                    size: "lg",
                    onClick: () => !isAuthenticated && login(),
                    "data-ocid": "project_detail.unlock.button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 18 }),
                      " Unlock with ",
                      tierStr
                    ]
                  }
                ),
                !canAccess && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  "Requires ",
                  tierStr,
                  " membership"
                ] })
              ] })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6 py-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 lg:grid-cols-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 20 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.55, delay: 0.2 },
            className: `relative aspect-video overflow-hidden rounded-2xl border border-border/20 bg-gradient-to-br ${bgGradient} ${TIER_GLOW[tierStr]}`,
            children: [
              displayProject.previewImageBlob ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: displayProject.previewImageBlob.getDirectURL(),
                  alt: displayProject.title,
                  className: "h-full w-full object-cover"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    "aria-hidden": true,
                    className: "pointer-events-none absolute inset-0 opacity-20",
                    style: {
                      backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(255,255,255,0.015) 15px, rgba(255,255,255,0.015) 16px)"
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-full items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-3 text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(FileCode, { size: 48, className: "text-primary/40" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-2xl font-bold text-foreground/30", children: displayProject.title })
                ] }) })
              ] }),
              !canAccess && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/75 backdrop-blur-md", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-card/50", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { size: 24, className: "text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "Content Locked" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                    "Upgrade to ",
                    tierStr,
                    " to access"
                  ] })
                ] })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.3 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-6", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mb-4 font-display text-xl font-semibold text-foreground", children: "About This Project" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "leading-relaxed text-muted-foreground", children: displayProject.description })
            ] })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.5, delay: 0.4 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              GlassCard,
              {
                className: "p-6",
                glow: tierStr === "Elite" ? "cyan" : tierStr === "Premium" ? "purple" : "none",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "mb-4 flex items-center gap-2 font-display text-xl font-semibold text-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 18, className: "text-primary" }),
                    "What's Included"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: notes.map((note, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    motion.li,
                    {
                      initial: { opacity: 0, x: -10 },
                      animate: { opacity: 1, x: 0 },
                      transition: { delay: 0.45 + i * 0.07 },
                      className: "flex items-start gap-3 text-sm text-muted-foreground",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          CircleCheck,
                          {
                            size: 15,
                            className: "mt-0.5 shrink-0 text-primary"
                          }
                        ),
                        note
                      ]
                    },
                    note
                  )) })
                ]
              }
            )
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.55, delay: 0.25 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              GlassCard,
              {
                className: "p-5",
                "data-ocid": "project_detail.info.card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display font-semibold text-foreground", children: "Project Details" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "Access Tier" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(GlowBadge, { tier: displayProject.tier })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-2 flex items-center gap-1.5 text-sm text-muted-foreground", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { size: 12 }),
                        " Tags"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5", children: displayProject.tags.map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "rounded-md border border-border/25 bg-muted/30 px-2 py-1 text-xs text-muted-foreground",
                          children: tag
                        },
                        tag
                      )) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, {}),
                    canAccess ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      NeonButton,
                      {
                        variant: "purple",
                        size: "sm",
                        className: "w-full",
                        "data-ocid": "project_detail.download_sidebar.button",
                        onClick: () => {
                          if (displayProject.downloadBlob) {
                            window.open(
                              displayProject.downloadBlob.getDirectURL(),
                              "_blank"
                            );
                          }
                        },
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 13 }),
                          " Download Now"
                        ]
                      }
                    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-primary/20 bg-primary/5 p-4 text-center", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Lock,
                        {
                          size: 18,
                          className: "mx-auto mb-2 text-primary"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-foreground", children: [
                        "Requires ",
                        tierStr
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-xs text-muted-foreground", children: "Upgrade to unlock this project." }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        NeonButton,
                        {
                          variant: "purple",
                          size: "sm",
                          className: "mt-3 w-full",
                          onClick: () => !isAuthenticated ? login() : void 0,
                          "data-ocid": "project_detail.upgrade.button",
                          children: "Upgrade Now"
                        }
                      )
                    ] })
                  ] })
                ]
              }
            )
          }
        ),
        related.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { duration: 0.5, delay: 0.38 },
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              GlassCard,
              {
                className: "p-5",
                "data-ocid": "project_detail.related.card",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mb-4 font-display font-semibold text-foreground", children: "Related Projects" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: related.map((rp, ri) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Link,
                    {
                      to: "/project/$id",
                      params: { id: String(rp.id) },
                      "data-ocid": `project_detail.related.item.${ri + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group flex items-start gap-3 rounded-xl border border-border/20 bg-muted/10 p-3 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/20 bg-muted/30 text-sm font-display font-bold text-muted-foreground", children: rp.title.charAt(0) }),
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors", children: rp.title }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: rp.tier })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          ExternalLink,
                          {
                            size: 13,
                            className: "shrink-0 text-muted-foreground/50 group-hover:text-primary/70 transition-colors mt-0.5"
                          }
                        )
                      ] })
                    },
                    String(rp.id)
                  )) })
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          NeonButton,
          {
            variant: "outline",
            asChild: true,
            className: "w-full",
            "data-ocid": "project_detail.all_projects.button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/projects", children: "Browse All Projects" })
          }
        )
      ] })
    ] }) })
  ] }) });
}
export {
  ProjectDetailPage as default
};
