'use client';

import React, { useState, useEffect } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  initialMode: 'login' | 'register';
  onClose: () => void;
}

export default function AuthModal({
  isOpen,
  initialMode,
  onClose,
}: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'forgot_password'>(
    initialMode,
  );

  // Update mode if initialMode changes while open
  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4'>
      <div className='bg-white dark:bg-[#1a1a1a] p-5 sm:p-6 rounded-[20px] shadow-2xl w-[92%] max-w-[340px] sm:max-w-[400px] relative animate-in fade-in zoom-in duration-200'>
        {/* Header & Close Button */}
        <div className='flex justify-between items-center mb-5'>
          <h3 className='text-xl font-bold tracking-tight text-black dark:text-white'>
            {mode === 'register'
              ? 'Register'
              : mode === 'forgot_password'
                ? 'Forgot Password'
                : 'Login'}
          </h3>
          <button
            onClick={onClose}
            className='text-black dark:text-white hover:opacity-70 transition-opacity'
          >
            <span className='material-symbols-outlined text-2xl font-light'>
              close
            </span>
          </button>
        </div>

        {/* Subtitle */}
        <p className='text-xs text-black dark:text-gray-300 font-medium mb-6 leading-relaxed pr-2'>
          {mode === 'register'
            ? 'Create account to be our member to earn points, get free vouchers, and hear our news earlier.'
            : mode === 'forgot_password'
              ? 'Enter your registered email or phone number to reset your password.'
              : 'Login to access your orders, wishlist, and exclusive member benefits.'}
        </p>

        {/* Input Fields For Register */}
        {mode === 'register' && (
          <div className='space-y-3 mb-4'>
            <div className='relative'>
              <input
                type='text'
                placeholder='Your Full Name*'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 px-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-lg font-light'>
                person
              </span>
              <input
                type='text'
                placeholder='Your email/phone number'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 pl-10 pr-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-lg font-light'>
                lock
              </span>
              <input
                type='password'
                placeholder='Password'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 pl-10 pr-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>

            {/* Birthday Selection */}
            <div className='mt-6 mb-5'>
              <label className='block text-xs font-bold text-black dark:text-white mb-2'>
                My Birthday
              </label>
              <div className='flex gap-2 relative'>
                {/* Decorative Line behind birthday */}
                <div className='absolute top-3 left-[80px] right-0 h-[1px] bg-gray-100 dark:bg-gray-800 -z-10'></div>
                <div className='relative flex-1'>
                  <select className='w-full appearance-none border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-xs py-2.5 pl-3 pr-8 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors text-gray-600 dark:text-gray-300'>
                    <option value=''>Day</option>
                    {[...Array(31)].map((_, i) => (
                      <option key={i}>{i + 1}</option>
                    ))}
                  </select>
                  <span className='absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-sm'>
                    expand_more
                  </span>
                </div>
                <div className='relative flex-1'>
                  <select className='w-full appearance-none border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-xs py-2.5 pl-3 pr-8 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors text-gray-600 dark:text-gray-300'>
                    <option value=''>Month</option>
                    {[
                      'Jan',
                      'Feb',
                      'Mar',
                      'Apr',
                      'May',
                      'Jun',
                      'Jul',
                      'Aug',
                      'Sep',
                      'Oct',
                      'Nov',
                      'Dec',
                    ].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                  <span className='absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-sm'>
                    expand_more
                  </span>
                </div>
                <div className='relative flex-1'>
                  <select className='w-full appearance-none border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-xs py-2.5 pl-3 pr-8 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors text-gray-600 dark:text-gray-300'>
                    <option value=''>Year</option>
                    {[...Array(50)].map((_, i) => (
                      <option key={i}>{2024 - i}</option>
                    ))}
                  </select>
                  <span className='absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none material-symbols-outlined text-sm'>
                    expand_more
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Input Fields For Login */}
        {mode === 'login' && (
          <div className='space-y-3 mb-6'>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-lg font-light'>
                person
              </span>
              <input
                type='text'
                placeholder='Email/Phone number'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 pl-10 pr-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-lg font-light'>
                lock
              </span>
              <input
                type='password'
                placeholder='Password'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 pl-10 pr-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>
            <div className='text-right'>
              <button
                onClick={() => setMode('forgot_password')}
                className='text-[11px] font-bold text-gray-500 hover:text-black dark:hover:text-white transition-colors'
              >
                Forgot Password?
              </button>
            </div>
          </div>
        )}

        {/* Input Fields For Forgot Password */}
        {mode === 'forgot_password' && (
          <div className='space-y-3 mb-6'>
            <div className='relative'>
              <span className='absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-gray-400 text-lg font-light'>
                email
              </span>
              <input
                type='text'
                placeholder='Email/Phone number'
                className='w-full border border-gray-200 dark:border-gray-700 bg-transparent text-xs py-3 pl-10 pr-4 rounded-[12px] focus:outline-none focus:border-black dark:focus:border-white transition-colors placeholder:text-gray-400'
              />
            </div>
          </div>
        )}

        {/* CTA Button */}
        <button className='w-full py-3 bg-[#A8DAB5] hover:bg-[#8ec39c] text-white font-bold text-sm rounded-[12px] transition-colors mb-5'>
          {mode === 'register'
            ? 'Create New Account'
            : mode === 'forgot_password'
              ? 'Send Reset Link'
              : 'Login Now'}
        </button>

        {/* Toggle Switch */}
        <div className='text-center text-xs font-medium text-black dark:text-gray-300'>
          {mode === 'register' || mode === 'forgot_password' ? (
            <>
              Already have account?{' '}
              <button
                onClick={() => setMode('login')}
                className='font-bold hover:underline'
              >
                Login here
              </button>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <button
                onClick={() => setMode('register')}
                className='font-bold hover:underline'
              >
                Register here
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
