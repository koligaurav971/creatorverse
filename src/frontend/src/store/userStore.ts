import type { UserRole } from "@/backend";
import type { MembershipTier } from "@/hooks/useBackend";
import { create } from "zustand";

interface UserState {
  displayName: string | null;
  avatarUrl: string | null;
  membershipTier: MembershipTier | null;
  role: UserRole | null;
  isProfileLoaded: boolean;
  setProfile: (name: string, avatarUrl: string | null) => void;
  setMembershipTier: (tier: MembershipTier) => void;
  setRole: (role: UserRole) => void;
  setProfileLoaded: (loaded: boolean) => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  displayName: null,
  avatarUrl: null,
  membershipTier: null,
  role: null,
  isProfileLoaded: false,
  setProfile: (name, avatarUrl) => set({ displayName: name, avatarUrl }),
  setMembershipTier: (tier) => set({ membershipTier: tier }),
  setRole: (role) => set({ role }),
  setProfileLoaded: (loaded) => set({ isProfileLoaded: loaded }),
  reset: () =>
    set({
      displayName: null,
      avatarUrl: null,
      membershipTier: null,
      role: null,
      isProfileLoaded: false,
    }),
}));
