import { CursorGlow } from "@/components/CursorGlow";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Toaster } from "@/components/ui/sonner";
import { useAuth } from "@/hooks/useAuth";
import { useClaimOwnership, useOwnerPrincipal } from "@/hooks/useBackend";
import { Outlet } from "@tanstack/react-router";
import { useState } from "react";

export function Layout() {
  const { isAuthenticated } = useAuth();
  const { data: ownerPrincipal } = useOwnerPrincipal();
  const claimOwnership = useClaimOwnership();
  const [bannerDismissed, setBannerDismissed] = useState(false);
  const showClaimBanner =
    isAuthenticated &&
    !bannerDismissed &&
    (ownerPrincipal === "aaaaa-aa" ||
      ownerPrincipal === null ||
      ownerPrincipal === undefined);

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-background">
      {/* Ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(168,85,247,0.12) 0%, transparent 60%), radial-gradient(ellipse 40% 30% at 80% 80%, rgba(0,240,255,0.06) 0%, transparent 50%)",
        }}
      />

      {showClaimBanner && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 9999,
            background:
              "linear-gradient(90deg,rgba(251,191,36,0.15),rgba(251,191,36,0.05))",
            backdropFilter: "blur(8px)",
            borderBottom: "1px solid rgba(251,191,36,0.4)",
            padding: "10px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <span style={{ color: "#fbbf24", fontWeight: 600, fontSize: "14px" }}>
            No owner has been set yet — claim ownership to unlock full admin
            controls.
          </span>
          <button
            type="button"
            onClick={() =>
              claimOwnership.mutate(undefined, {
                onSuccess: () => setBannerDismissed(true),
              })
            }
            style={{
              background: "rgba(251,191,36,0.2)",
              border: "1px solid #fbbf24",
              color: "#fbbf24",
              padding: "4px 16px",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "13px",
            }}
            disabled={claimOwnership.isPending}
          >
            {claimOwnership.isPending ? "Claiming…" : "Claim Ownership Now"}
          </button>
          <button
            type="button"
            onClick={() => setBannerDismissed(true)}
            style={{
              color: "#fbbf24",
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: "18px",
              lineHeight: 1,
            }}
          >
            ×
          </button>
        </div>
      )}
      <CursorGlow />
      <Navbar />

      <main className="relative z-10 flex-1 pt-[73px]">
        <Outlet />
      </main>

      <Footer />
      <Toaster
        theme="dark"
        toastOptions={{
          classNames: {
            toast:
              "border border-border/40 bg-card/90 backdrop-blur-xl text-foreground shadow-elevated",
            title: "font-display font-semibold",
            description: "text-muted-foreground",
          },
        }}
      />
    </div>
  );
}
