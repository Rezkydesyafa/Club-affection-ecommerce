'use client';

import React from 'react';
import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className='w-full lg:w-64 flex-shrink-0 space-y-8 hidden lg:block'>
      <nav className='space-y-4 text-sm font-medium'>
        <div className='cursor-pointer hover:text-primary transition-colors'>
          Product
        </div>
        <div className='flex items-center justify-between cursor-pointer hover:text-primary transition-colors'>
          <span>MEN</span>
          <span className='material-icons-outlined text-base'>expand_more</span>
        </div>
      </nav>

      <div className='space-y-6'>
        {/* Search */}
        <div className='relative'>
          <span className='absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400'>
            <span className='material-icons-outlined text-lg'>search</span>
          </span>
          <input
            className='w-full py-2.5 pl-10 pr-4 text-sm border border-gray-200 dark:border-gray-700 rounded-md bg-transparent focus:ring-1 focus:ring-primary focus:border-primary placeholder-gray-400 dark:placeholder-gray-500 outline-none'
            placeholder='Search'
            type='text'
          />
        </div>

        {/* Product Type */}
        <div className='border-b border-gray-100 dark:border-gray-800 pb-4'>
          <div className='flex items-center justify-between mb-3 cursor-pointer'>
            <h3 className='text-sm font-medium'>Product Type</h3>
            <span className='material-icons-outlined text-base text-gray-400'>
              expand_less
            </span>
          </div>
          <div className='space-y-2'>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <input
                defaultChecked
                className='w-4 h-4 text-primary border-gray-300 focus:ring-primary appearance-none rounded-full border'
                name='product_type'
                type='radio'
              />
              <span className='text-sm text-primary font-medium'>
                All Products
              </span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <input
                className='w-4 h-4 text-primary border-gray-300 focus:ring-primary appearance-none rounded-full border'
                name='product_type'
                type='radio'
              />
              <span className='text-sm group-hover:text-primary transition-colors'>
                Featured Products
              </span>
            </label>
          </div>
        </div>

        {/* Availability */}
        <div className='border-b border-gray-100 dark:border-gray-800 pb-4'>
          <div className='flex items-center justify-between mb-3 cursor-pointer'>
            <h3 className='text-sm font-medium'>Availability</h3>
            <span className='material-icons-outlined text-base text-gray-400'>
              expand_less
            </span>
          </div>
          <div className='space-y-2'>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <input
                defaultChecked
                className='w-4 h-4 text-primary border-gray-300 focus:ring-primary appearance-none rounded-full border'
                name='availability'
                type='radio'
              />
              <span className='text-sm text-primary font-medium'>All</span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <input
                className='w-4 h-4 text-primary border-gray-300 focus:ring-primary appearance-none rounded-full border'
                name='availability'
                type='radio'
              />
              <span className='text-sm group-hover:text-primary transition-colors'>
                In Stock
              </span>
            </label>
          </div>
        </div>

        {/* Price */}
        <div className='border-b border-gray-100 dark:border-gray-800 pb-4'>
          <div className='flex items-center justify-between mb-3 cursor-pointer'>
            <h3 className='text-sm font-medium'>Price</h3>
            <span className='material-icons-outlined text-base text-gray-400'>
              expand_less
            </span>
          </div>
          <div className='space-y-2'>
            {[
              'Under Rp 670,000',
              'Rp 670,000 - Rp 1,300,000',
              'Rp 1,300,000 - Rp 1,900,000',
              'Rp 1,900,000 +',
            ].map((label, idx) => (
              <label
                key={idx}
                className='flex items-center space-x-3 cursor-pointer group'
              >
                <input
                  className='w-4 h-4 text-primary border-gray-300 focus:ring-primary appearance-none rounded-full border'
                  name='price'
                  type='radio'
                />
                <span className='text-sm group-hover:text-primary transition-colors'>
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className='pb-4'>
          <div className='flex items-center justify-between mb-3 cursor-pointer'>
            <h3 className='text-sm font-medium'>Size</h3>
            <span className='material-icons-outlined text-base text-gray-400'>
              expand_less
            </span>
          </div>
          <div className='grid grid-cols-4 gap-2'>
            {['S', 'M', 'L', 'XL', '2', '39', '40', '41', '42', '43', '44'].map(
              (size) => (
                <button
                  key={size}
                  className='h-9 border border-gray-200 dark:border-gray-700 text-xs font-medium rounded hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors bg-white dark:bg-gray-800'
                >
                  {size}
                </button>
              ),
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
