import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ContactTypes "../types/contact";
import ContactLib "../lib/contact";

mixin (
  accessControlState : AccessControl.AccessControlState,
  contactSubmissions : List.List<ContactTypes.ContactSubmission>,
  contactState : { var nextContactId : Nat },
) {
  public shared func submitContact(args : ContactTypes.SubmitContactArgs) : async ContactTypes.ContactSubmission {
    ContactLib.submitContact(contactSubmissions, contactState, args);
  };

  public query ({ caller }) func listContactSubmissions() : async [ContactTypes.ContactSubmission] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can view contact submissions");
    };
    ContactLib.listSubmissions(contactSubmissions);
  };
};
