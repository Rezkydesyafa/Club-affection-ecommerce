'use client';

import React from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { PRODUCTS } from '@/data/products';

export default function FeaturedProducts() {
  return (
    <div className='px-2 py-8 lg:px-4 max-w-[1800px] mx-auto'>
      {/* Sort By */}
      <div className='flex justify-end mb-8'>
        <div className='relative group'>
          <button className='flex items-center gap-2 text-sm font-medium border border-gray-200 dark:border-gray-700 px-4 py-2 bg-white dark:bg-card-dark rounded-sm'>
            sort by : Featured
            <span className='material-symbols-outlined text-sm'>
              expand_more
            </span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className='relative w-full max-w-7xl mx-auto'>
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 lg:gap-4'>
          {PRODUCTS.slice(0, 8).map((product) => (
            <ProductCard key={product.id} product={product} variant='home' />
          ))}
        </div>
      </div>
    </div>
  );
}
