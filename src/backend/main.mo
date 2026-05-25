import Map "mo:core/Map";
import List "mo:core/List";
import Set "mo:core/Set";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import CommonTypes "types/common";
import ProjectTypes "types/projects";
import ChatTypes "types/chat";
import BlogTypes "types/blog";
import ContactTypes "types/contact";
import UsersMixin "mixins/users-api";
import ProjectsMixin "mixins/projects-api";
import ChatMixin "mixins/chat-api";
import BlogMixin "mixins/blog-api";
import ContactMixin "mixins/contact-api";
import AdminMixin "mixins/admin-api";
import Principal "mo:core/Principal";

actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include MixinObjectStorage();

  // ownerPrincipal defaults to the canister's own principal so it is not accidentally open.
  // An admin must call claimOwnership() once to lock it to their Internet Identity.
  let ownerState = { var ownerPrincipal = Principal.fromText("aaaaa-aa") };

  // --- User profiles ---
  let userProfiles = Map.empty<Principal, CommonTypes.UserProfile>();
  // Membership fee pricing (stored in stable state record)
  let feesState = { var freeFee : Nat = 0; var premiumFee : Nat = 999; var eliteFee : Nat = 2999 };
  include UsersMixin(accessControlState, userProfiles, ownerState, feesState);

  // --- Projects marketplace ---
  let projects = Map.empty<ProjectTypes.ProjectId, ProjectTypes.Project>();
  let projectsState = { var nextProjectId = 0 };
  include ProjectsMixin(accessControlState, userProfiles, projects, projectsState, ownerState);

  // --- Community chat ---
  let chatMessages = Map.empty<ChatTypes.MessageId, ChatTypes.ChatMessage>();
  let chatState = { var nextMessageId = 0 };
  let mutedUsers = Set.empty<Principal>();
  include ChatMixin(accessControlState, userProfiles, chatMessages, chatState, mutedUsers);

  // --- Blog / News ---
  let blogPosts = Map.empty<BlogTypes.PostId, BlogTypes.BlogPost>();
  let blogState = { var nextPostId = 0 };
  include BlogMixin(accessControlState, blogPosts, blogState);

  // --- Contact form ---
  let contactSubmissions = List.empty<ContactTypes.ContactSubmission>();
  let contactState = { var nextContactId = 0 };
  include ContactMixin(accessControlState, contactSubmissions, contactState);

  // --- Admin ---
  include AdminMixin(accessControlState, ownerState);
};
