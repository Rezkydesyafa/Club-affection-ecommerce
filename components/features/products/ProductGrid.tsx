'use client';

import React from 'react';
import ProductCard from '@/components/ui/ProductCard';
import { CATALOG_PRODUCTS } from '@/data/products';

export default function ProductGrid() {
  return (
    <div className='flex-1'>
      {/* Header */}
      <div className='flex items-center justify-between mb-6'>
        <h1 className='text-xl font-medium'>All Products</h1>
        <div className='relative'>
          <select className='appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm py-2 pl-4 pr-10 rounded cursor-pointer focus:outline-none focus:border-primary'>
            <option>sort : Lowest Price</option>
            <option>sort : Highest Price</option>
            <option>sort : Newest</option>
          </select>
          <span className='absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none text-gray-400'>
            <span className='material-icons-outlined text-sm'>expand_more</span>
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
        {CATALOG_PRODUCTS.map((product) => (
          <ProductCard key={product.id} product={product} variant='catalog' />
        ))}
      </div>
    </div>
  );
}
