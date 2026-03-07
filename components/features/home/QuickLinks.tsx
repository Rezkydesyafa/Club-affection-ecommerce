'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import SearchDrawer from '@/components/features/search/SearchDrawer';

export default function HomeSearchSection() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  return (
    <div className='w-full max-w-[1600px] mx-auto px-4 lg:px-12 py-16 mb-12'>
      {/* Icon Links */}
      <div className='flex justify-center gap-24 mb-12'>
        <Link
          href='/about'
          className='group flex flex-col items-center gap-3 text-center cursor-pointer'
        >
          <span className='material-symbols-outlined text-3xl text-black dark:text-white group-hover:opacity-70 transition-opacity'>
            description
          </span>
          <span className='text-sm font-medium text-black dark:text-white group-hover:opacity-70 transition-opacity'>
            About Us
          </span>
        </Link>
        <Link
          href='/products'
          className='group flex flex-col items-center gap-3 text-center cursor-pointer'
        >
          <span className='material-symbols-outlined text-3xl text-black dark:text-white group-hover:opacity-70 transition-opacity'>
            storefront
          </span>
          <span className='text-sm font-medium text-black dark:text-white group-hover:opacity-70 transition-opacity'>
            All Products
          </span>
        </Link>
      </div>

      {/* Search Bar */}
      <div className='relative w-full'>
        <input
          type='text'
          placeholder='Search our products'
          readOnly
          onClick={() => setIsSearchOpen(true)}
          className='w-full h-14 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg px-6 pr-14 text-sm focus:outline-none focus:border-gray-400 transition-colors shadow-sm cursor-text'
        />
        <button
          onClick={() => setIsSearchOpen(true)}
          className='absolute right-4 top-1/2 -translate-y-1/2 text-black dark:text-white hover:opacity-70 transition-opacity'
        >
          <span className='material-symbols-outlined text-2xl'>search</span>
        </button>
      </div>

      <SearchDrawer
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </div>
  );
}
