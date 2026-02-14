
'use client';

import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

export type CartItem = {
    id: string;
    name: string;
    provider: string;
    price: number | string;
    quantity: number;
    logoPath: string;
    logoHint: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  updatePrice: (itemId: string, price: number | string) => void;
  clearCart: () => void;
  isItemInCart: (itemId: string) => boolean;
  getItemQuantity: (itemId: string) => number;
  total: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    // This effect runs only once on the client after initial mount.
    try {
      const storedCart = window.localStorage.getItem('letnix-cart');
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage", error);
    }
    // Mark initial load as complete.
    setIsInitialLoad(false);
  }, []);

  useEffect(() => {
    // This effect saves to localStorage, but not on the very first render cycle.
    if (!isInitialLoad) {
      try {
        window.localStorage.setItem('letnix-cart', JSON.stringify(cartItems));
      } catch (error) {
        console.error("Failed to save cart to localStorage", error);
      }
    }
  }, [cartItems, isInitialLoad]);

  const isItemInCart = useCallback((itemId: string) => {
    if (isInitialLoad) return false;
    return cartItems.some(i => i.id === itemId);
  }, [cartItems, isInitialLoad]);
  
  const getItemQuantity = useCallback((itemId: string) => {
    if (isInitialLoad) return 0;
    return cartItems.find(i => i.id === itemId)?.quantity || 0;
  }, [cartItems, isInitialLoad]);

  const addToCart = useCallback((item: CartItem) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((i) => i.id === item.id);
      if (existingItem) {
        // If item already exists, maybe update quantity or just return
        return prevItems.map(i => 
            i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prevItems, { ...item, quantity: item.quantity || 1 }];
    });
     toast({
        title: 'Service Added',
        description: `${item.name} has been added to your cart.`,
      });
  }, [toast]);

  const removeFromCart = useCallback((itemId: string) => {
    let itemToRemoveName: string | undefined;
    setCartItems((prevItems) => {
      const itemToRemove = prevItems.find(item => item.id === itemId);
      itemToRemoveName = itemToRemove?.name;
      return prevItems.filter((item) => item.id !== itemId);
    });

    if (itemToRemoveName) {
      toast({
          title: 'Item Removed',
          description: `${itemToRemoveName} has been removed from your cart.`,
      });
    }
  }, [toast]);

  const updateQuantity = useCallback((itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: quantity } : item
      )
    );
  }, [removeFromCart]);
  
  const updatePrice = useCallback((itemId: string, price: number | string) => {
    setCartItems((prevItems) =>
      prevItems.map((item) => (item.id === itemId ? { ...item, price: price } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const total = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + (Number(item.price) || 0) * item.quantity, 0);
  }, [cartItems]);

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    updatePrice,
    clearCart,
    isItemInCart,
    getItemQuantity,
    total,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
