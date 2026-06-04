/**
 * Places Service
 *
 * Uses Google Places API (Nearby Search + Text Search) to fetch store locations.
 * Falls back to rich mock data when GOOGLE_PLACES_API_KEY is not set.
 *
 * ─── Setup ──────────────────────────────────────────────────────────────────
 * 1. Create a project at console.cloud.google.com
 * 2. Enable "Places API" and "Maps SDK for Android/iOS"
 * 3. Create an API key and paste it below (or use env var)
 */

import { Brand } from '../constants/brands';
import { StoreLocation } from '../store/useMapStore';

// ⚠️  Replace with your Google Places API key
const GOOGLE_PLACES_API_KEY = process.env.EXPO_PUBLIC_GOOGLE_PLACES_KEY ?? '';

const BASE_URL = 'https://maps.googleapis.com/maps/api/place';

// ─── Mock data (used when no API key) ───────────────────────────────────────

const MOCK_STORES: StoreLocation[] = [
  {
    id: 'mock-zara-1',
    brandId: 'zara',
    name: 'Zara Oxford Street',
    address: '118-120 Oxford St, London W1D 1LT',
    lat: 51.5152,
    lng: -0.1416,
    phone: '+44 20 7434 3603',
    distance: 0.4,
  },
  {
    id: 'mock-zara-2',
    brandId: 'zara',
    name: 'Zara Westfield',
    address: "Westfield London, Shepherd's Bush, London W12 7SL",
    lat: 51.5074,
    lng: -0.2214,
    phone: '+44 20 8743 2266',
    distance: 1.8,
  },
  {
    id: 'mock-hm-1',
    brandId: 'hm',
    name: 'H&M Oxford Street',
    address: '234 Oxford St, London W1C 1BD',
    lat: 51.5145,
    lng: -0.1432,
    phone: '+44 20 7493 4004',
    distance: 0.6,
  },
  {
    id: 'mock-hm-2',
    brandId: 'hm',
    name: 'H&M Carnaby Street',
    address: '4-5 Carnaby St, London W1F 9PB',
    lat: 51.5136,
    lng: -0.1394,
    phone: '+44 20 7287 3474',
    distance: 1.1,
  },
  {
    id: 'mock-uniqlo-1',
    brandId: 'uniqlo',
    name: 'Uniqlo Oxford Street',
    address: '311 Oxford St, London W1C 2HP',
    lat: 51.5156,
    lng: -0.1489,
    phone: '+44 20 7290 7701',
    distance: 0.9,
  },
  {
    id: 'mock-cos-1',
    brandId: 'cos',
    name: 'COS Regent Street',
    address: '222 Regent St, London W1B 5BD',
    lat: 51.5142,
    lng: -0.1411,
    phone: '+44 20 7478 0400',
    distance: 0.7,
  },
  {
    id: 'mock-mango-1',
    brandId: 'mango',
    name: 'Mango Oxford Street',
    address: '245 Oxford St, London W1C 2AB',
    lat: 51.5148,
    lng: -0.1445,
    phone: '+44 20 7436 8030',
    distance: 0.5,
  },
  {
    id: 'mock-nike-1',
    brandId: 'nike',
    name: 'Nike Oxford Street',
    address: '236 Oxford St, London W1C 1DE',
    lat: 51.5146,
    lng: -0.1435,
    phone: '+44 20 7612 0800',
    distance: 0.6,
  },
  {
    id: 'mock-adidas-1',
    brandId: 'adidas',
    name: 'Adidas Oxford Street',
    address: '416-418 Oxford St, London W1C 1BU',
    lat: 51.5162,
    lng: -0.1512,
    phone: '+44 20 7436 3860',
    distance: 1.2,
  },
  {
    id: 'mock-northface-1',
    brandId: 'northface',
    name: 'The North Face Covent Garden',
    address: '77-78 Long Acre, Covent Garden, London WC2E 9NG',
    lat: 51.5130,
    lng: -0.1240,
    phone: '+44 20 7836 6600',
    distance: 2.1,
  },
  {
    id: 'mock-ralph-1',
    brandId: 'ralph-lauren',
    name: 'Ralph Lauren Mayfair',
    address: '1 New Bond St, London W1S 3RL',
    lat: 51.5126,
    lng: -0.1452,
    phone: '+44 20 7535 4600',
    distance: 1.3,
  },
  {
    id: 'mock-lacoste-1',
    brandId: 'lacoste',
    name: 'Lacoste Regent Street',
    address: '180 Regent St, London W1B 5BT',
    lat: 51.5136,
    lng: -0.1404,
    phone: '+44 20 7491 4279',
    distance: 0.9,
  },
  {
    id: 'mock-gucci-1',
    brandId: 'gucci',
    name: 'Gucci Bond Street',
    address: '18 Old Bond St, London W1S 4PT',
    lat: 51.5112,
    lng: -0.1432,
    phone: '+44 20 7629 2716',
    distance: 1.5,
  },
  {
    id: 'mock-lululemon-1',
    brandId: 'lululemon',
    name: 'Lululemon Regent Street',
    address: '187 Regent St, London W1B 4JY',
    lat: 51.5138,
    lng: -0.1406,
    phone: '+44 20 7025 4500',
    distance: 0.8,
  },
  {
    id: 'mock-reiss-1',
    brandId: 'reiss',
    name: 'Reiss Oxford Circus',
    address: '246 Regent St, London W1B 3AF',
    lat: 51.5142,
    lng: -0.1418,
    phone: '+44 20 7637 9112',
    distance: 0.7,
  },
];

// ─── Types ───────────────────────────────────────────────────────────────────

interface PlacesNearbyResult {
  place_id: string;
  name: string;
  vicinity: string;
  geometry: { location: { lat: number; lng: number } };
  formatted_phone_number?: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function haversineKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

// ─── API calls ───────────────────────────────────────────────────────────────

export async function searchNearbyStores(
  brand: Brand,
  lat: number,
  lng: number,
  radiusMeters = 5000
): Promise<StoreLocation[]> {
  if (!GOOGLE_PLACES_API_KEY) {
    // Return relevant mock data for this brand
    return MOCK_STORES.filter((s) => s.brandId === brand.id).map((s) => ({
      ...s,
      distance: haversineKm(lat, lng, s.lat, s.lng),
    }));
  }

  try {
    const url =
      `${BASE_URL}/nearbysearch/json?` +
      `location=${lat},${lng}&radius=${radiusMeters}` +
      `&keyword=${encodeURIComponent(brand.searchQuery)}` +
      `&type=clothing_store` +
      `&key=${GOOGLE_PLACES_API_KEY}`;

    const res = await fetch(url);
    const json = await res.json();

    if (!json.results) return [];

    return (json.results as PlacesNearbyResult[]).map((r) => ({
      id: r.place_id,
      brandId: brand.id,
      name: r.name,
      address: r.vicinity,
      lat: r.geometry.location.lat,
      lng: r.geometry.location.lng,
      phone: r.formatted_phone_number,
      distance: haversineKm(lat, lng, r.geometry.location.lat, r.geometry.location.lng),
      placeId: r.place_id,
    }));
  } catch (e) {
    console.warn('Places API error, falling back to mock:', e);
    return MOCK_STORES.filter((s) => s.brandId === brand.id);
  }
}

export async function searchByAddress(
  query: string
): Promise<{ lat: number; lng: number; formatted: string } | null> {
  if (!GOOGLE_PLACES_API_KEY) {
    // Mock geocode — return London coords
    return { lat: 51.5074, lng: -0.1278, formatted: query };
  }

  try {
    const url =
      `https://maps.googleapis.com/maps/api/geocode/json?` +
      `address=${encodeURIComponent(query)}&key=${GOOGLE_PLACES_API_KEY}`;

    const res = await fetch(url);
    const json = await res.json();

    if (!json.results?.length) return null;
    const loc = json.results[0].geometry.location;
    return {
      lat: loc.lat,
      lng: loc.lng,
      formatted: json.results[0].formatted_address,
    };
  } catch {
    return null;
  }
}

export async function searchStoresForAllBrands(
  brandIds: string[],
  brands: Brand[],
  lat: number,
  lng: number,
  radiusMeters = 5000
): Promise<StoreLocation[]> {
  const selectedBrands = brands.filter((b) => brandIds.includes(b.id));
  const results = await Promise.allSettled(
    selectedBrands.map((b) => searchNearbyStores(b, lat, lng, radiusMeters))
  );
  return results
    .filter((r) => r.status === 'fulfilled')
    .flatMap((r) => (r as PromiseFulfilledResult<StoreLocation[]>).value);
}
