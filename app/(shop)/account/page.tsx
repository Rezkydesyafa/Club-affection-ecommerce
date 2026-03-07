'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AuthModal from '@/components/auth/AuthModal';

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist'>('orders');
  const [showAuthModal, setShowAuthModal] = useState<
    'login' | 'register' | null
  >(null);

  return (
    <div className='bg-[#F7F7F7] min-h-screen pt-[130px] pb-16'>
      <div className='container mx-auto px-4 lg:px-8 max-w-5xl'>
        <h1 className='text-3xl font-display font-bold tracking-tight mb-6 text-black dark:text-white'>
          My Account
        </h1>

        {/* Promo / Auth Banner */}
        <div className='bg-white dark:bg-[#1a1a1a] p-6 lg:p-8 rounded-sm shadow-sm mb-8 flex flex-col md:flex-row items-start md:items-center justify-between border border-gray-100 dark:border-gray-800 gap-6'>
          <div className='max-w-3xl'>
            <h2 className='text-sm font-bold text-black dark:text-white mb-2 uppercase tracking-wide'>
              Enjoy Special Discounts and Stay Connected
            </h2>
            <p className='text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-medium'>
              Get access to exclusive discounts while keeping track of your
              orders and chats with ease. Stay updated on your purchases and
              engage with us seamlessly, all in one place.
            </p>
          </div>
          <div className='flex items-center gap-3 shrink-0'>
            <button
              onClick={() => setShowAuthModal('login')}
              className='px-6 py-2.5 bg-transparent border border-primary text-primary hover:bg-primary/5 dark:hover:bg-primary/10 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors'
            >
              Login
            </button>
            <button
              onClick={() => setShowAuthModal('register')}
              className='px-6 py-2.5 bg-[#1da046] hover:bg-green-700 text-white border border-[#1da046] text-xs font-bold uppercase tracking-widest rounded-sm shadow-sm transition-colors'
            >
              Signup
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className='bg-white dark:bg-[#1a1a1a] rounded-sm shadow-sm border border-gray-100 dark:border-gray-800 min-h-[500px]'>
          {/* Tabs */}
          <div className='flex border-b border-gray-200 dark:border-gray-800'>
            <button
              onClick={() => setActiveTab('orders')}
              className={`flex-1 text-center py-4 text-xs font-bold tracking-widest uppercase transition-colors relative ${
                activeTab === 'orders'
                  ? 'text-black dark:text-white'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              Orders
              {activeTab === 'orders' && (
                <div className='absolute bottom-[-1px] left-0 w-full h-0.5 bg-black dark:bg-white'></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`flex-1 text-center py-4 text-xs font-bold tracking-widest uppercase transition-colors relative ${
                activeTab === 'wishlist'
                  ? 'text-black dark:text-white'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
            >
              Wishlist
              {activeTab === 'wishlist' && (
                <div className='absolute bottom-[-1px] left-0 w-full h-0.5 bg-black dark:bg-white'></div>
              )}
            </button>
          </div>

          {/* Tab Content */}
          <div className='p-6 lg:p-8 h-full flex flex-col'>
            {activeTab === 'orders' && (
              <>
                <div className='flex justify-between items-center mb-16'>
                  <h3 className='text-sm font-bold text-black dark:text-white tracking-wide'>
                    My Orders (0)
                  </h3>
                  <div className='relative'>
                    <select className='appearance-none bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-xs font-bold text-black dark:text-white py-2 pl-4 pr-10 rounded-sm cursor-pointer outline-none focus:border-black hover:border-black transition-colors'>
                      <option>All status</option>
                      <option>Pending</option>
                      <option>Processing</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                    </select>
                    <span className='absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-[18px] text-black dark:text-white'>
                      expand_more
                    </span>
                  </div>
                </div>

                <div className='flex-1 flex flex-col items-center justify-center text-center opacity-60 m-auto mt-20 mb-32'>
                  <span className='material-symbols-outlined text-5xl text-gray-400 dark:text-gray-500 mb-4 font-light'>
                    package_2
                  </span>
                  <p className='text-sm font-bold text-black dark:text-white tracking-wide mb-1'>
                    No Orders Found
                  </p>
                  <p className='text-[11px] text-gray-500 dark:text-gray-400'>
                    Place an order to see it listed here.
                  </p>
                </div>
              </>
            )}

            {activeTab === 'wishlist' && (
              <div className='flex-1 flex flex-col items-center justify-center text-center opacity-60 m-auto mt-32 mb-32'>
                <span className='material-symbols-outlined text-5xl text-gray-400 dark:text-gray-500 mb-4 font-light'>
                  favorite
                </span>
                <p className='text-sm font-bold text-black dark:text-white tracking-wide mb-1'>
                  Your Wishlist is Empty
                </p>
                <p className='text-[11px] text-gray-500 dark:text-gray-400'>
                  Save items you love here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auth Modal (Login/Register) */}
      <AuthModal
        isOpen={showAuthModal !== null}
        initialMode={showAuthModal || 'login'}
        onClose={() => setShowAuthModal(null)}
      />
    </div>
  );
}
