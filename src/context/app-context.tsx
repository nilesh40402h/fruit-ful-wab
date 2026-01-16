'use client';

import type { Fruit } from '@/lib/types';
import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { useToast } from "@/hooks/use-toast"

export type CartItem = {
  fruit: Fruit;
  quantity: number;
};

type AppContextType = {
  cart: CartItem[];
  addToCart: (fruit: Fruit, quantity?: number) => void;
  removeFromCart: (fruitId: string) => void;
  updateQuantity: (fruitId: string, quantity: number) => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
  clearCart: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const { toast } = useToast();

  const addToCart = useCallback((fruit: Fruit, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.fruit.id === fruit.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.fruit.id === fruit.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { fruit, quantity }];
    });
    toast({
      title: "Added to cart",
      description: `${quantity} ${fruit.unit} x ${fruit.name}`,
    });
  }, [toast]);

  const removeFromCart = useCallback((fruitId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.fruit.id !== fruitId));
  }, []);

  const updateQuantity = useCallback((fruitId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(fruitId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.fruit.id === fruitId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const getCartTotal = useCallback(() => {
    return cart.reduce((total, item) => total + item.fruit.price * item.quantity, 0);
  }, [cart]);

  const getCartItemCount = useCallback(() => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  }, [cart]);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  return (
    <AppContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        getCartTotal,
        getCartItemCount,
        clearCart,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
