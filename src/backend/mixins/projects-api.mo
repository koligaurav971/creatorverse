import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import ProjectTypes "../types/projects";
import ProjectsLib "../lib/projects";
import UsersLib "../lib/users";
import Principal "mo:core/Principal";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, CommonTypes.UserProfile>,
  projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
  projectsState : { var nextProjectId : Nat },
  ownerState : { var ownerPrincipal : Principal },
) {
  public query ({ caller }) func listProjects() : async [ProjectTypes.Project] {
    let tier = UsersLib.getMembershipTier(userProfiles, caller);
    ProjectsLib.listProjects(projects, tier);
  };

  public query ({ caller }) func getFeaturedProjects() : async [ProjectTypes.Project] {
    let tier = UsersLib.getMembershipTier(userProfiles, caller);
    ProjectsLib.getFeaturedProjects(projects, tier);
  };

  public query ({ caller }) func getProject(id : ProjectTypes.ProjectId) : async ?ProjectTypes.Project {
    ProjectsLib.getProject(projects, id);
  };

  /// Returns the current owner principal. Anyone can query this.
  public query func getOwnerPrincipal() : async Principal {
    ownerState.ownerPrincipal;
  };

  /// One-time bootstrap: callable by anyone ONLY when owner is still the placeholder.
  /// Once a real owner is set, only the current owner can reassign it.
  public shared ({ caller }) func claimOwnership() : async () {
    let placeholder = Principal.fromText("aaaaa-aa");
    if (ownerState.ownerPrincipal == placeholder) {
      // Unset — first authenticated caller claims ownership
      if (caller.isAnonymous()) {
        Runtime.trap("Must be authenticated to claim ownership");
      };
      ownerState.ownerPrincipal := caller;
    } else {
      Runtime.trap("Ownership already claimed");
    };
  };

  /// Current owner can transfer ownership to another principal.
  public shared ({ caller }) func setOwnerPrincipal(newOwner : Principal) : async () {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the current owner can reassign ownership");
    };
    ownerState.ownerPrincipal := newOwner;
  };

  public shared ({ caller }) func createProject(args : ProjectTypes.CreateProjectArgs) : async ProjectTypes.Project {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the site owner can upload projects");
    };
    ProjectsLib.createProject(projects, projectsState, args);
  };

  public shared ({ caller }) func updateProject(args : ProjectTypes.UpdateProjectArgs) : async ?ProjectTypes.Project {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the site owner can modify projects");
    };
    ProjectsLib.updateProject(projects, args);
  };

  public shared ({ caller }) func deleteProject(id : ProjectTypes.ProjectId) : async () {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the site owner can modify projects");
    };
    ProjectsLib.deleteProject(projects, id);
  };
};
