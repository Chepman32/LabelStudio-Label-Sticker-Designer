// Zustand Store - Purchase/IAP State

import { create } from 'zustand';
import { PurchaseState } from '../types';

interface PurchaseStoreState extends PurchaseState {
  // Purchase state
  isLoading: boolean;
  error: string | null;

  // Actions
  setProStatus: (isPro: boolean) => void;
  addOwnedPack: (packId: string) => void;
  loadPurchases: (purchases: PurchaseState) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // Helpers
  hasPack: (packId: string) => boolean;
  canUseFeature: (featureId: string) => boolean;
}

const PRO_FEATURES = [
  'unlimited_exports',
  'high_res_export',
  'all_templates',
  'advanced_tools',
  'batch_export',
  'custom_fonts',
];

export const usePurchaseStore = create<PurchaseStoreState>((set, get) => ({
  isPro: false,
  ownedPacks: [],
  purchasedItems: [],
  isLoading: false,
  error: null,

  setProStatus: (isPro) => {
    set({ isPro });
  },

  addOwnedPack: (packId) => {
    set((state) => ({
      ownedPacks: state.ownedPacks.includes(packId)
        ? state.ownedPacks
        : [...state.ownedPacks, packId],
    }));
  },

  loadPurchases: (purchases) => {
    set({
      isPro: purchases.isPro,
      ownedPacks: purchases.ownedPacks,
      purchasedItems: purchases.purchasedItems,
    });
  },

  setLoading: (loading) => {
    set({ isLoading: loading });
  },

  setError: (error) => {
    set({ error });
  },

  hasPack: (packId) => {
    return get().ownedPacks.includes(packId);
  },

  canUseFeature: (featureId) => {
    const { isPro } = get();

    if (isPro) {
      return true;
    }

    if (PRO_FEATURES.includes(featureId)) {
      return false;
    }

    return true;
  },
}));
