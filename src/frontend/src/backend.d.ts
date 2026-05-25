import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export class ExternalBlob {
    getBytes(): Promise<Uint8Array<ArrayBuffer>>;
    getDirectURL(): string;
    static fromURL(url: string): ExternalBlob;
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob;
    withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob;
}
export interface ChatMessagePublic {
    id: MessageId;
    content: string;
    imageBlob?: ExternalBlob;
    sender: Principal;
    senderAvatarBlob?: ExternalBlob;
    timestamp: Timestamp;
    senderName: string;
    roomTier: RoomTier;
    isPinned: boolean;
    reactions: Array<Reaction>;
}
export interface BlogPost {
    id: PostId;
    title: string;
    coverImageBlob?: ExternalBlob;
    content: string;
    publishedAt: Timestamp;
    isDraft: boolean;
    excerpt: string;
}
export type Timestamp = bigint;
export interface SaveProfileArgs {
    bio: string;
    displayName: string;
    avatarBlob?: ExternalBlob;
}
export type PostId = bigint;
export interface SubmitContactArgs {
    name: string;
    email: string;
    message: string;
}
export interface SendMessageArgs {
    content: string;
    imageBlob?: ExternalBlob;
    roomTier: RoomTier;
}
export interface GetMessagesArgs {
    beforeId?: MessageId;
    pageSize: bigint;
    roomTier: RoomTier;
}
export interface UserProfilePublic {
    bio: string;
    principal: UserId;
    displayName: string;
    avatarBlob?: ExternalBlob;
    createdAt: Timestamp;
    membershipTier: MembershipTier;
    lastSeen: Timestamp;
}
export type UserId = Principal;
export interface UpdatePostArgs {
    id: PostId;
    title: string;
    coverImageBlob?: ExternalBlob;
    content: string;
    isDraft: boolean;
    excerpt: string;
}
export interface CreatePostArgs {
    title: string;
    coverImageBlob?: ExternalBlob;
    content: string;
    isDraft: boolean;
    excerpt: string;
}
export interface ContactSubmission {
    id: ContactId;
    name: string;
    email: string;
    message: string;
    timestamp: Timestamp;
}
export type MessageId = bigint;
export type ProjectId = bigint;
export type ContactId = bigint;
export interface Project {
    id: ProjectId;
    title: string;
    downloadBlob?: ExternalBlob;
    createdAt: Timestamp;
    tags: Array<string>;
    tier: MembershipTier;
    description: string;
    previewImageBlob?: ExternalBlob;
    isFeatured: boolean;
}
export interface UpdateProjectArgs {
    id: ProjectId;
    title: string;
    downloadBlob?: ExternalBlob;
    tags: Array<string>;
    tier: MembershipTier;
    description: string;
    previewImageBlob?: ExternalBlob;
    isFeatured: boolean;
}
export interface CreateProjectArgs {
    title: string;
    downloadBlob?: ExternalBlob;
    tags: Array<string>;
    tier: MembershipTier;
    description: string;
    previewImageBlob?: ExternalBlob;
    isFeatured: boolean;
}
export interface Reaction {
    count: bigint;
    emoji: string;
    reactedBy: Array<Principal>;
}
export enum RoomTier {
    Elite = "Elite",
    Premium = "Premium",
    Free = "Free"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addReaction(messageId: MessageId, emoji: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    checkTierAccess(required: MembershipTier): Promise<boolean>;
    claimOwnership(): Promise<void>;
    createPost(args: CreatePostArgs): Promise<BlogPost>;
    createProject(args: CreateProjectArgs): Promise<Project>;
    deleteChatMessage(messageId: MessageId): Promise<void>;
    deletePost(id: PostId): Promise<void>;
    deleteProject(id: ProjectId): Promise<void>;
    getCallerUserProfile(): Promise<UserProfilePublic | null>;
    getCallerUserRole(): Promise<UserRole>;
    getFeaturedProjects(): Promise<Array<Project>>;
    getMembershipFees(): Promise<{
        premium: bigint;
        free: bigint;
        elite: bigint;
    }>;
    getMessages(args: GetMessagesArgs): Promise<Array<ChatMessagePublic>>;
    getMyMembershipTier(): Promise<MembershipTier>;
    getOwnerPrincipal(): Promise<Principal>;
    getPost(id: PostId): Promise<BlogPost | null>;
    getProject(id: ProjectId): Promise<Project | null>;
    getUserProfile(userId: Principal): Promise<UserProfilePublic | null>;
    isAdminCaller(): Promise<boolean>;
    isCallerAdmin(): Promise<boolean>;
    isCallerOwner(): Promise<boolean>;
    listAllUsers(): Promise<Array<UserProfilePublic>>;
    listContactSubmissions(): Promise<Array<ContactSubmission>>;
    listProjects(): Promise<Array<Project>>;
    listPublishedPosts(): Promise<Array<BlogPost>>;
    muteUser(userId: Principal): Promise<void>;
    pinMessage(messageId: MessageId, pin: boolean): Promise<void>;
    removeReaction(messageId: MessageId, emoji: string): Promise<void>;
    saveCallerUserProfile(args: SaveProfileArgs): Promise<void>;
    sendMessage(args: SendMessageArgs): Promise<ChatMessagePublic>;
    setMembershipFees(freeFee: bigint, premiumFee: bigint, eliteFee: bigint): Promise<void>;
    setMembershipTier(userId: Principal, tier: MembershipTier): Promise<void>;
    setOwnerPrincipal(newOwner: Principal): Promise<void>;
    submitContact(args: SubmitContactArgs): Promise<ContactSubmission>;
    unmuteUser(userId: Principal): Promise<void>;
    updatePost(args: UpdatePostArgs): Promise<BlogPost | null>;
    updateProject(args: UpdateProjectArgs): Promise<Project | null>;
    upgradeMyMembership(newTier: MembershipTier): Promise<void>;
}
