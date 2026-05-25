import type { backendInterface, BlogPost, ChatMessagePublic, ContactSubmission, Project, UserProfilePublic, UserRole, RoomTier } from "../backend";
import { Principal } from "@dfinity/principal";

// MembershipTier uses variant object format from the DID
const freeTier = { Free: null } as any;
const premiumTier = { Premium: null } as any;
const eliteTier = { Elite: null } as any;

const NOW = BigInt(Date.now()) * BigInt(1_000_000);

const sampleProjects: Project[] = [
  {
    id: BigInt(1),
    title: "Neon Dashboard UI Kit",
    description: "A premium React UI kit with glassmorphism components, neon glow effects, and dark mode design tokens. Perfect for SaaS dashboards and admin panels.",
    tags: ["React", "UI Kit", "Tailwind"],
    tier: freeTier,
    isFeatured: true,
    createdAt: NOW,
  },
  {
    id: BigInt(2),
    title: "Three.js Particle System",
    description: "Interactive 3D particle system with customizable shaders and real-time controls. Includes WebGL performance optimizations.",
    tags: ["Three.js", "WebGL", "Particles"],
    tier: premiumTier,
    isFeatured: true,
    createdAt: NOW,
  },
  {
    id: BigInt(3),
    title: "Framer Motion Animation Library",
    description: "30+ premium animation presets for Framer Motion. Spring physics, scroll-triggered, and gesture-based animations included.",
    tags: ["Framer Motion", "Animation", "React"],
    tier: premiumTier,
    isFeatured: true,
    createdAt: NOW,
  },
  {
    id: BigInt(4),
    title: "Discord Bot Starter Kit",
    description: "Complete Discord bot template with slash commands, moderation tools, and a web dashboard. Built with Discord.js v14.",
    tags: ["Discord", "Bot", "Node.js"],
    tier: freeTier,
    isFeatured: false,
    createdAt: NOW,
  },
  {
    id: BigInt(5),
    title: "VIP Creator Toolkit",
    description: "Exclusive tools and templates for elite creators. Includes social media kits, brand identity templates, and content scheduling tools.",
    tags: ["Creator", "Branding", "Templates"],
    tier: eliteTier,
    isFeatured: true,
    createdAt: NOW,
  },
];

const samplePosts: BlogPost[] = [
  {
    id: BigInt(1),
    title: "Building Futuristic UIs with Glassmorphism in 2026",
    excerpt: "Deep dive into the glassmorphism design trend — how to implement it properly with OKLCH colors, backdrop-blur, and border gradients.",
    content: "Full article content here...",
    publishedAt: NOW,
    isDraft: false,
  },
  {
    id: BigInt(2),
    title: "Why Three.js Still Dominates WebGL in 2026",
    excerpt: "An honest look at the state of 3D on the web — React Three Fiber, Babylon.js, and raw WebGL compared.",
    content: "Full article content here...",
    publishedAt: NOW - BigInt(7 * 24 * 3600) * BigInt(1_000_000_000),
    isDraft: false,
  },
  {
    id: BigInt(3),
    title: "Growing a Developer Community on Discord",
    excerpt: "Lessons learned from building a 10,000+ member Discord server from scratch. Community strategy, bots, and retention tips.",
    content: "Full article content here...",
    publishedAt: NOW - BigInt(14 * 24 * 3600) * BigInt(1_000_000_000),
    isDraft: false,
  },
];

const sampleMessages: ChatMessagePublic[] = [
  {
    id: BigInt(1),
    content: "Welcome to the Free Members chat! Feel free to introduce yourself 👋",
    sender: { toString: () => "admin-principal-1", toText: () => "admin-principal-1", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
    senderName: "Creator",
    timestamp: NOW - BigInt(3600) * BigInt(1_000_000_000),
    roomTier: "Free" as unknown as RoomTier,
    isPinned: true,
    reactions: [{ emoji: "👋", count: BigInt(12), reactedBy: [] }],
  },
  {
    id: BigInt(2),
    content: "Just dropped a new Three.js tutorial — check the projects page!",
    sender: { toString: () => "admin-principal-1", toText: () => "admin-principal-1", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
    senderName: "Creator",
    timestamp: NOW - BigInt(1800) * BigInt(1_000_000_000),
    roomTier: "Free" as unknown as RoomTier,
    isPinned: false,
    reactions: [{ emoji: "🔥", count: BigInt(8), reactedBy: [] }, { emoji: "💜", count: BigInt(5), reactedBy: [] }],
  },
  {
    id: BigInt(3),
    content: "This community is amazing! Loving the vibe here 🚀",
    sender: { toString: () => "user-principal-2", toText: () => "user-principal-2", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
    senderName: "Alex_Dev",
    timestamp: NOW - BigInt(900) * BigInt(1_000_000_000),
    roomTier: "Free" as unknown as RoomTier,
    isPinned: false,
    reactions: [],
  },
];

const sampleProfile: UserProfilePublic = {
  principal: { toString: () => "mock-user-principal", toText: () => "mock-user-principal", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
  displayName: "Alex Developer",
  bio: "Full-stack developer passionate about futuristic UI/UX and creative coding.",
  membershipTier: premiumTier,
  createdAt: NOW - BigInt(30 * 24 * 3600) * BigInt(1_000_000_000),
  lastSeen: NOW,
};

const sampleUsers: UserProfilePublic[] = [
  sampleProfile,
  {
    principal: { toString: () => "user-2", toText: () => "user-2", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
    displayName: "Sarah_Creative",
    bio: "UI/UX designer and motion specialist.",
    membershipTier: eliteTier,
    createdAt: NOW - BigInt(60 * 24 * 3600) * BigInt(1_000_000_000),
    lastSeen: NOW,
  },
  {
    principal: { toString: () => "user-3", toText: () => "user-3", toUint8Array: () => new Uint8Array(), compareTo: () => "eq", isAnonymous: () => false, } as any,
    displayName: "Marcus_XR",
    bio: "WebXR developer exploring the metaverse.",
    membershipTier: freeTier,
    createdAt: NOW - BigInt(10 * 24 * 3600) * BigInt(1_000_000_000),
    lastSeen: NOW,
  },
];

export const mockBackend: backendInterface = {
  addReaction: async () => undefined,
  assignCallerUserRole: async () => undefined,
  checkTierAccess: async () => true,
  createPost: async (args) => ({ id: BigInt(99), ...args, publishedAt: NOW } as BlogPost),
  createProject: async (args) => ({ id: BigInt(99), ...args, createdAt: NOW } as Project),
  deleteChatMessage: async () => undefined,
  deletePost: async () => undefined,
  deleteProject: async () => undefined,
  getCallerUserProfile: async () => sampleProfile,
  getCallerUserRole: async () => "user" as unknown as UserRole,
  getFeaturedProjects: async () => sampleProjects.filter(p => p.isFeatured),
  getMessages: async () => sampleMessages,
  getMyMembershipTier: async () => premiumTier,
  getPost: async (id) => samplePosts.find(p => p.id === id) ?? null,
  getProject: async (id) => sampleProjects.find(p => p.id === id) ?? null,
  getUserProfile: async () => sampleProfile,
  isAdminCaller: async () => false,
  isCallerAdmin: async () => false,
  listAllUsers: async () => sampleUsers,
  listContactSubmissions: async () => [],
  listProjects: async () => sampleProjects,
  listPublishedPosts: async () => samplePosts,
  muteUser: async () => undefined,
  pinMessage: async () => undefined,
  removeReaction: async () => undefined,
  saveCallerUserProfile: async () => undefined,
  sendMessage: async (args) => ({
    id: BigInt(99),
    content: args.content,
    sender: sampleProfile.principal,
    senderName: sampleProfile.displayName,
    timestamp: BigInt(Date.now()) * BigInt(1_000_000),
    roomTier: args.roomTier,
    isPinned: false,
    reactions: [],
  } as ChatMessagePublic),
  setMembershipTier: async () => undefined,
  submitContact: async (args) => ({
    id: BigInt(1),
    name: args.name,
    email: args.email,
    message: args.message,
    timestamp: NOW,
  } as ContactSubmission),
  unmuteUser: async () => undefined,
  updatePost: async (args) => samplePosts.find(p => p.id === args.id) ?? null,
  updateProject: async (args) => sampleProjects.find(p => p.id === args.id) ?? null,
  _immutableObjectStorageBlobsAreLive: async () => [],
  _immutableObjectStorageBlobsToDelete: async () => [],
  _immutableObjectStorageConfirmBlobDeletion: async () => undefined,
  _immutableObjectStorageCreateCertificate: async () => ({ method: '', blob_hash: '' }),
  _immutableObjectStorageRefillCashier: async (_: unknown) => ({ success: undefined, topped_up_amount: undefined }),
  _immutableObjectStorageUpdateGatewayPrincipals: async () => undefined,
  _initializeAccessControl: async () => undefined,
  getOwnerPrincipal: async () => Principal.fromText("aaaaa-aa"),
  setOwnerPrincipal: async (_p: Principal) => { return undefined; },
  claimOwnership: async () => undefined,
  upgradeMyMembership: async () => undefined,
  getMembershipFees: async () => ({ free: 0n, premium: 999n, elite: 2999n }),
  isCallerOwner: async () => false,
  setMembershipFees: async (_freeFee: bigint, _premiumFee: bigint, _eliteFee: bigint) => undefined,
};
