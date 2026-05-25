import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from "react";

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "purple" | "cyan" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  asChild?: boolean;
  children?: ReactNode;
}

const NeonButton = forwardRef<HTMLButtonElement, NeonButtonProps>(
  (
    {
      className,
      variant = "purple",
      size = "md",
      asChild = false,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref as never}
        {...(!asChild ? { type: "button" } : {})}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 font-display font-semibold",
          "rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          size === "sm" && "px-4 py-2 text-sm",
          size === "md" && "px-6 py-3 text-base",
          size === "lg" && "px-8 py-4 text-lg",
          variant === "purple" &&
            "bg-primary text-primary-foreground shadow-glow hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] hover:brightness-110",
          variant === "cyan" &&
            "bg-accent text-accent-foreground shadow-glow-cyan hover:shadow-[0_0_40px_rgba(0,240,255,0.5)] hover:brightness-110",
          variant === "outline" &&
            "border border-primary/50 text-primary bg-primary/10 hover:bg-primary/20 hover:border-primary hover:shadow-glow",
          variant === "ghost" &&
            "text-foreground hover:bg-muted/50 hover:text-primary",
          className,
        )}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);
NeonButton.displayName = "NeonButton";

export { NeonButton };
