import React from 'react';

export const Pages = {
  // LANDING PAGE
  LandingPage: React.lazy(() => import('src/pages/LandingPage')),

  // PUBLIC (UNAUTHENTICATED) PAGES
  MarketplacePage: React.lazy(() => import('src/pages/marketplace/MarketplacePage')),
  MarketplaceDetailPage: React.lazy(() => import('src/pages/marketplace/MarketplaceDetailPage')),

  // NOTE - LoginPage is imported non-lazily in the main router.tsx
  // to ensure it loads immediately for unauthenticated users.
  LogoutPage: React.lazy(() => import('src/pages/auth/LogoutPage')),

  // PROTECTED PAGES

  MyGamesPage: React.lazy(() => import('src/pages/games/MyGamesPage')),
  NewGamePage: React.lazy(() => import('src/pages/games/NewGamePage')),
  EditGamePage: React.lazy(() => import('src/pages/games/EditGamePage')),
  MyGamesDetailPage: React.lazy(() => import('src/pages/games/MyGamesDetailPage')),
};