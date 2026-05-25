import CommonTypes "common";
import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type PostId = Nat;

  public type BlogPost = {
    id : PostId;
    title : Text;
    excerpt : Text;
    content : Text;
    coverImageBlob : ?Storage.ExternalBlob;
    publishedAt : CommonTypes.Timestamp;
    isDraft : Bool;
  };

  public type CreatePostArgs = {
    title : Text;
    excerpt : Text;
    content : Text;
    coverImageBlob : ?Storage.ExternalBlob;
    isDraft : Bool;
  };

  public type UpdatePostArgs = {
    id : PostId;
    title : Text;
    excerpt : Text;
    content : Text;
    coverImageBlob : ?Storage.ExternalBlob;
    isDraft : Bool;
  };
};
