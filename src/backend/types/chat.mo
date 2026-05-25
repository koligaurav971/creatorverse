import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type MessageId = Nat;
  public type RoomTier = CommonTypes.MembershipTier;

  public type Reaction = {
    emoji : Text;
    count : Nat;
    reactedBy : [Principal];
  };

  public type ChatMessage = {
    id : MessageId;
    roomTier : RoomTier;
    sender : Principal;
    senderName : Text;
    senderAvatarBlob : ?Storage.ExternalBlob;
    content : Text;
    imageBlob : ?Storage.ExternalBlob;
    var reactions : [Reaction];
    timestamp : CommonTypes.Timestamp;
    var isPinned : Bool;
  };

  // Shared (immutable) version for API boundaries
  public type ChatMessagePublic = {
    id : MessageId;
    roomTier : RoomTier;
    sender : Principal;
    senderName : Text;
    senderAvatarBlob : ?Storage.ExternalBlob;
    content : Text;
    imageBlob : ?Storage.ExternalBlob;
    reactions : [Reaction];
    timestamp : CommonTypes.Timestamp;
    isPinned : Bool;
  };

  public type SendMessageArgs = {
    roomTier : RoomTier;
    content : Text;
    imageBlob : ?Storage.ExternalBlob;
  };

  public type GetMessagesArgs = {
    roomTier : RoomTier;
    pageSize : Nat;
    beforeId : ?MessageId;
  };
};
