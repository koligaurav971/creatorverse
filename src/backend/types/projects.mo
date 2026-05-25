import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type ProjectId = Nat;
  public type MembershipTier = CommonTypes.MembershipTier;

  public type Project = {
    id : ProjectId;
    title : Text;
    description : Text;
    previewImageBlob : ?Storage.ExternalBlob;
    tier : MembershipTier;
    tags : [Text];
    downloadBlob : ?Storage.ExternalBlob;
    isFeatured : Bool;
    createdAt : CommonTypes.Timestamp;
  };

  public type CreateProjectArgs = {
    title : Text;
    description : Text;
    previewImageBlob : ?Storage.ExternalBlob;
    tier : MembershipTier;
    tags : [Text];
    downloadBlob : ?Storage.ExternalBlob;
    isFeatured : Bool;
  };

  public type UpdateProjectArgs = {
    id : ProjectId;
    title : Text;
    description : Text;
    previewImageBlob : ?Storage.ExternalBlob;
    tier : MembershipTier;
    tags : [Text];
    downloadBlob : ?Storage.ExternalBlob;
    isFeatured : Bool;
  };
};
