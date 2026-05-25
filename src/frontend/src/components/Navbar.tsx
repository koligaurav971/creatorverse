import { GlowBadge } from "@/components/GlowBadge";
import { NeonButton } from "@/components/NeonButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useIsAdmin, useIsOwner } from "@/hooks/useBackend";
import { useUserStore } from "@/store/userStore";
import { Link, useRouter } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Shield, User, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/chat" },
  { label: "Blog", href: "/blog" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, login, logout } = useAuth();
  const { displayName, avatarUrl, membershipTier } = useUserStore();
  const { data: isAdmin } = useIsAdmin();
  const { data: isOwner } = useIsOwner();
  const showAdmin = isAdmin || isOwner;

  return (
    <header
      data-ocid="navbar"
      className="fixed inset-x-0 top-0 z-50 border-b border-border/30"
      style={{
        background: "rgba(8,8,18,0.75)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
      }}
    >
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          to="/"
          data-ocid="navbar.link"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight transition-opacity hover:opacity-80"
        >
          <Zap size={20} className="text-primary" />
          <span className="text-foreground">
            <span className="text-primary">CYBER</span>DRIVE
          </span>
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                to={link.href}
                data-ocid={`navbar.${link.label.toLowerCase()}.link`}
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-primary/10 hover:text-primary [&.active]:text-primary [&.active]:bg-primary/10"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {showAdmin && (
            <li>
              <Link
                to="/admin"
                data-ocid="navbar.admin.link"
                className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-destructive/10 hover:text-destructive"
              >
                <Shield size={14} className="inline mr-1" />
                Admin
              </Link>
            </li>
          )}
        </ul>

        {/* Auth area */}
        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                data-ocid="navbar.user_menu.open_modal_button"
                className="flex items-center gap-2 rounded-xl border border-border/40 bg-card/30 px-3 py-2 transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 focus-visible:outline-none"
              >
                <Avatar className="h-7 w-7">
                  <AvatarImage src={avatarUrl ?? undefined} />
                  <AvatarFallback className="bg-primary/20 text-xs text-primary">
                    {displayName?.[0]?.toUpperCase() ?? "U"}
                  </AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium text-foreground sm:block max-w-[100px] truncate">
                  {displayName ?? "Member"}
                </span>
                {membershipTier && (
                  <GlowBadge
                    tier={membershipTier}
                    className="hidden sm:inline-flex"
                  />
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                data-ocid="navbar.user_menu.dropdown_menu"
                className="w-52 border-border/40 bg-card/90 backdrop-blur-xl"
              >
                <DropdownMenuItem asChild>
                  <Link
                    to="/dashboard"
                    data-ocid="navbar.dashboard.link"
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <User size={14} /> Dashboard
                  </Link>
                </DropdownMenuItem>
                {showAdmin && (
                  <DropdownMenuItem asChild>
                    <Link
                      to="/admin"
                      data-ocid="navbar.admin_menu.link"
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <Shield size={14} /> Admin Panel
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  data-ocid="navbar.logout.button"
                  onClick={logout}
                  className="flex items-center gap-2 cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut size={14} /> Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <NeonButton
              variant="purple"
              size="sm"
              onClick={() => login()}
              data-ocid="navbar.login.button"
            >
              <LogIn size={14} />
              Sign In
            </NeonButton>
          )}

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            data-ocid="navbar.mobile_menu.toggle"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-card/30 text-muted-foreground transition-all hover:border-primary/40 hover:text-primary md:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="overflow-hidden border-t border-border/20 md:hidden"
            style={{ background: "rgba(8,8,18,0.95)" }}
          >
            <ul className="flex flex-col p-4 gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    data-ocid={`navbar.mobile.${link.label.toLowerCase()}.link`}
                    className="block rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground transition-all hover:bg-primary/10 hover:text-primary"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
