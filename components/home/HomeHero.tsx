'use client';

import React from 'react';
import Image from 'next/image';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const SLIDES = [
  {
    id: 1,
    image: '/hero/1768838596854-NAN00041_resized2048-jpeg.webp',
    alt: 'Urban Streetwear Collection',
    title: 'NEW ARRIVALS',
    subtitle: 'Discover the latest in gothic streetwear.',
  },
  {
    id: 2,
    image: '/hero/1768838598756-NAN00029_resized2048-jpeg.webp',
    alt: 'Summer Collection 2024',
    title: 'SUMMER 2024',
    subtitle: 'Bold styles for the heat.',
  },
  {
    id: 3,
    image: '/hero/1768838603954-NAN00114_resized2048-jpeg.webp',
    alt: 'Exclusive Drops',
    title: 'EXCLUSIVE DROPS',
    subtitle: 'Limited edition pieces available now.',
  },
];

export default function HomeHero() {
  return (
    <div className='relative w-full h-[calc(100vh-48px)] group overflow-hidden bg-black'>
      <Swiper
        modules={[Autoplay, Pagination, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          renderBullet: function (index, className) {
            return (
              '<span class="' +
              className +
              ' bg-white! opacity-50! hover:opacity-100! transition-opacity w-2 h-2 rounded-full mx-1"></span>'
            );
          },
        }}
        navigation={{
          nextEl: '.swiper-button-next-custom',
          prevEl: '.swiper-button-prev-custom',
        }}
        className='w-full h-full'
      >
        {SLIDES.map((slide) => (
          <SwiperSlide key={slide.id} className='relative w-full h-full'>
            <div className='relative w-full h-full'>
              <Image
                alt={slide.alt}
                className='w-full h-full object-cover object-top transition-transform duration-[10s] hover:scale-105'
                src={slide.image}
                fill
                priority={slide.id === 1}
                sizes='100vw'
              />
            </div>

            {/* Gradient Overlay */}
            <div className='absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-white text-center p-6 lg:p-12'>
              <div className='max-w-4xl space-y-4'>
                <h2 className='text-4xl md:text-6xl font-bold tracking-[0.2em] uppercase mb-2 opacity-0 animate-[fadeInUp_1s_ease-out_forwards] drop-shadow-md'>
                  {slide.title}
                </h2>
                <p className='text-xs md:text-sm font-medium tracking-[0.3em] uppercase opacity-0 animate-[fadeInUp_1s_ease-out_0.3s_forwards] drop-shadow-sm text-gray-200'>
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <button className='swiper-button-prev-custom absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors focus:outline-none'>
        <span className='material-symbols-outlined text-4xl md:text-5xl'>
          chevron_left
        </span>
      </button>
      <button className='swiper-button-next-custom absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors focus:outline-none'>
        <span className='material-symbols-outlined text-4xl md:text-5xl'>
          chevron_right
        </span>
      </button>

      {/* Global Style overrides for Swiper Pagination to ensure visibility on dark images */}
      <style jsx global>{`
        .swiper-pagination-bullet-active {
          opacity: 1 !important;
          background-color: white !important;
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
