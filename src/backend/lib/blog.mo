import Map "mo:core/Map";
import Time "mo:core/Time";
import BlogTypes "../types/blog";

module {
  public func listPublishedPosts(
    posts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
  ) : [BlogTypes.BlogPost] {
    posts.values().filter(func(p) { not p.isDraft }).toArray();
  };

  public func getPost(
    posts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
    id : BlogTypes.PostId,
  ) : ?BlogTypes.BlogPost {
    posts.get(id);
  };

  public func createPost(
    posts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
    state : { var nextPostId : Nat },
    args : BlogTypes.CreatePostArgs,
  ) : BlogTypes.BlogPost {
    let id = state.nextPostId;
    state.nextPostId += 1;
    let post : BlogTypes.BlogPost = {
      id;
      title = args.title;
      excerpt = args.excerpt;
      content = args.content;
      coverImageBlob = args.coverImageBlob;
      publishedAt = Time.now();
      isDraft = args.isDraft;
    };
    posts.add(id, post);
    post;
  };

  public func updatePost(
    posts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
    args : BlogTypes.UpdatePostArgs,
  ) : ?BlogTypes.BlogPost {
    switch (posts.get(args.id)) {
      case null null;
      case (?existing) {
        let updated : BlogTypes.BlogPost = {
          existing with
          title = args.title;
          excerpt = args.excerpt;
          content = args.content;
          coverImageBlob = args.coverImageBlob;
          isDraft = args.isDraft;
        };
        posts.add(args.id, updated);
        ?updated;
      };
    };
  };

  public func deletePost(
    posts : Map.Map<BlogTypes.PostId, BlogTypes.BlogPost>,
    id : BlogTypes.PostId,
  ) : () {
    posts.remove(id);
  };
};
