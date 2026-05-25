import { cn } from "@/lib/utils";
import { type HTMLAttributes, forwardRef } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  glow?: "purple" | "cyan" | "none";
  hoverable?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    { className, glow = "none", hoverable = false, children, ...props },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl border backdrop-blur-xl",
          "bg-card/20 border-border/30",
          hoverable &&
            "cursor-pointer transition-all duration-300 hover:-translate-y-1",
          glow === "purple" &&
            "shadow-glow hover:shadow-[0_0_40px_rgba(168,85,247,0.4)]",
          glow === "cyan" &&
            "shadow-glow-cyan hover:shadow-[0_0_40px_rgba(0,240,255,0.3)]",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);
GlassCard.displayName = "GlassCard";

export { GlassCard };
