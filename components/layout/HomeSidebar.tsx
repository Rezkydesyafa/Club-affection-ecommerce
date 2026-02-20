'use client';

import React from 'react';
import Link from 'next/link';

export default function HomeSidebar() {
  return (
    <aside className='w-64 hidden lg:flex flex-col fixed h-[calc(100vh-48px)] pt-4 pb-8 pl-8 pr-4 bg-background-light dark:bg-background-dark z-50 border-r border-gray-100 dark:border-gray-800 top-[48px]'>
      <div className='mb-8'>
        {/* <button className='focus:outline-none hover:opacity-70 transition-opacity'>
          <span className='material-symbols-outlined text-2xl'>search</span>
        </button> */}
      </div>
      <nav className='flex flex-col gap-4 text-sm font-medium'>
        <Link href='/products' className='hover:underline'>
          Product
        </Link>
        <div className='group'>
          <button className='flex items-center justify-between w-full hover:underline'>
            <span>MEN</span>
            <span className='material-symbols-outlined text-sm'>
              expand_more
            </span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
