'use client';

import React from 'react';
import Link from 'next/link';

export default function HomeFooter() {
  return (
    <footer className='mt-20 border-t border-gray-100 dark:border-gray-800 pt-12 pb-6'>
      {/* Footer Navigation Icons */}
      <div className='flex justify-center gap-16 mb-8'>
        <div className='flex flex-col items-center gap-2 cursor-pointer group'>
          <span className='material-symbols-outlined text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'>
            description
          </span>
          <span className='text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'>
            About Us
          </span>
        </div>
        <Link
          href='/products'
          className='flex flex-col items-center gap-2 cursor-pointer group'
        >
          <span className='material-symbols-outlined text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'>
            storefront
          </span>
          <span className='text-xs font-medium text-gray-600 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'>
            All Products
          </span>
        </Link>
      </div>

      {/* Footer Search */}
      <div className='px-4 lg:px-12 max-w-[1600px] mx-auto mt-8'>
        <div className='relative'>
          <input
            className='w-full border border-gray-100 dark:border-gray-700 bg-white dark:bg-card-dark py-3 px-4 text-sm focus:outline-none focus:border-gray-300 dark:focus:border-gray-500 rounded-sm'
            placeholder='Search our products'
            type='text'
          />
          <button className='absolute right-4 top-1/2 -translate-y-1/2 text-gray-400'>
            <span className='material-symbols-outlined'>search</span>
          </button>
        </div>
      </div>

      {/* Copyright */}
      <div className='text-center text-[10px] text-gray-400 mt-8'>
        &copy; 2024 Hecate Official.
      </div>
    </footer>
  );
}
