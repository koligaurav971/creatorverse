import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import CommonTypes "../types/common";
import ChatTypes "../types/chat";

module {
  public func toPublic(msg : ChatTypes.ChatMessage) : ChatTypes.ChatMessagePublic {
    {
      id = msg.id;
      roomTier = msg.roomTier;
      sender = msg.sender;
      senderName = msg.senderName;
      senderAvatarBlob = msg.senderAvatarBlob;
      content = msg.content;
      imageBlob = msg.imageBlob;
      reactions = msg.reactions;
      timestamp = msg.timestamp;
      isPinned = msg.isPinned;
    };
  };

  func tierCovers(roomTier : CommonTypes.MembershipTier, callerTier : CommonTypes.MembershipTier) : Bool {
    switch (roomTier) {
      case (#Free) true;
      case (#Premium) {
        switch (callerTier) {
          case (#Premium) true;
          case (#Elite) true;
          case (_) false;
        };
      };
      case (#Elite) {
        switch (callerTier) {
          case (#Elite) true;
          case (_) false;
        };
      };
    };
  };

  public func sendMessage(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    state : { var nextMessageId : Nat },
    caller : Principal,
    callerName : Text,
    callerProfile : ?CommonTypes.UserProfile,
    args : ChatTypes.SendMessageArgs,
    callerTier : CommonTypes.MembershipTier,
  ) : ChatTypes.ChatMessagePublic {
    if (not tierCovers(args.roomTier, callerTier)) {
      Runtime.trap("Access denied: insufficient membership tier");
    };
    let id = state.nextMessageId;
    state.nextMessageId += 1;
    let avatarBlob = switch (callerProfile) {
      case (?p) p.avatarBlob;
      case null null;
    };
    let msg : ChatTypes.ChatMessage = {
      id;
      roomTier = args.roomTier;
      sender = caller;
      senderName = callerName;
      senderAvatarBlob = avatarBlob;
      content = args.content;
      imageBlob = args.imageBlob;
      var reactions = [];
      timestamp = Time.now();
      var isPinned = false;
    };
    messages.add(id, msg);
    toPublic(msg);
  };

  public func getMessages(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    args : ChatTypes.GetMessagesArgs,
    callerTier : CommonTypes.MembershipTier,
  ) : [ChatTypes.ChatMessagePublic] {
    if (not tierCovers(args.roomTier, callerTier)) {
      Runtime.trap("Access denied: insufficient membership tier");
    };
    let roomMsgs = messages.values().filter(func(m) {
      m.roomTier == args.roomTier and
      (switch (args.beforeId) {
        case null true;
        case (?bid) m.id < bid;
      })
    }).toArray();
    let sorted = roomMsgs.sort(func(a, b) {
      if (a.id > b.id) #less
      else if (a.id < b.id) #greater
      else #equal
    });
    let page = sorted.sliceToArray(0, args.pageSize);
    page.map<ChatTypes.ChatMessage, ChatTypes.ChatMessagePublic>(toPublic);
  };

  public func addReaction(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    caller : Principal,
    messageId : ChatTypes.MessageId,
    emoji : Text,
  ) : () {
    switch (messages.get(messageId)) {
      case null {};
      case (?msg) {
        let existingIdx = msg.reactions.findIndex(func(r) { r.emoji == emoji });
        switch (existingIdx) {
          case null {
            let newReaction : ChatTypes.Reaction = {
              emoji;
              count = 1;
              reactedBy = [caller];
            };
            msg.reactions := msg.reactions.concat([newReaction]);
          };
          case (?idx) {
            let reaction = msg.reactions[idx];
            if (not reaction.reactedBy.any(func(p) { Principal.equal(p, caller) })) {
              let updated : ChatTypes.Reaction = {
                emoji;
                count = reaction.count + 1;
                reactedBy = reaction.reactedBy.concat([caller]);
              };
              msg.reactions := msg.reactions.mapEntries<ChatTypes.Reaction, ChatTypes.Reaction>(func(r, i) {
                if (i == idx) updated else r
              });
            };
          };
        };
      };
    };
  };

  public func removeReaction(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    caller : Principal,
    messageId : ChatTypes.MessageId,
    emoji : Text,
  ) : () {
    switch (messages.get(messageId)) {
      case null {};
      case (?msg) {
        let existingIdx = msg.reactions.findIndex(func(r) { r.emoji == emoji });
        switch (existingIdx) {
          case null {};
          case (?idx) {
            let reaction = msg.reactions[idx];
            let newReactedBy = reaction.reactedBy.filter(func(p) { not Principal.equal(p, caller) });
            if (newReactedBy.size() == 0) {
              msg.reactions := msg.reactions.filterMap<ChatTypes.Reaction, ChatTypes.Reaction>(func(r) {
                if (r.emoji == emoji) null else ?r
              });
            } else {
              let updated : ChatTypes.Reaction = {
                emoji;
                count = newReactedBy.size();
                reactedBy = newReactedBy;
              };
              msg.reactions := msg.reactions.mapEntries<ChatTypes.Reaction, ChatTypes.Reaction>(func(r, i) {
                if (i == idx) updated else r
              });
            };
          };
        };
      };
    };
  };

  public func pinMessage(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    messageId : ChatTypes.MessageId,
    pin : Bool,
  ) : () {
    switch (messages.get(messageId)) {
      case null {};
      case (?msg) {
        msg.isPinned := pin;
      };
    };
  };

  public func deleteMessage(
    messages : Map.Map<ChatTypes.MessageId, ChatTypes.ChatMessage>,
    messageId : ChatTypes.MessageId,
  ) : () {
    messages.remove(messageId);
  };
};
