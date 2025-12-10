import {
  createRouter,
  createRootRouteWithContext,
  createRoute,
  redirect,
} from "@tanstack/react-router";
import { QueryClient } from "@tanstack/react-query";

import Layout from "src/components/layout/Layout";
import LoginPage from "src/pages/auth/LoginPage"; // Non-lazy import
import { Pages } from "src/routes/Pages"; // Import lazy pages
import PathConsts from "src/routes/PathConstants"; // Import path strings



// router context
export interface MyRouterContext {
  auth: {
    initialized: boolean;
    isAuthenticated: boolean;
    user: {
      username?: string;
      name?: string;
      email?: string;
    };
    login: () => void;
    logout: () => void;
  };
  queryClient: QueryClient;
}


const rootRoute = createRootRouteWithContext<MyRouterContext>()();

// layout route wrapper
const mainLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: "layout",
  component: Layout,
});

// public routes
const indexRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: PathConsts.ROOT, // "/"
  component: Pages.LandingPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: PathConsts.LOGIN, // "/login"
  component: LoginPage,
  beforeLoad: ({ context }) => {
    if (context.auth?.isAuthenticated) {
      throw redirect({ to: PathConsts.MY_GAMES });
    }
  },
});

const marketplaceRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: PathConsts.MARKETPLACE, // "/games"
  component: Pages.MarketplacePage,
});

export const marketplaceDetailRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: PathConsts.MARKETPLACE_DETAIL, // "/games/:gameId"
  component: Pages.MarketplaceDetailPage,
});

const logoutRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  path: PathConsts.LOGOUT, // "/logout"
  component: Pages.LogoutPage,
});

// protected route wrapper
const protectedRoute = createRoute({
  getParentRoute: () => mainLayoutRoute,
  id: "protected",
  beforeLoad: ({ context, location }) => {
    if (!context.auth?.isAuthenticated) {
      throw redirect({
        to: PathConsts.LOGIN,
        search: { redirect: location.href },
      });
    }
  },
});

// protected routes
const myGamesRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: PathConsts.MY_GAMES, // "/games/my"
  component: Pages.MyGamesPage,
});

const newGameRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: PathConsts.NEW_GAME, // "/games/new"
  component: Pages.NewGamePage,
});

export const editGameRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: PathConsts.EDIT_GAME, // "/games/my/:gameId/edit"
  component: Pages.EditGamePage,
});

export const myGamesDetailRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: PathConsts.MY_GAMES_DETAIL, // "/games/my/:gameId"
  component: Pages.MyGamesDetailPage,
});

// route Tree
const routeTree = rootRoute.addChildren([
  loginRoute,
  mainLayoutRoute.addChildren([
    // public
    indexRoute,

    marketplaceRoute,
    marketplaceDetailRoute,

    logoutRoute,
    // protected
    protectedRoute.addChildren([
      myGamesRoute,
      newGameRoute,
      editGameRoute,
      myGamesDetailRoute,
    ]),
  ]),
]);

// export
export const router = createRouter({
  routeTree,
  context: {
    auth: undefined!, // This will be set in App.tsx
    queryClient: undefined!,
  },
});


// typesafety for useRouterContext
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}