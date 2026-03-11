"use client";
import { motion } from 'framer-motion';
import { Plus, Heart, ShieldCheck } from 'lucide-react';
import { useCart } from './CartContext';

export default function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="group relative bg-white rounded-4xl border border-slate-100 p-5 shadow-sm hover:shadow-2xl transition-all duration-300"
    >
      {/* Fixed: aspect-4/5 and rounded-3xl */}
      <div className="relative aspect-4/5 mb-5 overflow-hidden rounded-3xl bg-slate-50 border border-slate-50">
        <img 
          src={product.image || 'https://via.placeholder.com/300'} 
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        
        <button 
          title="Add to Wishlist"
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-md rounded-full text-slate-400 hover:text-red-500 shadow-sm"
        >
          <Heart className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">
          <ShieldCheck className="w-3 h-3" />
          Verified
        </div>
        <h3 className="font-bold text-slate-900 text-lg">{product.name}</h3>
        <p className="text-slate-400 text-xs line-clamp-1">{product.description}</p>
      </div>
      
      <div className="flex items-center justify-between mt-6">
        <span className="text-2xl font-black text-slate-900">${product.price}</span>
        
        {/* Fixed: Added title for accessibility */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => addToCart(product)}
          title={`Add ${product.name} to cart`}
          className="bg-blue-600 text-white p-4 rounded-2xl hover:bg-slate-900 transition-all shadow-lg shadow-blue-200"
        >
          <Plus className="w-6 h-6" />
        </motion.button>
      </div>

      {/* Fixed: rounded-4xl */}
      <div className="absolute -z-10 inset-0 bg-blue-500/0 group-hover:bg-blue-500/5 rounded-4xl blur-2xl transition-all duration-500" />
    </motion.div>
  );
}