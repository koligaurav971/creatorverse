import { GlassCard } from "@/components/GlassCard";
import { NeonButton } from "@/components/NeonButton";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { useAuth } from "@/hooks/useAuth";
import {
  useBlogPosts,
  useFeaturedProjects,
  useMembershipTier,
  useUpgradeMembership,
} from "@/hooks/useBackend";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Crown,
  ExternalLink,
  Gem,
  Mail,
  MessageSquare,
  Play,
  Shield,
  Sparkles,
  Star,
  Users,
  Youtube,
  Zap,
} from "lucide-react";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { SiDiscord } from "react-icons/si";
import { toast } from "sonner";

// ── MEMBERSHIP DATA ──────────────────────────────────────────────────────────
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
      "Free member chat room",
    ],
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
      boxShadow:
        "0 0 40px rgba(168,85,247,0.25), 0 0 80px rgba(168,85,247,0.1)",
    },
    features: [
      "Everything in Free",
      "Premium project access",
      "Early content drops",
      "Exclusive Discord channels",
      "Premium badge + ad-free",
      "Private tutorials",
      "Members-only giveaways",
    ],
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
      boxShadow: "0 0 40px rgba(0,240,255,0.2), 0 0 80px rgba(0,240,255,0.08)",
    },
    features: [
      "Everything in Premium",
      "1-on-1 creator support",
      "Custom request priority",
      "Beta testing access",
      "Private creator chat",
      "VIP Discord role",
      "Animated VIP badge",
    ],
  },
];

// ── STATS ─────────────────────────────────────────────────────────────────────
const STATS = [
  {
    label: "Members",
    value: 2400,
    suffix: "+",
    icon: Users,
    color: "text-primary",
  },
  {
    label: "Projects",
    value: 120,
    suffix: "+",
    icon: Zap,
    color: "text-accent",
  },
  {
    label: "YouTube Subs",
    value: 18000,
    suffix: "+",
    icon: Youtube,
    color: "text-red-400",
  },
  {
    label: "Discord",
    value: 3100,
    suffix: "+",
    icon: SiDiscord,
    color: "text-[#7289da]",
  },
];

// ── SKILLS ────────────────────────────────────────────────────────────────────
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
  "AI Integration",
];

// ── DISCORD CHANNELS ─────────────────────────────────────────────────────────
const DISCORD_CHANNELS = [
  { name: "#general", tier: "free" },
  { name: "#announcements", tier: "free" },
  { name: "#showcase", tier: "free" },
  { name: "#premium-lounge", tier: "premium" },
  { name: "#resources", tier: "premium" },
  { name: "#vip-zone", tier: "elite" },
];

// ── ANIMATED COUNTER ─────────────────────────────────────────────────────────
function AnimatedCounter({ to, suffix }: { to: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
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
  }, [inView, to]);

  return (
    <span ref={ref}>
      {count >= 1000
        ? `${(count / 1000).toFixed(count % 1000 === 0 ? 0 : 1)}K`
        : count}
      {suffix}
    </span>
  );
}

// ── SECTION HEADER ────────────────────────────────────────────────────────────
function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-14 text-center"
    >
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary/60" />
        {eyebrow}
        <span className="h-px w-8 bg-primary/60" />
      </p>
      <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 mx-auto max-w-xl text-muted-foreground">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────
export default function HomePage() {
  const { isAuthenticated, login } = useAuth();
  const { data: featuredProjects } = useFeaturedProjects();
  const { data: blogPosts } = useBlogPosts();
  const upgradeMembership = useUpgradeMembership();
  const { data: currentTier } = useMembershipTier();

  const tierOrder: Record<string, number> = { Free: 0, Premium: 1, Elite: 2 };
  const handleMembershipClick = (tierId: string) => {
    if (!isAuthenticated) {
      login();
      return;
    }
    const tierMap: Record<string, "Free" | "Premium" | "Elite"> = {
      free: "Free",
      premium: "Premium",
      elite: "Elite",
    };
    const targetTier = tierMap[tierId];
    if (!targetTier) return;
    const current = (currentTier as string) ?? "Free";
    if ((tierOrder[current] ?? 0) >= (tierOrder[targetTier] ?? 0)) {
      toast.info("You are already on this plan or higher.");
      return;
    }
    upgradeMembership.mutate(targetTier);
  };

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <div data-ocid="home.page" className="relative overflow-x-hidden">
      <ParticlesBackground />

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex min-h-screen flex-col items-center justify-center px-6 py-28 text-center"
      >
        {/* ambient orbs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute -left-32 top-1/4 h-96 w-96 rounded-full opacity-20 blur-[120px]"
            style={{ background: "oklch(0.72 0.24 285)" }}
          />
          <div
            className="absolute -right-32 top-1/3 h-96 w-96 rounded-full opacity-15 blur-[120px]"
            style={{ background: "oklch(0.7 0.28 200)" }}
          />
          <div
            className="absolute bottom-20 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full opacity-10 blur-[100px]"
            style={{ background: "oklch(0.7 0.28 262)" }}
          />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 max-w-4xl"
        >
          {/* pill badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-5 py-2 text-sm font-medium text-primary"
          >
            <Sparkles size={14} />
            <span>Creator · Developer · Futurist</span>
          </motion.div>

          {/* heading stagger */}
          <div className="overflow-hidden">
            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.35,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-display text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl"
            >
              <span className="text-foreground">Shaping</span>
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.72 0.24 285), oklch(0.7 0.28 262), oklch(0.75 0.22 190))",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                The Future
              </span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
            className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Premium digital projects, exclusive tutorials, and a thriving
            community of creators and developers pushing the limits of what's
            possible.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            {!isAuthenticated && (
              <NeonButton
                variant="purple"
                size="lg"
                onClick={login}
                data-ocid="hero.signin.primary_button"
              >
                <Crown size={18} />
                Sign In with Internet Identity
              </NeonButton>
            )}
            <NeonButton
              variant={isAuthenticated ? "purple" : "outline"}
              size="lg"
              asChild
              data-ocid="hero.projects.secondary_button"
            >
              <Link to="/projects">
                <Zap size={18} /> View Projects
              </Link>
            </NeonButton>
            <NeonButton
              variant="cyan"
              size="lg"
              onClick={() => scrollTo("membership")}
              data-ocid="hero.membership.primary_button"
            >
              <Crown size={18} /> Become a Member
            </NeonButton>
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="flex h-10 w-6 items-start justify-center rounded-full border border-border/40 p-1.5 cursor-pointer"
            onClick={() => scrollTo("stats")}
            aria-label="Scroll down"
          >
            <div className="h-2 w-1 rounded-full bg-primary/70" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS ─────────────────────────────────────────────────────── */}
      <section
        id="stats"
        className="relative z-10 border-y border-border/20 py-14"
      >
        <div
          className="absolute inset-0"
          style={{
            background: "color-mix(in oklch, var(--card) 25%, transparent)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 text-center"
                data-ocid={`home.stat.item.${i + 1}`}
              >
                <div
                  className="mb-1 rounded-xl p-3"
                  style={{
                    background:
                      "color-mix(in oklch, var(--primary) 12%, transparent)",
                  }}
                >
                  <stat.icon size={22} className={stat.color} />
                </div>
                <span className="font-display text-3xl font-black text-foreground">
                  <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────────────────────── */}
      <section id="about" className="relative z-10 bg-background py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                About Me
              </p>
              <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
                Developer. Designer.
                <br />
                <span className="text-primary">Content Creator.</span>
              </h2>
              <p className="mt-6 leading-relaxed text-muted-foreground">
                I'm Alex Rivera — a full-stack developer and content creator at
                the intersection of technology, design, and immersive digital
                experiences. I build premium tools, templates, and tutorials
                that help creators and devs level up to where they want to be.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                From Discord bots and Web3 apps to 3D interactive experiences —
                I ship things that actually work and look absolutely incredible.
                Building tomorrow's interfaces, today.
              </p>

              {/* skill tags */}
              <div className="mt-8 flex flex-wrap gap-2">
                {SKILLS.map((skill, i) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className="rounded-full border border-primary/25 bg-primary/8 px-3 py-1 text-xs font-medium text-primary"
                    style={{
                      backgroundColor:
                        "color-mix(in oklch, var(--primary) 8%, transparent)",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>

              <div className="mt-8">
                <NeonButton
                  variant="purple"
                  asChild
                  data-ocid="about.projects.button"
                >
                  <Link to="/projects">
                    <ArrowRight size={16} /> See My Work
                  </Link>
                </NeonButton>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.75,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              <div
                className="aspect-square overflow-hidden rounded-3xl border border-primary/20"
                style={{ boxShadow: "0 0 60px rgba(168,85,247,0.2)" }}
              >
                <img
                  src="/assets/generated/hero-portrait.dim_800x800.jpg"
                  alt="Alex Rivera — Creator & Developer"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      "/assets/images/placeholder.svg";
                  }}
                />
              </div>
              {/* floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-5 -right-5 rounded-2xl border border-accent/30 px-5 py-3 backdrop-blur-xl"
                style={{
                  background:
                    "color-mix(in oklch, var(--card) 80%, transparent)",
                  boxShadow: "0 0 30px rgba(0,240,255,0.15)",
                }}
              >
                <span className="font-display text-3xl font-black text-foreground">
                  5+
                </span>
                <p className="text-xs text-muted-foreground">Years Building</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -left-5 top-10 rounded-2xl border border-primary/30 px-4 py-3 backdrop-blur-xl"
                style={{
                  background:
                    "color-mix(in oklch, var(--card) 80%, transparent)",
                  boxShadow: "0 0 25px rgba(168,85,247,0.15)",
                }}
              >
                <span className="font-display text-2xl font-black text-foreground">
                  120+
                </span>
                <p className="text-xs text-muted-foreground">
                  Projects Shipped
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ─────────────────────────────────────────── */}
      <section
        id="projects"
        className="relative z-10 py-28"
        style={{
          background: "color-mix(in oklch, var(--muted) 15%, transparent)",
        }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Featured Work"
            title="Latest Projects"
            subtitle="Explore a curated selection of my best digital products, tools, and templates."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(featuredProjects?.length
              ? featuredProjects.slice(0, 3)
              : FALLBACK_PROJECTS
            ).map((project, i) => (
              <motion.div
                key={String(project.id)}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.12,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                data-ocid={`home.project.item.${i + 1}`}
              >
                <GlassCard
                  hoverable
                  className="flex flex-col overflow-hidden p-0"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src="/assets/images/placeholder.svg"
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                    <span
                      className="absolute bottom-3 left-3 rounded-full border px-2.5 py-0.5 text-xs font-bold"
                      style={{
                        borderColor:
                          project.tier === "Elite"
                            ? "rgba(0,240,255,0.4)"
                            : project.tier === "Premium"
                              ? "rgba(168,85,247,0.4)"
                              : "rgba(255,255,255,0.15)",
                        background:
                          project.tier === "Elite"
                            ? "rgba(0,240,255,0.1)"
                            : project.tier === "Premium"
                              ? "rgba(168,85,247,0.12)"
                              : "rgba(255,255,255,0.06)",
                        color:
                          project.tier === "Elite"
                            ? "oklch(0.75 0.22 190)"
                            : project.tier === "Premium"
                              ? "oklch(0.72 0.24 285)"
                              : "oklch(0.6 0 0)",
                      }}
                    >
                      {project.tier as string}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-5">
                    <h3 className="font-display font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {project.description}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
                      {(project.tags ?? []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md px-2 py-0.5 text-xs text-muted-foreground"
                          style={{
                            background:
                              "color-mix(in oklch, var(--muted) 60%, transparent)",
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to="/projects"
                      className="mt-3 flex items-center gap-1 text-sm font-medium text-primary transition-smooth hover:gap-2"
                    >
                      View Project <ArrowRight size={14} />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <NeonButton
              variant="outline"
              asChild
              data-ocid="home.view_all_projects.button"
            >
              <Link to="/projects">
                Browse All Projects <ArrowRight size={16} />
              </Link>
            </NeonButton>
          </motion.div>
        </div>
      </section>

      {/* ── MEMBERSHIP ────────────────────────────────────────────────── */}
      <section id="membership" className="relative z-10 bg-background py-28">
        {/* bg accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute left-1/2 top-0 h-px w-3/4 -translate-x-1/2 opacity-30"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.72 0.24 285), transparent)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Memberships"
            title="Choose Your Tier"
            subtitle="Unlock exclusive projects, community access, and personalized support."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {MEMBERSHIP_TIERS.map((tier, i) => (
              <motion.div
                key={tier.id}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: i * 0.13,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative rounded-2xl border p-7 backdrop-blur-xl transition-smooth hover:-translate-y-1 ${
                  tier.featured ? "border-primary/50" : tier.borderColor
                }`}
                style={{
                  background:
                    "color-mix(in oklch, var(--card) 35%, transparent)",
                  ...tier.glowStyle,
                }}
                data-ocid={`home.membership.${tier.id}.card`}
              >
                {tier.featured && (
                  <motion.div
                    animate={{ opacity: [0.7, 1, 0.7] }}
                    transition={{
                      duration: 2.5,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-5 py-1 text-xs font-bold text-primary-foreground"
                  >
                    ✦ Most Popular
                  </motion.div>
                )}
                {tier.id === "elite" && (
                  <motion.div
                    animate={{ opacity: [0.4, 0.9, 0.4] }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-2xl"
                    style={{
                      boxShadow: "inset 0 0 0 1px rgba(0,240,255,0.25)",
                    }}
                  />
                )}

                <div className="flex items-center gap-3">
                  <div
                    className="rounded-xl p-2.5"
                    style={{
                      background:
                        "color-mix(in oklch, var(--primary) 12%, transparent)",
                    }}
                  >
                    <tier.icon size={20} className="text-primary" />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 text-xs font-bold ${tier.badgeClass}`}
                  >
                    {tier.name}
                  </span>
                </div>

                <div className="mt-5 flex items-end gap-1">
                  <span className="font-display text-5xl font-black text-foreground">
                    {tier.price}
                  </span>
                  <span className="mb-1.5 text-sm text-muted-foreground">
                    {tier.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-muted-foreground"
                    >
                      <CheckCircle2
                        size={14}
                        className="mt-0.5 shrink-0 text-primary"
                      />
                      {f}
                    </li>
                  ))}
                </ul>

                <NeonButton
                  variant={
                    tier.featured
                      ? "purple"
                      : tier.id === "elite"
                        ? "cyan"
                        : "outline"
                  }
                  className="mt-8 w-full"
                  onClick={() => handleMembershipClick(tier.id)}
                  data-ocid={`home.membership.${tier.id}.button`}
                >
                  {isAuthenticated ? `Join ${tier.name}` : `Get ${tier.name}`}
                  <ChevronRight size={16} />
                </NeonButton>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── YOUTUBE + DISCORD ─────────────────────────────────────────── */}
      <section
        className="relative z-10 py-28"
        style={{
          background: "color-mix(in oklch, var(--muted) 12%, transparent)",
        }}
      >
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader eyebrow="Community" title="Find Me Online" />

          <div className="grid gap-8 md:grid-cols-2">
            {/* YouTube */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
            >
              <GlassCard className="flex h-full flex-col gap-6 p-7">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-red-500/15 p-3.5">
                    <Youtube size={28} className="text-red-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      YouTube Channel
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      18K+ subscribers · Weekly uploads
                    </p>
                  </div>
                </div>

                <div className="relative aspect-video overflow-hidden rounded-xl border border-border/20">
                  <img
                    src="/assets/generated/youtube-banner.dim_1280x400.jpg"
                    alt="YouTube Channel"
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20"
                      style={{
                        background: "rgba(255,0,0,0.8)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      <Play
                        size={20}
                        className="translate-x-0.5 text-white"
                        fill="white"
                      />
                    </div>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  Weekly deep-dives on web dev, UI design, and futuristic tech.
                  Get exclusive early access to content and behind-the-scenes
                  builds.
                </p>

                <div className="mt-auto grid grid-cols-3 gap-3 text-center">
                  {[
                    { v: "18K+", l: "Subscribers" },
                    { v: "120+", l: "Videos" },
                    { v: "1M+", l: "Views" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="rounded-xl p-3"
                      style={{
                        background:
                          "color-mix(in oklch, var(--muted) 50%, transparent)",
                      }}
                    >
                      <p className="font-display text-lg font-bold text-foreground">
                        {s.v}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>

                <NeonButton
                  variant="outline"
                  asChild
                  data-ocid="home.youtube.subscribe.button"
                  className="border-red-500/40 text-red-400 hover:bg-red-500/10"
                >
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube size={16} /> Subscribe on YouTube
                    <ExternalLink size={13} className="ml-auto opacity-60" />
                  </a>
                </NeonButton>
              </GlassCard>
            </motion.div>

            {/* Discord */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.1 }}
            >
              <GlassCard className="flex h-full flex-col gap-6 p-7">
                <div className="flex items-center gap-4">
                  <div className="rounded-2xl bg-[#5865F2]/15 p-3.5">
                    <SiDiscord size={28} className="text-[#5865F2]" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">
                      Discord Community
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      3.1K+ members · Always active
                    </p>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  Join an elite crew of devs and designers. Get exclusive
                  channels, voice rooms, and direct access based on your
                  membership tier. Where the real conversations happen.
                </p>

                {/* online indicator */}
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
                  </span>
                  <span className="text-sm text-muted-foreground">
                    247 members online right now
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {DISCORD_CHANNELS.map((ch) => (
                    <div
                      key={ch.name}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium"
                      style={{
                        background:
                          "color-mix(in oklch, var(--muted) 45%, transparent)",
                        color:
                          ch.tier === "elite"
                            ? "oklch(0.7 0.28 200)"
                            : ch.tier === "premium"
                              ? "oklch(0.72 0.24 285)"
                              : "oklch(0.6 0 0)",
                      }}
                    >
                      <span className="text-xs opacity-70">#</span>
                      <span className="truncate">
                        {ch.name.replace("#", "")}
                      </span>
                      {ch.tier !== "free" && (
                        <span className="ml-auto shrink-0 text-xs opacity-60">
                          {ch.tier === "elite" ? "VIP" : "PRO"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="mt-auto grid grid-cols-3 gap-3 text-center">
                  {[
                    { v: "3.1K", l: "Members" },
                    { v: "12", l: "Channels" },
                    { v: "247", l: "Online" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="rounded-xl p-3"
                      style={{
                        background:
                          "color-mix(in oklch, var(--muted) 50%, transparent)",
                      }}
                    >
                      <p className="font-display text-lg font-bold text-foreground">
                        {s.v}
                      </p>
                      <p className="text-xs text-muted-foreground">{s.l}</p>
                    </div>
                  ))}
                </div>

                <NeonButton
                  variant="purple"
                  asChild
                  data-ocid="home.discord.join.button"
                >
                  <a
                    href="https://discord.gg"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <SiDiscord size={16} /> Join Discord Server
                    <ExternalLink size={13} className="ml-auto opacity-60" />
                  </a>
                </NeonButton>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── BLOG PREVIEW ──────────────────────────────────────────────── */}
      <section id="blog" className="relative z-10 bg-background py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Latest Posts"
            title="From the Blog"
            subtitle="Insights on design, development, and the future of the web."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(blogPosts?.length
              ? blogPosts.slice(0, 3)
              : FALLBACK_BLOG_POSTS
            ).map((post, i) => (
              <motion.div
                key={String(post.id)}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                data-ocid={`home.blog.item.${i + 1}`}
              >
                <GlassCard
                  hoverable
                  className="flex h-full flex-col overflow-hidden p-0"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src="/assets/images/placeholder.svg"
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-card/60" />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <p className="text-xs text-muted-foreground">
                      {post.publishedAt
                        ? new Date(
                            Number(post.publishedAt) / 1_000_000,
                          ).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                        : "May 2026"}
                    </p>
                    <h3 className="font-display font-semibold text-foreground line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {post.excerpt}
                    </p>
                    <Link
                      to="/blog"
                      className="mt-auto flex items-center gap-1 text-sm font-medium text-primary transition-smooth hover:gap-2"
                    >
                      Read More <ArrowRight size={14} />
                    </Link>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <NeonButton
              variant="outline"
              asChild
              data-ocid="home.view_all_blog.button"
            >
              <Link to="/blog">
                View All Posts <ArrowRight size={16} />
              </Link>
            </NeonButton>
          </motion.div>
        </div>
      </section>

      {/* ── CONTACT CTA ───────────────────────────────────────────────── */}
      <section id="contact" className="relative z-10 overflow-hidden py-28">
        <div
          className="absolute inset-0"
          style={{
            background:
              "color-mix(in oklch, var(--primary) 6%, var(--background))",
          }}
        />
        {/* decorative lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className="absolute left-1/2 top-0 h-px w-1/2 -translate-x-1/2 opacity-40"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.72 0.24 285), transparent)",
            }}
          />
          <div
            className="absolute left-1/2 bottom-0 h-px w-1/2 -translate-x-1/2 opacity-40"
            style={{
              background:
                "linear-gradient(90deg, transparent, oklch(0.7 0.28 262), transparent)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-primary/60" />
              Let's Connect
              <span className="h-px w-8 bg-primary/60" />
            </p>
            <h2 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">
              Reach out and let's build something extraordinary together. I'm
              open to collaborations, commissions, and creative projects.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <NeonButton
                variant="purple"
                size="lg"
                onClick={() => scrollTo("contact")}
                data-ocid="home.contact.primary_button"
              >
                <Mail size={18} /> Send a Message
              </NeonButton>
              <NeonButton
                variant="cyan"
                size="lg"
                asChild
                data-ocid="home.contact.secondary_button"
              >
                <Link to="/chat">
                  <MessageSquare size={18} /> Join Community
                </Link>
              </NeonButton>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

// ── FALLBACK DATA ─────────────────────────────────────────────────────────────
const FALLBACK_PROJECTS = [
  {
    id: 1n,
    title: "NeonUI Kit",
    description:
      "Premium React component library with glassmorphism and neon glow effects for building futuristic UIs with zero effort.",
    tier: "Premium",
    isFeatured: true,
    tags: ["React", "Tailwind", "TypeScript"],
    createdAt: 0n,
  },
  {
    id: 2n,
    title: "Discord Bot Pro",
    description:
      "Feature-rich Discord bot with moderation, XP leveling system, and fully customizable slash commands.",
    tier: "Elite",
    isFeatured: true,
    tags: ["Node.js", "Discord.js", "MongoDB"],
    createdAt: 0n,
  },
  {
    id: 3n,
    title: "Framer Portfolio Template",
    description:
      "Stunning animated portfolio starter built with Framer Motion and Tailwind CSS. Ships with dark mode and glassmorphism.",
    tier: "Free",
    isFeatured: true,
    tags: ["Next.js", "Framer Motion"],
    createdAt: 0n,
  },
];

const FALLBACK_BLOG_POSTS = [
  {
    id: 1n,
    title: "Building Glassmorphism UIs That Actually Look Good",
    excerpt:
      "The complete guide to glass effects, blur layers, and neon accents in modern web design.",
    isDraft: false,
    publishedAt: 0n,
    content: "",
  },
  {
    id: 2n,
    title: "How I Got 18K YouTube Subscribers in 12 Months",
    excerpt:
      "Lessons from growing a developer content channel from zero to a thriving audience.",
    isDraft: false,
    publishedAt: 0n,
    content: "",
  },
  {
    id: 3n,
    title: "The Future of Web Dev: AI-Assisted Coding in 2026",
    excerpt:
      "Exploring how AI pair programmers are changing the development workflow forever.",
    isDraft: false,
    publishedAt: 0n,
    content: "",
  },
];
