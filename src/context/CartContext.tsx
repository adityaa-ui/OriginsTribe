'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  qty: number;
  weightG: number;
  plasticG: number;
  co2Kg: number;
  waterKl: number;
  landSqm: number;
  image: string;
}

const DEFAULT_CART: CartItem[] = [
  {
    id: 'bamboo-flask-500',
    name: 'Insulated Bamboo Flask',
    variant: '500 ml · Matte Steel Core',
    price: 1199,
    qty: 1,
    weightG: 310,
    plasticG: 420,
    co2Kg: 14.8,
    waterKl: 0.42,
    landSqm: 0.18,
    image: '/images/img-0f8a88deeb8d.png',
  },
  {
    id: 'cane-toothbrush-set',
    name: 'Artisan Bamboo Toothbrush Set',
    variant: 'Pack of 4 · Charcoal Bristles',
    price: 649,
    qty: 1,
    weightG: 180,
    plasticG: 220,
    co2Kg: 0.9,
    waterKl: 0.05,
    landSqm: 0.06,
    image: '/images/img-7376db469b71.png',
  },
];

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  totals: {
    weightG: number;
    plasticG: number;
    co2Kg: number;
    waterKl: number;
    landSqm: number;
  };
  addItem: (item: Omit<CartItem, 'qty'>, qty?: number) => void;
  updateQty: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = 'origins-tribe-cart-v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(DEFAULT_CART);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setItems(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items, hydrated]);

  const addItem = (item: Omit<CartItem, 'qty'>, qty = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((x) => x.id === item.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + qty };
        return next;
      }
      return [...prev, { ...item, qty }];
    });
  };

  const updateQty = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setItems([]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    const totals = items.reduce(
      (acc, i) => ({
        weightG: acc.weightG + i.weightG * i.qty,
        plasticG: acc.plasticG + i.plasticG * i.qty,
        co2Kg: acc.co2Kg + i.co2Kg * i.qty,
        waterKl: acc.waterKl + i.waterKl * i.qty,
        landSqm: acc.landSqm + i.landSqm * i.qty,
      }),
      { weightG: 0, plasticG: 0, co2Kg: 0, waterKl: 0, landSqm: 0 }
    );
    return { items, totalItems, subtotal, totals, addItem, updateQty, removeItem, clearCart };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
