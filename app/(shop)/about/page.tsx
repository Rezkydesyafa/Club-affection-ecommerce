'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface FAQItem {
  question: string;
  answer: React.ReactNode;
}

const faqs: FAQItem[] = [
  {
    question: 'Why buy from us',
    answer: (
      <>
        <p className='font-bold mb-1 text-black dark:text-white text-base'>
          Why Buy from Club Affection?
        </p>
        <p>
          We ensure high-quality products, transparent pricing, free shipping,
          easy returns, and reliable customer service to enhance your shopping
          experience.
        </p>
      </>
    ),
  },
  {
    question: 'How to Shop',
    answer: (
      <p>
        Browse our collection, select your desired size and quantity, and click
        "Add to Cart". Proceed to checkout to complete your purchase securely.
      </p>
    ),
  },
  {
    question: 'Track Your Order',
    answer: (
      <p>
        Once your order is shipped, you will receive a tracking number via
        email. You can use this number to check your delivery status on our
        shipping partner's website.
      </p>
    ),
  },
  {
    question: 'Contact Support',
    answer: (
      <p>
        You can reach our support team through the WhatsApp chat on any product
        page, or email us at support@clubaffection.com.
      </p>
    ),
  },
  {
    question: 'Account Security Tips',
    answer: (
      <p>
        Never share your account password. We will never ask for your password
        via email or phone. Always ensure you are on our official website before
        logging in.
      </p>
    ),
  },
];

export default function AboutPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className='container mx-auto px-4 lg:px-8 pt-[130px] pb-16 max-w-4xl'>
      {/* About Section */}
      <div className='mb-20 text-center max-w-2xl mx-auto'>
        <h1 className='text-3xl font-display font-bold tracking-tight mb-6 uppercase'>
          About Club Affection
        </h1>
        <div className='space-y-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed'>
          <p>
            Club Affection is a contemporary streetwear brand based in Jakarta,
            Indonesia. We combine modern aesthetics with urban culture to create
            clothing that speaks to the bold and expressive.
          </p>
          <p>
            Founded in 2020, we are committed to quality craftsmanship,
            sustainable materials, and designs that push boundaries.
          </p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className='mt-12'>
        <div className='text-center mb-10'>
          <h2 className='text-2xl font-display font-medium text-black dark:text-white'>
            Shopping Instructions (FAQ)
          </h2>
        </div>

        <div className='space-y-0'>
          {faqs.map((faq, index) => (
            <div
              key={index}
              className='border-b border-gray-200 dark:border-gray-800 last:border-b-0'
            >
              <button
                onClick={() => toggleFAQ(index)}
                className='w-full flex justify-between items-center py-6 text-left focus:outline-none group'
              >
                <span className='font-bold text-sm sm:text-base text-black dark:text-white transition-colors tracking-wide'>
                  {faq.question}
                </span>
                <span
                  className={`material-symbols-outlined text-black dark:text-white transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`}
                >
                  expand_more
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? 'max-h-96 opacity-100 pb-6'
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className='text-sm text-gray-700 dark:text-gray-300 leading-relaxed pr-8'>
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className='mt-16 text-center pt-8 border-t border-gray-100 dark:border-gray-800'>
        <Link
          href='/products'
          className='inline-flex items-center text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black dark:hover:text-white transition-colors'
        >
          <span className='material-symbols-outlined mr-2 text-sm'>
            arrow_back
          </span>
          Explore our collection
        </Link>
      </div>
    </div>
  );
}
