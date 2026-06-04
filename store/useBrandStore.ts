import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'fashion_finder_brands';
const ONBOARDING_KEY = 'fashion_finder_onboarded';

interface BrandStoreState {
  selectedBrandIds: string[];
  hasCompletedOnboarding: boolean;
  isHydrated: boolean;

  // Actions
  addBrand: (id: string) => void;
  removeBrand: (id: string) => void;
  toggleBrand: (id: string) => void;
  isBrandSelected: (id: string) => boolean;
  setOnboardingComplete: () => void;
  hydrate: () => Promise<void>;
  reset: () => void;
}

export const useBrandStore = create<BrandStoreState>((set, get) => ({
  selectedBrandIds: [],
  hasCompletedOnboarding: false,
  isHydrated: false,

  addBrand: (id) => {
    const next = [...new Set([...get().selectedBrandIds, id])];
    set({ selectedBrandIds: next });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },

  removeBrand: (id) => {
    const next = get().selectedBrandIds.filter((b) => b !== id);
    set({ selectedBrandIds: next });
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  },

  toggleBrand: (id) => {
    if (get().isBrandSelected(id)) {
      get().removeBrand(id);
    } else {
      get().addBrand(id);
    }
  },

  isBrandSelected: (id) => get().selectedBrandIds.includes(id),

  setOnboardingComplete: () => {
    set({ hasCompletedOnboarding: true });
    AsyncStorage.setItem(ONBOARDING_KEY, 'true');
  },

  hydrate: async () => {
    try {
      const [brandsJson, onboarded] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY),
        AsyncStorage.getItem(ONBOARDING_KEY),
      ]);
      set({
        selectedBrandIds: brandsJson ? JSON.parse(brandsJson) : [],
        hasCompletedOnboarding: onboarded === 'true',
        isHydrated: true,
      });
    } catch {
      set({ isHydrated: true });
    }
  },

  reset: () => {
    set({ selectedBrandIds: [], hasCompletedOnboarding: false });
    AsyncStorage.removeItem(STORAGE_KEY);
    AsyncStorage.removeItem(ONBOARDING_KEY);
  },
}));
