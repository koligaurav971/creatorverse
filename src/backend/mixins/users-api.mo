import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import UsersLib "../lib/users";
import Principal "mo:core/Principal";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userProfiles : Map.Map<Principal, CommonTypes.UserProfile>,
  ownerState : { var ownerPrincipal : Principal },
  feesState : { var freeFee : Nat; var premiumFee : Nat; var eliteFee : Nat },
) {
  public query ({ caller }) func getCallerUserProfile() : async ?CommonTypes.UserProfilePublic {
    UsersLib.getProfile(userProfiles, caller);
  };

  public shared ({ caller }) func saveCallerUserProfile(args : UserTypes.SaveProfileArgs) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UsersLib.saveProfile(userProfiles, caller, args);
  };

  public query ({ caller }) func getUserProfile(userId : Principal) : async ?CommonTypes.UserProfilePublic {
    UsersLib.getProfile(userProfiles, userId);
  };

  public shared ({ caller }) func setMembershipTier(userId : Principal, tier : CommonTypes.MembershipTier) : async () {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the site owner can change a subscriber's membership tier");
    };
    UsersLib.setMembershipTier(userProfiles, userId, tier);
  };

  /// Owner-only: update the membership fee pricing.
  public shared ({ caller }) func setMembershipFees(freeFee : Nat, premiumFee : Nat, eliteFee : Nat) : async () {
    if (caller != ownerState.ownerPrincipal) {
      Runtime.trap("Unauthorized: Only the site owner can change membership fees");
    };
    feesState.freeFee := freeFee;
    feesState.premiumFee := premiumFee;
    feesState.eliteFee := eliteFee;
  };

  /// Public: read current membership fee settings.
  public query func getMembershipFees() : async { free : Nat; premium : Nat; elite : Nat } {
    { free = feesState.freeFee; premium = feesState.premiumFee; elite = feesState.eliteFee };
  };

  /// Self-service membership upgrade. Users can upgrade Free→Premium, Premium→Elite, or Free→Elite.
  /// Downgrades are not allowed. No payment required (demo/free upgrade).
  public shared ({ caller }) func upgradeMyMembership(newTier : CommonTypes.MembershipTier) : async () {
    if (caller.isAnonymous()) {
      Runtime.trap("Must be authenticated to upgrade membership");
    };
    let currentTier = UsersLib.getMembershipTier(userProfiles, caller);
    // Validate upgrade direction (no downgrades)
    let allowed = switch (currentTier, newTier) {
      case (#Free, #Premium) true;
      case (#Free, #Elite) true;
      case (#Premium, #Elite) true;
      case (c, n) { c == n; }; // same tier → treat as no-op allowed
    };
    if (not allowed) {
      Runtime.trap("Cannot downgrade membership tier");
    };
    UsersLib.setMembershipTier(userProfiles, caller, newTier);
  };

  public query ({ caller }) func getMyMembershipTier() : async CommonTypes.MembershipTier {
    UsersLib.getMembershipTier(userProfiles, caller);
  };

  public query ({ caller }) func listAllUsers() : async [CommonTypes.UserProfilePublic] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list all users");
    };
    UsersLib.listUsers(userProfiles);
  };

  public query ({ caller }) func checkTierAccess(required : CommonTypes.MembershipTier) : async Bool {
    UsersLib.hasTier(userProfiles, caller, required);
  };
};
