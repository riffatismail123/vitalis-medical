"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingCart, LayoutDashboard, Pill, Activity, Leaf } from "lucide-react";
import Link from "next/link";
import { useCart } from "./CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const { scrollY } = useScroll();
  const width = useTransform(scrollY, [0, 50], ["100%", "90%"]);

  return (
    <div className="fixed top-0 w-full z-100 flex justify-center p-4">
      <motion.nav 
        style={{ width }}
        className="max-w-7xl bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] rounded-[2.5rem] px-8 py-4 flex justify-between items-center"
      >
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative">
            <motion.div 
              animate={{ rotate: 360 }} 
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 bg-blue-400/20 rounded-full blur-md group-hover:bg-blue-400/40"
            />
            <div className="relative bg-blue-600 p-2.5 rounded-2xl shadow-lg">
              <Pill className="text-white w-6 h-6" />
            </div>
          </div>
          <span className="text-2xl font-black tracking-tighter text-slate-900">
            VITALIS<span className="text-blue-600 italic">+</span>
          </span>
        </Link>

        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-8 text-sm font-bold text-slate-500">
            <Link href="/products" className="hover:text-blue-600 transition-colors">Medicines</Link>
            <Link href="/admin" className="hover:text-blue-600 transition-colors flex items-center gap-1">
              <LayoutDashboard className="w-4 h-4" /> Admin
            </Link>
           
             <Link 
                href="/contact" 
               className="hover:text-blue-600 transition-colors">

                        Contact
                      </Link>
          </div>

          <Link href="/cart" className="relative bg-slate-900 p-3 rounded-2xl group hover:bg-blue-600 transition-all shadow-xl">
            <ShoppingCart className="text-white w-5 h-5" />
            {cart.length > 0 && (
              <motion.span 
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-6 h-6 rounded-full flex items-center justify-center font-black border-4 border-white"
              >
                {cart.length}
              </motion.span>
            )}
          </Link>
        </div>
      </motion.nav>
    </div>
  );
}