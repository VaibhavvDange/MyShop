import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "../lib/api";

export type CartItem = {
  productId: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
};

type CartState = {
  items: Record<number, CartItem>;
  currency: string;
  couponCode?: string;
};

type CartActions = {
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clear: () => void;
  setCurrency: (currency: string) => void;
  setCouponCode: (code?: string) => void;
};

export type CartStore = CartState & CartActions;

const initialState: CartState = {
  items: {},
  currency: "USD",
  couponCode: undefined,
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existing = state.items[product.id];
          const nextQuantity = (existing?.quantity ?? 0) + quantity;
          return {
            items: {
              ...state.items,
              [product.id]: {
                productId: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: nextQuantity,
              },
            },
          } as Partial<CartState> as CartState;
        });
      },
      removeItem: (productId) => {
        set((state) => {
          const { [productId]: _removed, ...rest } = state.items;
          return { items: rest } as Partial<CartState> as CartState;
        });
      },
      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set((state) => {
          const target = state.items[productId];
          if (!target) return state;
          return {
            items: {
              ...state.items,
              [productId]: { ...target, quantity },
            },
          } as Partial<CartState> as CartState;
        });
      },
      clear: () => set({ ...initialState }),
      setCurrency: (currency) => set({ currency }),
      setCouponCode: (code) => set({ couponCode: code }),
    }),
    {
      name: "cart-store",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, currency: state.currency, couponCode: state.couponCode }),
      version: 1,
    }
  )
);

// Selectors
export function selectItemsArray(state: CartState): CartItem[] {
  return Object.values(state.items);
}

export function selectSubtotal(state: CartState): number {
  return selectItemsArray(state).reduce((sum, item) => sum + item.price * item.quantity, 0);
}

export function selectEstimatedShipping(state: CartState): number {
  const subtotal = selectSubtotal(state);
  return subtotal > 100 ? 0 : subtotal === 0 ? 0 : 6.99; // simple flat rule
}

export function selectEstimatedTax(state: CartState): number {
  const subtotal = selectSubtotal(state);
  // simple placeholder 8% tax
  return Math.round(subtotal * 0.08 * 100) / 100;
}

export function selectTotal(state: CartState): number {
  const subtotal = selectSubtotal(state);
  const shipping = selectEstimatedShipping(state);
  const tax = selectEstimatedTax(state);
  return subtotal + shipping + tax;
}


