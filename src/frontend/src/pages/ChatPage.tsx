import { RoomTier } from "@/backend";
import { GlassCard } from "@/components/GlassCard";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { NeonButton } from "@/components/NeonButton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import {
  useAddReaction,
  useChatMessages,
  useMembershipTier,
  useSendMessage,
} from "@/hooks/useBackend";
import { formatDistanceToNow } from "date-fns";
import { ImageIcon, Pin, Send, Smile, Users } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const ROOMS: { label: string; tier: RoomTier; color: string; icon: string }[] =
  [
    {
      label: "Free Lounge",
      tier: RoomTier.Free,
      color: "text-muted-foreground",
      icon: "#",
    },
    {
      label: "Premium Den",
      tier: RoomTier.Premium,
      color: "text-primary",
      icon: "★",
    },
    {
      label: "Elite Vault",
      tier: RoomTier.Elite,
      color: "text-accent-foreground",
      icon: "♛",
    },
  ];

const EMOJI_QUICK = ["👍", "🔥", "💜", "⚡", "🚀"];

const TIER_ORDER: Record<string, number> = { Free: 0, Premium: 1, Elite: 2 };

export default function ChatPage() {
  const [activeRoom, setActiveRoom] = useState<RoomTier>(RoomTier.Free);
  const [draft, setDraft] = useState("");
  const [showEmoji, setShowEmoji] = useState<bigint | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const { isAuthenticated, login } = useAuth();
  const { data: userTier } = useMembershipTier();
  const { data: messages, isLoading } = useChatMessages(activeRoom);
  const sendMessage = useSendMessage();
  const addReaction = useAddReaction();

  const canAccessRoom = (roomTier: RoomTier) => {
    if (!isAuthenticated) return roomTier === RoomTier.Free;
    const myLevel = TIER_ORDER[(userTier as string) ?? "Free"] ?? 0;
    return TIER_ORDER[roomTier] <= myLevel;
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleSend = async () => {
    if (!draft.trim()) return;
    if (!isAuthenticated) {
      login();
      return;
    }
    try {
      await sendMessage.mutateAsync({
        content: draft.trim(),
        roomTier: activeRoom,
      });
      setDraft("");
    } catch {
      toast.error("Failed to send message.");
    }
  };

  const handleReaction = async (messageId: bigint, emoji: string) => {
    if (!isAuthenticated) {
      login();
      return;
    }
    try {
      await addReaction.mutateAsync({ messageId, emoji });
      setShowEmoji(null);
    } catch {
      toast.error("Failed to add reaction.");
    }
  };

  return (
    <div
      data-ocid="chat.page"
      className="flex h-[calc(100vh-73px)] overflow-hidden"
    >
      {/* Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-border/20 bg-card/20 backdrop-blur-sm md:flex">
        <div className="border-b border-border/20 p-4">
          <div className="flex items-center gap-2">
            <Users size={18} className="text-primary" />
            <span className="font-display font-semibold text-foreground">
              Community
            </span>
          </div>
        </div>
        <nav className="flex flex-col gap-1 p-3">
          {ROOMS.map((room) => {
            const accessible = canAccessRoom(room.tier);
            return (
              <button
                key={room.tier}
                type="button"
                data-ocid={`chat.room.${room.tier.toLowerCase()}.tab`}
                onClick={() => {
                  if (!accessible) {
                    toast.error(`Upgrade to ${room.tier} to access this room.`);
                    return;
                  }
                  setActiveRoom(room.tier);
                }}
                className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-smooth ${
                  activeRoom === room.tier && accessible
                    ? "bg-primary/15 text-primary"
                    : accessible
                      ? "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                      : "cursor-not-allowed opacity-40 text-muted-foreground"
                }`}
              >
                <span className={room.color}>{room.icon}</span>
                <span className="truncate">{room.label}</span>
                {!accessible && (
                  <Badge variant="outline" className="ml-auto text-xs">
                    {room.tier}
                  </Badge>
                )}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Chat area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Room header */}
        <div className="flex items-center justify-between border-b border-border/20 bg-card/20 px-6 py-3 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <span className="font-display font-semibold text-foreground">
              {ROOMS.find((r) => r.tier === activeRoom)?.label}
            </span>
            <div className="h-1.5 w-1.5 rounded-full bg-green-400" />
            <span className="text-xs text-muted-foreground">live</span>
          </div>
          {/* Mobile room switcher */}
          <div className="flex gap-1 md:hidden">
            {ROOMS.map((room) => (
              <button
                key={room.tier}
                type="button"
                data-ocid={`chat.mobile.room.${room.tier.toLowerCase()}.tab`}
                onClick={() =>
                  canAccessRoom(room.tier) && setActiveRoom(room.tier)
                }
                className={`rounded-lg px-2 py-1 text-xs font-medium transition-smooth ${
                  activeRoom === room.tier
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {room.tier}
              </button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {isLoading ? (
            <div
              data-ocid="chat.loading_state"
              className="flex justify-center pt-10"
            >
              <LoadingSpinner />
            </div>
          ) : !messages?.length ? (
            <div
              data-ocid="chat.empty_state"
              className="flex flex-col items-center justify-center gap-3 pt-16 text-center"
            >
              <span className="text-4xl">💬</span>
              <p className="font-display font-semibold text-foreground">
                No messages yet
              </p>
              <p className="text-sm text-muted-foreground">
                Be the first to say something!
              </p>
            </div>
          ) : (
            messages.map((msg, i) => (
              <motion.div
                key={String(msg.id)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.4) }}
                data-ocid={`chat.message.item.${i + 1}`}
                className="group flex items-start gap-3 rounded-xl px-3 py-2 transition-smooth hover:bg-muted/20"
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="bg-primary/20 text-xs text-primary">
                    {msg.senderName?.[0]?.toUpperCase() ?? "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-sm font-semibold text-foreground">
                      {msg.senderName}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(
                        new Date(Number(msg.timestamp / 1_000_000n)),
                        { addSuffix: true },
                      )}
                    </span>
                    {msg.isPinned && <Pin size={12} className="text-primary" />}
                  </div>
                  <p className="mt-0.5 text-sm text-foreground/90 break-words">
                    {msg.content}
                  </p>
                  {/* Reactions */}
                  {msg.reactions.length > 0 && (
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {msg.reactions.map((r) => (
                        <button
                          key={r.emoji}
                          type="button"
                          onClick={() => handleReaction(msg.id, r.emoji)}
                          className="flex items-center gap-1 rounded-full border border-border/30 bg-card/40 px-2 py-0.5 text-xs transition-smooth hover:border-primary/40 hover:bg-primary/10"
                        >
                          {r.emoji}{" "}
                          <span className="text-muted-foreground">
                            {String(r.count)}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {/* Quick react */}
                <div className="relative">
                  <button
                    type="button"
                    aria-label="Add reaction"
                    onClick={() =>
                      setShowEmoji(showEmoji === msg.id ? null : msg.id)
                    }
                    className="hidden rounded-lg border border-border/20 p-1.5 text-muted-foreground opacity-0 transition-smooth group-hover:opacity-100 hover:text-primary md:flex"
                  >
                    <Smile size={14} />
                  </button>
                  <AnimatePresence>
                    {showEmoji === msg.id && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute right-0 top-8 z-10 flex gap-1 rounded-xl border border-border/40 bg-card/90 p-2 backdrop-blur-xl shadow-elevated"
                      >
                        {EMOJI_QUICK.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => handleReaction(msg.id, emoji)}
                            className="rounded-lg p-1.5 text-base transition-smooth hover:bg-primary/10"
                          >
                            {emoji}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-border/20 bg-card/10 px-4 py-3 backdrop-blur-sm">
          {!isAuthenticated ? (
            <div className="flex items-center justify-center gap-4 py-2">
              <p className="text-sm text-muted-foreground">
                Sign in to join the conversation
              </p>
              <NeonButton
                variant="purple"
                size="sm"
                onClick={() => login()}
                data-ocid="chat.login.button"
              >
                Sign In
              </NeonButton>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Attach image"
                className="shrink-0 text-muted-foreground hover:text-primary"
              >
                <ImageIcon size={18} />
              </Button>
              <Input
                data-ocid="chat.message.input"
                placeholder={`Message #${ROOMS.find((r) => r.tier === activeRoom)?.label}…`}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                className="flex-1 border-border/30 bg-card/40 backdrop-blur-sm"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <NeonButton
                type="submit"
                variant="purple"
                size="sm"
                disabled={!draft.trim() || sendMessage.isPending}
                data-ocid="chat.send.button"
              >
                <Send size={16} />
              </NeonButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
