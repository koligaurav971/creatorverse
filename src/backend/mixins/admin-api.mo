import AccessControl "mo:caffeineai-authorization/access-control";
import AdminLib "../lib/admin";
import Principal "mo:core/Principal";

mixin (
  accessControlState : AccessControl.AccessControlState,
  ownerState : { var ownerPrincipal : Principal },
) {
  public query ({ caller }) func isAdminCaller() : async Bool {
    AdminLib.isAdmin(accessControlState, caller);
  };

  /// Returns true when the caller is the registered site owner.
  public query ({ caller }) func isCallerOwner() : async Bool {
    AdminLib.isOwner(ownerState, caller);
  };
};
