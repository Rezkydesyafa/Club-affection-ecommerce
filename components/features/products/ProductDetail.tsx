'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { PRODUCTS } from '@/data/products';
import { useCartStore } from '@/store/useCartStore';

interface ProductDetailProps {
  slug: string;
}

export default function ProductDetail({ slug }: ProductDetailProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [showWhatsAppPopup, setShowWhatsAppPopup] = useState<boolean>(false);
  const [showVoucherPopup, setShowVoucherPopup] = useState<boolean>(false);
  const [isFullscreenImage, setIsFullscreenImage] = useState<boolean>(false);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  
  const { addToCart } = useCartStore();

  const maxQuantity = 10; // Simple validation max

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    if (quantity < maxQuantity) {
      setQuantity(quantity + 1);
    }
  };

  // Find product by slug
  const product = PRODUCTS.find((p) => {
    const productSlug = p.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    return productSlug === slug;
  });

  // Calculate title from slug as fallback if not found
  const fallbackTitle = slug
    .split('-')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  const title = product?.name || fallbackTitle;
  const price = product?.price || 'Rp 0';

  // Use product images if available, otherwise just use its main image + dummy, or default dummy array
  const defaultImages = [
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDinBburaq9gxBD6reJtoCWAFLa-vUZatAQTuPL7-GzK_9wvNeUVGmWSpSeosIkI8l148Uvl4cXvMTjvG9vd9CqLwHrWD83sijQ8WfLIxAzTqyoOlBr1ZRMkmVVD2DxFm0QC0Dp7hX5HAS_X4BMv8jeFemR7nQFs1qVyWoZJyC0XsSh_onlTrc5J4sRcIp9XMx8R1ixCA_E-Rvr8Sy2_2cshK8p0elnFdGbihOuQpkVWB9-3o8N2Dqhczsnvv8cQ_6Aqx_Jjkror_qc',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC0rh8ZOUPp3I_z9uz6lj04L6fLUM22a92qFeNA6QQI3jQQdsGZ7vdYU2-uo7Mbh_I7hvtmsfnFufMhvpmSBxwX9u_H_IS6WEm1zxwH7P1c7L9m_pqlFak9LUr06yF14PjbFxnOKOEg2Y0z5Kdwg31DihA90tWX9PQnuJFU3zuzoqxCNlt23s1zzMu_Zf3AT1wm0yEkZO54epR4nLome3vXrZ2IL4XCGrpuZXcf-pkg0px6TpG6C5J0nIw9BstTkcN2rTM4PMa-J_pl',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuBx9PHNt2Y37qHYvgC83O9mebx27k2VoXSfOPhoB0rSXiyIRjz4LtHI9MlNKweT9e79rv3tG5bQTAbT1sQM3lfrPzBzcso9nU6o4GDT-h-teL0dyh_uof8nRnRVdd0gHVRPgGPNwiZemtpHqwXaevETaLKgyllVBu1RpfQO7TbawWJGZ6ou9DrzleQ54NNB9M0qsgWtt9tspVsTYdjbIt0JycK05jci6PTY959J4vOzETSEeIPUn-UK72g5o-9Ie8w7KZhAuBQw-mkq',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuD1QbkJf4jyeD2nxd4vwtZMpWr8yEf5IyFD6ODl-Kf4akqhYJrBQ7dvFNSJlphcqe49yhR-WJCA0FGf24cGMubQYtwKZVdSBDvYMukDvQ6HxWsnm6BrZpZdfpf47Mb_XIEAuzKXcdBN1sQ9fETqiLzjz2pX-0lsxK_QQ_BcRfg0Yd1bpJmEetuwhad8eWDiunB9vcarF3bi8yrKz7ruY2M5QqNGxSrSr4fAQUgQcVfRc98hNtaHKSsmy7DeDRvX52PNC_Lf78XV8vmq',
  ];

  const images = product
    ? product.images || [product.image, ...defaultImages.slice(1)]
    : defaultImages;

  const [selectedImage, setSelectedImage] = useState<string>(images[0]);

  // Make sure image changes if slug/product changes
  useEffect(() => {
    setSelectedImage(images[0]);
  }, [slug]);

  if (!product) {
    return <div className='py-24 text-center'>Product not found.</div>;
  }

  // Helper to convert "Rp 200,000" into 200000
  const parsePrice = (priceStr: string) => {
    return parseInt(priceStr.replace(/[^0-9]/g, ''), 10);
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size first.');
      return;
    }

    setIsAdding(true);
    
    addToCart({
      id: product.id.toString(),
      name: title,
      variant: selectedSize,
      price: parsePrice(price),
      image: selectedImage,
      quantity: quantity,
      stock: 50, // Dummy stock
    });

    // Reset button state after brief delay for visual feedback
    setTimeout(() => {
      setIsAdding(false);
      setQuantity(1);
      setSelectedSize(null);
    }, 600);
  };

  return (
    <div className='flex-1 flex flex-col lg:flex-row gap-12'>
      {/* Middle: Product Images & Measurements */}
      <main className='w-full lg:w-1/2 flex flex-col items-center'>
        <div className='mb-8 text-center'>
          <h1 className='text-3xl font-display font-bold tracking-tighter uppercase italic'>
            CLUB AFFECTION®
          </h1>
        </div>

        <div
          className='w-full max-w-md mx-auto mb-10 relative bg-white dark:bg-[#1e1e1e] rounded-sm p-4 overflow-hidden cursor-zoom-in group'
          onClick={() => setIsFullscreenImage(true)}
        >
          <div className='relative w-full aspect-3/4 overflow-hidden'>
            <img
              alt='Product Full View'
              className='absolute inset-0 w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal transition-transform duration-300 group-hover:scale-[1.02]'
              src={selectedImage}
            />
          </div>
        </div>

        <div className='w-full max-w-xs mx-auto mb-12 text-center'>
          <h3 className='font-display font-bold text-lg mb-1 uppercase tracking-wide'>
            Product Measurement
          </h3>
          <p className='text-[10px] text-gray-500 dark:text-gray-400 mb-2 uppercase tracking-widest'>
            (Centimeters)
          </p>

          <div className='border-2 border-black dark:border-white text-sm font-bold'>
            <div className='grid grid-cols-3 border-b-2 border-black dark:border-white bg-gray-50 dark:bg-[#1e1e1e]'>
              <div className='py-2 border-r-2 border-black dark:border-white'></div>
              <div className='py-2 border-r-2 border-black dark:border-white'>
                HEIGHT
              </div>
              <div className='py-2'>WIDTH</div>
            </div>
            <div className='grid grid-cols-3 border-b-2 border-black dark:border-white last:border-0'>
              <div className='py-2 border-r-2 border-black dark:border-white'>
                S/M
              </div>
              <div className='py-2 border-r-2 border-black dark:border-white'>
                62
              </div>
              <div className='py-2'>37</div>
            </div>
            <div className='grid grid-cols-3'>
              <div className='py-2 border-r-2 border-black dark:border-white'>
                L/XL
              </div>
              <div className='py-2 border-r-2 border-black dark:border-white'>
                64
              </div>
              <div className='py-2'>38</div>
            </div>
          </div>
          <p className='text-[10px] text-left mt-2 font-bold tracking-widest uppercase'>
            *BEFORE WASH
          </p>
        </div>

        {/* Thumbnail Selector */}
        <div className='flex justify-center space-x-3 mb-8 px-4 flex-wrap'>
          {images.map((imgSrc: string, index: number) => (
            <button
              key={index}
              onClick={() => setSelectedImage(imgSrc)}
              className={`w-[70px] h-[90px] p-1 flex items-center justify-center transition-all duration-300 bg-white dark:bg-[#1e1e1e] rounded-sm shrink-0 ${
                selectedImage === imgSrc
                  ? 'border-2 border-black dark:border-white shadow-md'
                  : 'border border-gray-200 dark:border-gray-800 hover:border-black dark:hover:border-white opacity-70 hover:opacity-100'
              }`}
            >
              <img
                alt={`Thumbnail variant ${index + 1}`}
                className='w-full h-full object-cover mix-blend-multiply dark:mix-blend-normal'
                src={imgSrc}
              />
            </button>
          ))}
          {/* Keep the Size Chart button distinct */}
          <button className='w-[70px] h-[90px] border border-gray-200 dark:border-gray-800 p-1 transition-colors bg-white dark:bg-[#1e1e1e] rounded-sm opacity-70 hover:opacity-100 hover:border-black dark:hover:border-white shrink-0 group relative'>
            <img
              alt='Size chart'
              className='w-full h-full object-cover'
              src='https://lh3.googleusercontent.com/aida-public/AB6AXuC6ZQkRrCA4zskdXYqJq9-IQcQhFA5LotIVZdy29rDKwwYClnPBg4Ug-Rf1Dv6iT9uWLrC2e_SCGyys9U2_RPE3bOr_gHsW66JrdqHuWtdhy0p3VJN416AYQRgyfi_5JBY24aIdVMRMExNbHOwHoe9KhFvBw6abf_H3jhguR5jkisz9L_3A0uHCakYOV1_svlQHtPOEOrPhXxwxshXTSjTcsTGxHnRjBPcEhlvqd-cwgDJVFUUekg3ibXM2NsjrLA3XxjS7Azz0Djlk'
            />
            <div className='absolute inset-0 bg-black/50 text-white font-bold text-[10px] tracking-widest flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity uppercase'>
              Guide
            </div>
          </button>
        </div>
      </main>

      {/* Right: Product Details & Actions */}
      <aside className='w-full lg:w-1/2 pb-12'>
        <div className='flex justify-between items-start mb-2'>
          <span className='bg-primary text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wide'>
            In Stock
          </span>
          <img
            alt='Free Shipping'
            className='h-[42px] w-[85px] object-contain drop-shadow-sm'
            src='/freeshiping.svg'
          />
        </div>

        <div className='flex justify-between items-start mb-2'>
          <h1 className='text-3xl font-display font-medium uppercase tracking-wide pr-8 leading-[1.1]'>
            {title}
          </h1>
        </div>

        <div className='flex justify-between items-center mb-6'>
          <p className='text-xl font-bold text-gray-900 dark:text-gray-100 mt-2'>
            {price}
          </p>
          <button className='text-primary hover:opacity-75 transition'>
            <span className='material-icons-outlined text-2xl'>
              favorite_border
            </span>
          </button>
        </div>

        <div
          onClick={() => setShowVoucherPopup(true)}
          className='bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-800 rounded-sm p-3 flex items-center justify-between mb-8 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800 transition'
        >
          <div className='flex items-center space-x-3'>
            <span className='material-icons-outlined text-gray-500 dark:text-gray-400'>
              confirmation_number
            </span>
            <div>
              <p className='text-xs font-bold text-gray-800 dark:text-gray-200'>
                You have 1 Discount available
              </p>
              <p className='text-[10px] text-gray-500 dark:text-gray-400'>
                Use a coupon now for even better deals!
              </p>
            </div>
          </div>
          <span className='material-icons-outlined text-gray-400 text-sm'>
            chevron_right
          </span>
        </div>

        <div className='space-y-4 mb-8'>
          <div className='flex items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-3'>
            <div>
              <p className='text-sm font-bold'>
                Size: {selectedSize || 'Select a size'}
              </p>
            </div>
          </div>
          <div className='flex gap-3 pt-2'>
            {['S', 'M', 'L', 'XL'].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-12 h-12 flex items-center justify-center border-2 text-sm font-bold transition-all ${
                  selectedSize === size
                    ? 'border-primary text-primary dark:border-green-400 dark:text-green-400 bg-gray-50 dark:bg-gray-800'
                    : 'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:border-black dark:hover:border-white'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity Selection */}
        <div className='mb-10'>
          <p className='text-sm font-bold mb-3'>Quantity</p>
          <div className='inline-flex items-center border border-gray-200 dark:border-gray-800 rounded-sm bg-white dark:bg-[#1e1e1e]'>
            <button
              onClick={handleDecreaseQuantity}
              disabled={quantity <= 1}
              className='w-12 h-12 flex items-center justify-center text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed group rounded-l-sm'
            >
              <span className='material-symbols-outlined text-lg transition-transform group-active:scale-95 group-hover:scale-110'>
                remove
              </span>
            </button>
            <div className='w-12 h-12 flex items-center justify-center text-sm font-bold border-l border-r border-gray-200 dark:border-gray-800 font-mono'>
              {quantity}
            </div>
            <button
              onClick={handleIncreaseQuantity}
              disabled={quantity >= maxQuantity}
              className='w-12 h-12 flex items-center justify-center text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed group rounded-r-sm'
            >
              <span className='material-symbols-outlined text-lg transition-transform group-active:scale-95 group-hover:scale-110'>
                add
              </span>
            </button>
          </div>
          {quantity >= maxQuantity && (
            <p className='text-[10px] text-red-500 mt-2 font-medium tracking-wide uppercase'>
              Maximum {maxQuantity} items per order
            </p>
          )}
        </div>

        {product?.soldOut ? (
          <button className='w-full bg-gray-400 text-white font-bold py-3 rounded-sm shadow-sm mb-10 text-xs uppercase tracking-widest cursor-not-allowed block'>
            Sold Out
          </button>
        ) : (
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`w-full text-white font-bold py-3 rounded-sm transition shadow-sm mb-10 text-xs uppercase tracking-widest block ${
              isAdding 
                ? 'bg-green-800' 
                : 'bg-[#1da046] hover:bg-green-700 border-b-4 border-green-800 active:border-b-0 active:translate-y-1'
            }`}
          >
            {isAdding ? 'Added to Cart ✓' : 'Add to Cart'}
          </button>
        )}

        <div className='space-y-4 text-xs text-gray-700 dark:text-gray-300 mb-10 border-t border-gray-100 dark:border-gray-800 pt-8'>
          <p className='font-bold uppercase tracking-widest text-primary'>
            {title}
          </p>
          <p>Material : {product?.material || 'Cotton'}</p>
          <p>Color : {product?.color || 'As Shown'}</p>
          <p>Size : S, M, L, XL</p>
          {product?.description && (
            <p className='leading-relaxed mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 italic opacity-80'>
              {product.description}
            </p>
          )}
        </div>

        <div className='border border-gray-200 dark:border-gray-800 rounded-sm p-4 text-xs'>
          <p className='font-bold mb-4 flex items-center gap-2'>
            <span className='material-symbols-outlined text-[18px]'>
              local_shipping
            </span>{' '}
            Delivery
          </p>
          <div className='flex justify-between items-center mb-3'>
            <span className='text-gray-500 dark:text-gray-400'>
              Deliver to:
            </span>
            <div className='flex items-center font-bold text-primary cursor-pointer border-b border-dashed border-primary'>
              <span>Pick Area</span>
              <span className='material-symbols-outlined text-sm ml-1'>
                expand_more
              </span>
            </div>
          </div>
          <div className='flex justify-between items-center mb-5'>
            <span className='text-gray-500 dark:text-gray-400'>Weight:</span>
            <span className='font-bold'>500g</span>
          </div>
          <div className='text-[10px] text-gray-400 dark:text-gray-500'>
            <p>Shipped within 24 hours.</p>
            <p>(Upon confirmation of payment)</p>
          </div>
        </div>

        <div className='mt-8'>
          <button
            onClick={() => setShowWhatsAppPopup(true)}
            className='w-full border-2 border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-300 hover:text-primary hover:border-primary dark:hover:border-primary transition py-3 rounded-sm flex items-center justify-center space-x-2 text-xs font-bold'
          >
            <span className='material-icons-outlined text-base'>
              chat_bubble_outline
            </span>
            <span>Message Club Affection?</span>
          </button>
        </div>
      </aside>

      {/* WhatsApp Modal Popup */}
      {showWhatsAppPopup && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4'>
          <div className='bg-white dark:bg-background-dark p-6 sm:p-8 rounded-[20px] shadow-2xl w-[92%] max-w-[340px] sm:max-w-sm relative animate-in fade-in zoom-in duration-200 text-center border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center'>
            <button
              onClick={() => setShowWhatsAppPopup(false)}
              className='absolute top-4 right-4 text-gray-400 hover:text-black dark:hover:text-white transition'
            >
              <span className='material-symbols-outlined text-xl'>close</span>
            </button>

            {/* Simple aesthetic icon */}
            <div className='w-14 h-14 bg-black dark:bg-white text-white dark:text-black rounded-full flex items-center justify-center mb-5 shrink-0'>
              <i className='fa-brands fa-whatsapp text-2xl mb-0.5'></i>
            </div>

            <h3 className='text-lg font-bold tracking-tight text-black dark:text-white mb-2'>
              Chat with Us
            </h3>
            <p className='text-xs text-gray-500 dark:text-gray-400 mb-8 max-w-[240px] font-medium leading-relaxed'>
              You will be redirected to WhatsApp to speak directly with our
              team.
            </p>

            <div className='w-full'>
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Hi Club Affection, I'm interested in the product: ${title}`)}`}
                target='_blank'
                rel='noopener noreferrer'
                onClick={() => setShowWhatsAppPopup(false)}
                className='w-full py-3 bg-black hover:bg-gray-800 dark:bg-white dark:hover:bg-gray-200 text-white dark:text-black text-sm font-bold transition-colors rounded-[12px] flex items-center justify-center gap-2 mb-3'
              >
                <span>Continue</span>
              </a>
              <button
                onClick={() => setShowWhatsAppPopup(false)}
                className='text-[11px] font-bold text-gray-500 hover:text-black dark:hover:text-white transition-colors uppercase tracking-widest'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Voucher Modal Popup */}
      {showVoucherPopup && (
        <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4 text-left'>
          <div className='bg-white dark:bg-background-dark p-6 sm:p-8 rounded-[20px] shadow-2xl w-[92%] max-w-[340px] sm:max-w-sm relative animate-in fade-in zoom-in duration-300'>
            <button
              onClick={() => setShowVoucherPopup(false)}
              className='absolute top-5 right-5 text-gray-400 hover:text-black dark:hover:text-white transition'
            >
              <span className='material-symbols-outlined text-lg'>close</span>
            </button>

            <div className='mb-8 text-center'>
              <h3 className='text-lg font-display font-medium uppercase tracking-widest mb-1'>
                Vouchers
              </h3>
              <p className='text-[10px] uppercase tracking-widest text-gray-500 dark:text-gray-400'>
                Apply available discounts
              </p>
            </div>

            <div className='space-y-4 mb-8'>
              {/* Voucher Item */}
              <div className='border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-[#1a1a1a] rounded-sm p-4 flex items-center justify-between group hover:border-black dark:hover:border-white transition-colors'>
                <div>
                  <p className='font-bold text-sm uppercase tracking-widest mb-1 text-black dark:text-white'>
                    CLUBNEW10
                  </p>
                  <p className='text-[10px] text-gray-500 dark:text-gray-400'>
                    10% off your first purchase
                  </p>
                </div>
                <button
                  onClick={() => setShowVoucherPopup(false)}
                  className='text-[10px] font-bold px-4 py-2 uppercase tracking-widest border border-black dark:border-white text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors rounded-sm'
                >
                  Apply
                </button>
              </div>

              {/* Another Voucher Item */}
              <div className='border border-gray-100 dark:border-gray-800 bg-transparent rounded-sm p-4 flex items-center justify-between opacity-50'>
                <div>
                  <p className='font-bold text-sm uppercase tracking-widest mb-1 text-gray-500'>
                    FREESHIP
                  </p>
                  <p className='text-[10px] text-gray-500'>
                    Min. spend Rp 500,000
                  </p>
                </div>
                <span className='text-[10px] font-bold px-2 py-2 uppercase tracking-widest text-gray-400'>
                  Locked
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowVoucherPopup(false)}
              className='w-full py-3 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black dark:hover:text-white transition'
            >
              Back to Product
            </button>
          </div>
        </div>
      )}

      {/* Fullscreen Image Modal Popup */}
      {isFullscreenImage && (
        <div
          className='fixed inset-0 z-100 flex items-center justify-center bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 animate-in fade-in duration-300'
          onClick={() => setIsFullscreenImage(false)}
        >
          <button
            onClick={() => setIsFullscreenImage(false)}
            className='absolute top-6 right-6 lg:top-10 lg:right-10 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors z-10 bg-gray-100 dark:bg-gray-800 p-3 rounded-full flex items-center justify-center'
          >
            <span className='material-symbols-outlined text-xl'>close</span>
          </button>
          <div
            className='relative w-full h-full max-w-5xl max-h-[90vh] flex items-center justify-center animate-in zoom-in-95 duration-300'
            onClick={(e) => e.stopPropagation()}
          >
            <img
              alt='Product Full View Enlarged'
              className='max-w-full max-h-full object-contain cursor-zoom-out'
              src={selectedImage}
              onClick={() => setIsFullscreenImage(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
