import type { MembershipTier } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";

interface GlowBadgeProps {
  tier: MembershipTier;
  className?: string;
  animated?: boolean;
}

const TIER_CONFIG: Record<
  MembershipTier,
  { label: string; icon: string; colorClass: string; glowClass: string }
> = {
  Free: {
    label: "Free Member",
    icon: "◆",
    colorClass: "text-muted-foreground border-muted-foreground/40 bg-muted/20",
    glowClass: "",
  },
  Premium: {
    label: "Premium",
    icon: "★",
    colorClass: "text-accent border-accent/50 bg-accent/10",
    glowClass: "shadow-glow-cyan",
  },
  Elite: {
    label: "VIP Elite",
    icon: "⬟",
    colorClass: "text-primary border-primary/60 bg-primary/10",
    glowClass: "shadow-glow animate-glow",
  },
};

export function GlowBadge({
  tier,
  className,
  animated = false,
}: GlowBadgeProps) {
  const config = TIER_CONFIG[tier];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold font-display tracking-wide",
        config.colorClass,
        config.glowClass,
        animated && tier === "Elite" && "animate-glow",
        className,
      )}
    >
      <span aria-hidden="true">{config.icon}</span>
      {config.label}
    </span>
  );
}
