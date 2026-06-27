import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isDrawerOpen: false,
      couponCode: null,

      openDrawer: () => set({ isDrawerOpen: true }),
      closeDrawer: () => set({ isDrawerOpen: false }),

      setCoupon: (code) => set({ couponCode: code }),
      clearCoupon: () => set({ couponCode: null }),

      addItem: (product, quantity = 1) => {
        const items = get().items;
        const existing = items.find((i) => i.id === product.id);
        if (existing) {
          set({
            items: items.map((i) =>
              i.id === product.id
                ? { ...i, quantity: Math.min(i.quantity + quantity, product.stock) }
                : i
            ),
            isDrawerOpen: true,
          });
        } else {
          set({
            items: [
              ...items,
              {
                id: product.id,
                name: product.name,
                model: product.model,
                price: product.price,
                mrp: product.mrp,
                image: product.image_url,
                stock: product.stock,
                quantity: Math.min(quantity, product.stock),
                category: product.category,
              },
            ],
            isDrawerOpen: true,
          });
        }
      },

      removeItem: (id) => set({ items: get().items.filter((i) => i.id !== id) }),

      updateQuantity: (id, quantity) => {
        const items = get().items;
        const item = items.find((i) => i.id === id);
        if (!item) return;
        if (quantity <= 0) {
          set({ items: items.filter((i) => i.id !== id) });
          return;
        }
        set({
          items: items.map((i) =>
            i.id === id ? { ...i, quantity: Math.min(quantity, i.stock) } : i
          ),
        });
      },

      clearCart: () => set({ items: [], couponCode: null }),
    }),
    {
      name: 'aquamedi-cart-v2',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? localStorage : {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        }
      ),
      partialize: (state) => ({ items: state.items, couponCode: state.couponCode }),
      skipHydration: true,
    }
  )
);
