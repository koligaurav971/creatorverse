import { RoomTier, createActor } from "@/backend";
import type {
  BlogPost,
  ChatMessagePublic,
  CreatePostArgs,
  CreateProjectArgs,
  Project,
  UpdatePostArgs,
  UpdateProjectArgs,
  UserProfilePublic,
} from "@/backend";
import { GlassCard } from "@/components/GlassCard";
import { GlowBadge } from "@/components/GlowBadge";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { useAuth } from "@/hooks/useAuth";
import {
  useAllUsers,
  useBlogPosts,
  useChatMessages,
  useClaimOwnership,
  useContactSubmissions,
  useGetMembershipFees,
  useIsAdmin,
  useIsOwner,
  useOwnerPrincipal,
  useProjects,
  useSetMembershipFees,
  useSetOwnerPrincipal,
} from "@/hooks/useBackend";
import type { MembershipTier } from "@/hooks/useBackend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  ChevronDown,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  FolderOpen,
  Key,
  Mail,
  MessageSquare,
  Plus,
  Search,
  Shield,
  Star,
  Trash2,
  Users,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

type AdminTab =
  | "users"
  | "projects"
  | "blog"
  | "chat"
  | "contact"
  | "analytics"
  | "owner";

const TIERS: MembershipTier[] = [
  RoomTier.Free,
  RoomTier.Premium,
  RoomTier.Elite,
];

// ─── Admin Mutations ────────────────────────────────────────────
function useAdminMutations() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();

  const setTier = useMutation({
    mutationFn: async ({
      userId,
      tier,
    }: { userId: string; tier: MembershipTier }) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      await actor.setMembershipTier(Principal.fromText(userId), tier);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allUsers"] });
      toast.success("Membership tier updated");
    },
    onError: () => toast.error("Failed to update tier"),
  });

  const createProject = useMutation({
    mutationFn: async (args: CreateProjectArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.createProject(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project created");
    },
    onError: () => toast.error("Failed to create project"),
  });

  const updateProject = useMutation({
    mutationFn: async (args: UpdateProjectArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateProject(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project updated");
    },
    onError: () => toast.error("Failed to update project"),
  });

  const deleteProject = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.deleteProject(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project deleted");
    },
    onError: () => toast.error("Failed to delete project"),
  });

  const createPost = useMutation({
    mutationFn: async (args: CreatePostArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.createPost(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Post created");
    },
    onError: () => toast.error("Failed to create post"),
  });

  const updatePost = useMutation({
    mutationFn: async (args: UpdatePostArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.updatePost(args);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Post updated");
    },
    onError: () => toast.error("Failed to update post"),
  });

  const deletePost = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.deletePost(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["blogPosts"] });
      toast.success("Post deleted");
    },
    onError: () => toast.error("Failed to delete post"),
  });

  const deleteMessage = useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      await actor.deleteChatMessage(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["chatMessages"] });
      toast.success("Message deleted");
    },
    onError: () => toast.error("Failed to delete message"),
  });

  const muteUser = useMutation({
    mutationFn: async ({ userId, mute }: { userId: string; mute: boolean }) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      const p = Principal.fromText(userId);
      if (mute) await actor.muteUser(p);
      else await actor.unmuteUser(p);
    },
    onSuccess: (_, vars) =>
      toast.success(vars.mute ? "User muted" : "User unmuted"),
    onError: () => toast.error("Failed to update mute status"),
  });

  return {
    setTier,
    createProject,
    updateProject,
    deleteProject,
    createPost,
    updatePost,
    deletePost,
    deleteMessage,
    muteUser,
  };
}

// ─── Project Form Modal ───────────────────────────────────────
interface ProjectFormProps {
  initial?: Project | null;
  onClose: () => void;
  onCreate: (a: CreateProjectArgs) => void;
  onUpdate: (a: UpdateProjectArgs) => void;
  saving: boolean;
}

function ProjectFormModal({
  initial,
  onClose,
  onCreate,
  onUpdate,
  saving,
}: ProjectFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [tier, setTier] = useState<MembershipTier>(
    initial?.tier ?? RoomTier.Free,
  );
  const [tagsRaw, setTagsRaw] = useState(initial?.tags.join(", ") ?? "");
  const [isFeatured, setIsFeatured] = useState(initial?.isFeatured ?? false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tags = tagsRaw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (initial) {
      onUpdate({ id: initial.id, title, description, tier, tags, isFeatured });
    } else {
      onCreate({ title, description, tier, tags, isFeatured });
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <GlassCard glow="purple" className="w-full max-w-lg mx-4 p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-display font-bold text-foreground">
            {initial ? "Edit Project" : "New Project"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="proj-title"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Title
            </label>
            <input
              id="proj-title"
              className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Project title"
            />
          </div>
          <div>
            <label
              htmlFor="proj-desc"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Description
            </label>
            <textarea
              id="proj-desc"
              className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              placeholder="Project description"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="proj-tier"
                className="block text-sm font-medium text-muted-foreground mb-1"
              >
                Tier
              </label>
              <select
                id="proj-tier"
                className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={tier}
                onChange={(e) => setTier(e.target.value as MembershipTier)}
              >
                {TIERS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="proj-tags"
                className="block text-sm font-medium text-muted-foreground mb-1"
              >
                Tags (comma-sep)
              </label>
              <input
                id="proj-tags"
                className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                value={tagsRaw}
                onChange={(e) => setTagsRaw(e.target.value)}
                placeholder="react, web3"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="rounded border-border/50 bg-muted/40 accent-primary"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
            />
            <span className="text-sm text-muted-foreground">
              Featured project
            </span>
          </label>
          <div className="flex gap-3 pt-2">
            <NeonButton
              type="submit"
              variant="purple"
              size="sm"
              disabled={saving}
              className="flex-1"
            >
              {saving ? "Saving…" : initial ? "Update" : "Create"}
            </NeonButton>
            <NeonButton
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </NeonButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}

// ─── Blog Form Modal ──────────────────────────────────────────
interface BlogFormProps {
  initial?: BlogPost | null;
  onClose: () => void;
  onCreate: (a: CreatePostArgs) => void;
  onUpdate: (a: UpdatePostArgs) => void;
  saving: boolean;
}

function BlogFormModal({
  initial,
  onClose,
  onCreate,
  onUpdate,
  saving,
}: BlogFormProps) {
  const [title, setTitle] = useState(initial?.title ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [isDraft, setIsDraft] = useState(initial?.isDraft ?? true);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (initial) {
      onUpdate({ id: initial.id, title, excerpt, content, isDraft });
    } else {
      onCreate({ title, excerpt, content, isDraft });
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <GlassCard
        glow="cyan"
        className="w-full max-w-2xl mx-4 p-6 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-lg font-display font-bold text-foreground">
            {initial ? "Edit Post" : "New Blog Post"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="blog-title"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Title
            </label>
            <input
              id="blog-title"
              className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Post title"
            />
          </div>
          <div>
            <label
              htmlFor="blog-excerpt"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Excerpt
            </label>
            <input
              id="blog-excerpt"
              className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              required
              placeholder="Short summary"
            />
          </div>
          <div>
            <label
              htmlFor="blog-content"
              className="block text-sm font-medium text-muted-foreground mb-1"
            >
              Content
            </label>
            <textarea
              id="blog-content"
              className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 resize-y"
              rows={8}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              placeholder="Write your post content here…"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              className="rounded border-border/50 bg-muted/40 accent-primary"
              checked={isDraft}
              onChange={(e) => setIsDraft(e.target.checked)}
            />
            <span className="text-sm text-muted-foreground">Save as draft</span>
          </label>
          <div className="flex gap-3 pt-2">
            <NeonButton
              type="submit"
              variant="cyan"
              size="sm"
              disabled={saving}
              className="flex-1"
            >
              {saving ? "Saving…" : initial ? "Update Post" : "Publish Post"}
            </NeonButton>
            <NeonButton
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </NeonButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}

// ─── Stat Card ────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  glow,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  glow?: "purple" | "cyan" | "none";
}) {
  return (
    <GlassCard glow={glow ?? "none"} className="p-5 flex items-center gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={22} />
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-foreground">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </GlassCard>
  );
}

// ─── TAB: Users ───────────────────────────────────────────────
function UsersTab() {
  const { data: users = [], isLoading } = useAllUsers();
  const { setTier } = useAdminMutations();
  const [search, setSearch] = useState("");
  const [openTier, setOpenTier] = useState<string | null>(null);

  const filtered = users.filter(
    (u) =>
      u.displayName.toLowerCase().includes(search.toLowerCase()) ||
      u.principal.toString().toLowerCase().includes(search.toLowerCase()),
  );

  function formatDate(ts: bigint) {
    return new Date(Number(ts / 1_000_000n)).toLocaleDateString();
  }

  function truncatePrincipal(p: { toString(): string }) {
    const s = p.toString();
    return s.length > 16 ? `${s.slice(0, 8)}…${s.slice(-6)}` : s;
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            data-ocid="admin.users.search_input"
            className="w-full rounded-xl bg-muted/40 border border-border/50 pl-9 pr-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            placeholder="Search users…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="text-xs text-muted-foreground">
          {filtered.length} users
        </span>
      </div>

      <GlassCard className="overflow-hidden">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-12"
            data-ocid="admin.users.loading_state"
          >
            <LoadingSpinner />
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="py-12 text-center text-muted-foreground text-sm"
            data-ocid="admin.users.empty_state"
          >
            No users found
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/30">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Principal
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Tier
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Joined
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((user, i) => (
                  <UserRow
                    key={user.principal.toString()}
                    user={user}
                    index={i + 1}
                    formatDate={formatDate}
                    truncatePrincipal={truncatePrincipal}
                    openTier={openTier}
                    setOpenTier={setOpenTier}
                    onSetTier={(tier) =>
                      setTier.mutate({
                        userId: user.principal.toString(),
                        tier,
                      })
                    }
                    tierPending={setTier.isPending}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </GlassCard>
    </div>
  );
}

interface UserRowProps {
  user: UserProfilePublic;
  index: number;
  formatDate: (ts: bigint) => string;
  truncatePrincipal: (p: { toString(): string }) => string;
  openTier: string | null;
  setOpenTier: (id: string | null) => void;
  onSetTier: (tier: MembershipTier) => void;
  tierPending: boolean;
}

function UserRow({
  user,
  index,
  formatDate,
  truncatePrincipal,
  openTier,
  setOpenTier,
  onSetTier,
  tierPending,
}: UserRowProps) {
  const uid = user.principal.toString();
  const isOpen = openTier === uid;

  return (
    <tr
      data-ocid={`admin.users.item.${index}`}
      className="border-b border-border/20 hover:bg-muted/20 transition-colors"
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-xs font-bold text-primary">
            {user.displayName.charAt(0).toUpperCase()}
          </div>
          <span className="font-medium text-foreground truncate max-w-[140px]">
            {user.displayName}
          </span>
        </div>
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
        {truncatePrincipal(user.principal)}
      </td>
      <td className="px-4 py-3">
        <GlowBadge tier={user.membershipTier} />
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground">
        {formatDate(user.createdAt)}
      </td>
      <td className="px-4 py-3">
        <div className="relative">
          <button
            type="button"
            data-ocid={`admin.users.tier.${index}`}
            onClick={() => setOpenTier(isOpen ? null : uid)}
            disabled={tierPending}
            className="flex items-center gap-1 text-xs text-primary hover:text-primary/80 transition-colors border border-primary/30 rounded-lg px-2 py-1 bg-primary/5 hover:bg-primary/10"
          >
            Change Tier <ChevronDown size={12} />
          </button>
          {isOpen && (
            <div
              data-ocid={`admin.users.tier_dropdown.${index}`}
              className="absolute left-0 top-8 z-30 rounded-xl border border-border/40 bg-popover shadow-glow overflow-hidden min-w-[120px]"
            >
              {TIERS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    onSetTier(t);
                    setOpenTier(null);
                  }}
                  className="w-full px-3 py-2 text-left text-sm text-foreground hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {t}
                </button>
              ))}
            </div>
          )}
        </div>
      </td>
    </tr>
  );
}

// ─── TAB: Projects (owner-only) ──────────────────────────────
function ProjectsTab({ isOwner }: { isOwner: boolean }) {
  const { data: projects = [], isLoading } = useProjects();
  const { createProject, updateProject, deleteProject } = useAdminMutations();
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<Project | null>(null);

  function handleCreate(args: CreateProjectArgs) {
    createProject.mutate(args, { onSuccess: () => setShowForm(false) });
  }
  function handleUpdate(args: UpdateProjectArgs) {
    updateProject.mutate(args, { onSuccess: () => setEditTarget(null) });
  }

  return (
    <div className="space-y-4">
      {!isOwner && (
        <div className="rounded-xl bg-destructive/10 border border-destructive/30 px-4 py-3 text-sm text-destructive flex items-center gap-2">
          <Shield size={14} />
          Only the site owner can add, edit, or delete projects.
        </div>
      )}
      <div className="flex justify-end">
        <NeonButton
          data-ocid="admin.projects.create_button"
          variant="purple"
          size="sm"
          onClick={() => setShowForm(true)}
          disabled={!isOwner}
        >
          <Plus size={16} /> New Project
        </NeonButton>
      </div>

      <GlassCard className="overflow-hidden">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-12"
            data-ocid="admin.projects.loading_state"
          >
            <LoadingSpinner />
          </div>
        ) : projects.length === 0 ? (
          <div
            className="py-12 text-center text-muted-foreground text-sm"
            data-ocid="admin.projects.empty_state"
          >
            No projects yet
          </div>
        ) : (
          <div className="divide-y divide-border/20">
            {projects.map((p, i) => (
              <div
                key={p.id.toString()}
                data-ocid={`admin.projects.item.${i + 1}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FolderOpen size={16} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {p.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <GlowBadge tier={p.tier} />
                      {p.isFeatured && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-amber-400">
                          <Star size={10} fill="currentColor" /> Featured
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-ocid={`admin.projects.edit_button.${i + 1}`}
                    onClick={() => setEditTarget(p)}
                    disabled={!isOwner}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    data-ocid={`admin.projects.delete_button.${i + 1}`}
                    onClick={() => deleteProject.mutate(p.id)}
                    disabled={deleteProject.isPending || !isOwner}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {showForm && (
        <ProjectFormModal
          onClose={() => setShowForm(false)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          saving={createProject.isPending}
        />
      )}
      {editTarget && (
        <ProjectFormModal
          initial={editTarget}
          onClose={() => setEditTarget(null)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          saving={updateProject.isPending}
        />
      )}
    </div>
  );
}

// ─── TAB: Blog ────────────────────────────────────────────────
function BlogTab() {
  const { data: posts = [], isLoading } = useBlogPosts();
  const { createPost, updatePost, deletePost } = useAdminMutations();
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<BlogPost | null>(null);

  function handleCreate(args: CreatePostArgs) {
    createPost.mutate(args, { onSuccess: () => setShowForm(false) });
  }
  function handleUpdate(args: UpdatePostArgs) {
    updatePost.mutate(args, { onSuccess: () => setEditTarget(null) });
  }

  function formatDate(ts: bigint) {
    return new Date(Number(ts / 1_000_000n)).toLocaleDateString();
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <NeonButton
          data-ocid="admin.blog.create_button"
          variant="cyan"
          size="sm"
          onClick={() => setShowForm(true)}
        >
          <Plus size={16} /> New Post
        </NeonButton>
      </div>

      <GlassCard className="overflow-hidden">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-12"
            data-ocid="admin.blog.loading_state"
          >
            <LoadingSpinner />
          </div>
        ) : posts.length === 0 ? (
          <div
            className="py-12 text-center text-muted-foreground text-sm"
            data-ocid="admin.blog.empty_state"
          >
            No blog posts yet
          </div>
        ) : (
          <div className="divide-y divide-border/20">
            {posts.map((post, i) => (
              <div
                key={post.id.toString()}
                data-ocid={`admin.blog.item.${i + 1}`}
                className="flex items-center justify-between px-4 py-3 hover:bg-muted/20 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">
                    {post.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border ${
                        post.isDraft
                          ? "text-amber-400 border-amber-400/40 bg-amber-400/10"
                          : "text-emerald-400 border-emerald-400/40 bg-emerald-400/10"
                      }`}
                    >
                      {post.isDraft ? <EyeOff size={10} /> : <Eye size={10} />}
                      {post.isDraft ? "Draft" : "Published"}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(post.publishedAt)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    data-ocid={`admin.blog.edit_button.${i + 1}`}
                    onClick={() => setEditTarget(post)}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-accent hover:bg-accent/10 transition-colors"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    data-ocid={`admin.blog.delete_button.${i + 1}`}
                    onClick={() => deletePost.mutate(post.id)}
                    disabled={deletePost.isPending}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>

      {showForm && (
        <BlogFormModal
          onClose={() => setShowForm(false)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          saving={createPost.isPending}
        />
      )}
      {editTarget && (
        <BlogFormModal
          initial={editTarget}
          onClose={() => setEditTarget(null)}
          onCreate={handleCreate}
          onUpdate={handleUpdate}
          saving={updatePost.isPending}
        />
      )}
    </div>
  );
}

// ─── TAB: Chat Moderation ──────────────────────────────────────
function ChatModerationTab() {
  const [roomFilter, setRoomFilter] = useState<RoomTier>(RoomTier.Free);
  const { data: messages = [], isLoading } = useChatMessages(roomFilter, 50);
  const { deleteMessage, muteUser } = useAdminMutations();
  const [mutedUsers, setMutedUsers] = useState<Set<string>>(new Set());

  function formatTime(ts: bigint) {
    return new Date(Number(ts / 1_000_000n)).toLocaleString();
  }

  function handleMuteToggle(userId: string) {
    const isMuted = mutedUsers.has(userId);
    muteUser.mutate(
      { userId, mute: !isMuted },
      {
        onSuccess: () => {
          setMutedUsers((prev) => {
            const next = new Set(prev);
            if (isMuted) next.delete(userId);
            else next.add(userId);
            return next;
          });
        },
      },
    );
  }

  const rooms: { label: string; value: RoomTier }[] = [
    { label: "Free", value: RoomTier.Free },
    { label: "Premium", value: RoomTier.Premium },
    { label: "Elite", value: RoomTier.Elite },
  ];

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        {rooms.map((r) => (
          <button
            key={r.value}
            type="button"
            data-ocid={`admin.chat.filter_${r.label.toLowerCase()}`}
            onClick={() => setRoomFilter(r.value)}
            className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${
              roomFilter === r.value
                ? "bg-primary text-primary-foreground shadow-glow"
                : "bg-muted/30 text-muted-foreground hover:bg-muted/50"
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>

      <GlassCard className="overflow-hidden">
        {isLoading ? (
          <div
            className="flex items-center justify-center py-12"
            data-ocid="admin.chat.loading_state"
          >
            <LoadingSpinner />
          </div>
        ) : messages.length === 0 ? (
          <div
            className="py-12 text-center text-muted-foreground text-sm"
            data-ocid="admin.chat.empty_state"
          >
            No messages in this room
          </div>
        ) : (
          <div className="divide-y divide-border/20 max-h-[540px] overflow-y-auto">
            {messages.map((msg, i) => {
              const uid = msg.sender.toString();
              const isMuted = mutedUsers.has(uid);
              return (
                <div
                  key={msg.id.toString()}
                  data-ocid={`admin.chat.item.${i + 1}`}
                  className="flex items-start gap-3 px-4 py-3 hover:bg-muted/20 transition-colors"
                >
                  <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent shrink-0">
                    {msg.senderName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {msg.senderName}
                      </span>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {uid.slice(0, 8)}…
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {formatTime(msg.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5 break-words">
                      {msg.content}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      data-ocid={`admin.chat.mute_button.${i + 1}`}
                      onClick={() => handleMuteToggle(uid)}
                      title={isMuted ? "Unmute user" : "Mute user"}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isMuted
                          ? "text-amber-400 bg-amber-400/10 hover:bg-amber-400/20"
                          : "text-muted-foreground hover:text-amber-400 hover:bg-amber-400/10"
                      }`}
                    >
                      {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                    </button>
                    <button
                      type="button"
                      data-ocid={`admin.chat.delete_button.${i + 1}`}
                      onClick={() => deleteMessage.mutate(msg.id)}
                      disabled={deleteMessage.isPending}
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </GlassCard>
    </div>
  );
}

// ─── TAB: Contact Submissions ─────────────────────────────────
function ContactTab() {
  const { data: submissions = [], isLoading } = useContactSubmissions();

  function formatDate(ts: bigint) {
    return new Date(Number(ts / 1_000_000n)).toLocaleDateString();
  }

  return (
    <GlassCard className="overflow-hidden">
      {isLoading ? (
        <div
          className="flex items-center justify-center py-12"
          data-ocid="admin.contact.loading_state"
        >
          <LoadingSpinner />
        </div>
      ) : submissions.length === 0 ? (
        <div
          className="py-12 text-center text-muted-foreground text-sm"
          data-ocid="admin.contact.empty_state"
        >
          No contact submissions yet
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/30">
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Email
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Message
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s, i) => (
                <tr
                  key={s.id.toString()}
                  data-ocid={`admin.contact.item.${i + 1}`}
                  className="border-b border-border/20 hover:bg-muted/20 transition-colors"
                >
                  <td className="px-4 py-3 font-medium text-foreground">
                    {s.name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">{s.email}</td>
                  <td className="px-4 py-3 text-muted-foreground max-w-[300px]">
                    <p className="line-clamp-2 break-words">{s.message}</p>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {formatDate(s.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </GlassCard>
  );
}

// ─── TAB: Analytics ───────────────────────────────────────────
function AnalyticsTab() {
  const { data: users = [], isLoading: usersLoading } = useAllUsers();
  const { data: projects = [], isLoading: projectsLoading } = useProjects();
  const { data: posts = [], isLoading: postsLoading } = useBlogPosts();
  const { data: freeMessages = [] } = useChatMessages(RoomTier.Free);
  const { data: premiumMessages = [] } = useChatMessages(RoomTier.Premium);
  const { data: eliteMessages = [] } = useChatMessages(RoomTier.Elite);

  const freeCount = users.filter((u) => u.membershipTier === "Free").length;
  const premiumCount = users.filter(
    (u) => u.membershipTier === "Premium",
  ).length;
  const eliteCount = users.filter((u) => u.membershipTier === "Elite").length;
  const totalMessages =
    freeMessages.length + premiumMessages.length + eliteMessages.length;
  const isLoading = usersLoading || projectsLoading || postsLoading;

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center py-24"
        data-ocid="admin.analytics.loading_state"
      >
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label="Total Users"
          value={users.length}
          icon={Users}
          glow="purple"
        />
        <StatCard
          label="Total Projects"
          value={projects.length}
          icon={FolderOpen}
        />
        <StatCard
          label="Blog Posts"
          value={posts.length}
          icon={FileText}
          glow="cyan"
        />
        <StatCard
          label="Total Messages"
          value={totalMessages}
          icon={MessageSquare}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard className="p-5">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
            Members by Tier
          </p>
          <div className="space-y-3">
            {(
              [
                {
                  label: "Free",
                  count: freeCount,
                  color: "bg-muted-foreground",
                },
                { label: "Premium", count: premiumCount, color: "bg-accent" },
                { label: "Elite", count: eliteCount, color: "bg-primary" },
              ] as { label: string; count: number; color: string }[]
            ).map((tier) => (
              <div key={tier.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{tier.label}</span>
                  <span className="text-foreground font-medium">
                    {tier.count}
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-muted/40 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${tier.color} transition-all duration-700`}
                    style={{
                      width: users.length
                        ? `${(tier.count / users.length) * 100}%`
                        : "0%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
            Content Summary
          </p>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Published Posts
              </span>
              <span className="text-sm font-semibold text-foreground">
                {posts.filter((p) => !p.isDraft).length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">Draft Posts</span>
              <span className="text-sm font-semibold text-foreground">
                {posts.filter((p) => p.isDraft).length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Featured Projects
              </span>
              <span className="text-sm font-semibold text-foreground">
                {projects.filter((p) => p.isFeatured).length}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted-foreground">
                Free Projects
              </span>
              <span className="text-sm font-semibold text-foreground">
                {projects.filter((p) => p.tier === "Free").length}
              </span>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-3">
            Chat Activity
          </p>
          <div className="space-y-2">
            {(
              [
                { label: "Free Room", count: freeMessages.length },
                { label: "Premium Room", count: premiumMessages.length },
                { label: "Elite Room", count: eliteMessages.length },
              ] as { label: string; count: number }[]
            ).map((r) => (
              <div key={r.label} className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">{r.label}</span>
                <span className="text-sm font-semibold text-foreground">
                  {r.count} msgs
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── TAB: Owner Settings ─────────────────────────────────────
function OwnerSettingsTab({ isOwner }: { isOwner: boolean }) {
  const { principal } = useAuth();
  const { data: currentOwner, isLoading } = useOwnerPrincipal();
  const claimOwnership = useClaimOwnership();
  const setOwner = useSetOwnerPrincipal();
  const { data: fees } = useGetMembershipFees();
  const setFees = useSetMembershipFees();
  const [freeFee, setFreeFee] = useState("");
  const [premiumFee, setPremiumFee] = useState("");
  const [eliteFee, setEliteFee] = useState("");

  // Populate fee inputs when fees load
  useEffect(() => {
    if (fees) {
      setFreeFee(fees.free.toString());
      setPremiumFee(fees.premium.toString());
      setEliteFee(fees.elite.toString());
    }
  }, [fees]);

  const myPrincipalStr = principal?.toString() ?? null;
  const isUnclaimed =
    !currentOwner ||
    currentOwner === "aaaaa-aa" ||
    currentOwner.startsWith("aaaaa-aa");

  function handleSaveFees(e: React.FormEvent) {
    e.preventDefault();
    setFees.mutate(
      {
        free: BigInt(freeFee || "0"),
        premium: BigInt(premiumFee || "0"),
        elite: BigInt(eliteFee || "0"),
      },
      {
        onSuccess: () => toast.success("Membership fees updated"),
        onError: () =>
          toast.error("Failed to update fees — owner access required"),
      },
    );
  }

  function handleClaim() {
    claimOwnership.mutate(undefined, {
      onSuccess: () =>
        toast.success("Ownership claimed! You are now the site owner."),
      onError: (err) =>
        toast.error(
          `Failed to claim ownership: ${
            err instanceof Error ? err.message : "Unknown error"
          }`,
        ),
    });
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Current owner */}
      <GlassCard glow="purple" className="p-6 space-y-3">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Key size={18} />
          </div>
          <div>
            <h3 className="text-base font-display font-bold text-foreground">
              Current Owner Principal
            </h3>
            <p className="text-xs text-muted-foreground">
              Only this Internet Identity can upload, update, or delete
              projects.
            </p>
          </div>
        </div>
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <div
            data-ocid="admin.owner.current_principal"
            className="rounded-xl bg-muted/30 border border-border/40 px-4 py-3 font-mono text-xs break-all"
          >
            {isUnclaimed ? (
              <span className="text-amber-400">
                aaaaa-aa — Ownership not claimed yet
              </span>
            ) : isOwner ? (
              <span className="text-emerald-400">
                {currentOwner} — You are the owner ✓
              </span>
            ) : (
              <span className="text-accent">Owned by: {currentOwner}</span>
            )}
          </div>
        )}
      </GlassCard>

      {/* Claim ownership (only shown when unclaimed) */}
      {isUnclaimed && (
        <GlassCard glow="cyan" className="p-6 space-y-4">
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-accent" />
            <h3 className="text-sm font-semibold text-foreground">
              Claim Site Ownership
            </h3>
          </div>
          <p className="text-xs text-muted-foreground">
            Ownership is not yet claimed. Click below to register your Internet
            Identity as the sole owner. This action can only be performed once
            while ownership is unclaimed.
          </p>
          {myPrincipalStr && (
            <div className="rounded-xl bg-muted/30 border border-border/40 px-4 py-2 font-mono text-xs text-muted-foreground break-all">
              Your principal: {myPrincipalStr}
            </div>
          )}
          <NeonButton
            data-ocid="admin.owner.claim_button"
            type="button"
            variant="cyan"
            size="sm"
            onClick={handleClaim}
            disabled={claimOwnership.isPending || !myPrincipalStr}
          >
            {claimOwnership.isPending ? "Claiming…" : "Claim Ownership Now"}
          </NeonButton>
        </GlassCard>
      )}

      {/* Set to my principal (shown after ownership is claimed, for re-assignment) */}
      {!isUnclaimed && !isOwner && (
        <GlassCard className="p-6 space-y-4">
          <h3 className="text-sm font-semibold text-foreground">
            Set to My Internet Identity
          </h3>
          <p className="text-xs text-muted-foreground">
            Transfer ownership to your own Internet Identity.
          </p>
          {myPrincipalStr ? (
            <div className="rounded-xl bg-muted/30 border border-border/40 px-4 py-2 font-mono text-xs text-muted-foreground break-all mb-3">
              {myPrincipalStr}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground italic">
              Loading your principal…
            </p>
          )}
          <NeonButton
            data-ocid="admin.owner.set_mine_button"
            type="button"
            variant="purple"
            size="sm"
            onClick={() =>
              myPrincipalStr &&
              setOwner.mutate(myPrincipalStr, {
                onSuccess: () =>
                  toast.success("Owner principal updated to your identity"),
                onError: () => toast.error("Failed to update owner principal"),
              })
            }
            disabled={!myPrincipalStr || setOwner.isPending}
          >
            {setOwner.isPending ? "Saving…" : "Set to My Principal"}
          </NeonButton>
        </GlassCard>
      )}

      {/* Membership Fees — owner only */}
      {isOwner && (
        <GlassCard glow="purple" className="p-6 space-y-4">
          <div className="flex items-center gap-3 mb-1">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <BarChart3 size={18} />
            </div>
            <div>
              <h3 className="text-base font-display font-bold text-foreground">
                Membership Fees
              </h3>
              <p className="text-xs text-muted-foreground">
                Set the price for each membership tier (in display units).
              </p>
            </div>
          </div>
          <form onSubmit={handleSaveFees} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="fee-free"
                  className="block text-xs font-medium text-muted-foreground mb-1"
                >
                  Free Tier
                </label>
                <input
                  id="fee-free"
                  data-ocid="admin.fees.free_input"
                  type="number"
                  min="0"
                  className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={freeFee}
                  onChange={(e) => setFreeFee(e.target.value)}
                  placeholder="0"
                />
              </div>
              <div>
                <label
                  htmlFor="fee-premium"
                  className="block text-xs font-medium text-muted-foreground mb-1"
                >
                  Premium Tier
                </label>
                <input
                  id="fee-premium"
                  data-ocid="admin.fees.premium_input"
                  type="number"
                  min="0"
                  className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={premiumFee}
                  onChange={(e) => setPremiumFee(e.target.value)}
                  placeholder="999"
                />
              </div>
              <div>
                <label
                  htmlFor="fee-elite"
                  className="block text-xs font-medium text-muted-foreground mb-1"
                >
                  Elite / VIP Tier
                </label>
                <input
                  id="fee-elite"
                  data-ocid="admin.fees.elite_input"
                  type="number"
                  min="0"
                  className="w-full rounded-xl bg-muted/40 border border-border/50 px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  value={eliteFee}
                  onChange={(e) => setEliteFee(e.target.value)}
                  placeholder="2999"
                />
              </div>
            </div>
            <NeonButton
              data-ocid="admin.fees.save_button"
              type="submit"
              variant="purple"
              size="sm"
              disabled={setFees.isPending}
            >
              {setFees.isPending ? "Saving…" : "Save Fees"}
            </NeonButton>
          </form>
        </GlassCard>
      )}

      {/* Ownership disclaimer */}
      <div className="rounded-xl bg-primary/5 border border-primary/20 px-4 py-3 text-xs text-muted-foreground">
        <span className="text-primary font-semibold">Owner-only controls:</span>{" "}
        Only the owner can add projects, edit member tiers, and change
        membership fees.
      </div>
    </div>
  );
}

// ─── Main Admin Page ──────────────────────────────────────────
const TABS: { id: AdminTab; label: string; icon: React.ElementType }[] = [
  { id: "users", label: "Users", icon: Users },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "blog", label: "Blog", icon: FileText },
  { id: "chat", label: "Chat Moderation", icon: MessageSquare },
  { id: "contact", label: "Contact", icon: Mail },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "owner", label: "Owner Settings", icon: Key },
];

export default function AdminPage() {
  const navigate = useNavigate();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();
  const { data: isOwner, isLoading: checkingOwner } = useIsOwner();
  const [activeTab, setActiveTab] = useState<AdminTab>("users");

  const hasAccess = isAdmin || isOwner;
  const isChecking = checkingAdmin || checkingOwner;

  useEffect(() => {
    if (!isChecking && !hasAccess) {
      toast.error("Access denied. Admins and owners only.");
      navigate({ to: "/" });
    }
  }, [hasAccess, isChecking, navigate]);

  if (isChecking) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        data-ocid="admin.loading_state"
      >
        <LoadingSpinner />
      </div>
    );
  }

  if (!hasAccess) return null;

  return (
    <div
      className="min-h-screen bg-background px-4 py-8 md:px-8"
      data-ocid="admin.page"
    >
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 border border-primary/30 shadow-glow">
          <Shield size={22} className="text-primary" />
        </div>
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">Manage your platform</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div
        data-ocid="admin.tab_nav"
        className="mb-6 flex flex-wrap gap-1 rounded-2xl bg-card/30 border border-border/30 backdrop-blur-sm p-1"
      >
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            data-ocid={`admin.tab.${id}`}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
              activeTab === id
                ? "bg-primary text-primary-foreground shadow-glow"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
            }`}
          >
            <Icon size={15} />
            <span className="hidden sm:inline">{label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div data-ocid="admin.content_panel">
        {activeTab === "users" && <UsersTab />}
        {activeTab === "projects" && <ProjectsTab isOwner={!!isOwner} />}
        {activeTab === "blog" && <BlogTab />}
        {activeTab === "chat" && <ChatModerationTab />}
        {activeTab === "contact" && <ContactTab />}
        {activeTab === "analytics" && <AnalyticsTab />}
        {activeTab === "owner" && <OwnerSettingsTab isOwner={!!isOwner} />}
      </div>
    </div>
  );
}
