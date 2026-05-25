import Set "mo:core/Set";
import AccessControl "mo:caffeineai-authorization/access-control";import Principal "mo:core/Principal";


module {
  public func isAdmin(
    accessControlState : AccessControl.AccessControlState,
    caller : Principal,
  ) : Bool {
    AccessControl.isAdmin(accessControlState, caller);
  };

  public func isOwner(
    ownerState : { var ownerPrincipal : Principal },
    caller : Principal,
  ) : Bool {
    caller == ownerState.ownerPrincipal;
  };

  public func muteUser(
    mutedUsers : Set.Set<Principal>,
    userId : Principal,
  ) : () {
    mutedUsers.add(userId);
  };

  public func unmuteUser(
    mutedUsers : Set.Set<Principal>,
    userId : Principal,
  ) : () {
    mutedUsers.remove(userId);
  };

  public func isMuted(
    mutedUsers : Set.Set<Principal>,
    userId : Principal,
  ) : Bool {
    mutedUsers.contains(userId);
  };
};
