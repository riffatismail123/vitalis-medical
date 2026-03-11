"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { Search, Filter, Sparkles } from 'lucide-react';

const CATEGORIES = ["All", "Pain Relief", "Vitamins", "Cold & Flu", "First Aid"];

// Premium Hardcoded Products for a full, beautiful UI
const HARDCODED_PRODUCTS = [
  {
    id: "h1",
    name: "Omega-3 Triple Strength",
    price: 34.99,
    category: "Vitamins",
    image: "https://vitaminshouse.com/cdn/shop/files/Webber_Naturals_Triple_Strength_Omega_3_with_CoQ10_One_Daily_80_Ct_-_Vitamins_House-571479_1024x1024.jpg",
    description: "Clinical grade heart and brain support."
  },
  {
    id: "h2",
    name: "Advanced Pain Relief",
    price: 12.50,
    category: "Pain Relief",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=500&auto=format&fit=crop",
    description: "Rapid-release formula for muscle and joint pain."
  },
  {
    id: "h3",
    name: "Immune Boost C-1000",
    price: 18.00,
    category: "Vitamins",
    image: "https://dvago-assets.s3.ap-southeast-1.amazonaws.com/ProductsImages/Cola%20T10.png",
    description: "High-potency Vitamin C with Zinc."
  },
  {
    id: "h4",
    name: "Nighttime Cold & Flu",
    price: 15.99,
    category: "Cold & Flu",
    image: "https://target.scene7.com/is/image/Target/GUEST_f8e00b5c-8553-41b5-86e7-b128056c5c27",
    description: "Multi-symptom relief for restful sleep."
  },
  {
    id: "h5",
    name: "Emergency Gauze Kit",
    price: 22.00,
    category: "First Aid",
    image: "https://images.emedicinehealth.com/images/article/main_image/first-aid-kit.jpg",
    description: "Sterile non-stick pads and medical tape."
  },
  {
    id: "h6",
    name: "Antiseptic Spray",
    price: 9.99,
    category: "First Aid",
    image: "https://images.ctfassets.net/58z2odx42k4g/tQIqfhfEFZPCGTRprN8iw/358e3e73703dc3568603548316c1dcde/Antiseptic_-_Hero.webp",
    description: "Instant wound cleaning and protection."
  }
];

export default function ProductsPage() {
  const [dbProducts, setDbProducts] = useState([]);
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await fetch(`/api/products${filter !== "All" ? `?category=${filter}` : ''}`);
        const data = await res.json();
        setDbProducts(data);
      } catch (err) {
        console.log("DB currently empty, using premium stock.");
      }
    };
    fetchItems();
  }, [filter]);

  // Combine DB products with Hardcoded ones for maximum "Beauty"
  const allProducts = [...dbProducts, ...HARDCODED_PRODUCTS];

  const filteredProducts = allProducts.filter((p: any) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filter === "All" || p.category === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-28 pb-20">
      <div className="container mx-auto px-6">
        {/* Page Header */}
        <div className="mb-12 text-center md:text-left">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4">
            <Sparkles size={14} /> Global Medical Supply
          </motion.div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">
              Vitalis <span className="text-blue-600">Catalog.</span>
            </h1>
            
            {/* Premium Search Bar */}
            <div className="relative max-w-md w-full group">
              <div className="absolute inset-0 bg-blue-500/5 blur-2xl rounded-full group-hover:bg-blue-500/10 transition-all" />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 group-hover:text-blue-600 transition-colors" />
              <input 
                type="text" 
                placeholder="Search by medicine name or symptom..." 
                className="relative w-full pl-12 pr-4 py-4 rounded-3xl border-none bg-white shadow-xl shadow-blue-900/5 focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm font-medium"
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex items-center gap-4 mb-10 overflow-x-auto pb-4 no-scrollbar">
          <div className="p-2 bg-white rounded-2xl shadow-sm border border-slate-100">
            <Filter size={18} className="text-slate-400" />
          </div>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-8 py-3 rounded-2xl whitespace-nowrap font-bold text-xs uppercase tracking-widest transition-all ${
                filter === cat 
                  ? 'bg-slate-900 text-white shadow-2xl shadow-blue-900/20' 
                  : 'bg-white text-slate-500 hover:text-blue-600 border border-slate-100 shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid with Animation */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          <AnimatePresence mode='popLayout'>
            {filteredProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 font-medium">No medicines found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}