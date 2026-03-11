"use client";
import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext<any>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('vitalis-cart');
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('vitalis-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product: any) => {
    setCart([...cart, { ...product, cartId: Math.random() }]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.cartId !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);