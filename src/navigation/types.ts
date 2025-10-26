// Navigation Types

import { Design } from '../types';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Main: undefined;
  Editor: { designId?: string; templateId?: string };
  DesignPreview: { design: Design };
  Settings: undefined;
  PurchasePro: undefined;
};

export type MainTabParamList = {
  Library: undefined;
  Templates: undefined;
  Export: undefined;
};
