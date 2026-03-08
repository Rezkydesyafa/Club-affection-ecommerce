import { create } from 'zustand';

export type SortOption =
  | 'featured'
  | 'recent'
  | 'oldest'
  | 'popular'
  | 'price_low'
  | 'price_high'
  | 'name_asc'
  | 'name_desc';

interface FilterState {
  searchQuery: string;
  productType: 'all' | 'featured';
  availability: 'all' | 'in_stock';
  priceRange: 'all' | 'under_670' | '670_1300' | '1300_1900' | 'over_1900';
  sortBy: SortOption;

  setSearchQuery: (query: string) => void;
  setProductType: (type: 'all' | 'featured') => void;
  setAvailability: (availability: 'all' | 'in_stock') => void;
  setPriceRange: (
    range: 'all' | 'under_670' | '670_1300' | '1300_1900' | 'over_1900'
  ) => void;
  setSortBy: (sort: SortOption) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  searchQuery: '',
  productType: 'all',
  availability: 'all',
  priceRange: 'all',
  sortBy: 'featured',

  setSearchQuery: (query) => set({ searchQuery: query }),
  setProductType: (type) => set({ productType: type }),
  setAvailability: (availability) => set({ availability: availability }),
  setPriceRange: (range) => set({ priceRange: range }),
  setSortBy: (sort) => set({ sortBy: sort }),
  resetFilters: () =>
    set({
      searchQuery: '',
      productType: 'all',
      availability: 'all',
      priceRange: 'all',
      sortBy: 'featured',
    }),
}));
