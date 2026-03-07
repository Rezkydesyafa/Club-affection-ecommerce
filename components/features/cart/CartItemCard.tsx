'use client';

import Image from 'next/image';
import { useCartStore } from '@/store/useCartStore';

interface CartItemProps {
  id: string;
  name: string;
  variant: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  stock?: number;
}

export default function CartItemCard({
  id,
  name,
  variant,
  price,
  originalPrice,
  image,
  quantity,
  stock,
}: CartItemProps) {
  const { updateQuantity, removeFromCart } = useCartStore();

  const handleDecrease = () => {
    if (quantity > 1) {
      updateQuantity(id, variant, quantity - 1);
    }
  };

  const handleIncrease = () => {
    updateQuantity(id, variant, quantity + 1);
  };

  const handleRemove = () => {
    removeFromCart(id, variant);
  };

  return (
    <div className="flex gap-4 py-6 border-b border-gray-100">
      {/* Product Image */}
      <div className="w-24 h-[120px] bg-[#f5f5f5] shrink-0 relative">
        <Image
          src={image || '/placeholder-image.jpg'}
          alt={name}
          fill
          className="object-cover"
        />
      </div>

      {/* Product Details */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-[13px] font-medium tracking-wide uppercase">{name}</h3>
          <p className="text-[13px] text-gray-500 mt-1 uppercase">{variant}</p>
          <div className="mt-2 flex items-center gap-2">
            <span className="text-[13px] font-medium">
              Rp {price.toLocaleString('id-ID')}
            </span>
            {originalPrice && (
              <span className="text-xs text-gray-400 line-through">
                Rp {originalPrice.toLocaleString('id-ID')}
              </span>
            )}
          </div>
        </div>

        {/* Action Row */}
        <div className="flex items-end justify-between mt-4">
          <div className="flex flex-col gap-2">
            {stock && stock <= 5 && (
              <div className="bg-gray-200 text-gray-800 text-[11px] px-3 py-1 rounded-full w-fit">
                Only {stock} stocks left.
              </div>
            )}
          </div>
          
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-4">
            <div className="flex items-center gap-4 text-[12px] text-gray-600 font-medium">
              <button className="hover:text-black underline underline-offset-2">Move to wishlist</button>
              <button onClick={handleRemove} className="hover:text-black underline underline-offset-2">Remove</button>
            </div>
            
            <div className="flex items-center border border-gray-200 rounded px-2 py-1 gap-4">
              <button 
                onClick={handleDecrease}
                className="text-gray-400 hover:text-black w-4 h-4 flex items-center justify-center text-lg"
                disabled={quantity <= 1}
              >
                -
              </button>
              <span className="text-[13px] w-4 text-center">{quantity}</span>
              <button 
                onClick={handleIncrease}
                className="text-green-500 hover:text-green-600 w-4 h-4 flex items-center justify-center text-lg disabled:opacity-30 disabled:cursor-not-allowed"
                disabled={stock !== undefined && quantity >= stock}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
