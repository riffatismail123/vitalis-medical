"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, Plus, Package, TrendingUp, Trash2, Edit3, Pill } from "lucide-react";

export default function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const [imgPreview, setImgPreview] = useState("");
  const [loading, setLoading] = useState(false);

  // Form State
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "Vitamins",
    image: "",
    description: "",
    stock: ""
  });

  const fetchProducts = async () => {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      }),
    });
    setForm({ name: "", price: "", category: "Vitamins", image: "", description: "", stock: "" });
    setImgPreview("");
    fetchProducts();
    setLoading(false);
  };

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-10 pt-32">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
        <div>
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Inventory Control</h1>
          <p className="text-slate-500 font-medium mt-2">Manage your premium pharmaceutical stock.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-2xl font-bold flex items-center gap-2 border border-emerald-200">
            <TrendingUp size={18} /> +12.5% Growth
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-10">
        {/* Glassmorphism Form Card */}
        <div className="lg:col-span-1 bg-white p-8 rounded-4xl shadow-2xl border border-slate-100 h-fit sticky top-32">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2 text-slate-800">
            <Plus className="text-blue-600" /> New Entry
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input 
              required
              type="text" 
              placeholder="Medicine Name" 
              value={form.name}
              className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              onChange={(e) => setForm({...form, name: e.target.value})}
            />
            
            <div className="grid grid-cols-2 gap-4">
              <input 
                required
                type="number" 
                placeholder="Price ($)" 
                value={form.price}
                className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setForm({...form, price: e.target.value})}
              />
              <input 
                required
                type="number" 
                placeholder="Stock" 
                value={form.stock}
                className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                onChange={(e) => setForm({...form, stock: e.target.value})}
              />
            </div>

            {/* Image Upload/URL with Fixed Accessibility */}
            <div className="relative group overflow-hidden rounded-3xl bg-slate-100 border-2 border-dashed border-slate-200 p-4 aspect-video flex flex-col items-center justify-center transition-all hover:border-blue-400">
              {imgPreview ? (
                <img 
                  src={imgPreview} 
                  alt="Product preview" // FIXED: Added descriptive alt text
                  className="absolute inset-0 w-full h-full object-cover transition-transform group-hover:scale-110" 
                />
              ) : (
                <div className="text-center">
                  <UploadCloud className="text-slate-400 mb-2 mx-auto" size={32} />
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Image Preview</span>
                </div>
              )}
            </div>

            <input 
              type="text" 
              placeholder="Paste Image URL" 
              value={form.image}
              className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none" 
              onChange={(e) => {
                setForm({...form, image: e.target.value});
                setImgPreview(e.target.value);
              }}
            />

            <button 
              disabled={loading}
              className="w-full bg-blue-600 text-white py-5 rounded-3xl font-black shadow-xl shadow-blue-200 active:scale-95 transition-all disabled:opacity-50"
            >
              {loading ? "SYNCING..." : "DEPLOY TO CATALOG"}
            </button>
          </form>
        </div>

        {/* Inventory List Section */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-slate-900 text-white p-8 rounded-4xl flex justify-between items-center overflow-hidden relative shadow-2xl">
            <div className="relative z-10">
              <p className="text-blue-400 font-bold uppercase text-[10px] tracking-[0.2em] mb-1">Live Status</p>
              <p className="text-4xl font-black">{products.length} Active SKUs</p>
            </div>
            {/* FIXED: Canonical Tailwind classes -right-5 -top-5 */}
            <Package className="absolute -right-5 -top-5 w-48 h-48 opacity-10 rotate-12" />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <AnimatePresence>
              {products.map((p: any) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  key={p.id} 
                  className="bg-white p-4 rounded-3xl border border-slate-100 flex items-center justify-between group hover:shadow-lg transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-50 overflow-hidden border border-slate-100">
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">{p.name}</h4>
                      <div className="flex gap-3 text-[10px] font-bold uppercase text-slate-400">
                        <span className="text-blue-600">${p.price}</span>
                        <span>•</span>
                        <span>{p.stock} units in stock</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button title="Edit Item" className="p-3 bg-slate-50 text-slate-400 hover:text-blue-600 rounded-xl transition-colors">
                      <Edit3 size={18} />
                    </button>
                    <button title="Remove Item" className="p-3 bg-red-50 text-red-400 hover:bg-red-100 rounded-xl transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}