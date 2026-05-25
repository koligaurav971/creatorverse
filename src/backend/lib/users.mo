import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import UserTypes "../types/users";
import AccessControl "mo:caffeineai-authorization/access-control";

module {
  public func getProfile(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    userId : Principal,
  ) : ?CommonTypes.UserProfilePublic {
    switch (profiles.get(userId)) {
      case (?p) ?toPublic(p);
      case null null;
    };
  };

  public func saveProfile(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    caller : Principal,
    args : UserTypes.SaveProfileArgs,
  ) : () {
    let profile = ensureProfile(profiles, caller);
    profile.displayName := args.displayName;
    profile.bio := args.bio;
    profile.avatarBlob := args.avatarBlob;
    profile.lastSeen := Time.now();
  };

  public func setMembershipTier(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    userId : Principal,
    tier : CommonTypes.MembershipTier,
  ) : () {
    let profile = ensureProfile(profiles, userId);
    profile.membershipTier := tier;
  };

  public func getMembershipTier(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    userId : Principal,
  ) : CommonTypes.MembershipTier {
    switch (profiles.get(userId)) {
      case (?p) p.membershipTier;
      case null #Free;
    };
  };

  public func hasTier(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    userId : Principal,
    required : CommonTypes.MembershipTier,
  ) : Bool {
    let tier = getMembershipTier(profiles, userId);
    switch (required) {
      case (#Free) true;
      case (#Premium) {
        switch (tier) {
          case (#Premium) true;
          case (#Elite) true;
          case (_) false;
        };
      };
      case (#Elite) {
        switch (tier) {
          case (#Elite) true;
          case (_) false;
        };
      };
    };
  };

  public func listUsers(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
  ) : [CommonTypes.UserProfilePublic] {
    profiles.values().map<CommonTypes.UserProfile, CommonTypes.UserProfilePublic>(toPublic).toArray();
  };

  public func toPublic(profile : CommonTypes.UserProfile) : CommonTypes.UserProfilePublic {
    {
      principal = profile.principal;
      displayName = profile.displayName;
      avatarBlob = profile.avatarBlob;
      bio = profile.bio;
      membershipTier = profile.membershipTier;
      createdAt = profile.createdAt;
      lastSeen = profile.lastSeen;
    };
  };

  public func ensureProfile(
    profiles : Map.Map<Principal, CommonTypes.UserProfile>,
    caller : Principal,
  ) : CommonTypes.UserProfile {
    switch (profiles.get(caller)) {
      case (?p) p;
      case null {
        let now = Time.now();
        let profile : CommonTypes.UserProfile = {
          principal = caller;
          var displayName = "";
          var avatarBlob = null;
          var bio = "";
          var membershipTier = #Free;
          createdAt = now;
          var lastSeen = now;
        };
        profiles.add(caller, profile);
        profile;
      };
    };
  };
};
