'use client';

import React, { useState, useRef, useEffect } from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { PRODUCTS } from '@/data/products';
import { useFilterStore, SortOption } from '@/store/useFilterStore';

export default function ProductGrid() {
  const {
    searchQuery,
    productType,
    availability,
    priceRange,
    sortBy,
    setSortBy,
  } = useFilterStore();

  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Parse price 'Rp 1,000,000' -> 1000000
  const parsePrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''));
  };

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const sortOptionsList: { value: SortOption; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'recent', label: 'Recent' },
    { value: 'oldest', label: 'Oldest' },
    { value: 'popular', label: 'Most Popular' },
    { value: 'price_low', label: 'Lowest Price' },
    { value: 'price_high', label: 'Highest Price' },
    { value: 'name_asc', label: 'Product Name (A-Z)' },
    { value: 'name_desc', label: 'Product Name (Z-A)' },
  ];

  const filteredAndSortedProducts = React.useMemo(() => {
    let result = [...PRODUCTS];

    // Filter by search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || (p.description?.toLowerCase() || '').includes(q)
      );
    }

    // Filter by Product Type
    if (productType === 'featured') {
      result = result.filter((p) => p.badge === 'FREE SHIPPING'); // Mocking featured
    }

    // Filter by Availability
    if (availability === 'in_stock') {
      result = result.filter((p) => (p.stock || 0) > 0);
    }

    // Filter by Price Range
    if (priceRange !== 'all') {
      result = result.filter((p) => {
        const price = parsePrice(p.price);
        switch (priceRange) {
          case 'under_670':
            return price < 670000;
          case '670_1300':
            return price >= 670000 && price <= 1300000;
          case '1300_1900':
            return price > 1300000 && price <= 1900000;
          case 'over_1900':
            return price > 1900000;
          default:
            return true;
        }
      });
    }

    // Simplistic Size Filter (since our mock data doesn't have exact sizes array, we just do a pass through or mock it if needed)
    // If we wanted to actually filter sizes, we'd need size arrays on products.ts. For now, we skip heavy strict filtering to avoid returning empty arrays.

    // Sort
    result.sort((a, b) => {
      const priceA = parsePrice(a.price);
      const priceB = parsePrice(b.price);

      switch (sortBy) {
        case 'price_low':
          return priceA - priceB;
        case 'price_high':
          return priceB - priceA;
        case 'name_asc':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'recent':
          return b.id - a.id; 
        case 'oldest':
          return a.id - b.id;
        // Mock 'popular' and 'featured' since we don't have those exact metrics
        case 'popular':
          return (b.stock || 0) - (a.stock || 0); 
        case 'featured':
        default:
          return 0; // retain original dataset order
      }
    });

    return result;
  }, [searchQuery, productType, availability, priceRange, sortBy]);

  const activeSortLabel = sortOptionsList.find((opt) => opt.value === sortBy)?.label;

  return (
    <div className='flex-1'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between mb-8'>
        <h1 className='text-xl sm:text-2xl font-bold tracking-wide text-black dark:text-white'>
          All Products
        </h1>
        
        {/* Sort Dropdown */}
        <div className='relative w-full sm:w-auto' ref={dropdownRef}>
          <button 
            onClick={() => setIsSortOpen(!isSortOpen)}
            className='flex items-center text-xs font-bold transition tracking-widest bg-white dark:bg-black border border-gray-200 dark:border-gray-800 px-3 py-1.5 rounded-sm hover:border-black dark:hover:border-white w-full sm:w-auto justify-between'
          >
            <span>sort : {activeSortLabel}</span>
            <span className='material-icons-outlined ml-2 text-sm'>
              expand_more
            </span>
          </button>
          
          {isSortOpen && (
            <div className='absolute right-0 top-full mt-1 w-full sm:w-[200px] bg-white border border-gray-200 shadow-xl z-50 py-1'>
              {sortOptionsList.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => {
                    setSortBy(opt.value);
                    setIsSortOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 text-[13px] font-medium transition-colors ${
                    sortBy === opt.value
                      ? 'bg-blue-600 text-white'
                      : 'text-black hover:bg-gray-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredAndSortedProducts.length > 0 ? (
        <div className='grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6'>
          {filteredAndSortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} variant='catalog' />
          ))}
        </div>
      ) : (
        <div className='py-20 text-center flex flex-col items-center justify-center border border-dashed border-gray-200'>
          <p className='text-gray-500 font-medium mb-2'>No products found matching your filters.</p>
        </div>
      )}

      {/* Pagination */}
      {filteredAndSortedProducts.length > 0 && (
        <div className='mt-16 flex items-center justify-center gap-2'>
          <button
            className='w-10 h-10 flex items-center justify-center border border-gray-200 dark:border-gray-800 text-gray-400 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all rounded-sm disabled:opacity-50 disabled:pointer-events-none'
            disabled
          >
            <span className='material-symbols-outlined text-[18px]'>
              chevron_left
            </span>
          </button>

          <div className='flex items-center gap-1 mx-2 sm:mx-4'>
            <button className='w-8 h-8 flex items-center justify-center border border-black dark:border-white text-black dark:text-white font-bold text-xs rounded-sm transition-all'>
              1
            </button>
            <button className='w-8 h-8 flex items-center justify-center border border-transparent text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white font-bold text-xs transition-all rounded-sm'>
              2
            </button>
            <button className='w-8 h-8 flex items-center justify-center border border-transparent text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white font-bold text-xs transition-all rounded-sm'>
              3
            </button>
            <span className='w-8 h-8 flex items-center justify-center text-gray-400 text-xs tracking-widest'>
              ...
            </span>
            <button className='w-8 h-8 flex items-center justify-center border border-transparent text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white font-bold text-xs transition-all rounded-sm'>
              8
            </button>
          </div>

          <button className='w-10 h-10 flex items-center justify-center border border-gray-200 dark:border-gray-800 text-gray-400 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white transition-all rounded-sm'>
            <span className='material-symbols-outlined text-[18px]'>
              chevron_right
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
