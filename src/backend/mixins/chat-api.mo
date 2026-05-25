import Map "mo:core/Map";
import Set "mo:core/Set";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ChatTypes "../types/chat";
import ChatLib "../lib/chat";
import AdminLib "../lib/admin";
import UsersLib "../lib/users";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, CommonTypes.UserProfile>,
  chatMessages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
  chatState : { var nextMessageId : Nat },
  mutedUsers : Set.Set<Principal>,
) {
  public shared ({ caller }) func sendMessage(args : ChatTypes.SendMessageArgs) : async ChatTypes.ChatMessagePublic {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to chat");
    };
    if (AdminLib.isMuted(mutedUsers, caller)) {
      Runtime.trap("You are muted");
    };
    let profile = userProfiles.get(caller);
    let callerName = switch (profile) {
      case (?p) p.displayName;
      case null "";
    };
    let callerTier = UsersLib.getMembershipTier(userProfiles, caller);
    ChatLib.sendMessage(chatMessages, chatState, caller, callerName, profile, args, callerTier);
  };

  public query ({ caller }) func getMessages(args : ChatTypes.GetMessagesArgs) : async [ChatTypes.ChatMessagePublic] {
    let callerTier = UsersLib.getMembershipTier(userProfiles, caller);
    ChatLib.getMessages(chatMessages, args, callerTier);
  };

  public shared ({ caller }) func addReaction(messageId : ChatTypes.MessageId, emoji : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ChatLib.addReaction(chatMessages, caller, messageId, emoji);
  };

  public shared ({ caller }) func removeReaction(messageId : ChatTypes.MessageId, emoji : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ChatLib.removeReaction(chatMessages, caller, messageId, emoji);
  };

  public shared ({ caller }) func pinMessage(messageId : ChatTypes.MessageId, pin : Bool) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can pin messages");
    };
    ChatLib.pinMessage(chatMessages, messageId, pin);
  };

  public shared ({ caller }) func deleteChatMessage(messageId : ChatTypes.MessageId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete messages");
    };
    ChatLib.deleteMessage(chatMessages, messageId);
  };

  public shared ({ caller }) func muteUser(userId : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can mute users");
    };
    AdminLib.muteUser(mutedUsers, userId);
  };

  public shared ({ caller }) func unmuteUser(userId : Principal) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can unmute users");
    };
    AdminLib.unmuteUser(mutedUsers, userId);
  };
};
