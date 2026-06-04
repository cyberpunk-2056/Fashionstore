import { create } from 'zustand';
import type { Region } from 'react-native-maps';

export interface StoreLocation {
  id: string;
  brandId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  phone?: string;
  distance?: number; // km
  placeId?: string;
}

interface MapStoreState {
  mapRegion: Region;
  activeMarker: StoreLocation | null;
  activeBrandFilters: string[]; // empty = show all selected brands
  stores: StoreLocation[];
  isLoadingStores: boolean;

  // Actions
  setMapRegion: (region: Region) => void;
  setActiveMarker: (store: StoreLocation | null) => void;
  toggleBrandFilter: (brandId: string) => void;
  clearBrandFilters: () => void;
  setStores: (stores: StoreLocation[]) => void;
  addStores: (stores: StoreLocation[]) => void;
  setLoadingStores: (loading: boolean) => void;
}

const DEFAULT_REGION: Region = {
  latitude: 51.5074,
  longitude: -0.1278,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export const useMapStore = create<MapStoreState>((set, get) => ({
  mapRegion: DEFAULT_REGION,
  activeMarker: null,
  activeBrandFilters: [],
  stores: [],
  isLoadingStores: false,

  setMapRegion: (region) => set({ mapRegion: region }),
  setActiveMarker: (store) => set({ activeMarker: store }),

  toggleBrandFilter: (brandId) => {
    const filters = get().activeBrandFilters;
    const next = filters.includes(brandId)
      ? filters.filter((f) => f !== brandId)
      : [...filters, brandId];
    set({ activeBrandFilters: next });
  },

  clearBrandFilters: () => set({ activeBrandFilters: [] }),
  setStores: (stores) => set({ stores }),
  addStores: (stores) => {
    const existing = get().stores;
    const ids = new Set(existing.map((s) => s.id));
    const deduped = stores.filter((s) => !ids.has(s.id));
    set({ stores: [...existing, ...deduped] });
  },
  setLoadingStores: (loading) => set({ isLoadingStores: loading }),
}));
