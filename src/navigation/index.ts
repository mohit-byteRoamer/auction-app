// ─── A2Z Motors – Navigation Barrel Export ───────────────────────────────

export { default as RootNavigator }     from './RootNavigator';
export { default as AuthNavigator }     from './AuthNavigator';
export { default as MainTabNavigator }  from './MainTabNavigator';
export { CustomTabBar }                 from './CustomTabBar';

export {
  useAuthNavigation,
  useHomeNavigation,
  useSearchNavigation,
  useMessagesNavigation,
  useFavoriteNavigation,
  useDealerNavigation,
  useRootNavigation,
} from './hooks';

export type {
  RootStackParamList,
  AuthStackParamList,
  MainTabParamList,
  HomeStackParamList,
  SearchStackParamList,
  MessagesStackParamList,
  FavoriteStackParamList,
  DealerStackParamList,
} from './types';

// ─────────────────────────────────────────────────────────────────────────
// INSTALL COMMANDS
// ─────────────────────────────────────────────────────────────────────────
//
// npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
// npm install react-native-screens react-native-safe-area-context
//
// iOS:
// cd ios && pod install
//
// In your index.js / App.tsx:
// import { RootNavigator } from './src/navigation';
// export default RootNavigator;
//
// In MainActivity.java (Android) add:
// import android.os.Bundle;
// @Override protected void onCreate(Bundle savedInstanceState) {
//   super.onCreate(null); // ← pass null, not savedInstanceState
// }