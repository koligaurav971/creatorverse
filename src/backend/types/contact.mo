import CommonTypes "common";

module {
  public type ContactId = Nat;

  public type ContactSubmission = {
    id : ContactId;
    name : Text;
    email : Text;
    message : Text;
    timestamp : CommonTypes.Timestamp;
  };

  public type SubmitContactArgs = {
    name : Text;
    email : Text;
    message : Text;
  };
};
