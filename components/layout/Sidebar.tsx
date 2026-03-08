'use client';

import React from 'react';
import { useFilterStore } from '@/store/useFilterStore';

export default function Sidebar() {
  const {
    searchQuery,
    setSearchQuery,
    productType,
    setProductType,
    availability,
    setAvailability,
    priceRange,
    setPriceRange,
  } = useFilterStore();

  const priceOptions = [
    { label: 'All Prices', value: 'all' },
    { label: 'Under Rp 670,000', value: 'under_670' },
    { label: 'Rp 670,000 - Rp 1,300,000', value: '670_1300' },
    { label: 'Rp 1,300,000 - Rp 1,900,000', value: '1300_1900' },
    { label: 'Rp 1,900,000 +', value: 'over_1900' },
  ] as const;

  return (
    <aside className='w-full lg:w-[220px] shrink-0 space-y-12 hidden lg:block'>
      <div className='space-y-10'>
        {/* Search */}
        {/* <div className='relative group'>
          <span className='absolute inset-y-0 left-0 flex items-center text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
            <span className='material-symbols-outlined text-[18px]'>
              search
            </span>
          </span>
          <input
            className='w-full py-2 pl-8 pr-4 text-xs tracking-wider border-b border-gray-200 dark:border-gray-800 bg-transparent focus:border-black dark:focus:border-white placeholder-gray-400 outline-none transition-colors'
            placeholder='FIND PRODUCTS...'
            type='text'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div> */}

        {/* Product Type */}
        <div className='pb-2'>
          <div className='flex items-center justify-between mb-5 cursor-pointer group'>
            <h3 className='text-[10px] font-bold tracking-widest uppercase text-black dark:text-white'>
              Product Type
            </h3>
            <span className='material-symbols-outlined text-[16px] text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
              remove
            </span>
          </div>
          <div className='space-y-3'>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  checked={productType === 'all'}
                  onChange={() => setProductType('all')}
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='product_type'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span
                className={`text-xs transition-opacity ${productType === 'all' ? 'text-black dark:text-white group-hover:opacity-70' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}
              >
                All Products
              </span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  checked={productType === 'featured'}
                  onChange={() => setProductType('featured')}
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='product_type'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span
                className={`text-xs transition-opacity ${productType === 'featured' ? 'text-black dark:text-white group-hover:opacity-70' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}
              >
                Featured Products
              </span>
            </label>
          </div>
        </div>

        {/* Availability */}
        <div className='pb-2'>
          <div className='flex items-center justify-between mb-5 cursor-pointer group'>
            <h3 className='text-[10px] font-bold tracking-widest uppercase text-black dark:text-white'>
              Availability
            </h3>
            <span className='material-symbols-outlined text-[16px] text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
              remove
            </span>
          </div>
          <div className='space-y-3'>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  checked={availability === 'all'}
                  onChange={() => setAvailability('all')}
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='availability'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span
                className={`text-xs transition-opacity ${availability === 'all' ? 'text-black dark:text-white group-hover:opacity-70' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}
              >
                All
              </span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  checked={availability === 'in_stock'}
                  onChange={() => setAvailability('in_stock')}
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='availability'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span
                className={`text-xs transition-opacity ${availability === 'in_stock' ? 'text-black dark:text-white group-hover:opacity-70' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}
              >
                In Stock
              </span>
            </label>
          </div>
        </div>

        {/* Price */}
        <div className='pb-2'>
          <div className='flex items-center justify-between mb-5 cursor-pointer group'>
            <h3 className='text-[10px] font-bold tracking-widest uppercase text-black dark:text-white'>
              Price
            </h3>
            <span className='material-symbols-outlined text-[16px] text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
              remove
            </span>
          </div>
          <div className='space-y-3'>
            {priceOptions.map((opt, idx) => (
              <label
                key={idx}
                className='flex items-center space-x-3 cursor-pointer group'
              >
                <div className='relative flex items-center justify-center'>
                  <input
                    checked={priceRange === opt.value}
                    onChange={() => setPriceRange(opt.value)}
                    className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                    name='price'
                    type='radio'
                  />
                  <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
                </div>
                <span
                  className={`text-xs transition-colors ${priceRange === opt.value ? 'text-black dark:text-white group-hover:opacity-70' : 'text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white'}`}
                >
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Size */}
      </div>
    </aside>
  );
}
