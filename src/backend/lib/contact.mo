import List "mo:core/List";
import Time "mo:core/Time";
import ContactTypes "../types/contact";

module {
  public func submitContact(
    submissions : List.List<ContactTypes.ContactSubmission>,
    state : { var nextContactId : Nat },
    args : ContactTypes.SubmitContactArgs,
  ) : ContactTypes.ContactSubmission {
    let id = state.nextContactId;
    state.nextContactId += 1;
    let submission : ContactTypes.ContactSubmission = {
      id;
      name = args.name;
      email = args.email;
      message = args.message;
      timestamp = Time.now();
    };
    submissions.add(submission);
    submission;
  };

  public func listSubmissions(
    submissions : List.List<ContactTypes.ContactSubmission>,
  ) : [ContactTypes.ContactSubmission] {
    submissions.toArray();
  };
};
