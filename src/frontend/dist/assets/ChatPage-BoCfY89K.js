import { c as createLucideIcon, v as clsx, j as jsxRuntimeExports, w as Slot, f as cn, r as reactExports, R as RoomTier, b as useAuth, a as useMembershipTier, x as useChatMessages, y as useSendMessage, z as useAddReaction, p as ue, e as LoadingSpinner, m as motion, B as Avatar, C as AvatarFallback, A as AnimatePresence, N as NeonButton } from "./index-CY6C_DmW.js";
import { I as Input } from "./input-BPEK1yt_.js";
import { U as Users } from "./users-DUAsmd22.js";
import { f as formatDistanceToNow } from "./formatDistanceToNow-BnIgSvnz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", ry: "2", key: "1m3agn" }],
  ["circle", { cx: "9", cy: "9", r: "2", key: "af1f0g" }],
  ["path", { d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21", key: "1xmnt7" }]
];
const Image = createLucideIcon("image", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M12 17v5", key: "bb1du9" }],
  [
    "path",
    {
      d: "M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z",
      key: "1nkz8b"
    }
  ]
];
const Pin = createLucideIcon("pin", __iconNode$2);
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
      d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
      key: "1ffxy3"
    }
  ],
  ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }]
];
const Send = createLucideIcon("send", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
];
const Smile = createLucideIcon("smile", __iconNode);
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 rounded-md px-6 has-[>svg]:px-4",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "button",
      className: cn(buttonVariants({ variant, size, className })),
      ...props
    }
  );
}
const ROOMS = [
  {
    label: "Free Lounge",
    tier: RoomTier.Free,
    color: "text-muted-foreground",
    icon: "#"
  },
  {
    label: "Premium Den",
    tier: RoomTier.Premium,
    color: "text-primary",
    icon: "★"
  },
  {
    label: "Elite Vault",
    tier: RoomTier.Elite,
    color: "text-accent-foreground",
    icon: "♛"
  }
];
const EMOJI_QUICK = ["👍", "🔥", "💜", "⚡", "🚀"];
const TIER_ORDER = { Free: 0, Premium: 1, Elite: 2 };
function ChatPage() {
  var _a, _b;
  const [activeRoom, setActiveRoom] = reactExports.useState(RoomTier.Free);
  const [draft, setDraft] = reactExports.useState("");
  const [showEmoji, setShowEmoji] = reactExports.useState(null);
  const bottomRef = reactExports.useRef(null);
  const { isAuthenticated, login } = useAuth();
  const { data: userTier } = useMembershipTier();
  const { data: messages, isLoading } = useChatMessages(activeRoom);
  const sendMessage = useSendMessage();
  const addReaction = useAddReaction();
  const canAccessRoom = (roomTier) => {
    if (!isAuthenticated) return roomTier === RoomTier.Free;
    const myLevel = TIER_ORDER[userTier ?? "Free"] ?? 0;
    return TIER_ORDER[roomTier] <= myLevel;
  };
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = bottomRef.current) == null ? void 0 : _a2.scrollIntoView({ behavior: "smooth" });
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
        roomTier: activeRoom
      });
      setDraft("");
    } catch {
      ue.error("Failed to send message.");
    }
  };
  const handleReaction = async (messageId, emoji) => {
    if (!isAuthenticated) {
      login();
      return;
    }
    try {
      await addReaction.mutateAsync({ messageId, emoji });
      setShowEmoji(null);
    } catch {
      ue.error("Failed to add reaction.");
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "chat.page",
      className: "flex h-[calc(100vh-73px)] overflow-hidden",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "hidden w-60 shrink-0 flex-col border-r border-border/20 bg-card/20 backdrop-blur-sm md:flex", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-b border-border/20 p-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 18, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: "Community" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex flex-col gap-1 p-3", children: ROOMS.map((room) => {
            const accessible = canAccessRoom(room.tier);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `chat.room.${room.tier.toLowerCase()}.tab`,
                onClick: () => {
                  if (!accessible) {
                    ue.error(`Upgrade to ${room.tier} to access this room.`);
                    return;
                  }
                  setActiveRoom(room.tier);
                },
                className: `flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm transition-smooth ${activeRoom === room.tier && accessible ? "bg-primary/15 text-primary" : accessible ? "text-muted-foreground hover:bg-muted/40 hover:text-foreground" : "cursor-not-allowed opacity-40 text-muted-foreground"}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: room.color, children: room.icon }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: room.label }),
                  !accessible && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "ml-auto text-xs", children: room.tier })
                ]
              },
              room.tier
            );
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col overflow-hidden", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between border-b border-border/20 bg-card/20 px-6 py-3 backdrop-blur-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-foreground", children: (_a = ROOMS.find((r) => r.tier === activeRoom)) == null ? void 0 : _a.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 w-1.5 rounded-full bg-green-400" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "live" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-1 md:hidden", children: ROOMS.map((room) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": `chat.mobile.room.${room.tier.toLowerCase()}.tab`,
                onClick: () => canAccessRoom(room.tier) && setActiveRoom(room.tier),
                className: `rounded-lg px-2 py-1 text-xs font-medium transition-smooth ${activeRoom === room.tier ? "bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`,
                children: room.tier
              },
              room.tier
            )) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 overflow-y-auto p-4 space-y-1", children: [
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "chat.loading_state",
                className: "flex justify-center pt-10",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSpinner, {})
              }
            ) : !(messages == null ? void 0 : messages.length) ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                "data-ocid": "chat.empty_state",
                className: "flex flex-col items-center justify-center gap-3 pt-16 text-center",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl", children: "💬" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No messages yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Be the first to say something!" })
                ]
              }
            ) : messages.map((msg, i) => {
              var _a2, _b2;
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: Math.min(i * 0.03, 0.4) },
                  "data-ocid": `chat.message.item.${i + 1}`,
                  className: "group flex items-start gap-3 rounded-xl px-3 py-2 transition-smooth hover:bg-muted/20",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Avatar, { className: "h-8 w-8 shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { className: "bg-primary/20 text-xs text-primary", children: ((_b2 = (_a2 = msg.senderName) == null ? void 0 : _a2[0]) == null ? void 0 : _b2.toUpperCase()) ?? "?" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-baseline gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-sm font-semibold text-foreground", children: msg.senderName }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: formatDistanceToNow(
                          new Date(Number(msg.timestamp / 1000000n)),
                          { addSuffix: true }
                        ) }),
                        msg.isPinned && /* @__PURE__ */ jsxRuntimeExports.jsx(Pin, { size: 12, className: "text-primary" })
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-foreground/90 break-words", children: msg.content }),
                      msg.reactions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-1.5 flex flex-wrap gap-1", children: msg.reactions.map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "button",
                        {
                          type: "button",
                          onClick: () => handleReaction(msg.id, r.emoji),
                          className: "flex items-center gap-1 rounded-full border border-border/30 bg-card/40 px-2 py-0.5 text-xs transition-smooth hover:border-primary/40 hover:bg-primary/10",
                          children: [
                            r.emoji,
                            " ",
                            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: String(r.count) })
                          ]
                        },
                        r.emoji
                      )) })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "button",
                        {
                          type: "button",
                          "aria-label": "Add reaction",
                          onClick: () => setShowEmoji(showEmoji === msg.id ? null : msg.id),
                          className: "hidden rounded-lg border border-border/20 p-1.5 text-muted-foreground opacity-0 transition-smooth group-hover:opacity-100 hover:text-primary md:flex",
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smile, { size: 14 })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showEmoji === msg.id && /* @__PURE__ */ jsxRuntimeExports.jsx(
                        motion.div,
                        {
                          initial: { opacity: 0, scale: 0.8 },
                          animate: { opacity: 1, scale: 1 },
                          exit: { opacity: 0, scale: 0.8 },
                          className: "absolute right-0 top-8 z-10 flex gap-1 rounded-xl border border-border/40 bg-card/90 p-2 backdrop-blur-xl shadow-elevated",
                          children: EMOJI_QUICK.map((emoji) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "button",
                            {
                              type: "button",
                              onClick: () => handleReaction(msg.id, emoji),
                              className: "rounded-lg p-1.5 text-base transition-smooth hover:bg-primary/10",
                              children: emoji
                            },
                            emoji
                          ))
                        }
                      ) })
                    ] })
                  ]
                },
                String(msg.id)
              );
            }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border/20 bg-card/10 px-4 py-3 backdrop-blur-sm", children: !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-4 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sign in to join the conversation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              NeonButton,
              {
                variant: "purple",
                size: "sm",
                onClick: () => login(),
                "data-ocid": "chat.login.button",
                children: "Sign In"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "form",
            {
              onSubmit: (e) => {
                e.preventDefault();
                handleSend();
              },
              className: "flex items-center gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    type: "button",
                    variant: "ghost",
                    size: "icon",
                    "aria-label": "Attach image",
                    className: "shrink-0 text-muted-foreground hover:text-primary",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Image, { size: 18 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    "data-ocid": "chat.message.input",
                    placeholder: `Message #${(_b = ROOMS.find((r) => r.tier === activeRoom)) == null ? void 0 : _b.label}…`,
                    value: draft,
                    onChange: (e) => setDraft(e.target.value),
                    className: "flex-1 border-border/30 bg-card/40 backdrop-blur-sm",
                    onKeyDown: (e) => {
                      if (e.key === "Enter" && !e.shiftKey) {
                        e.preventDefault();
                        handleSend();
                      }
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  NeonButton,
                  {
                    type: "submit",
                    variant: "purple",
                    size: "sm",
                    disabled: !draft.trim() || sendMessage.isPending,
                    "data-ocid": "chat.send.button",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 16 })
                  }
                )
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  ChatPage as default
};
