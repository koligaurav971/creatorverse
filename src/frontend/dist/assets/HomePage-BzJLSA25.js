import { c as createLucideIcon, q as resolveElements, r as reactExports, j as jsxRuntimeExports, b as useAuth, s as useFeaturedProjects, d as useBlogPosts, o as useUpgradeMembership, a as useMembershipTier, m as motion, N as NeonButton, L as Link, Z as Zap, S as SiDiscord, t as Shield, p as ue } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { S as Sparkles } from "./sparkles-DVISr1pU.js";
import { C as Crown } from "./crown-24BUvQbf.js";
import { U as Users } from "./users-DUAsmd22.js";
import { A as ArrowRight } from "./arrow-right-BWmvAMP5.js";
import { S as Star } from "./star-rTvDPi4W.js";
import { C as CircleCheck, E as ExternalLink } from "./external-link-d4FE4lEn.js";
import { C as ChevronRight } from "./chevron-right-BoYy6l7-.js";
import { M as Mail } from "./mail-CbR4YRaz.js";
import { M as MessageSquare } from "./message-square-B6A644Jf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 3h12l4 6-10 13L2 9Z", key: "1pcd5k" }],
  ["path", { d: "M11 3 8 9l4 13 4-13-3-6", key: "1fcu3u" }],
  ["path", { d: "M2 9h20", key: "16fsjt" }]
];
const Gem = createLucideIcon("gem", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]];
const Play = createLucideIcon("play", __iconNode$1);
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
      d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
      key: "1q2vi4"
    }
  ],
  ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }]
];
const Youtube = createLucideIcon("youtube", __iconNode);
const thresholds = {
  some: 0,
  all: 1
};
function inView(elementOrSelector, onStart, { root, margin: rootMargin, amount = "some" } = {}) {
  const elements = resolveElements(elementOrSelector);
  const activeIntersections = /* @__PURE__ */ new WeakMap();
  const onIntersectionChange = (entries) => {
    entries.forEach((entry) => {
      const onEnd = activeIntersections.get(entry.target);
      if (entry.isIntersecting === Boolean(onEnd))
        return;
      if (entry.isIntersecting) {
        const newOnEnd = onStart(entry.target, entry);
        if (typeof newOnEnd === "function") {
          activeIntersections.set(entry.target, newOnEnd);
        } else {
          observer.unobserve(entry.target);
        }
      } else if (typeof onEnd === "function") {
        onEnd(entry);
        activeIntersections.delete(entry.target);
      }
    });
  };
  const observer = new IntersectionObserver(onIntersectionChange, {
    root,
    rootMargin,
    threshold: typeof amount === "number" ? amount : thresholds[amount]
  });
  elements.forEach((element) => observer.observe(element));
  return () => observer.disconnect();
}
function useInView(ref, { root, margin, amount, once = false, initial = false } = {}) {
  const [isInView, setInView] = reactExports.useState(initial);
  reactExports.useEffect(() => {
    if (!ref.current || once && isInView)
      return;
    const onEnter = () => {
      setInView(true);
      return once ? void 0 : () => setInView(false);
    };
    const options = {
      root: root && root.current || void 0,
      margin,
      amount
    };
    return inView(ref.current, onEnter, options);
  }, [root, ref, margin, once, amount]);
  return isInView;
}
const COLORS = ["rgba(168,85,247,", "rgba(0,240,255,", "rgba(99,102,241,"];
function ParticlesBackground() {
  const canvasRef = reactExports.useRef(null);
  const animRef = reactExports.useRef(0);
  const particlesRef = reactExports.useRef([]);
  reactExports.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const count = Math.min(80, Math.floor(window.innerWidth / 16));
    particlesRef.current = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.6 + 0.2,
      color: COLORS[Math.floor(Math.random() * COLORS.length)]
    }));
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ps = particlesRef.current;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x;
          const dy = ps[i].y - ps[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const alpha = (120 - dist) / 120 * 0.15;
            ctx.strokeStyle = `rgba(168,85,247,${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(ps[i].x, ps[i].y);
            ctx.lineTo(ps[j].x, ps[j].y);
            ctx.stroke();
          }
        }
      }
      for (const p of ps) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.opacity})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      }
      animRef.current = requestAnimationFrame(draw);
    };
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches) {
      animRef.current = requestAnimationFrame(draw);
    }
    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "canvas",
    {
      ref: canvasRef,
      className: "pointer-events-none fixed inset-0 z-0 opacity-50"
    }
  );
}
const MEMBERSHIP_TIERS = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Shield,
    borderColor: "border-border/30",
    badgeClass: "bg-muted/40 text-muted-foreground border-border/40",
    featured: false,
    glowStyle: {},
    features: [
      "Access to public projects",
      "Community chat (Free room)",
      "Limited downloads",
      "Basic profile badge",
      "Free member chat room"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    price: "$19",
    period: "/ month",
    icon: Star,
    borderColor: "border-primary/50",
    badgeClass: "bg-primary/20 text-primary border-primary/40",
    featured: true,
    glowStyle: {
      boxShadow: "0 0 40px rgba(168,85,247,0.25), 0 0 80px rgba(168,85,247,0.1)"
    },
    features: [
      "Everything in Free",
      "Premium project access",
      "Early content drops",
      "Exclusive Discord channels",
      "Premium badge + ad-free",
      "Private tutorials",
      "Members-only giveaways"
    ]
  },
  {
    id: "elite",
    name: "Elite / VIP",
    price: "$49",
    period: "/ month",
    icon: Gem,
    borderColor: "border-accent/50",
    badgeClass: "bg-accent/20 text-accent border-accent/40",
    featured: false,
    glowStyle: {
      boxShadow: "0 0 40px rgba(0,240,255,0.2), 0 0 80px rgba(0,240,255,0.08)"
    },
    features: [
      "Everything in Premium",
      "1-on-1 creator support",
      "Custom request priority",
      "Beta testing access",
      "Private creator chat",
      "VIP Discord role",
      "Animated VIP badge"
    ]
  }
];
const STATS = [
  {
    label: "Members",
    value: 2400,
    suffix: "+",
    icon: Users,
    color: "text-primary"
  },
  {
    label: "Projects",
    value: 120,
    suffix: "+",
    icon: Zap,
    color: "text-accent"
  },
  {
    label: "YouTube Subs",
    value: 18e3,
    suffix: "+",
    icon: Youtube,
    color: "text-red-400"
  },
  {
    label: "Discord",
    value: 3100,
    suffix: "+",
    icon: SiDiscord,
    color: "text-[#7289da]"
  }
];
const SKILLS = [
  "React / Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
  "Node.js",
  "Three.js",
  "UI/UX Design",
  "Discord Bots",
  "Web3 / ICP",
  "AI Integration"
];
const DISCORD_CHANNELS = [
  { name: "#general", tier: "free" },
  { name: "#announcements", tier: "free" },
  { name: "#showcase", tier: "free" },
  { name: "#premium-lounge", tier: "premium" },
  { name: "#resources", tier: "premium" },
  { name: "#vip-zone", tier: "elite" }
];
function AnimatedCounter({ to, suffix }) {
  const [count, setCount] = reactExports.useState(0);
  const ref = reactExports.useRef(null);
  const inView2 = useInView(ref, { once: true });
  reactExports.useEffect(() => {
    if (!inView2) return;
    let start = 0;
    const duration = 1800;
    const step = 16;
    const increment = to / (duration / step);
    const timer = setInterval(() => {
      start += increment;
      if (start >= to) {
        setCount(to);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, step);
    return () => clearInterval(timer);
  }, [inView2, to]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { ref, children: [
    count >= 1e3 ? `${(count / 1e3).toFixed(count % 1e3 === 0 ? 0 : 1)}K` : count,
    suffix
  ] });
}
function SectionHeader({
  eyebrow,
  title,
  subtitle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.6 },
      className: "mb-14 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-primary/60" }),
          eyebrow,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-primary/60" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground sm:text-5xl", children: title }),
        subtitle && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 mx-auto max-w-xl text-muted-foreground", children: subtitle })
      ]
    }
  );
}
function HomePage() {
  const { isAuthenticated, login } = useAuth();
  const { data: featuredProjects } = useFeaturedProjects();
  const { data: blogPosts } = useBlogPosts();
  const upgradeMembership = useUpgradeMembership();
  const { data: currentTier } = useMembershipTier();
  const tierOrder = { Free: 0, Premium: 1, Elite: 2 };
  const handleMembershipClick = (tierId) => {
    if (!isAuthenticated) {
      login();
      return;
    }
    const tierMap = {
      free: "Free",
      premium: "Premium",
      elite: "Elite"
    };
    const targetTier = tierMap[tierId];
    if (!targetTier) return;
    const current = currentTier ?? "Free";
    if ((tierOrder[current] ?? 0) >= (tierOrder[targetTier] ?? 0)) {
      ue.info("You are already on this plan or higher.");
      return;
    }
    upgradeMembership.mutate(targetTier);
  };
  const scrollTo = (id) => {
    var _a;
    return (_a = document.getElementById(id)) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "home.page", className: "relative overflow-x-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(ParticlesBackground, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "hero",
        className: "relative flex min-h-screen flex-col items-center justify-center px-6 py-28 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "aria-hidden": "true",
              className: "pointer-events-none absolute inset-0 overflow-hidden",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -left-32 top-1/4 h-96 w-96 rounded-full opacity-20 blur-[120px]",
                    style: { background: "oklch(0.72 0.24 285)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute -right-32 top-1/3 h-96 w-96 rounded-full opacity-15 blur-[120px]",
                    style: { background: "oklch(0.7 0.28 200)" }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "absolute bottom-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-10 blur-[100px]",
                    style: { background: "oklch(0.7 0.28 262)" }
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { duration: 0.4 },
              className: "relative z-10 max-w-4xl",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.85, y: -10 },
                    animate: { opacity: 1, scale: 1, y: 0 },
                    transition: { delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                    className: "mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-primary",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { size: 14 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Creator · Developer · Futurist" })
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.h1,
                  {
                    initial: { opacity: 0, y: 60 },
                    animate: { opacity: 1, y: 0 },
                    transition: {
                      delay: 0.35,
                      duration: 0.9,
                      ease: [0.22, 1, 0.36, 1]
                    },
                    className: "font-display text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: "Shaping" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          style: {
                            background: "linear-gradient(135deg, oklch(0.72 0.24 285), oklch(0.7 0.28 262), oklch(0.75 0.22 190))",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            backgroundClip: "text"
                          },
                          children: "The Future"
                        }
                      )
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.p,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.6, duration: 0.7 },
                    className: "mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl",
                    children: "Premium digital projects, exclusive tutorials, and a thriving community of creators and developers pushing the limits of what's possible."
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  motion.div,
                  {
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.75, duration: 0.6 },
                    className: "mt-10 flex flex-wrap items-center justify-center gap-4",
                    children: [
                      !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        NeonButton,
                        {
                          variant: "purple",
                          size: "lg",
                          onClick: login,
                          "data-ocid": "hero.signin.primary_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 18 }),
                            "Sign In with Internet Identity"
                          ]
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        NeonButton,
                        {
                          variant: isAuthenticated ? "purple" : "outline",
                          size: "lg",
                          asChild: true,
                          "data-ocid": "hero.projects.secondary_button",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { size: 18 }),
                            " View Projects"
                          ] })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        NeonButton,
                        {
                          variant: "cyan",
                          size: "lg",
                          onClick: () => scrollTo("membership"),
                          "data-ocid": "hero.membership.primary_button",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 18 }),
                            " Become a Member"
                          ]
                        }
                      )
                    ]
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              transition: { delay: 1.4 },
              className: "absolute bottom-10 left-1/2 z-10 -translate-x-1/2",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { y: [0, 8, 0] },
                  transition: {
                    duration: 1.8,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut"
                  },
                  className: "flex h-10 w-6 items-start justify-center rounded-full border border-border/40 p-1.5 cursor-pointer",
                  onClick: () => scrollTo("stats"),
                  "aria-label": "Scroll down",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2 w-1 rounded-full bg-primary/70" })
                }
              )
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "section",
      {
        id: "stats",
        className: "relative z-10 border-y border-border/20 py-14",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute inset-0",
              style: {
                background: "color-mix(in oklch, var(--card) 25%, transparent)"
              }
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto max-w-5xl px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-8 sm:grid-cols-4", children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 20 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: { delay: i * 0.1 },
              className: "flex flex-col items-center gap-2 text-center",
              "data-ocid": `home.stat.item.${i + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "mb-1 rounded-xl p-3",
                    style: {
                      background: "color-mix(in oklch, var(--primary) 12%, transparent)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { size: 22, className: stat.color })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl font-black text-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatedCounter, { to: stat.value, suffix: stat.suffix }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: stat.label })
              ]
            },
            stat.label
          )) }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "about", className: "relative z-10 bg-background py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mx-auto max-w-6xl px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-16 lg:grid-cols-2 lg:items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: -40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: "About Me" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl font-bold text-foreground sm:text-5xl", children: [
              "Developer. Designer.",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Content Creator." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 leading-relaxed text-muted-foreground", children: "I'm Alex Rivera — a full-stack developer and content creator at the intersection of technology, design, and immersive digital experiences. I build premium tools, templates, and tutorials that help creators and devs level up to where they want to be." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-4 leading-relaxed text-muted-foreground", children: "From Discord bots and Web3 apps to 3D interactive experiences — I ship things that actually work and look absolutely incredible. Building tomorrow's interfaces, today." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 flex flex-wrap gap-2", children: SKILLS.map((skill, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.span,
              {
                initial: { opacity: 0, scale: 0.85 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { delay: 0.05 * i },
                className: "rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-medium text-primary",
                style: {
                  backgroundColor: "color-mix(in oklch, var(--primary) 8%, transparent)"
                },
                children: skill
              },
              skill
            )) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "purple",
                asChild: true,
                "data-ocid": "about.projects.button",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 }),
                  " See My Work"
                ] })
              }
            ) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 40 },
          whileInView: { opacity: 1, x: 0 },
          viewport: { once: true },
          transition: {
            duration: 0.75,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1]
          },
          className: "relative",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "aspect-square overflow-hidden rounded-3xl border border-primary/20",
                style: { boxShadow: "0 0 60px rgba(168,85,247,0.2)" },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: "/assets/generated/hero-portrait.dim_800x800.jpg",
                    alt: "Alex Rivera — Creator & Developer",
                    className: "h-full w-full object-cover",
                    onError: (e) => {
                      e.target.src = "/assets/images/placeholder.svg";
                    }
                  }
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.8 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { delay: 0.4 },
                className: "absolute -bottom-5 -right-5 rounded-2xl border border-accent/30 px-5 py-3 backdrop-blur-xl",
                style: {
                  background: "color-mix(in oklch, var(--card) 80%, transparent)",
                  boxShadow: "0 0 30px rgba(0,240,255,0.15)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl font-black text-foreground", children: "5+" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Years Building" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.8 },
                whileInView: { opacity: 1, scale: 1 },
                viewport: { once: true },
                transition: { delay: 0.5 },
                className: "absolute -left-5 top-10 rounded-2xl border border-primary/30 px-4 py-3 backdrop-blur-xl",
                style: {
                  background: "color-mix(in oklch, var(--card) 80%, transparent)",
                  boxShadow: "0 0 25px rgba(168,85,247,0.15)"
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-black text-foreground", children: "120+" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Projects Shipped" })
                ]
              }
            )
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        id: "projects",
        className: "relative z-10 py-28",
        style: {
          background: "color-mix(in oklch, var(--muted) 15%, transparent)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SectionHeader,
            {
              eyebrow: "Featured Work",
              title: "Latest Projects",
              subtitle: "Explore a curated selection of my best digital products, tools, and templates."
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: ((featuredProjects == null ? void 0 : featuredProjects.length) ? featuredProjects.slice(0, 3) : FALLBACK_PROJECTS).map((project, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 36 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              transition: {
                delay: i * 0.12,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              },
              "data-ocid": `home.project.item.${i + 1}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                GlassCard,
                {
                  hoverable: true,
                  className: "flex flex-col overflow-hidden p-0",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: "/assets/images/placeholder.svg",
                          alt: project.title,
                          className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "absolute bottom-3 left-3 rounded-full border px-2.5 py-0.5 text-xs font-bold",
                          style: {
                            borderColor: project.tier === "Elite" ? "rgba(0,240,255,0.4)" : project.tier === "Premium" ? "rgba(168,85,247,0.4)" : "rgba(255,255,255,0.15)",
                            background: project.tier === "Elite" ? "rgba(0,240,255,0.1)" : project.tier === "Premium" ? "rgba(168,85,247,0.12)" : "rgba(255,255,255,0.06)",
                            color: project.tier === "Elite" ? "oklch(0.75 0.22 190)" : project.tier === "Premium" ? "oklch(0.72 0.24 285)" : "oklch(0.6 0 0)"
                          },
                          children: project.tier
                        }
                      )
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col gap-2 p-5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground", children: project.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: project.description }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto flex flex-wrap gap-1.5 pt-3", children: (project.tags ?? []).slice(0, 3).map((tag) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "rounded-md px-2 py-0.5 text-xs text-muted-foreground",
                          style: {
                            background: "color-mix(in oklch, var(--muted) 60%, transparent)"
                          },
                          children: tag
                        },
                        tag
                      )) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        Link,
                        {
                          to: "/projects",
                          className: "mt-3 flex items-center gap-1 text-sm font-medium text-primary transition-smooth hover:gap-2",
                          children: [
                            "View Project ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                          ]
                        }
                      )
                    ] })
                  ]
                }
              )
            },
            String(project.id)
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true },
              className: "mt-12 text-center",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                NeonButton,
                {
                  variant: "outline",
                  asChild: true,
                  "data-ocid": "home.view_all_projects.button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/projects", children: [
                    "Browse All Projects ",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
                  ] })
                }
              )
            }
          )
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "membership", className: "relative z-10 bg-background py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute inset-0 overflow-hidden",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 opacity-30",
              style: {
                background: "linear-gradient(90deg, transparent, oklch(0.72 0.24 285), transparent)"
              }
            }
          )
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-6xl px-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SectionHeader,
          {
            eyebrow: "Memberships",
            title: "Choose Your Tier",
            subtitle: "Unlock exclusive projects, community access, and personalized support."
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 md:grid-cols-3", children: MEMBERSHIP_TIERS.map((tier, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 36 },
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true },
            transition: {
              delay: i * 0.13,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            },
            className: `relative rounded-2xl border p-7 backdrop-blur-xl transition-smooth hover:-translate-y-1 ${tier.featured ? "border-primary/50" : tier.borderColor}`,
            style: {
              background: "color-mix(in oklch, var(--card) 35%, transparent)",
              ...tier.glowStyle
            },
            "data-ocid": `home.membership.${tier.id}.card`,
            children: [
              tier.featured && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { opacity: [0.7, 1, 0.7] },
                  transition: {
                    duration: 2.5,
                    repeat: Number.POSITIVE_INFINITY
                  },
                  className: "absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-5 py-1 text-xs font-bold text-primary-foreground",
                  children: "✦ Most Popular"
                }
              ),
              tier.id === "elite" && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  animate: { opacity: [0.4, 0.9, 0.4] },
                  transition: {
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY
                  },
                  className: "pointer-events-none absolute inset-0 rounded-2xl",
                  style: {
                    boxShadow: "inset 0 0 0 1px rgba(0,240,255,0.25)"
                  }
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "rounded-xl p-2.5",
                    style: {
                      background: "color-mix(in oklch, var(--primary) 12%, transparent)"
                    },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(tier.icon, { size: 20, className: "text-primary" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `rounded-full border px-3 py-1 text-xs font-bold ${tier.badgeClass}`,
                    children: tier.name
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-5 flex items-end gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl font-black text-foreground", children: tier.price }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "mb-1.5 text-sm text-muted-foreground", children: tier.period })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-6 space-y-3", children: tier.features.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-start gap-2.5 text-sm text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CircleCheck,
                      {
                        size: 14,
                        className: "mt-0.5 shrink-0 text-primary"
                      }
                    ),
                    f
                  ]
                },
                f
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                NeonButton,
                {
                  variant: tier.featured ? "purple" : tier.id === "elite" ? "cyan" : "outline",
                  className: "mt-8 w-full",
                  onClick: () => handleMembershipClick(tier.id),
                  "data-ocid": `home.membership.${tier.id}.button`,
                  children: [
                    isAuthenticated ? `Join ${tier.name}` : `Get ${tier.name}`,
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 16 })
                  ]
                }
              )
            ]
          },
          tier.id
        )) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "relative z-10 py-28",
        style: {
          background: "color-mix(in oklch, var(--muted) 12%, transparent)"
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SectionHeader, { eyebrow: "Community", title: "Find Me Online" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-8 md:grid-cols-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: -30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.65 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "flex h-full flex-col gap-6 p-7", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-red-500/15 p-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 28, className: "text-red-400" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground", children: "YouTube Channel" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "18K+ subscribers · Weekly uploads" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden rounded-xl border border-border/20", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: "/assets/generated/youtube-banner.dim_1280x400.jpg",
                        alt: "YouTube Channel",
                        className: "h-full w-full object-cover",
                        onError: (e) => {
                          e.target.src = "/assets/images/placeholder.svg";
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "flex h-14 w-14 items-center justify-center rounded-full border border-white/20",
                        style: {
                          background: "rgba(255,0,0,0.8)",
                          backdropFilter: "blur(4px)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Play,
                          {
                            size: 20,
                            className: "translate-x-0.5 text-white",
                            fill: "white"
                          }
                        )
                      }
                    ) })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Weekly deep-dives on web dev, UI design, and futuristic tech. Get exclusive early access to content and behind-the-scenes builds." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto grid grid-cols-3 gap-3 text-center", children: [
                    { v: "18K+", l: "Subscribers" },
                    { v: "120+", l: "Videos" },
                    { v: "1M+", l: "Views" }
                  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-3",
                      style: {
                        background: "color-mix(in oklch, var(--muted) 50%, transparent)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-foreground", children: s.v }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.l })
                      ]
                    },
                    s.l
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NeonButton,
                    {
                      variant: "outline",
                      asChild: true,
                      "data-ocid": "home.youtube.subscribe.button",
                      className: "border-red-500/40 text-red-400 hover:bg-red-500/10",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: "https://youtube.com",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(Youtube, { size: 16 }),
                            " Subscribe on YouTube",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 13, className: "ml-auto opacity-60" })
                          ]
                        }
                      )
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, x: 30 },
                whileInView: { opacity: 1, x: 0 },
                viewport: { once: true },
                transition: { duration: 0.65, delay: 0.1 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "flex h-full flex-col gap-6 p-7", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "rounded-2xl bg-[#5865F2]/15 p-3.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SiDiscord, { size: 28, className: "text-[#5865F2]" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-bold text-foreground", children: "Discord Community" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "3.1K+ members · Always active" })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Join an elite crew of devs and designers. Get exclusive channels, voice rooms, and direct access based on your membership tier. Where the real conversations happen." }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: "247 members online right now" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", children: DISCORD_CHANNELS.map((ch) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium",
                      style: {
                        background: "color-mix(in oklch, var(--muted) 45%, transparent)",
                        color: ch.tier === "elite" ? "oklch(0.7 0.28 200)" : ch.tier === "premium" ? "oklch(0.72 0.24 285)" : "oklch(0.6 0 0)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs opacity-70", children: "#" }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: ch.name.replace("#", "") }),
                        ch.tier !== "free" && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto shrink-0 text-xs opacity-60", children: ch.tier === "elite" ? "VIP" : "PRO" })
                      ]
                    },
                    ch.name
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto grid grid-cols-3 gap-3 text-center", children: [
                    { v: "3.1K", l: "Members" },
                    { v: "12", l: "Channels" },
                    { v: "247", l: "Online" }
                  ].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "rounded-xl p-3",
                      style: {
                        background: "color-mix(in oklch, var(--muted) 50%, transparent)"
                      },
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-lg font-bold text-foreground", children: s.v }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: s.l })
                      ]
                    },
                    s.l
                  )) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    NeonButton,
                    {
                      variant: "purple",
                      asChild: true,
                      "data-ocid": "home.discord.join.button",
                      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "a",
                        {
                          href: "https://discord.gg",
                          target: "_blank",
                          rel: "noopener noreferrer",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(SiDiscord, { size: 16 }),
                            " Join Discord Server",
                            /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { size: 13, className: "ml-auto opacity-60" })
                          ]
                        }
                      )
                    }
                  )
                ] })
              }
            )
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { id: "blog", className: "relative z-10 bg-background py-28", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-6xl px-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        SectionHeader,
        {
          eyebrow: "Latest Posts",
          title: "From the Blog",
          subtitle: "Insights on design, development, and the future of the web."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: ((blogPosts == null ? void 0 : blogPosts.length) ? blogPosts.slice(0, 3) : FALLBACK_BLOG_POSTS).map((post, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 36 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.12, duration: 0.6 },
          "data-ocid": `home.blog.item.${i + 1}`,
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            GlassCard,
            {
              hoverable: true,
              className: "flex h-full flex-col overflow-hidden p-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative aspect-video overflow-hidden", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "img",
                    {
                      src: "/assets/images/placeholder.svg",
                      alt: post.title,
                      className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent to-card/60" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col gap-3 p-5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: post.publishedAt ? new Date(
                    Number(post.publishedAt) / 1e6
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                  }) : "May 2026" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground line-clamp-2", children: post.title }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2", children: post.excerpt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Link,
                    {
                      to: "/blog",
                      className: "mt-auto flex items-center gap-1 text-sm font-medium text-primary transition-smooth hover:gap-2",
                      children: [
                        "Read More ",
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 14 })
                      ]
                    }
                  )
                ] })
              ]
            }
          )
        },
        String(post.id)
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true },
          className: "mt-12 text-center",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "outline",
              asChild: true,
              "data-ocid": "home.view_all_blog.button",
              children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/blog", children: [
                "View All Posts ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { size: 16 })
              ] })
            }
          )
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "contact", className: "relative z-10 overflow-hidden py-28", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0",
          style: {
            background: "color-mix(in oklch, var(--primary) 6%, var(--background))"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "aria-hidden": "true",
          className: "pointer-events-none absolute inset-0 overflow-hidden",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 opacity-40",
                style: {
                  background: "linear-gradient(90deg, transparent, oklch(0.72 0.24 285), transparent)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute left-1/2 bottom-0 h-px w-1/2 -translate-x-1/2 opacity-40",
                style: {
                  background: "linear-gradient(90deg, transparent, oklch(0.7 0.28 262), transparent)"
                }
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto max-w-3xl px-6 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { duration: 0.7 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-primary/60" }),
              "Let's Connect",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-px w-8 bg-primary/60" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold text-foreground sm:text-5xl", children: "Have a project in mind?" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-lg text-muted-foreground", children: "Reach out and let's build something extraordinary together. I'm open to collaborations, commissions, and creative projects." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 flex flex-wrap items-center justify-center gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                NeonButton,
                {
                  variant: "purple",
                  size: "lg",
                  onClick: () => scrollTo("contact"),
                  "data-ocid": "home.contact.primary_button",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { size: 18 }),
                    " Send a Message"
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                NeonButton,
                {
                  variant: "cyan",
                  size: "lg",
                  asChild: true,
                  "data-ocid": "home.contact.secondary_button",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/chat", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { size: 18 }),
                    " Join Community"
                  ] })
                }
              )
            ] })
          ]
        }
      ) })
    ] })
  ] });
}
const FALLBACK_PROJECTS = [
  {
    id: 1n,
    title: "NeonUI Kit",
    description: "Premium React component library with glassmorphism and neon glow effects for building futuristic UIs with zero effort.",
    tier: "Premium",
    isFeatured: true,
    tags: ["React", "Tailwind", "TypeScript"],
    createdAt: 0n
  },
  {
    id: 2n,
    title: "Discord Bot Pro",
    description: "Feature-rich Discord bot with moderation, XP leveling system, and fully customizable slash commands.",
    tier: "Elite",
    isFeatured: true,
    tags: ["Node.js", "Discord.js", "MongoDB"],
    createdAt: 0n
  },
  {
    id: 3n,
    title: "Framer Portfolio Template",
    description: "Stunning animated portfolio starter built with Framer Motion and Tailwind CSS. Ships with dark mode and glassmorphism.",
    tier: "Free",
    isFeatured: true,
    tags: ["Next.js", "Framer Motion"],
    createdAt: 0n
  }
];
const FALLBACK_BLOG_POSTS = [
  {
    id: 1n,
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt: "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    isDraft: false,
    publishedAt: 0n,
    content: ""
  },
  {
    id: 2n,
    title: "How I Got 18K YouTube Subscribers in 12 Months",
    excerpt: "Lessons from growing a developer content channel from zero to a thriving audience.",
    isDraft: false,
    publishedAt: 0n,
    content: ""
  },
  {
    id: 3n,
    title: "The Future of Web Dev: AI-Assisted Coding in 2026",
    excerpt: "Exploring how AI pair programmers are changing the development workflow forever.",
    isDraft: false,
    publishedAt: 0n,
    content: ""
  }
];
export {
  HomePage as default
};
