import { NeonButton } from "@/components/NeonButton";
import { Link } from "@tanstack/react-router";
import { SiDiscord, SiGithub, SiX, SiYoutube } from "react-icons/si";

const SOCIAL_LINKS = [
  {
    icon: SiDiscord,
    href: "https://discord.gg",
    label: "Discord",
    color: "hover:text-indigo-400",
  },
  {
    icon: SiYoutube,
    href: "https://youtube.com",
    label: "YouTube",
    color: "hover:text-red-400",
  },
  {
    icon: SiX,
    href: "https://x.com",
    label: "X / Twitter",
    color: "hover:text-foreground",
  },
  {
    icon: SiGithub,
    href: "https://github.com",
    label: "GitHub",
    color: "hover:text-foreground",
  },
];

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/chat" },
  { label: "Blog", href: "/blog" },
  { label: "Dashboard", href: "/dashboard" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="relative mt-auto border-t border-border/30 bg-card/20 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <p className="font-display text-2xl font-bold text-foreground">
              <span className="text-primary">CYBER</span>DRIVE
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              A premium creator platform at the intersection of technology,
              design, and immersive digital experiences.
            </p>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border/40 bg-muted/20 text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:bg-primary/10 ${color}`}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              Join the Community
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Get exclusive access to premium projects, tutorials, and a
              members-only community.
            </p>
            <NeonButton
              variant="outline"
              size="sm"
              asChild
              data-ocid="footer.become_member.button"
            >
              <Link to="/dashboard">Become a Member</Link>
            </NeonButton>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/20 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            &copy; {year}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary/70 hover:text-primary transition-colors"
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs text-muted-foreground">
            All rights reserved. Privacy Policy &middot; Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
}
