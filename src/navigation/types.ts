// ─── A2Z Motors – Navigation Types ───────────────────────────────────────
// Central place for ALL route names + their params.
// TypeScript will catch wrong params at compile time.

// ── Root Stack ────────────────────────────────────────────────────────────
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
};

// ── Auth Stack ────────────────────────────────────────────────────────────
export type AuthStackParamList = {
  Login:          undefined;
  Register:       undefined;
  ForgotPassword: undefined;
};

// ── Main Bottom Tabs ──────────────────────────────────────────────────────
export type MainTabParamList = {
  HomeTab:        undefined;
  SearchTab:      undefined;
  MessagesTab:    undefined;
  FavoriteTab:    undefined;
  DealerPanelTab: undefined;
};

// ── Home Stack (nested inside HomeTab) ───────────────────────────────────
export type HomeStackParamList = {
  Home:          undefined;
  CarDetail:     { carId: string };
  AuctionDetail: { auctionId: string };
  BookInspection:{ carId: string };
  InspectionReport: { reportId: string };
};

// ── Search Stack ──────────────────────────────────────────────────────────
export type SearchStackParamList = {
  Search:  undefined;
  Filters: undefined;
  CarDetail: { carId: string };
};

// ── Messages Stack ────────────────────────────────────────────────────────
export type MessagesStackParamList = {
  MessagesList: undefined;
  Chat:         { chatId: string; dealerName: string };
};

// ── Favorite Stack ────────────────────────────────────────────────────────
export type FavoriteStackParamList = {
  Favorites: undefined;
  CarDetail: { carId: string };
};

// ── Dealer Stack ──────────────────────────────────────────────────────────
export type DealerStackParamList = {
  DealerPanel:   undefined;
  AddCar:        undefined;
  DealerProfile: undefined;
  MyListings:    undefined;
};