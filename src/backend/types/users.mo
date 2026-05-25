import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type UserId = CommonTypes.UserId;
  public type MembershipTier = CommonTypes.MembershipTier;
  public type UserProfile = CommonTypes.UserProfile;
  public type UserProfilePublic = CommonTypes.UserProfilePublic;

  public type SaveProfileArgs = {
    displayName : Text;
    bio : Text;
    avatarBlob : ?Storage.ExternalBlob;
  };
};
