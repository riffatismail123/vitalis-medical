"use client";
import { useCart } from "@/components/CartContext";
import { Trash2, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart } = useCart();
  const total = cart.reduce((acc: number, item: any) => acc + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="bg-slate-100 p-6 rounded-full"><ShoppingBag className="w-12 h-12 text-slate-400" /></div>
        <h2 className="text-2xl font-bold text-slate-800">Your cart is empty</h2>
        <Link href="/products" className="text-blue-600 font-medium hover:underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-10 max-w-4xl">
      <h1 className="text-3xl font-bold mb-10 text-slate-800">Your Shopping Cart</h1>
      
      <div className="grid grid-cols-1 gap-6 mb-10">
        {cart.map((item: any) => (
          <div key={item.cartId} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <img src={item.image} alt={item.image}
            className="w-20 h-20 object-cover rounded-xl" />
            <div className="flex-1">
              <h3 className="font-bold text-lg">{item.name}</h3>
              <p className="text-blue-600 font-bold">${item.price}</p>
            </div>
            <button 
  onClick={() => removeFromCart(item.cartId)}
  title="Remove item from cart"
  className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
>
  <Trash2 className="w-5 h-5" />
</button>
          </div>
        ))}
      </div>

      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <p className="text-slate-400 text-sm uppercase tracking-widest font-bold">Total Amount</p>
          <h2 className="text-4xl font-extrabold">${total.toFixed(2)}</h2>
        </div>
        <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-500 text-white px-10 py-4 rounded-2xl font-bold transition-all transform active:scale-95">
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}