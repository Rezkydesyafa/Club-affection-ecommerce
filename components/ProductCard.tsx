'use client';

import React from 'react';
import Image from 'next/image';

export interface Product {
  id: number;
  name: string;
  price: string;
  image: string;
  badge?: string;
  badgeColor?: string;
  secondaryBadge?: string;
  secondaryBadgeColor?: string;
  action?: string; // 'Buy' or 'Notify Me'
  blend?: boolean;
  opacity?: boolean;
}

interface ProductCardProps {
  product: Product;
  variant?: 'catalog' | 'home';
}

export default function ProductCard({
  product,
  variant = 'catalog',
}: ProductCardProps) {
  return (
    <div
      className={`group flex flex-col bg-white dark:bg-gray-900 rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-800 ${variant === 'home' ? 'cursor-pointer' : ''}`}
    >
      {/* Image Container */}
      <div className='relative aspect-[4/5] w-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden'>
        {/* Primary Badge */}
        {product.badge && (
          <div className='absolute bottom-4 left-4 z-10'>
            <span
              className={`${product.badge === 'Free' ? 'bg-[#1d4ed8] text-[#facc15]' : product.badgeColor || 'bg-black text-white'} text-[10px] font-extrabold px-2 py-1 uppercase tracking-widest italic`}
            >
              {product.badge}
            </span>
          </div>
        )}

        {/* Product Image */}
        <div className='relative w-full h-full transition-transform duration-700 group-hover:scale-105'>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover drop-shadow-sm ${product.blend ? 'mix-blend-multiply dark:mix-blend-normal' : ''}`}
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
        </div>

        {/* Slide-Up Buy Button Overlay (Inside Image Area) */}
        {(product.action === 'Buy' || variant === 'home') && (
          <div className='absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20'>
            <button
              className={`${product.action === 'Notify Me' ? 'bg-[#1da046] hover:bg-green-700' : 'bg-[#1da046] hover:bg-green-700'} text-white w-full font-bold text-xs py-4 uppercase tracking-widest transition-colors shadow-md`}
            >
              {product.action || 'Buy'}
            </button>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className='p-5 text-center bg-white dark:bg-gray-900 flex flex-col items-center justify-end flex-1 border-t border-gray-50 dark:border-gray-800'>
        <h3 className='text-xs font-bold uppercase tracking-widest text-gray-900 dark:text-white mb-2 line-clamp-2'>
          {product.name}
        </h3>
        <p className='text-xs font-bold text-gray-900 dark:text-gray-100'>
          {product.price}
        </p>
      </div>
    </div>
  );
}
