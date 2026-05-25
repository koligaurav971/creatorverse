import { type RoomTier, createActor } from "@/backend";
import type {
  BlogPost,
  ChatMessagePublic,
  ContactSubmission,
  GetMessagesArgs,
  Project,
  SaveProfileArgs,
  SendMessageArgs,
  SubmitContactArgs,
  UserProfilePublic,
} from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type MembershipTier = `${RoomTier}`;

export function useCallerProfile() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfilePublic | null>({
    queryKey: ["callerProfile"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMembershipTier() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<MembershipTier>({
    queryKey: ["membershipTier"],
    queryFn: async () => {
      if (!actor) return "Free" as MembershipTier;
      return actor.getMyMembershipTier();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useFeaturedProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Project[]>({
    queryKey: ["featuredProjects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFeaturedProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProjects() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProjects();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listPublishedPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useChatMessages(roomTier: RoomTier, pageSize = 30) {
  const { actor, isFetching } = useActor(createActor);
  const args: GetMessagesArgs = { roomTier, pageSize: BigInt(pageSize) };
  return useQuery<ChatMessagePublic[]>({
    queryKey: ["chatMessages", roomTier],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMessages(args);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}
export function useIsOwner() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isOwner"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerOwner();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMembershipFees() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<{ free: bigint; premium: bigint; elite: bigint }>({
    queryKey: ["membershipFees"],
    queryFn: async () => {
      if (!actor) return { free: 0n, premium: 999n, elite: 2999n };
      return actor.getMembershipFees();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetMembershipFees() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      free,
      premium,
      elite,
    }: { free: bigint; premium: bigint; elite: bigint }) => {
      if (!actor) throw new Error("Not connected");
      await actor.setMembershipFees(free, premium, elite);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["membershipFees"] }),
  });
}

export function useAllUsers() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserProfilePublic[]>({
    queryKey: ["allUsers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAllUsers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useContactSubmissions() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<ContactSubmission[]>({
    queryKey: ["contactSubmissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listContactSubmissions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: SaveProfileArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["callerProfile"] }),
  });
}

export function useSendMessage() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (args: SendMessageArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.sendMessage(args);
    },
    onSuccess: (_, vars) =>
      qc.invalidateQueries({ queryKey: ["chatMessages", vars.roomTier] }),
  });
}

export function useSubmitContact() {
  const { actor } = useActor(createActor);
  return useMutation({
    mutationFn: async (args: SubmitContactArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContact(args);
    },
  });
}

export function useAddReaction() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      messageId,
      emoji,
    }: {
      messageId: bigint;
      emoji: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addReaction(messageId, emoji);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["chatMessages"] }),
  });
}

export function useOwnerPrincipal() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<string | null>({
    queryKey: ["ownerPrincipal"],
    queryFn: async () => {
      if (!actor) return null;
      const p = await actor.getOwnerPrincipal();
      return p.toString();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetOwnerPrincipal() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (principalText: string) => {
      if (!actor) throw new Error("Not connected");
      const { Principal } = await import("@icp-sdk/core/principal");
      await actor.setOwnerPrincipal(Principal.fromText(principalText));
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ownerPrincipal"] }),
  });
}

export function useClaimOwnership() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Not connected");
      await actor.claimOwnership();
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["ownerPrincipal"] }),
  });
}

export function useUpgradeMembership() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (newTier: MembershipTier) => {
      if (!actor) throw new Error("Not connected");
      await actor.upgradeMyMembership(newTier);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["membershipTier"] });
      qc.invalidateQueries({ queryKey: ["callerProfile"] });
    },
  });
}
