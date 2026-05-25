import { Layout } from "@/components/Layout";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { useAuth } from "@/hooks/useAuth";
import { useCallerProfile, useMembershipTier } from "@/hooks/useBackend";
import { useUserStore } from "@/store/userStore";
import {
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Suspense, lazy, useEffect } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ChatPage = lazy(() => import("@/pages/ChatPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const BlogPostPage = lazy(() => import("@/pages/BlogPostPage"));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));

const PageFallback = () => (
  <div className="flex min-h-[50vh] items-center justify-center">
    <LoadingSpinner />
  </div>
);

// Route definitions
const rootRoute = createRootRoute({ component: Layout });

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <HomePage />
    </Suspense>
  ),
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <ProjectsPage />
    </Suspense>
  ),
});

const chatRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/chat",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <ChatPage />
    </Suspense>
  ),
});

const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <DashboardPage />
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <AdminPage />
    </Suspense>
  ),
});

const blogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <BlogPage />
    </Suspense>
  ),
});

const blogPostRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/blog/$id",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <BlogPostPage />
    </Suspense>
  ),
});

const projectDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/project/$id",
  component: () => (
    <Suspense fallback={<PageFallback />}>
      <ProjectDetailPage />
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  projectsRoute,
  chatRoute,
  dashboardRoute,
  adminRoute,
  blogRoute,
  blogPostRoute,
  projectDetailRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function ProfileLoader() {
  const { isAuthenticated } = useAuth();
  const { data: profile } = useCallerProfile();
  const { data: tier } = useMembershipTier();
  const { setProfile, setMembershipTier, setProfileLoaded } = useUserStore();

  useEffect(() => {
    if (!isAuthenticated) return;
    if (profile) {
      setProfile(profile.displayName, null);
      setProfileLoaded(true);
    }
    if (tier) {
      setMembershipTier(tier);
    }
  }, [
    isAuthenticated,
    profile,
    tier,
    setProfile,
    setMembershipTier,
    setProfileLoaded,
  ]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <ProfileLoader />
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
