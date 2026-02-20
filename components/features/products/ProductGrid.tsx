'use client';

import React from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { CATALOG_PRODUCTS } from '@/data/products';

export default function ProductGrid() {
  return (
    <div className='flex-1'>
      {/* Header */}
      <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between mb-8'>
        <h1 className='text-xl sm:text-2xl font-bold tracking-wide text-black dark:text-white'>
          All Products
        </h1>
        <div className='relative w-full sm:w-auto group'>
          <select className='w-full sm:w-auto appearance-none bg-transparent border border-gray-200 dark:border-gray-800 text-xs font-bold text-gray-600 dark:text-gray-300 py-2.5 pl-4 pr-10 rounded-sm cursor-pointer outline-none focus:border-black dark:focus:border-white hover:border-black dark:hover:border-white transition-colors'>
            <option className='text-black dark:text-black'>
              sort : Lowest Price
            </option>
            <option className='text-black dark:text-black'>
              sort : Highest Price
            </option>
            <option className='text-black dark:text-black'>
              sort : Newest
            </option>
          </select>
          <span className='absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center justify-center text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
            <span className='material-symbols-outlined text-[18px]'>
              expand_more
            </span>
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {CATALOG_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} variant='catalog' />
        ))}
      </div>

      {/* Pagination */}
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
    </div>
  );
}
