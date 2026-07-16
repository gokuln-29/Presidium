import { create } from "zustand";
import { persist } from "zustand/middleware";

export type QuoteBasketItem = {
  slug: string;
  name: string;
  sku: string;
  category: string;
  price: number;
  moq: number;
  quantity: number;
};

type QuoteBasketState = {
  items: QuoteBasketItem[];
  addItem: (item: Omit<QuoteBasketItem, "quantity">, quantity?: number) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};

export const useQuoteBasket = create<QuoteBasketState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item, quantity) => {
        const qty = quantity ?? item.moq;
        const existing = get().items.find((i) => i.slug === item.slug);
        if (existing) {
          set({
            items: get().items.map((i) =>
              i.slug === item.slug ? { ...i, quantity: i.quantity + qty } : i
            ),
          });
        } else {
          set({ items: [...get().items, { ...item, quantity: qty }] });
        }
      },
      removeItem: (slug) =>
        set({ items: get().items.filter((i) => i.slug !== slug) }),
      setQuantity: (slug, quantity) =>
        set({
          items: get().items.map((i) =>
            i.slug === slug ? { ...i, quantity: Math.max(quantity, i.moq) } : i
          ),
        }),
      clear: () => set({ items: [] }),
    }),
    { name: "presidium-quote-basket" }
  )
);
