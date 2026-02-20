'use client';

import React from 'react';
import Link from 'next/link';
import { FOOTER_LINKS, SOCIAL_LINKS } from '@/data/navigation';

export default function Footer() {
  return (
    <footer className='bg-black text-white py-24 border-t border-gray-900 transition-colors duration-300'>
      <div className='max-w-5xl mx-auto px-6 text-center'>
        {/* Brand */}
        <h2 className='text-2xl font-normal tracking-[0.4em] uppercase mb-12 font-sans text-white selection:bg-white selection:text-black'>
          Club Affection
        </h2>

        {/* Navigation - Minimalist Row */}
        <nav className='flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16 text-[10px] font-medium uppercase tracking-[0.2em] text-gray-400'>
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className='hover:text-white transition-colors duration-500 hover:tracking-[0.25em]'
            >
              {link.label}
            </Link>
          ))}
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className='hover:text-white transition-colors duration-500 hover:tracking-[0.25em]'
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Copyright */}
        <div className='text-[9px] text-gray-600 font-medium tracking-[0.15em] uppercase opacity-80'>
          &copy; {new Date().getFullYear()} Club Affection / Est. 2020 / Jakarta
        </div>
      </div>
    </footer>
  );
}
