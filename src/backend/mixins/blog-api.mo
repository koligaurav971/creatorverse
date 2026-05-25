import Debug "mo:core/Debug";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import BlogTypes "../types/blog";
import BlogLib "../lib/blog";

mixin (
  accessControlState : AccessControl.AccessControlState,
  blogPosts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
  blogState : { var nextPostId : Nat },
) {
  public query func listPublishedPosts() : async [BlogTypes.BlogPost] {
    BlogLib.listPublishedPosts(blogPosts);
  };

  public query func getPost(id : BlogTypes.PostId) : async ?BlogTypes.BlogPost {
    BlogLib.getPost(blogPosts, id);
  };

  public shared ({ caller }) func createPost(args : BlogTypes.CreatePostArgs) : async BlogTypes.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create posts");
    };
    BlogLib.createPost(blogPosts, blogState, args);
  };

  public shared ({ caller }) func updatePost(args : BlogTypes.UpdatePostArgs) : async ?BlogTypes.BlogPost {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update posts");
    };
    BlogLib.updatePost(blogPosts, args);
  };

  public shared ({ caller }) func deletePost(id : BlogTypes.PostId) : async () {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete posts");
    };
    BlogLib.deletePost(blogPosts, id);
  };
};
