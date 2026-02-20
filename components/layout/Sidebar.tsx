'use client';

import React from 'react';

export default function Sidebar() {
  return (
    <aside className='w-full lg:w-[220px] shrink-0 space-y-12 hidden lg:block'>
      <div className='space-y-10'>
        {/* Search */}
        <div className='relative group'>
          <span className='absolute inset-y-0 left-0 flex items-center text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
            <span className='material-symbols-outlined text-[18px]'>
              search
            </span>
          </span>
          <input
            className='w-full py-2 pl-8 pr-4 text-xs tracking-wider border-b border-gray-200 dark:border-gray-800 bg-transparent focus:border-black dark:focus:border-white placeholder-gray-400 outline-none transition-colors'
            placeholder='FIND PRODUCTS...'
            type='text'
          />
        </div>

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
                  defaultChecked
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='product_type'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span className='text-xs text-black dark:text-white group-hover:opacity-70 transition-opacity'>
                All Products
              </span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='product_type'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span className='text-xs text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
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
                  defaultChecked
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='availability'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span className='text-xs text-black dark:text-white group-hover:opacity-70 transition-opacity'>
                All
              </span>
            </label>
            <label className='flex items-center space-x-3 cursor-pointer group'>
              <div className='relative flex items-center justify-center'>
                <input
                  className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                  name='availability'
                  type='radio'
                />
                <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
              </div>
              <span className='text-xs text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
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
                <div className='relative flex items-center justify-center'>
                  <input
                    className='peer w-3.5 h-3.5 appearance-none rounded-full border border-gray-300 checked:border-black dark:checked:border-white transition-all cursor-pointer'
                    name='price'
                    type='radio'
                  />
                  <div className='absolute w-1.5 h-1.5 rounded-full bg-black dark:bg-white opacity-0 peer-checked:opacity-100 transition-opacity'></div>
                </div>
                <span className='text-xs text-gray-500 dark:text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Size */}
        <div className='pb-2'>
          <div className='flex items-center justify-between mb-5 cursor-pointer group'>
            <h3 className='text-[10px] font-bold tracking-widest uppercase text-black dark:text-white'>
              Size
            </h3>
            <span className='material-symbols-outlined text-[16px] text-gray-400 group-hover:text-black dark:group-hover:text-white transition-colors'>
              remove
            </span>
          </div>
          <div className='flex flex-wrap gap-2.5'>
            {['S', 'M', 'L', 'XL', '2', '39', '40', '41', '42', '43', '44'].map(
              (size) => (
                <button
                  key={size}
                  className='h-[34px] min-w-[34px] px-2 flex items-center justify-center border border-gray-200 dark:border-gray-800 text-[10px] tracking-widest font-bold rounded-sm hover:border-black hover:text-white hover:bg-black dark:hover:bg-white dark:hover:text-black transition-all bg-transparent text-gray-500 dark:text-gray-400'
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
