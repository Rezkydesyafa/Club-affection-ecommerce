'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import { Product } from '@/types/product';

interface SearchDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchDrawer({ isOpen, onClose }: SearchDrawerProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Handle focus when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  // Handle search logic
  useEffect(() => {
    if (query.trim() === '') {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const filtered = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lowerQuery) ||
        (p.description && p.description.toLowerCase().includes(lowerQuery)),
    );
    setResults(filtered);
  }, [query]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-60 bg-black/60 tran sition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Centered Popup Modal */}
      <div className='fixed inset-0 z-70 flex items-start justify-center pt-[12vh] px-4 pb-4 pointer-events-none'>
        <div
          className={`pointer-events-auto w-full max-w-[600px] max-h-[60vh] bg-white dark:bg-[#1a1a1a] rounded-[16px] shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-4'}`}
        >
          {/* Header (Search Input) */}
          <div className='flex items-center gap-4 py-4 px-4 lg:px-6 border-b border-gray-100 dark:border-gray-800 shrink-0'>
            <span className='material-symbols-outlined text-gray-400 text-3xl font-light'>
              search
            </span>
            <input
              ref={inputRef}
              type='text'
              placeholder='Search products...'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className='flex-1 bg-transparent text-black dark:text-white text-lg md:text-xl font-display  focus:outline-none placeholder:text-gray-300 dark:placeholder:text-gray-600'
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className='text-gray-400 hover:text-black dark:hover:text-white transition-colors p-2'
              >
                <span className='material-symbols-outlined text-xl'>close</span>
              </button>
            )}
            <button
              onClick={onClose}
              className='ml-4 p-2.5 shrink-0 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 rounded-full transition-colors text-black dark:text-white'
            >
              <span className='material-symbols-outlined text-2xl block'>
                close
              </span>
            </button>
          </div>

          {/* Content Region */}
          <div className='flex-1 overflow-y-auto p-4 lg:p-4 custom-scrollbar'>
            {/* Default Content if no query */}
            {!query && (
              <div className='py-2'>
                <h3 className='text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-6'>
                  Popular Searches
                </h3>
                <div className='flex flex-wrap gap-3'>
                  {[
                    'T-Shirt',
                    'Tanktop',
                    'Black',
                    'Streetwear',
                    'Heavyweight',
                  ].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className='text-sm px-6 py-3 border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white text-black dark:text-white rounded-full transition-colors font-medium'
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* No Results found */}
            {query && results.length === 0 && (
              <div className='py-10 flex flex-col items-center justify-center text-center opacity-60'>
                <span className='material-symbols-outlined text-5xl mb-4 text-gray-300 dark:text-gray-600 font-light'>
                  search_off
                </span>
                <p className='text-lg font-bold text-black dark:text-white'>
                  No products found
                </p>
                <p className='text-sm text-gray-500 mt-2 max-w-[300px]'>
                  We couldn't find anything matching "{query}". Try different
                  keywords.
                </p>
              </div>
            )}

            {/* Results List */}
            {results.length > 0 && (
              <div>
                <div className='flex items-center justify-between mb-4'>
                  <h3 className='text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500'>
                    Products ({results.length})
                  </h3>
                  {results.length > 8 && (
                    <button
                      onClick={onClose}
                      className='text-xs font-medium uppercase tracking-widest text-black dark:text-white hover:opacity-70 transition-opacity flex items-center gap-1'
                    >
                      View All{' '}
                      <span className='material-symbols-outlined text-sm'>
                        arrow_forward
                      </span>
                    </button>
                  )}
                </div>

                <div className='flex flex-col'>
                  {results.slice(0, 8).map((product) => {
                    const slug = product.name
                      .toLowerCase()
                      .replace(/[^a-z0-9]+/g, '-')
                      .replace(/(^-|-$)+/g, '');

                    return (
                      <Link
                        key={product.id}
                        href={`/products/${slug}`}
                        onClick={onClose}
                        className='group flex items-center gap-4 py-4 border-b border-gray-100 dark:border-gray-800 last:border-0 hover:bg-gray-50 dark:hover:bg-[#202020] transition-colors px-3 rounded-xl'
                      >
                        <div className='relative w-[100px] h-[70px] bg-gray-100 dark:bg-gray-900 rounded-lg overflow-hidden shrink-0'>
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className='object-cover group-hover:scale-105 transition-transform duration-500 ease-out'
                          />
                        </div>
                        <div className='flex flex-col justify-center gap-1.5'>
                          <h4 className='text-sm md:text-base font-bold text-black dark:text-white group-hover:underline underline-offset-4 decoration-1 line-clamp-2 leading-snug'>
                            {product.name}
                          </h4>
                          <p className='text-sm font-medium text-gray-500'>
                            {product.price}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
