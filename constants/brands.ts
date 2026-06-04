export interface Brand {
  id: string;
  name: string;
  color: string; // Primary brand color for markers
  category: BrandCategory;
  searchQuery: string; // What to send to Places API
  related: string[]; // IDs of related brands (for suggestions)
  tags: string[];
}

export type BrandCategory =
  | 'luxury'
  | 'fast-fashion'
  | 'sportswear'
  | 'premium-casual'
  | 'streetwear'
  | 'outdoor'
  | 'contemporary';

export const BRAND_CATEGORIES: Record<BrandCategory, string> = {
  luxury: 'Luxury',
  'fast-fashion': 'Fast Fashion',
  sportswear: 'Sportswear',
  'premium-casual': 'Premium Casual',
  streetwear: 'Streetwear',
  outdoor: 'Outdoor & Active',
  contemporary: 'Contemporary',
};

export const BRANDS: Brand[] = [
  // ── Fast Fashion ────────────────────────────────────────────────
  {
    id: 'zara',
    name: 'Zara',
    color: '#000000',
    category: 'fast-fashion',
    searchQuery: 'Zara clothing store',
    related: ['mango', 'hm', 'massimo-dutti', 'cos', 'pullandbear'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'hm',
    name: 'H&M',
    color: '#E50010',
    category: 'fast-fashion',
    searchQuery: 'H&M clothing store',
    related: ['zara', 'cos', 'weekday', 'monki', 'other-stories'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'mango',
    name: 'Mango',
    color: '#C8A882',
    category: 'fast-fashion',
    searchQuery: 'Mango fashion store',
    related: ['zara', 'cos', 'massimo-dutti', 'reiss'],
    tags: ['women', 'men'],
  },
  {
    id: 'uniqlo',
    name: 'Uniqlo',
    color: '#FF0000',
    category: 'fast-fashion',
    searchQuery: 'Uniqlo clothing store',
    related: ['cos', 'gap', 'muji', 'hm'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'gap',
    name: 'Gap',
    color: '#004990',
    category: 'fast-fashion',
    searchQuery: 'Gap clothing store',
    related: ['uniqlo', 'banana-republic', 'jcrew'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'forever21',
    name: 'Forever 21',
    color: '#FFB800',
    category: 'fast-fashion',
    searchQuery: 'Forever 21 store',
    related: ['hm', 'zara', 'urban-outfitters'],
    tags: ['women', 'men', 'teens'],
  },

  // ── H&M Group ───────────────────────────────────────────────────
  {
    id: 'cos',
    name: 'COS',
    color: '#2B2B2B',
    category: 'contemporary',
    searchQuery: 'COS fashion store',
    related: ['zara', 'hm', 'arket', 'weekday', 'other-stories'],
    tags: ['women', 'men'],
  },
  {
    id: 'weekday',
    name: 'Weekday',
    color: '#1A1A1A',
    category: 'streetwear',
    searchQuery: 'Weekday clothing store',
    related: ['cos', 'hm', 'monki', 'urban-outfitters'],
    tags: ['women', 'men'],
  },
  {
    id: 'monki',
    name: 'Monki',
    color: '#FF6B9D',
    category: 'fast-fashion',
    searchQuery: 'Monki store',
    related: ['hm', 'weekday', 'urban-outfitters'],
    tags: ['women'],
  },
  {
    id: 'other-stories',
    name: '& Other Stories',
    color: '#B8956A',
    category: 'contemporary',
    searchQuery: '& Other Stories store',
    related: ['cos', 'hm', 'arket', 'mango'],
    tags: ['women'],
  },
  {
    id: 'arket',
    name: 'Arket',
    color: '#3D5A80',
    category: 'contemporary',
    searchQuery: 'Arket store',
    related: ['cos', 'other-stories', 'uniqlo'],
    tags: ['women', 'men', 'kids'],
  },

  // ── Inditex Group ───────────────────────────────────────────────
  {
    id: 'massimo-dutti',
    name: 'Massimo Dutti',
    color: '#8B6F4E',
    category: 'premium-casual',
    searchQuery: 'Massimo Dutti store',
    related: ['zara', 'mango', 'reiss', 'hackett'],
    tags: ['women', 'men'],
  },
  {
    id: 'pullandbear',
    name: 'Pull & Bear',
    color: '#FF5722',
    category: 'fast-fashion',
    searchQuery: 'Pull & Bear store',
    related: ['zara', 'bershka', 'stradivarius'],
    tags: ['women', 'men'],
  },
  {
    id: 'bershka',
    name: 'Bershka',
    color: '#9B59B6',
    category: 'fast-fashion',
    searchQuery: 'Bershka store',
    related: ['pullandbear', 'stradivarius', 'zara'],
    tags: ['women', 'men', 'teens'],
  },
  {
    id: 'stradivarius',
    name: 'Stradivarius',
    color: '#E8B4B8',
    category: 'fast-fashion',
    searchQuery: 'Stradivarius store',
    related: ['bershka', 'pullandbear', 'mango'],
    tags: ['women'],
  },

  // ── Sportswear ──────────────────────────────────────────────────
  {
    id: 'nike',
    name: 'Nike',
    color: '#FF6B00',
    category: 'sportswear',
    searchQuery: 'Nike store',
    related: ['adidas', 'puma', 'newbalance', 'jordan'],
    tags: ['women', 'men', 'kids', 'sport'],
  },
  {
    id: 'adidas',
    name: 'Adidas',
    color: '#000000',
    category: 'sportswear',
    searchQuery: 'Adidas store',
    related: ['nike', 'puma', 'reebok', 'newbalance'],
    tags: ['women', 'men', 'kids', 'sport'],
  },
  {
    id: 'puma',
    name: 'Puma',
    color: '#FF0000',
    category: 'sportswear',
    searchQuery: 'Puma store',
    related: ['adidas', 'nike', 'reebok'],
    tags: ['women', 'men', 'sport'],
  },
  {
    id: 'newbalance',
    name: 'New Balance',
    color: '#CF3231',
    category: 'sportswear',
    searchQuery: 'New Balance store',
    related: ['nike', 'adidas', 'asics'],
    tags: ['women', 'men', 'sport'],
  },
  {
    id: 'reebok',
    name: 'Reebok',
    color: '#CC0000',
    category: 'sportswear',
    searchQuery: 'Reebok store',
    related: ['adidas', 'puma', 'nike'],
    tags: ['women', 'men', 'sport'],
  },
  {
    id: 'lululemon',
    name: 'Lululemon',
    color: '#C2395D',
    category: 'sportswear',
    searchQuery: 'Lululemon store',
    related: ['nike', 'patagonia', 'free-people'],
    tags: ['women', 'men', 'yoga', 'sport'],
  },
  {
    id: 'underarmour',
    name: 'Under Armour',
    color: '#E8272A',
    category: 'sportswear',
    searchQuery: 'Under Armour store',
    related: ['nike', 'adidas', 'puma'],
    tags: ['women', 'men', 'sport'],
  },

  // ── Outdoor & Active ────────────────────────────────────────────
  {
    id: 'patagonia',
    name: 'Patagonia',
    color: '#59A608',
    category: 'outdoor',
    searchQuery: 'Patagonia store',
    related: ['northface', 'columbia', 'arc-teryx'],
    tags: ['women', 'men', 'outdoor'],
  },
  {
    id: 'northface',
    name: 'The North Face',
    color: '#E31837',
    category: 'outdoor',
    searchQuery: 'The North Face store',
    related: ['patagonia', 'columbia', 'arc-teryx'],
    tags: ['women', 'men', 'outdoor'],
  },
  {
    id: 'columbia',
    name: 'Columbia',
    color: '#003B6F',
    category: 'outdoor',
    searchQuery: 'Columbia Sportswear store',
    related: ['northface', 'patagonia'],
    tags: ['women', 'men', 'outdoor'],
  },
  {
    id: 'superdry',
    name: 'Superdry',
    color: '#FECC02',
    category: 'outdoor',
    searchQuery: 'Superdry store',
    related: ['northface', 'weekday', 'urban-outfitters'],
    tags: ['women', 'men'],
  },

  // ── Premium Casual ──────────────────────────────────────────────
  {
    id: 'ralph-lauren',
    name: 'Ralph Lauren',
    color: '#002868',
    category: 'premium-casual',
    searchQuery: 'Ralph Lauren store',
    related: ['tommy-hilfiger', 'lacoste', 'hackett'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'tommy-hilfiger',
    name: 'Tommy Hilfiger',
    color: '#C41230',
    category: 'premium-casual',
    searchQuery: 'Tommy Hilfiger store',
    related: ['ralph-lauren', 'lacoste', 'calvin-klein'],
    tags: ['women', 'men', 'kids'],
  },
  {
    id: 'lacoste',
    name: 'Lacoste',
    color: '#00A651',
    category: 'premium-casual',
    searchQuery: 'Lacoste store',
    related: ['ralph-lauren', 'tommy-hilfiger', 'hackett'],
    tags: ['women', 'men'],
  },
  {
    id: 'calvin-klein',
    name: 'Calvin Klein',
    color: '#1A1A1A',
    category: 'premium-casual',
    searchQuery: 'Calvin Klein store',
    related: ['tommy-hilfiger', 'boss', 'diesel'],
    tags: ['women', 'men'],
  },
  {
    id: 'boss',
    name: 'BOSS',
    color: '#1A1A1A',
    category: 'premium-casual',
    searchQuery: 'BOSS Hugo Boss store',
    related: ['calvin-klein', 'tommy-hilfiger', 'hackett'],
    tags: ['women', 'men'],
  },
  {
    id: 'diesel',
    name: 'Diesel',
    color: '#E2001A',
    category: 'premium-casual',
    searchQuery: 'Diesel store',
    related: ['calvin-klein', 'levis', 'boss'],
    tags: ['women', 'men'],
  },
  {
    id: 'levis',
    name: "Levi's",
    color: '#CC0000',
    category: 'premium-casual',
    searchQuery: "Levi's store",
    related: ['gap', 'diesel', 'calvin-klein'],
    tags: ['women', 'men'],
  },
  {
    id: 'hackett',
    name: 'Hackett',
    color: '#1D3461',
    category: 'premium-casual',
    searchQuery: 'Hackett London store',
    related: ['ralph-lauren', 'boss', 'reiss'],
    tags: ['men'],
  },

  // ── Contemporary / British ───────────────────────────────────────
  {
    id: 'reiss',
    name: 'Reiss',
    color: '#2C2C2C',
    category: 'contemporary',
    searchQuery: 'Reiss fashion store',
    related: ['mango', 'massimo-dutti', 'whistles'],
    tags: ['women', 'men'],
  },
  {
    id: 'ted-baker',
    name: 'Ted Baker',
    color: '#002856',
    category: 'contemporary',
    searchQuery: 'Ted Baker store',
    related: ['reiss', 'boss', 'whistles'],
    tags: ['women', 'men'],
  },
  {
    id: 'whistles',
    name: 'Whistles',
    color: '#1C1C1C',
    category: 'contemporary',
    searchQuery: 'Whistles store',
    related: ['reiss', 'mango', 'cos'],
    tags: ['women'],
  },
  {
    id: 'allsaints',
    name: 'AllSaints',
    color: '#2B2B2B',
    category: 'contemporary',
    searchQuery: 'AllSaints store',
    related: ['weekday', 'urban-outfitters', 'reiss'],
    tags: ['women', 'men'],
  },

  // ── Luxury ──────────────────────────────────────────────────────
  {
    id: 'gucci',
    name: 'Gucci',
    color: '#B8860B',
    category: 'luxury',
    searchQuery: 'Gucci store',
    related: ['prada', 'lvmh', 'saint-laurent'],
    tags: ['women', 'men', 'luxury'],
  },
  {
    id: 'prada',
    name: 'Prada',
    color: '#000000',
    category: 'luxury',
    searchQuery: 'Prada store',
    related: ['gucci', 'saint-laurent', 'bottega-veneta'],
    tags: ['women', 'men', 'luxury'],
  },
  {
    id: 'saint-laurent',
    name: 'Saint Laurent',
    color: '#1A1A1A',
    category: 'luxury',
    searchQuery: 'Saint Laurent store',
    related: ['gucci', 'prada', 'balenciaga'],
    tags: ['women', 'men', 'luxury'],
  },
  {
    id: 'balenciaga',
    name: 'Balenciaga',
    color: '#1A1A1A',
    category: 'luxury',
    searchQuery: 'Balenciaga store',
    related: ['saint-laurent', 'gucci', 'off-white'],
    tags: ['women', 'men', 'luxury', 'streetwear'],
  },

  // ── Streetwear ──────────────────────────────────────────────────
  {
    id: 'urban-outfitters',
    name: 'Urban Outfitters',
    color: '#FF4500',
    category: 'streetwear',
    searchQuery: 'Urban Outfitters store',
    related: ['free-people', 'anthropologie', 'weekday'],
    tags: ['women', 'men', 'teens'],
  },
  {
    id: 'free-people',
    name: 'Free People',
    color: '#B5694D',
    category: 'streetwear',
    searchQuery: 'Free People store',
    related: ['urban-outfitters', 'anthropologie', 'lululemon'],
    tags: ['women'],
  },
  {
    id: 'anthropologie',
    name: 'Anthropologie',
    color: '#8B6F4E',
    category: 'contemporary',
    searchQuery: 'Anthropologie store',
    related: ['free-people', 'urban-outfitters'],
    tags: ['women', 'home'],
  },

  // ── American Classics ────────────────────────────────────────────
  {
    id: 'banana-republic',
    name: 'Banana Republic',
    color: '#5C4A32',
    category: 'premium-casual',
    searchQuery: 'Banana Republic store',
    related: ['gap', 'jcrew', 'club-monaco'],
    tags: ['women', 'men'],
  },
  {
    id: 'jcrew',
    name: 'J.Crew',
    color: '#003087',
    category: 'premium-casual',
    searchQuery: 'J.Crew store',
    related: ['banana-republic', 'gap', 'club-monaco'],
    tags: ['women', 'men'],
  },
  {
    id: 'club-monaco',
    name: 'Club Monaco',
    color: '#2C2C2C',
    category: 'contemporary',
    searchQuery: 'Club Monaco store',
    related: ['jcrew', 'banana-republic', 'cos'],
    tags: ['women', 'men'],
  },

  // ── Premium Denim / Casual ───────────────────────────────────────
  {
    id: 'true-religion',
    name: 'True Religion',
    color: '#1B3A6B',
    category: 'premium-casual',
    searchQuery: 'True Religion store',
    related: ['diesel', 'levis', 'calvin-klein'],
    tags: ['women', 'men'],
  },

  // ── Misc ─────────────────────────────────────────────────────────
  {
    id: 'muji',
    name: 'MUJI',
    color: '#C8B89A',
    category: 'contemporary',
    searchQuery: 'MUJI store',
    related: ['uniqlo', 'cos', 'arket'],
    tags: ['women', 'men', 'home'],
  },
  {
    id: 'brooks-brothers',
    name: 'Brooks Brothers',
    color: '#003087',
    category: 'premium-casual',
    searchQuery: 'Brooks Brothers store',
    related: ['ralph-lauren', 'hackett', 'banana-republic'],
    tags: ['women', 'men'],
  },
  {
    id: 'express',
    name: 'Express',
    color: '#1A1A1A',
    category: 'contemporary',
    searchQuery: 'Express clothing store',
    related: ['banana-republic', 'gap', 'forever21'],
    tags: ['women', 'men'],
  },
];

export function getBrandById(id: string): Brand | undefined {
  return BRANDS.find((b) => b.id === id);
}

export function getBrandSuggestions(selectedIds: string[], limit = 8): Brand[] {
  const selected = selectedIds.map(getBrandById).filter(Boolean) as Brand[];
  const relatedIds = new Set<string>();
  selected.forEach((b) => b.related.forEach((id) => relatedIds.add(id)));
  // Remove already selected
  selectedIds.forEach((id) => relatedIds.delete(id));
  return [...relatedIds]
    .map(getBrandById)
    .filter(Boolean)
    .slice(0, limit) as Brand[];
}

export const BRANDS_BY_LETTER = BRANDS.reduce<Record<string, Brand[]>>(
  (acc, brand) => {
    const letter = brand.name[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(brand);
    return acc;
  },
  {}
);
