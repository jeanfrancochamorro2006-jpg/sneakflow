"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { Check } from "lucide-react";
import { Product } from "@/data/products";

interface CartNotification {
  id: number;
  name: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [notification, setNotification] = useState<CartNotification | null>(null);
  const notifyIdRef = useRef(0);
  const notifyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load cart from localStorage once component mounts (avoiding SSR hydration errors)
  useEffect(() => {
    try {
      const storedCart = localStorage.getItem("sneakflow_cart");
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } catch (error) {
      console.error("Error reading cart from localStorage:", error);
    }
    setIsLoaded(true);
  }, []);

  // Save cart to localStorage whenever it changes (after load)
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem("sneakflow_cart", JSON.stringify(cartItems));
      } catch (error) {
        console.error("Error saving cart to localStorage:", error);
      }
    }
  }, [cartItems, isLoaded]);

  // Auto-dismiss the toast notification
  useEffect(() => {
    if (!notification) return;
    if (notifyTimerRef.current) clearTimeout(notifyTimerRef.current);
    notifyTimerRef.current = setTimeout(() => setNotification(null), 2800);
    return () => {
      if (notifyTimerRef.current) clearTimeout(notifyTimerRef.current);
    };
  }, [notification]);

  const addToCart = (product: Product, quantity = 1) => {
    notifyIdRef.current += 1;
    setNotification({ id: notifyIdRef.current, name: product.name });

    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex(
        (item) => item.product.id === product.id
      );

      if (existingItemIndex > -1) {
        const updatedItems = [...prevItems];
        const currentQty = updatedItems[existingItemIndex].quantity;
        // Cap at stock limit
        const newQty = Math.min(currentQty + quantity, product.stock);
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: newQty,
        };
        return updatedItems;
      } else {
        return [...prevItems, { product, quantity: Math.min(quantity, product.stock) }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.product.id !== productId)
    );
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId) {
          // Cap at stock limit
          const newQty = Math.min(quantity, item.product.stock);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cartItems.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}

      {/* Add-to-cart toast notification (minimal pill) */}
      {notification && (
        <div
          key={notification.id}
          className="fixed top-24 sm:top-28 left-1/2 -translate-x-1/2 z-[100] animate-toast-in"
          role="status"
          aria-live="polite"
        >
          <div className="inline-flex items-center gap-2.5 bg-light/95 backdrop-blur-md border border-card-border rounded-full pl-2 pr-5 py-2 shadow-2xl shadow-black/40 max-w-[90vw]">
            <span className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
              <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
            </span>
            <span className="text-xs font-bold text-white font-poppins whitespace-nowrap overflow-hidden text-ellipsis">
              Añadido al carrito
            </span>
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
