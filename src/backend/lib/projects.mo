import Map "mo:core/Map";
import Time "mo:core/Time";
import CommonTypes "../types/common";
import ProjectTypes "../types/projects";

module {
  public func listProjects(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    callerTier : CommonTypes.MembershipTier,
  ) : [ProjectTypes.Project] {
    projects.values().filter(func(p) {
      switch (p.tier) {
        case (#Free) true;
        case (#Premium) {
          switch (callerTier) {
            case (#Premium) true;
            case (#Elite) true;
            case (_) false;
          };
        };
        case (#Elite) {
          switch (callerTier) {
            case (#Elite) true;
            case (_) false;
          };
        };
      };
    }).toArray();
  };

  public func getFeaturedProjects(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    callerTier : CommonTypes.MembershipTier,
  ) : [ProjectTypes.Project] {
    let visible = listProjects(projects, callerTier);
    visible.filter(func(p) { p.isFeatured });
  };

  public func getProject(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    id : ProjectTypes.ProjectId,
  ) : ?ProjectTypes.Project {
    projects.get(id);
  };

  public func createProject(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    state : { var nextProjectId : Nat },
    args : ProjectTypes.CreateProjectArgs,
  ) : ProjectTypes.Project {
    let id = state.nextProjectId;
    state.nextProjectId += 1;
    let project : ProjectTypes.Project = {
      id;
      title = args.title;
      description = args.description;
      previewImageBlob = args.previewImageBlob;
      tier = args.tier;
      tags = args.tags;
      downloadBlob = args.downloadBlob;
      isFeatured = args.isFeatured;
      createdAt = Time.now();
    };
    projects.add(id, project);
    project;
  };

  public func updateProject(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    args : ProjectTypes.UpdateProjectArgs,
  ) : ?ProjectTypes.Project {
    switch (projects.get(args.id)) {
      case null null;
      case (?existing) {
        let updated : ProjectTypes.Project = {
          existing with
          title = args.title;
          description = args.description;
          previewImageBlob = args.previewImageBlob;
          tier = args.tier;
          tags = args.tags;
          downloadBlob = args.downloadBlob;
          isFeatured = args.isFeatured;
        };
        projects.add(args.id, updated);
        ?updated;
      };
    };
  };

  public func deleteProject(
    projects : Map.Map<ProjectTypes.ProjectId, ProjectTypes.Project>,
    id : ProjectTypes.ProjectId,
  ) : () {
    projects.remove(id);
  };
};
