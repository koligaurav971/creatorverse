import { GlassCard } from "@/components/GlassCard";
import { GlowBadge } from "@/components/GlowBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/useAuth";
import {
  useCallerProfile,
  useMembershipTier,
  useSaveProfile,
  useUpgradeMembership,
} from "@/hooks/useBackend";
import {
  Crown,
  Download,
  MessageSquare,
  Save,
  Settings,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const MEMBERSHIP_PERKS: Record<string, string[]> = {
  Free: ["Public project access", "Free chat room", "Basic badge"],
  Premium: [
    "Premium projects",
    "Early access",
    "Premium chat room",
    "Exclusive Discord",
  ],
  Elite: [
    "Everything in Premium",
    "1-on-1 support",
    "Beta access",
    "VIP chat room",
    "Animated badge",
  ],
};

export default function DashboardPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: profile, isLoading } = useCallerProfile();
  const { data: tier } = useMembershipTier();
  const saveProfile = useSaveProfile();
  const upgradeMembership = useUpgradeMembership();

  const [displayName, setDisplayName] = useState("");
  const [bio, setBio] = useState("");
  const [editing, setEditing] = useState(false);

  const initEdit = () => {
    setDisplayName(profile?.displayName ?? "");
    setBio(profile?.bio ?? "");
    setEditing(true);
  };

  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({ displayName, bio });
      toast.success("Profile updated!");
      setEditing(false);
    } catch {
      toast.error("Failed to save profile.");
    }
  };

  if (!isAuthenticated) {
    return (
      <div
        data-ocid="dashboard.page"
        className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6"
      >
        <Crown size={48} className="text-primary" />
        <h1 className="font-display text-3xl font-bold text-foreground">
          Members Dashboard
        </h1>
        <p className="text-muted-foreground">
          Sign in to access your dashboard and membership benefits.
        </p>
        <NeonButton
          variant="purple"
          onClick={() => login()}
          data-ocid="dashboard.login.button"
        >
          Sign In with Internet Identity
        </NeonButton>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div
        data-ocid="dashboard.loading_state"
        className="flex justify-center pt-24"
      >
        <LoadingSpinner />
      </div>
    );
  }

  const tierStr = (tier as string) ?? "Free";
  const perks = MEMBERSHIP_PERKS[tierStr] ?? MEMBERSHIP_PERKS.Free;

  return (
    <div data-ocid="dashboard.page" className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative border-b border-border/20 bg-card/20 backdrop-blur-sm py-12">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(168,85,247,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6">
          <div className="flex flex-wrap items-center gap-6">
            <div className="h-20 w-20 rounded-2xl border border-primary/30 bg-primary/10 flex items-center justify-center neon-glow">
              <span className="font-display text-3xl font-bold text-primary">
                {profile?.displayName?.[0]?.toUpperCase() ?? "?"}
              </span>
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="font-display text-3xl font-bold text-foreground">
                  {profile?.displayName || "Anonymous Member"}
                </h1>
                {tier && <GlowBadge tier={tier} />}
              </div>
              <p className="mt-1 text-muted-foreground">
                {profile?.bio || "No bio yet."}
              </p>
            </div>
            <NeonButton
              variant="outline"
              size="sm"
              className="ml-auto"
              onClick={initEdit}
              data-ocid="dashboard.edit_profile.button"
            >
              <Settings size={14} /> Edit Profile
            </NeonButton>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-6 py-10 space-y-8">
        {/* Edit form */}
        {editing && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            data-ocid="dashboard.edit_form"
          >
            <GlassCard>
              <h2 className="font-display text-xl font-semibold text-foreground mb-6">
                Edit Profile
              </h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="displayName" className="text-foreground">
                    Display Name
                  </Label>
                  <Input
                    id="displayName"
                    data-ocid="dashboard.display_name.input"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="mt-1.5 border-border/40 bg-card/40"
                    placeholder="Your display name"
                  />
                </div>
                <div>
                  <Label htmlFor="bio" className="text-foreground">
                    Bio
                  </Label>
                  <Textarea
                    id="bio"
                    data-ocid="dashboard.bio.textarea"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="mt-1.5 border-border/40 bg-card/40 resize-none"
                    placeholder="Tell the community about yourself…"
                    rows={3}
                  />
                </div>
                <div className="flex gap-3 pt-2">
                  <NeonButton
                    variant="purple"
                    onClick={handleSave}
                    disabled={saveProfile.isPending}
                    data-ocid="dashboard.save_profile.submit_button"
                  >
                    <Save size={14} />{" "}
                    {saveProfile.isPending ? "Saving…" : "Save Changes"}
                  </NeonButton>
                  <NeonButton
                    variant="outline"
                    onClick={() => setEditing(false)}
                    data-ocid="dashboard.edit.cancel_button"
                  >
                    Cancel
                  </NeonButton>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          {/* Membership */}
          <GlassCard data-ocid="dashboard.membership.card">
            <div className="flex items-center gap-3 mb-4">
              <Crown size={22} className="text-primary" />
              <h2 className="font-display text-xl font-semibold text-foreground">
                Membership
              </h2>
            </div>
            <div className="mb-4 flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-foreground">
                {tierStr}
              </span>
              {tier && <GlowBadge tier={tier} />}
            </div>
            <Separator className="mb-4" />
            <ul className="space-y-2">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <span className="text-primary">✦</span> {perk}
                </li>
              ))}
            </ul>
            {tierStr !== "Elite" && (
              <NeonButton
                variant="purple"
                size="sm"
                className="mt-6 w-full"
                onClick={() => {
                  const nextTier = tierStr === "Premium" ? "Elite" : "Premium";
                  upgradeMembership.mutate(
                    nextTier as "Free" | "Premium" | "Elite",
                  );
                }}
                disabled={upgradeMembership.isPending}
                data-ocid="dashboard.upgrade.button"
              >
                {upgradeMembership.isPending ? "Upgrading…" : "Upgrade Plan"}
              </NeonButton>
            )}
          </GlassCard>

          {/* Quick Links */}
          <GlassCard data-ocid="dashboard.quick_links.card">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2">
              {[
                {
                  icon: Download,
                  label: "Browse Projects",
                  href: "/projects",
                  ocid: "dashboard.projects.link",
                },
                {
                  icon: MessageSquare,
                  label: "Community Chat",
                  href: "/chat",
                  ocid: "dashboard.chat.link",
                },
                {
                  icon: User,
                  label: "My Profile",
                  href: "/dashboard",
                  ocid: "dashboard.profile.link",
                },
              ].map(({ icon: Icon, label, href, ocid }) => (
                <a
                  key={href}
                  href={href}
                  data-ocid={ocid}
                  className="flex items-center gap-3 rounded-xl border border-border/20 bg-muted/20 px-4 py-3 text-sm text-foreground transition-smooth hover:border-primary/30 hover:bg-primary/10 hover:text-primary"
                >
                  <Icon size={16} className="shrink-0" />
                  {label}
                </a>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
