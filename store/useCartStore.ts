import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string;
  name: string;
  variant: string; // e.g., "L", "M", "Black | L"
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  stock?: number;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string, variant: string) => void;
  updateQuantity: (id: string, variant: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addToCart: (item) => set((state) => {
        const existingItem = state.items.find(
          (i) => i.id === item.id && i.variant === item.variant
        );
        
        if (existingItem) {
          return {
            items: state.items.map((i) =>
              i.id === item.id && i.variant === item.variant
                ? { ...i, quantity: i.quantity + item.quantity }
                : i
            ),
          };
        }
        
        return { items: [...state.items, item] };
      }),
      
      removeFromCart: (id, variant) => set((state) => ({
        items: state.items.filter((i) => !(i.id === id && i.variant === variant)),
      })),
      
      updateQuantity: (id, variant, quantity) => set((state) => {
        if (quantity <= 0) {
          return {
            items: state.items.filter((i) => !(i.id === id && i.variant === variant)),
          };
        }
        
        return {
          items: state.items.map((i) =>
            i.id === id && i.variant === variant
              ? { ...i, quantity }
              : i
          ),
        };
      }),
      
      clearCart: () => set({ items: [] }),
      
      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },
      
      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
