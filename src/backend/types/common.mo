import Time "mo:core/Time";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserId = Principal;
  public type Timestamp = Time.Time;
  public type MembershipTier = { #Free; #Premium; #Elite };

  public type UserProfile = {
    principal : UserId;
    var displayName : Text;
    var avatarBlob : ?Storage.ExternalBlob;
    var bio : Text;
    var membershipTier : MembershipTier;
    createdAt : Timestamp;
    var lastSeen : Timestamp;
  };

  // Shared (immutable) version of UserProfile for API boundaries
  public type UserProfilePublic = {
    principal : UserId;
    displayName : Text;
    avatarBlob : ?Storage.ExternalBlob;
    bio : Text;
    membershipTier : MembershipTier;
    createdAt : Timestamp;
    lastSeen : Timestamp;
  };
};
