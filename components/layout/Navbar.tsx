'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import SearchDrawer from '@/components/features/search/SearchDrawer';
import { useCartStore } from '@/store/useCartStore';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  
  const { getTotalItems } = useCartStore();

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = pathname === '/';
  const isCart = pathname === '/cart';
  const isTransparent = isHome && !isScrolled;

  if (isCart) {
    return null;
  }

  return (
    <>
      {/* Fixed Top Bar */}
      <div className='fixed top-0 left-0 right-0 h-[48px] bg-black text-white flex items-center justify-center text-sm font-medium tracking-wide z-50'>
        <Link href='/' className='hover:opacity-75 transition-opacity'>
          Club Affection Official
        </Link>
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed top-[48px] right-0 z-40 transition-all duration-300 ${
          isHome ? 'left-0 lg:left-64' : 'left-0'
        } ${
          isTransparent
            ? 'bg-transparent text-white'
            : 'bg-white dark:bg-gray-900 text-black dark:text-white '
        }`}
      >
        <div
          className={`
          max-w-[1300px] mx-auto w-full flex items-center justify-between h-[60px] px-4 sm:px-8 xl:px-12
        `}
        >
          {/* Left: Search & Navigation */}
          <div className='flex items-center gap-6'>
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`${isHome ? 'lg:hidden ' : ''}${isTransparent ? 'text-white' : 'text-black dark:text-white'} hover:opacity-70 transition-opacity flex items-center`}
            >
              <span className='material-symbols-outlined text-2xl'>search</span>
            </button>

            {/* Desktop Navigation */}
            <nav
              className={`${isHome ? 'hidden' : 'hidden lg:flex'} items-center gap-6 text-sm font-medium tracking-wide`}
            >
              <Link
                href='/products'
                className='hover:opacity-75 transition-opacity uppercase'
              >
                Product
              </Link>
              <div className='relative group cursor-pointer py-4'>
                <div className='flex items-center gap-1 hover:opacity-75 transition-opacity uppercase'>
                  <span>Men</span>
                  <span className='material-symbols-outlined text-lg'>
                    expand_more
                  </span>
                </div>

                {/* Mega Menu Dropdown */}
                <div className='absolute left-0 top-full -mt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 w-max z-50 pointer-events-none group-hover:pointer-events-auto'>
                  <div className='bg-white dark:bg-[#1a1a1a] border border-gray-100 dark:border-gray-800 shadow-xl rounded-xl p-8 flex gap-12 text-black dark:text-white'>
                    {/* READY-TO-WEAR */}
                    <div className='flex flex-col'>
                      <h4 className='text-[13px] font-bold tracking-widest uppercase mb-5 text-black dark:text-white'>
                        Ready-To-Wear
                      </h4>
                      <div className='flex flex-col gap-3 font-normal text-sm'>
                        <Link
                          href='/products?category=jackets'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Jackets
                        </Link>
                        <Link
                          href='/products?category=t-shirts'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          T-shirts
                        </Link>
                        <Link
                          href='/products?category=hoodies'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Hoodies
                        </Link>
                        <Link
                          href='/products?category=tops-shirts'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Tops & shirts
                        </Link>
                        <Link
                          href='/products?category=pants'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Pants
                        </Link>
                      </div>
                    </div>

                    {/* SHOES */}
                    <div className='flex flex-col'>
                      <h4 className='text-[13px] font-bold tracking-widest uppercase mb-5 text-black dark:text-white'>
                        Shoes
                      </h4>
                      <div className='flex flex-col gap-3 font-normal text-sm'>
                        <Link
                          href='/products?category=boots'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Boots
                        </Link>
                      </div>
                    </div>

                    {/* ACCESSORIES */}
                    <div className='flex flex-col'>
                      <h4 className='text-[13px] font-bold tracking-widest uppercase mb-5 text-black dark:text-white'>
                        Accessories
                      </h4>
                      <div className='flex flex-col gap-3 font-normal text-sm'>
                        <Link
                          href='/products?category=wallets'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Wallets
                        </Link>
                        <Link
                          href='/products?category=cap-hat'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Cap & Hat
                        </Link>
                        <Link
                          href='/products?category=bags'
                          className='text-gray-500 dark:text-gray-400 hover:text-black dark:hover:text-white transition-colors'
                        >
                          Bags
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </nav>

            {/* Mobile Menu Trigger */}
            <button className='lg:hidden'>
              <span className='material-symbols-outlined'>menu</span>
            </button>
          </div>

          {/* Right: Icons */}
          <div className='flex items-center space-x-6'>
            <button
              onClick={() => setIsSearchOpen(true)}
              className={`hidden ${isHome ? 'lg:block' : 'lg:hidden'} hover:opacity-70 transition-opacity`}
            >
              <span className='material-symbols-outlined text-2xl'>search</span>
            </button>

            <Link
              href='/account'
              className='hover:opacity-70 transition-opacity'
            >
              <span className='material-symbols-outlined text-2xl'>person</span>
            </Link>

            <Link href='/cart' className='relative cursor-pointer group hover:opacity-70 transition-opacity'>
              <span className='material-symbols-outlined text-2xl'>
                shopping_bag
              </span>
              {mounted && getTotalItems() > 0 && (
                <span className='absolute -top-1 -right-2 bg-green-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full'>
                  {getTotalItems()}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Search Overlay/Drawer */}
      <SearchDrawer
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
