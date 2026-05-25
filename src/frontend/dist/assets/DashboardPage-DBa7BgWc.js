import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, P as Primitive, f as cn, b as useAuth, l as useCallerProfile, a as useMembershipTier, n as useSaveProfile, o as useUpgradeMembership, N as NeonButton, e as LoadingSpinner, G as GlowBadge, m as motion, U as User, p as ue } from "./index-CY6C_DmW.js";
import { G as GlassCard } from "./GlassCard--5_Ugg3H.js";
import { I as Input } from "./input-BPEK1yt_.js";
import { S as Separator, D as Download } from "./separator-D464bONB.js";
import { C as Crown } from "./crown-24BUvQbf.js";
import { M as MessageSquare } from "./message-square-B6A644Jf.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
      key: "1c8476"
    }
  ],
  ["path", { d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7", key: "1ydtos" }],
  ["path", { d: "M7 3v4a1 1 0 0 0 1 1h7", key: "t51u73" }]
];
const Save = createLucideIcon("save", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode);
var NAME = "Label";
var Label$1 = reactExports.forwardRef((props, forwardedRef) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.label,
    {
      ...props,
      ref: forwardedRef,
      onMouseDown: (event) => {
        var _a;
        const target = event.target;
        if (target.closest("button, input, select, textarea")) return;
        (_a = props.onMouseDown) == null ? void 0 : _a.call(props, event);
        if (!event.defaultPrevented && event.detail > 1) event.preventDefault();
      }
    }
  );
});
Label$1.displayName = NAME;
var Root = Label$1;
function Label({
  className,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "label",
      className: cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        className
      ),
      ...props
    }
  );
}
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const MEMBERSHIP_PERKS = {
  Free: ["Public project access", "Free chat room", "Basic badge"],
  Premium: [
    "Premium projects",
    "Early access",
    "Premium chat room",
    "Exclusive Discord"
  ],
  Elite: [
    "Everything in Premium",
    "1-on-1 support",
    "Beta access",
    "VIP chat room",
    "Animated badge"
  ]
};
function DashboardPage() {
  var _a, _b;
  const { isAuthenticated, login } = useAuth();
  const { data: profile, isLoading } = useCallerProfile();
  const { data: tier } = useMembershipTier();
  const saveProfile = useSaveProfile();
  const upgradeMembership = useUpgradeMembership();
  const [displayName, setDisplayName] = reactExports.useState("");
  const [bio, setBio] = reactExports.useState("");
  const [editing, setEditing] = reactExports.useState(false);
  const initEdit = () => {
    setDisplayName((profile == null ? void 0 : profile.displayName) ?? "");
    setBio((profile == null ? void 0 : profile.bio) ?? "");
    setEditing(true);
  };
  const handleSave = async () => {
    try {
      await saveProfile.mutateAsync({ displayName, bio });
      ue.success("Profile updated!");
      setEditing(false);
    } catch {
      ue.error("Failed to save profile.");
    }
  };
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "dashboard.page",
        className: "flex min-h-[60vh] flex-col items-center justify-center gap-6 px-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 48, className: "text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "Members Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Sign in to access your dashboard and membership benefits." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "purple",
              onClick: () => login(),
              "data-ocid": "dashboard.login.button",
              children: "Sign In with Internet Identity"
            }
          )
        ]
      }
    );
  }
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "dashboard.loading_state",
        className: "flex justify-center pt-24",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {})
      }
    );
  }
  const tierStr = tier ?? "Free";
  const perks = MEMBERSHIP_PERKS[tierStr] ?? MEMBERSHIP_PERKS.Free;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "dashboard.page", className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative border-b border-border/20 bg-card/20 backdrop-blur-sm py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          "aria-hidden": true,
          className: "pointer-events-none absolute inset-0",
          style: {
            background: "radial-gradient(ellipse 60% 80% at 50% -20%, rgba(168,85,247,0.1) 0%, transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative mx-auto max-w-4xl px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-20 w-20 rounded-2xl border border-primary/30 bg-primary/10 flex items-center justify-center neon-glow", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-3xl font-bold text-primary", children: ((_b = (_a = profile == null ? void 0 : profile.displayName) == null ? void 0 : _a[0]) == null ? void 0 : _b.toUpperCase()) ?? "?" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: (profile == null ? void 0 : profile.displayName) || "Anonymous Member" }),
            tier && /* @__PURE__ */ jsxRuntimeExports.jsx(GlowBadge, { tier })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-muted-foreground", children: (profile == null ? void 0 : profile.bio) || "No bio yet." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          NeonButton,
          {
            variant: "outline",
            size: "sm",
            className: "ml-auto",
            onClick: initEdit,
            "data-ocid": "dashboard.edit_profile.button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { size: 14 }),
              " Edit Profile"
            ]
          }
        )
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-4xl px-6 py-10 space-y-8", children: [
      editing && /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: -10 },
          animate: { opacity: 1, y: 0 },
          "data-ocid": "dashboard.edit_form",
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-6", children: "Edit Profile" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "displayName", className: "text-foreground", children: "Display Name" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "displayName",
                    "data-ocid": "dashboard.display_name.input",
                    value: displayName,
                    onChange: (e) => setDisplayName(e.target.value),
                    className: "mt-1.5 border-border/40 bg-card/40",
                    placeholder: "Your display name"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "bio", className: "text-foreground", children: "Bio" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Textarea,
                  {
                    id: "bio",
                    "data-ocid": "dashboard.bio.textarea",
                    value: bio,
                    onChange: (e) => setBio(e.target.value),
                    className: "mt-1.5 border-border/40 bg-card/40 resize-none",
                    placeholder: "Tell the community about yourself…",
                    rows: 3
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  NeonButton,
                  {
                    variant: "purple",
                    onClick: handleSave,
                    disabled: saveProfile.isPending,
                    "data-ocid": "dashboard.save_profile.submit_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Save, { size: 14 }),
                      " ",
                      saveProfile.isPending ? "Saving…" : "Save Changes"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  NeonButton,
                  {
                    variant: "outline",
                    onClick: () => setEditing(false),
                    "data-ocid": "dashboard.edit.cancel_button",
                    children: "Cancel"
                  }
                )
              ] })
            ] })
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid gap-6 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { "data-ocid": "dashboard.membership.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { size: 22, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground", children: "Membership" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-4 flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-2xl font-bold text-foreground", children: tierStr }),
            tier && /* @__PURE__ */ jsxRuntimeExports.jsx(GlowBadge, { tier })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2", children: perks.map((perk) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              className: "flex items-center gap-2 text-sm text-muted-foreground",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "✦" }),
                " ",
                perk
              ]
            },
            perk
          )) }),
          tierStr !== "Elite" && /* @__PURE__ */ jsxRuntimeExports.jsx(
            NeonButton,
            {
              variant: "purple",
              size: "sm",
              className: "mt-6 w-full",
              onClick: () => {
                const nextTier = tierStr === "Premium" ? "Elite" : "Premium";
                upgradeMembership.mutate(
                  nextTier
                );
              },
              disabled: upgradeMembership.isPending,
              "data-ocid": "dashboard.upgrade.button",
              children: upgradeMembership.isPending ? "Upgrading…" : "Upgrade Plan"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { "data-ocid": "dashboard.quick_links.card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold text-foreground mb-4", children: "Quick Actions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
            {
              icon: Download,
              label: "Browse Projects",
              href: "/projects",
              ocid: "dashboard.projects.link"
            },
            {
              icon: MessageSquare,
              label: "Community Chat",
              href: "/chat",
              ocid: "dashboard.chat.link"
            },
            {
              icon: User,
              label: "My Profile",
              href: "/dashboard",
              ocid: "dashboard.profile.link"
            }
          ].map(({ icon: Icon, label, href, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "a",
            {
              href,
              "data-ocid": ocid,
              className: "flex items-center gap-3 rounded-xl border border-border/20 bg-muted/20 px-4 py-3 text-sm text-foreground transition-smooth hover:border-primary/30 hover:bg-primary/10 hover:text-primary",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "shrink-0" }),
                label
              ]
            },
            href
          )) })
        ] })
      ] })
    ] })
  ] });
}
export {
  DashboardPage as default
};
