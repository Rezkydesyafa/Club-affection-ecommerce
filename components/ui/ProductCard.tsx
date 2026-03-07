'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
  variant?: 'catalog' | 'home';
}

export default function ProductCard({
  product,
  variant = 'catalog',
}: ProductCardProps) {
  const slug = product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return (
    <Link
      href={`/products/${slug}`}
      className={`group flex flex-col bg-white dark:bg-gray-900 rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-800 ${
        !product.soldOut ? 'cursor-pointer' : ''
      } ${product.soldOut ? 'opacity-75 pointer-events-none' : ''}`}
    >
      {/* Image Container */}
      <div className='relative aspect-3/4 w-full bg-white dark:bg-gray-900 flex items-center justify-center overflow-hidden'>
        {/* Sold Out Badge */}
        {product.soldOut && (
          <div className='absolute top-4 left-4 z-20'>
            <span className='bg-black text-white text-[10px] font-extrabold px-3 py-1.5 uppercase tracking-widest'>
              Sold Out
            </span>
          </div>
        )}

        {/* Primary Badge (Hide if Sold Out) */}
        {!product.soldOut && product.badge && (
          <div className='absolute bottom-4 left-4 z-10'>
            {product.badge === 'Free' || product.badge === 'FREE SHIPPING' ? (
              <Image
                src='/freeshiping.svg'
                alt='Free Shipping'
                width={90}
                height={42}
                className='w-[55px] h-auto object-contain drop-shadow-sm'
              />
            ) : (
              <span
                className={`${product.badgeColor || 'bg-black text-white'} text-[10px] font-extrabold px-2 py-1 uppercase tracking-widest italic`}
              >
                {product.badge}
              </span>
            )}
          </div>
        )}

        {/* Product Image */}
        <div className='relative w-full h-full transition-transform duration-700 group-hover:scale-105'>
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover drop-shadow-sm ${product.blend ? 'mix-blend-multiply dark:mix-blend-normal' : ''} ${product.soldOut ? 'grayscale-50 opacity-80' : ''}`}
            sizes='(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw'
          />
        </div>

        {/* Slide-Up Buy Button Overlay (Hide if Sold Out) */}
        {!product.soldOut && (
          <div className='absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20'>
            <button className='bg-[#1da046] hover:bg-green-700 text-white w-full font-bold text-xs py-4 uppercase tracking-widest transition-colors shadow-md'>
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
    </Link>
  );
}
