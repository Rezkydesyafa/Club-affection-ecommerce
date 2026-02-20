'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface NavbarProps {
  variant?: 'transparent' | 'solid';
}

export default function Navbar({ variant = 'solid' }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = variant === 'transparent';
  // If we are on Home (transparent variant), we use the scroll state to toggle styles.
  // If we are on Catalog (solid), we always use the solid white/dark style.
  const isTransparent = isHome && !isScrolled;

  return (
    <>
      {/* Fixed Top Bar */}
      <div className='fixed top-0 left-0 right-0 h-[48px] bg-black text-white flex items-center justify-center text-sm font-medium tracking-wide z-50'>
        Club Affection Official
      </div>

      {/* Main Navbar */}
      <header
        className={`
        fixed top-[48px] right-0 z-40 transition-all duration-300 left-0 lg:left-64
        ${
          isTransparent
            ? 'bg-transparent text-white'
            : 'bg-white dark:bg-gray-900 text-black dark:text-white '
        }
      `}
      >
        <div
          className={`
          flex items-center justify-between h-[60px] px-4 lg:px-12
        `}
        >
          {/* Left: Search & Navigation */}
          <div className='flex items-center gap-6'>
            <button
              className={`${isHome ? 'lg:hidden ' : ''}${isTransparent ? 'text-white' : 'text-black dark:text-white'} hover:opacity-70 transition-opacity`}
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
              <div className='relative group cursor-pointer'>
                <div className='flex items-center gap-1 hover:opacity-75 transition-opacity uppercase'>
                  <span>Men</span>
                  <span className='material-symbols-outlined text-lg'>
                    expand_more
                  </span>
                </div>
              </div>
            </nav>

            {/* Mobile Menu Trigger (replaces nav on small screens) */}
            <button className='lg:hidden'>
              <span className='material-symbols-outlined'>menu</span>
            </button>
          </div>

          {/* Right: Icons */}
          <div className='flex items-center space-x-6'>
            {/* Currency */}
            <div className='flex items-center space-x-2 text-sm font-medium cursor-pointer'>
              <Image
                alt='Indonesia Flag'
                className='w-5 h-3.5 shadow-sm'
                src='https://lh3.googleusercontent.com/aida-public/AB6AXuBIYZguxFGuIyqElem0pEQRe9rO5SguqqGOMH1L_WdTP9wKbPl-Ch7AwGxD283M8-pGOEUk9wbs8uFRLyh4RXjsgPH_4Je_isY4YbSondLkAcNCiAP3pn_3AlgG3vmyCCb5SJQrCY3H1ulZPk8Uj74MMe08jsu1m2mI0-MpRN05CxE9LH2_Db3yuujNglTkkxUl6naEOZGbh2t9gwFnaIdNgw7ZBUx891r_6NJWgbP2YDCncTnGFjcg8OVoucVUR_T9m4Y83vwXJ6oc'
                width={20}
                height={14}
              />
              <span>IDR</span>
            </div>

            <button className='hidden lg:block hover:opacity-70 transition-opacity'>
              <span className='material-symbols-outlined text-2xl'>search</span>
            </button>

            <button className='hover:opacity-70 transition-opacity'>
              <span className='material-symbols-outlined text-2xl'>person</span>
            </button>

            <div className='relative cursor-pointer group hover:opacity-70 transition-opacity'>
              <span className='material-symbols-outlined text-2xl'>
                shopping_bag
              </span>
              <span className='absolute -top-1 -right-2 bg-green-500 text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full'>
                2
              </span>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
