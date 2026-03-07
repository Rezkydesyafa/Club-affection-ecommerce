'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function HomeSidebar() {
  const [openSections, setOpenSections] = useState({
    rtw: false,
    shoes: false,
    acc: false,
  });

  const toggleSection = (section: keyof typeof openSections) => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  return (
    <aside className='w-64 hidden lg:flex flex-col fixed h-[calc(100vh-48px)] pt-4 pb-8 pl-8 pr-6 bg-background-light dark:bg-background-dark z-50 border-r border-gray-100 dark:border-gray-800 top-[48px] overflow-y-auto custom-scrollbar overflow-x-hidden'>
      <div className='mb-8'>
        {/* Search Icon Placeholder */}
        <button className='focus:outline-none hover:opacity-70 transition-opacity'>
          <span className='material-symbols-outlined text-2xl font-light'>
            search
          </span>
        </button>
      </div>

      <nav className='flex flex-col gap-6 text-[14px] font-medium'>
        <Link href='/products' className='hover:opacity-70 transition-opacity'>
          Product
        </Link>

        {/* READY-TO-WEAR */}
        <div className='flex flex-col gap-4'>
          <button
            onClick={() => toggleSection('rtw')}
            className='flex items-center justify-between w-full hover:opacity-70 transition-opacity uppercase tracking-wide font-semibold whitespace-nowrap'
          >
            <span>READY-TO-WEAR</span>
            <span className='material-symbols-outlined text-lg'>
              {openSections.rtw ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {openSections.rtw && (
            <div className='flex flex-col gap-4 pl-4 font-normal text-[15px]'>
              <Link
                href='/products?category=jackets'
                className='hover:opacity-70 transition-opacity'
              >
                Jackets
              </Link>
              <Link
                href='/products?category=t-shirts'
                className='hover:opacity-70 transition-opacity'
              >
                T-shirts
              </Link>
              <Link
                href='/products?category=hoodies'
                className='hover:opacity-70 transition-opacity'
              >
                Hoodies
              </Link>
              <Link
                href='/products?category=tops-shirts'
                className='hover:opacity-70 transition-opacity'
              >
                Tops & shirts
              </Link>
              <Link
                href='/products?category=pants'
                className='hover:opacity-70 transition-opacity'
              >
                Pants
              </Link>
            </div>
          )}
        </div>

        {/* SHOES */}
        <div className='flex flex-col gap-4'>
          <button
            onClick={() => toggleSection('shoes')}
            className='flex items-center justify-between w-full hover:opacity-70 transition-opacity uppercase tracking-wide font-semibold whitespace-nowrap'
          >
            <span>SHOES</span>
            <span className='material-symbols-outlined text-lg'>
              {openSections.shoes ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {openSections.shoes && (
            <div className='flex flex-col gap-4 pl-4 font-normal text-[15px]'>
              <Link
                href='/products?category=boots'
                className='hover:opacity-70 transition-opacity'
              >
                Boots
              </Link>
            </div>
          )}
        </div>

        {/* ACCESSORIES */}
        <div className='flex flex-col gap-4'>
          <button
            onClick={() => toggleSection('acc')}
            className='flex items-center justify-between w-full hover:opacity-70 transition-opacity uppercase tracking-wide font-semibold whitespace-nowrap'
          >
            <span>ACCESSORIES</span>
            <span className='material-symbols-outlined text-lg'>
              {openSections.acc ? 'expand_less' : 'expand_more'}
            </span>
          </button>
          {openSections.acc && (
            <div className='flex flex-col gap-4 pl-4 font-normal text-[15px]'>
              <Link
                href='/products?category=wallets'
                className='hover:opacity-70 transition-opacity'
              >
                Wallets
              </Link>
              <Link
                href='/products?category=cap-hat'
                className='hover:opacity-70 transition-opacity'
              >
                Cap & Hat
              </Link>
              <Link
                href='/products?category=bags'
                className='hover:opacity-70 transition-opacity'
              >
                Bags
              </Link>
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
}
