'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Icon } from '@iconify/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import { useCartStore } from '@/store/useCartStore';
import CartItemCard from '@/components/features/cart/CartItemCard';
import { PRODUCTS } from '@/data/products';

// Get a few actual products to serve as "Recently Ordered" recommendations
const RECENTLY_ORDERED = PRODUCTS.slice(0, 5).map((product) => ({
  id: product.id.toString(),
  name: product.name,
  price:
    typeof product.price === 'string'
      ? parseInt(product.price.replace(/[^0-9]/g, ''), 10)
      : product.price,
  image: product.image,
  slug: product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, ''),
}));

export default function CartPage() {
  const { items, getTotalItems, getTotalPrice } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const swiperRef = useRef<SwiperType>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className='min-h-screen bg-white' />; // Prevent hydration mismatch
  }

  const subtotal = getTotalPrice();
  const totalItems = getTotalItems();

  return (
    <div className='min-h-screen bg-white pb-32'>
      {/* Header (Back nav) - Assuming global layout might not have this specific to cart */}
      <header className='border-b border-gray-100 flex items-center px-4 py-4 md:px-8'>
        <Link
          href='/'
          className='flex items-center gap-2 hover:bg-gray-50 px-2 py-1 rounded-md transition-colors'
        >
          <Icon icon='lucide:arrow-left' className='w-5 h-5 text-gray-800' />
          <span className='font-medium text-sm text-gray-800 tracking-wide'>
            Club Affection.official
          </span>
        </Link>
      </header>

      <main className='max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8'>
        <h1 className='text-2xl font-bold text-center mb-8 tracking-wide'>
          Cart
        </h1>

        {/* Free Shipping Notice */}
        <div className='bg-gray-50 rounded-lg p-4 mb-8 text-center border border-gray-100 shadow-sm'>
          <p className='text-[12px] font-medium text-gray-800 mb-3'>
            Hooray! You get Free Shipping discount and will be applied on
            Checkout page
          </p>
          <div className='w-full bg-gray-200 h-2 rounded-full overflow-hidden'>
            <div className='bg-black h-full w-full rounded-full'></div>
          </div>
        </div>

        {/* Cart Items List */}
        <div className='mb-12'>
          {items.length === 0 ? (
            <div className='text-center py-12 text-gray-500 text-sm'>
              Your cart is currently empty.
            </div>
          ) : (
            <div className='flex flex-col'>
              {items.map((item) => (
                <CartItemCard key={`${item.id}-${item.variant}`} {...item} />
              ))}
            </div>
          )}
        </div>

        {/* Info Bar */}
        <div className='grid grid-cols-2 bg-gray-50 border border-gray-100 py-6 px-4 mb-12'>
          <div className='flex flex-col items-center justify-center gap-2 border-r border-gray-200'>
            <Icon icon='lucide:credit-card' className='w-5 h-5 text-gray-400' />
            <span className='text-[11px] text-gray-500 uppercase tracking-wide'>
              Secure payment
            </span>
          </div>
          <div className='flex flex-col items-center justify-center gap-2'>
            <Icon
              icon='lucide:shield-check'
              className='w-5 h-5 text-gray-400'
            />
            <span className='text-[11px] text-gray-500 uppercase tracking-wide'>
              Privacy protection
            </span>
          </div>
        </div>

        {/* Recently Ordered Carousel */}
        <div className='mb-12'>
          <div className='flex items-center justify-between mb-6'>
            <h2 className='text-[14px] font-medium tracking-wide'>
              Recently Ordered
            </h2>
            <div className='flex items-center gap-2 text-gray-400'>
              <button
                onClick={() => swiperRef.current?.slidePrev()}
                className='hover:text-black transition-colors'
              >
                <Icon icon='lucide:chevron-left' className='w-5 h-5' />
              </button>
              <button
                onClick={() => swiperRef.current?.slideNext()}
                className='hover:text-black transition-colors'
              >
                <Icon icon='lucide:chevron-right' className='w-5 h-5' />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation]}
            spaceBetween={16}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 3 },
              768: { slidesPerView: 4 },
            }}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            className='pb-4'
          >
            {RECENTLY_ORDERED.map((item) => (
              <SwiperSlide key={item.id}>
                <Link
                  href={`/products/${item.slug}`}
                  className='flex flex-col gap-3 group'
                >
                  <div className='aspect-3/4 bg-[#f5f5f5] w-full relative group cursor-pointer overflow-hidden'>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'
                    />
                    <button
                      onClick={(e) => {
                        e.preventDefault(); // Prevent navigating if they just want to add to cart
                        // You could wire this up to addToCart directly if needed
                      }}
                      className='absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full items-center justify-center flex shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10 hover:bg-black hover:text-white'
                    >
                      <Icon icon='lucide:shopping-bag' className='w-4 h-4' />
                    </button>
                  </div>
                  <div>
                    <h3 className='text-[11px] font-medium tracking-wide uppercase line-clamp-2 min-h-[32px]'>
                      {item.name}
                    </h3>
                    <p className='text-[11px] font-medium mt-1'>
                      Rp {item.price.toLocaleString('id-ID')}
                    </p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </main>

      {/* Sticky Checkout Footer */}
      {items.length > 0 && (
        <div className='fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 py-4 px-4 shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.05)] z-50'>
          <div className='max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4'>
            <div className='flexitems-center text-sm font-medium w-full sm:w-auto text-center sm:text-left'>
              <span className='text-gray-500 mr-2'>
                Total Price ({totalItems}):
              </span>
              <span className='text-base tracking-wide font-bold'>
                Rp {subtotal.toLocaleString('id-ID')}
              </span>
            </div>
            <Link 
              href="/checkout"
              className='flex items-center justify-center w-full sm:w-[200px] bg-[#1a9b55] hover:bg-[#158045] text-white font-medium py-3 px-6 rounded-lg transition-colors text-[14px] tracking-wide'
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
