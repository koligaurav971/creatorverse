import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function LoadingSpinner({
  size = "md",
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        "animate-spin rounded-full border-2 border-border border-t-primary",
        size === "sm" && "h-4 w-4",
        size === "md" && "h-8 w-8",
        size === "lg" && "h-12 w-12 border-4",
        className,
      )}
    />
  );
}

export function LoadingPage() {
  return (
    <div
      className="flex h-[60vh] items-center justify-center"
      data-ocid="app.loading_state"
    >
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-muted-foreground animate-pulse font-display text-sm tracking-widest uppercase">
          Loading...
        </p>
      </div>
    </div>
  );
}
