import { useUserStore } from "@/store/userStore";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useCallback } from "react";

export function useAuth() {
  const { identity, loginStatus, login, clear } = useInternetIdentity();
  const reset = useUserStore((s) => s.reset);

  const isAuthenticated = loginStatus === "success" && identity !== undefined;

  const principal = identity?.getPrincipal();

  const logout = useCallback(() => {
    clear();
    reset();
  }, [clear, reset]);

  return { isAuthenticated, principal, loginStatus, login, logout, identity };
}
