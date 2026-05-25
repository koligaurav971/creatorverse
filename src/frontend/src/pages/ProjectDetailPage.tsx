import { createActor } from "@/backend";
import { RoomTier } from "@/backend";
import type { Project } from "@/backend";
import { GlassCard } from "@/components/GlassCard";
import { GlowBadge } from "@/components/GlowBadge";
import { NeonButton } from "@/components/NeonButton";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";
import { useMembershipTier, useProjects } from "@/hooks/useBackend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCode,
  Layers,
  Lock,
  Sparkles,
  Star,
  Tag,
} from "lucide-react";
import { motion } from "motion/react";

const TIER_ORDER: Record<string, number> = { Free: 0, Premium: 1, Elite: 2 };

const CREATOR_NOTES: Record<string, string[]> = {
  "NeonUI Kit": [
    "50+ glassmorphism components ready to drop in",
    "Full TypeScript support with exported types",
    "Tailwind v3 + CSS variables for easy theming",
    "Dark mode first, light mode optional",
  ],
  "Discord Bot Pro": [
    "Slash commands with autocomplete",
    "Leveling system with XP and rank cards",
    "Auto-moderation with AI content filtering",
    "Fully documented with deploy guide",
  ],
  "Portfolio Starter": [
    "MDX blog with syntax highlighting",
    "Animated page transitions",
    "Contact form with validation",
    "Lighthouse score 95+ out of the box",
  ],
  "3D Hero Canvas": [
    "WebGL shaders for real-time effects",
    "Mobile-optimized fallback included",
    "Particle system with physics",
    "React Three Fiber setup guide",
  ],
  "SaaS Starter Kit": [
    "Auth with Internet Identity",
    "Multi-tenant dashboard architecture",
    "Stripe billing integration ready",
    "CI/CD pipeline pre-configured",
  ],
  "Glassmorphism Dashboard": [
    "6 chart types with real-time updates",
    "Drag-and-drop widget layout",
    "CSV data export built in",
    "Mobile responsive grid system",
  ],
};

const DEFAULT_NOTES = [
  "Full source code included",
  "Detailed setup documentation",
  "Lifetime access after purchase",
  "Discord support channel access",
];

const FALLBACK_PROJECT: Project = {
  id: 1n,
  title: "NeonUI Kit",
  description:
    "Premium React component library with glassmorphism effects, neon glows, and 50+ production-ready components. Built with Tailwind CSS, Framer Motion, and shadcn/ui. Perfect for futuristic SaaS apps, dashboards, and creator websites. Includes a comprehensive design system with OKLCH color tokens, animated utilities, and fully typed component APIs.",
  tier: RoomTier.Premium,
  tags: ["React", "Tailwind", "UI Kit", "Framer Motion", "TypeScript"],
  isFeatured: true,
  createdAt: 1720000000n,
  downloadBlob: undefined,
  previewImageBlob: undefined,
};

const RELATED_FALLBACK: Project[] = [
  {
    id: 3n,
    title: "Portfolio Starter",
    description:
      "Animated Next.js portfolio template with Framer Motion and MDX blog.",
    tier: RoomTier.Free,
    tags: ["Next.js", "Tailwind"],
    isFeatured: false,
    createdAt: 1715000000n,
    downloadBlob: undefined,
    previewImageBlob: undefined,
  },
  {
    id: 4n,
    title: "3D Hero Canvas",
    description:
      "Interactive Three.js hero with floating particles and WebGL shaders.",
    tier: RoomTier.Premium,
    tags: ["3D", "React"],
    isFeatured: false,
    createdAt: 1718000000n,
    downloadBlob: undefined,
    previewImageBlob: undefined,
  },
  {
    id: 6n,
    title: "Glassmorphism Dashboard",
    description:
      "Analytics dashboard with glass cards, charts, and dark futuristic theme.",
    tier: RoomTier.Free,
    tags: ["React", "Tailwind"],
    isFeatured: false,
    createdAt: 1721000000n,
    downloadBlob: undefined,
    previewImageBlob: undefined,
  },
];

const TIER_GLOW: Record<string, string> = {
  Premium: "shadow-[0_0_40px_rgba(168,85,247,0.2)]",
  Elite: "shadow-[0_0_40px_rgba(0,240,255,0.2)]",
  Free: "",
};

const PROJECT_BG_GRADIENTS: string[] = [
  "from-primary/30 via-background to-accent/20",
  "from-accent/30 via-background to-primary/20",
  "from-primary/20 via-accent/10 to-background",
];

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10">
      <Skeleton className="mb-6 h-8 w-32" />
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          <Skeleton className="aspect-video w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-10 w-full rounded-xl" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectDetailPage() {
  const { id } = useParams({ strict: false }) as { id: string };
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
    enabled: !!actor && !isFetching && !!id,
  });

  const displayProject = project ?? FALLBACK_PROJECT;
  const tierStr = displayProject.tier as string;
  const canAccess = isAuthenticated
    ? (TIER_ORDER[(userTier as string) ?? "Free"] ?? 0) >=
      (TIER_ORDER[tierStr] ?? 0)
    : tierStr === "Free";

  const notes = CREATOR_NOTES[displayProject.title] ?? DEFAULT_NOTES;

  const related = (allProjects?.length ? allProjects : RELATED_FALLBACK)
    .filter((p) => String(p.id) !== id)
    .slice(0, 3);

  const bgGradient = PROJECT_BG_GRADIENTS[Number(displayProject.id) % 3];

  return (
    <div data-ocid="project_detail.page" className="min-h-screen bg-background">
      {isLoading ? (
        <div data-ocid="project_detail.loading_state">
          <DetailSkeleton />
        </div>
      ) : (
        <>
          {/* Hero Header */}
          <div className="relative overflow-hidden border-b border-border/20 bg-card/20 backdrop-blur-sm">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  tierStr === "Elite"
                    ? "radial-gradient(ellipse 70% 100% at 50% -10%, rgba(0,240,255,0.12) 0%, rgba(168,85,247,0.08) 50%, transparent 80%)"
                    : "radial-gradient(ellipse 70% 100% at 50% -10%, rgba(168,85,247,0.14) 0%, rgba(0,240,255,0.05) 50%, transparent 80%)",
              }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(168,85,247,0.08) 60px, rgba(168,85,247,0.08) 61px)",
              }}
            />
            <div className="relative mx-auto max-w-6xl px-6 pb-10 pt-8">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
              >
                <NeonButton
                  variant="outline"
                  size="sm"
                  asChild
                  className="mb-8"
                  data-ocid="project_detail.back.button"
                >
                  <Link to="/projects">
                    <ArrowLeft size={14} /> All Projects
                  </Link>
                </NeonButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="flex flex-wrap items-start justify-between gap-6"
              >
                <div className="flex-1 min-w-0">
                  <div className="mb-3 flex flex-wrap items-center gap-3">
                    <GlowBadge tier={displayProject.tier} animated />
                    {displayProject.isFeatured && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-primary/40 bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
                        <Star size={10} fill="currentColor" /> Featured
                      </span>
                    )}
                  </div>
                  <h1 className="font-display text-4xl font-bold tracking-tight text-foreground lg:text-5xl">
                    {displayProject.title}
                  </h1>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={13} />
                      Added{" "}
                      {new Date(
                        Number(displayProject.createdAt / 1_000_000n || 1_000n),
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Layers size={13} />
                      {displayProject.tags.length} categories
                    </span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  {canAccess ? (
                    <NeonButton
                      variant="purple"
                      size="lg"
                      data-ocid="project_detail.download.button"
                      onClick={() => {
                        if (displayProject.downloadBlob) {
                          window.open(
                            displayProject.downloadBlob.getDirectURL(),
                            "_blank",
                          );
                        }
                      }}
                      className={TIER_GLOW[tierStr]}
                    >
                      <Download size={18} /> Download Project
                    </NeonButton>
                  ) : (
                    <NeonButton
                      variant="outline"
                      size="lg"
                      onClick={() => !isAuthenticated && login()}
                      data-ocid="project_detail.unlock.button"
                    >
                      <Lock size={18} /> Unlock with {tierStr}
                    </NeonButton>
                  )}
                  {!canAccess && (
                    <p className="text-xs text-muted-foreground">
                      Requires {tierStr} membership
                    </p>
                  )}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Content */}
          <div className="mx-auto max-w-6xl px-6 py-10">
            <div className="grid gap-8 lg:grid-cols-3">
              {/* Main column */}
              <div className="lg:col-span-2 space-y-6">
                {/* Cover image / preview */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2 }}
                  className={`relative aspect-video overflow-hidden rounded-2xl border border-border/20 bg-gradient-to-br ${bgGradient} ${TIER_GLOW[tierStr]}`}
                >
                  {displayProject.previewImageBlob ? (
                    <img
                      src={displayProject.previewImageBlob.getDirectURL()}
                      alt={displayProject.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <div
                        aria-hidden
                        className="pointer-events-none absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(255,255,255,0.015) 15px, rgba(255,255,255,0.015) 16px)",
                        }}
                      />
                      <div className="flex h-full items-center justify-center">
                        <div className="flex flex-col items-center gap-3 text-center">
                          <FileCode size={48} className="text-primary/40" />
                          <p className="font-display text-2xl font-bold text-foreground/30">
                            {displayProject.title}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                  {!canAccess && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-background/75 backdrop-blur-md">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-card/50">
                        <Lock size={24} className="text-primary" />
                      </div>
                      <div className="text-center">
                        <p className="font-display font-semibold text-foreground">
                          Content Locked
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Upgrade to {tierStr} to access
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Description */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <GlassCard className="p-6">
                    <h2 className="mb-4 font-display text-xl font-semibold text-foreground">
                      About This Project
                    </h2>
                    <p className="leading-relaxed text-muted-foreground">
                      {displayProject.description}
                    </p>
                  </GlassCard>
                </motion.div>

                {/* Creator Notes */}
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <GlassCard
                    className="p-6"
                    glow={
                      tierStr === "Elite"
                        ? "cyan"
                        : tierStr === "Premium"
                          ? "purple"
                          : "none"
                    }
                  >
                    <h2 className="mb-4 flex items-center gap-2 font-display text-xl font-semibold text-foreground">
                      <Sparkles size={18} className="text-primary" />
                      What's Included
                    </h2>
                    <ul className="space-y-2.5">
                      {notes.map((note, i) => (
                        <motion.li
                          key={note}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.45 + i * 0.07 }}
                          className="flex items-start gap-3 text-sm text-muted-foreground"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          {note}
                        </motion.li>
                      ))}
                    </ul>
                  </GlassCard>
                </motion.div>
              </div>

              {/* Sidebar */}
              <div className="space-y-5">
                {/* Project Info card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.55, delay: 0.25 }}
                >
                  <GlassCard
                    className="p-5"
                    data-ocid="project_detail.info.card"
                  >
                    <h3 className="mb-4 font-display font-semibold text-foreground">
                      Project Details
                    </h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                          Access Tier
                        </span>
                        <GlowBadge tier={displayProject.tier} />
                      </div>
                      <Separator />
                      <div>
                        <p className="mb-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                          <Tag size={12} /> Tags
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {displayProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-border/25 bg-muted/30 px-2 py-1 text-xs text-muted-foreground"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Separator />
                      {canAccess ? (
                        <NeonButton
                          variant="purple"
                          size="sm"
                          className="w-full"
                          data-ocid="project_detail.download_sidebar.button"
                          onClick={() => {
                            if (displayProject.downloadBlob) {
                              window.open(
                                displayProject.downloadBlob.getDirectURL(),
                                "_blank",
                              );
                            }
                          }}
                        >
                          <Download size={13} /> Download Now
                        </NeonButton>
                      ) : (
                        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center">
                          <Lock
                            size={18}
                            className="mx-auto mb-2 text-primary"
                          />
                          <p className="text-sm font-semibold text-foreground">
                            Requires {tierStr}
                          </p>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Upgrade to unlock this project.
                          </p>
                          <NeonButton
                            variant="purple"
                            size="sm"
                            className="mt-3 w-full"
                            onClick={() =>
                              !isAuthenticated ? login() : undefined
                            }
                            data-ocid="project_detail.upgrade.button"
                          >
                            Upgrade Now
                          </NeonButton>
                        </div>
                      )}
                    </div>
                  </GlassCard>
                </motion.div>

                {/* Related projects */}
                {related.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.38 }}
                  >
                    <GlassCard
                      className="p-5"
                      data-ocid="project_detail.related.card"
                    >
                      <h3 className="mb-4 font-display font-semibold text-foreground">
                        Related Projects
                      </h3>
                      <div className="space-y-3">
                        {related.map((rp, ri) => (
                          <Link
                            key={String(rp.id)}
                            to="/project/$id"
                            params={{ id: String(rp.id) }}
                            data-ocid={`project_detail.related.item.${ri + 1}`}
                          >
                            <div className="group flex items-start gap-3 rounded-xl border border-border/20 bg-muted/10 p-3 transition-all duration-200 hover:border-primary/30 hover:bg-primary/5">
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border/20 bg-muted/30 text-sm font-display font-bold text-muted-foreground">
                                {rp.title.charAt(0)}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                                  {rp.title}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {rp.tier as string}
                                </p>
                              </div>
                              <ExternalLink
                                size={13}
                                className="shrink-0 text-muted-foreground/50 group-hover:text-primary/70 transition-colors mt-0.5"
                              />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </GlassCard>
                  </motion.div>
                )}

                <NeonButton
                  variant="outline"
                  asChild
                  className="w-full"
                  data-ocid="project_detail.all_projects.button"
                >
                  <Link to="/projects">Browse All Projects</Link>
                </NeonButton>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
