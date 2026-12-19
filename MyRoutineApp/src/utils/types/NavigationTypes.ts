import { CompositeScreenProps, NavigatorScreenParams } from "@react-navigation/native";
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type TabsParamList = {
  Inicio: undefined;
  Movimientos: undefined;
  Ajustes: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: NavigatorScreenParams<TabsParamList>;
  MovementForm: undefined;
};

export type MainTabsScreenProps = CompositeScreenProps<
  BottomTabScreenProps<TabsParamList, keyof TabsParamList>,
  NativeStackScreenProps<RootStackParamList>
>;