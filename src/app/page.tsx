"use client";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Heart, ShieldPlus, Zap, Microscope, Pill, Thermometer, Droplets } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Home() {
  const [showOptions, setShowOptions] = useState(false);
  
  const floatingIcons = [
    { Icon: Heart, color: "text-red-400", top: "15%", left: "10%", delay: 0 },
    { Icon: Zap, color: "text-yellow-400", top: "20%", left: "80%", delay: 1 },
    { Icon: Microscope, color: "text-blue-400", top: "70%", left: "15%", delay: 2 },
    { Icon: ShieldPlus, color: "text-emerald-400", top: "75%", left: "85%", delay: 0.5 },
    { Icon: Pill, color: "text-purple-400", top: "40%", left: "25%", delay: 1.5 },
    { Icon: Droplets, color: "text-cyan-400", top: "60%", left: "70%", delay: 2.5 },
  ];

  // Premium Medicine Images Collection
  const medicineImages = {
    omega3: [
      "https://shmzpharma.com.pk/cdn/shop/files/Omega_3_Fish_Oil_EPA_DHA_for_Heart_Brain_Support.jpg",
      "https://xxlmalta.com/cdn/shop/files/omega-3-ultra-pure-607848.jpg?v=1717767963",
      "https://media.post.rvohealth.io/wp-content/uploads/sites/3/2021/10/1324339-MARKET-UPDATE-MR-What-are-some-of-the-best-omega-3-supplements-732x549-Feature.jpg"
    ],
    pharmaceutical: [
      "https://images.pexels.com/photos/139398/thermometer-headache-pain-pills-139398.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/208512/pexels-photo-208512.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ],
    vitamins: [
      "https://static.vecteezy.com/system/resources/thumbnails/027/654/831/small/gmp-certified-badge-good-manufacturing-practice-certified-stamp-gmp-approved-label-packaging-design-elements-supplement-gmp-quality-control-medical-and-health-design-element-illustration-vector.jpg",
      "https://images.pexels.com/photos/6580232/pexels-photo-6580232.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      "https://images.pexels.com/photos/3873172/pexels-photo-3873172.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
    ]
  };

  // Featured products grid with better images
  const featuredProducts = [
    {
      image: medicineImages.omega3[0],
      name: "Premium Omega-3 Fish Oil",
      price: "$34.99",
      category: "Supplements",
      dosage: "1000mg"
    },
    {
      image: medicineImages.omega3[1],
      name: "Ultra Pure Omega-3",
      price: "$39.99",
      category: "Supplements",
      dosage: "1200mg"
    },
    {
      image: medicineImages.omega3[2],
      name: "Triple Strength Omega-3",
      price: "$44.99",
      category: "Supplements",
      dosage: "1500mg"
    }
  ];

  return (
    <main className="relative min-h-screen bg-[#f8fafc] overflow-hidden">
      {/* Enhanced Dynamic Mesh Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/60 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100/50 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-purple-100/40 rounded-full blur-[100px] animate-pulse" />
      </div>

      {/* Floating Animated Icons */}
      {floatingIcons.map(({ Icon, color, top, left, delay }, i) => (
        <motion.div
          key={i}
          initial={{ y: 0 }}
          animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay }}
          style={{ top, left }}
          className={`absolute z-10 p-4 bg-white/60 backdrop-blur-md rounded-3xl shadow-xl ${color} border border-white/20 hidden lg:block`}
        >
          <Icon size={28} />
        </motion.div>
      ))}

      <section className="relative z-20 pt-24 pb-20 container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
        
         <div className="mb-4 flex items-center gap-2">
          
            <span className="text-lg font-black text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-500">
              Riffat Ismail
          </span>
          <span className="text-xs bg-slate-200 px-2 py-1 rounded-full text-slate-600">Developer</span>
         </div>

          <span className="bg-blue-600/10 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-blue-600/20 inline-flex items-center gap-2">
            <Zap size={14} className="text-blue-600" />
            Premium Healthcare
          </span>
          <h1 className="text-7xl font-black text-slate-900 mt-4 leading-[0.9]">
            The Future of <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-500">
              Wellness is Here.
            </span>
          </h1>
          <p className="text-slate-500 text-xl mt-6 max-w-lg leading-relaxed">
            Clinical-grade medicines, supplements, and diagnostics delivered with biometric precision. Experience the Vitalis difference.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
              <p className="text-2xl font-black text-slate-900">2.4k+</p>
              <p className="text-xs text-slate-500">Daily Orders</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
              <p className="text-2xl font-black text-slate-900">50+</p>
              <p className="text-xs text-slate-500">Brands</p>
            </div>
            <div className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-slate-200">
              <p className="text-2xl font-black text-slate-900">99.9%</p>
              <p className="text-xs text-slate-500">Satisfaction</p>
            </div>
          </div>

          <div className="flex gap-4 mt-6">
            <Link href="/products" className="bg-slate-900 text-white px-10 py-5 rounded-4xl font-bold hover:scale-105 transition-transform shadow-2xl hover:bg-slate-800">
              Explore Store
            </Link>
            <Link href="/about" className="flex items-center gap-3 px-6 py-4 bg-white rounded-4xl border border-slate-200 shadow-sm hover:border-blue-200 transition-colors">
               <Activity className="text-emerald-500" />
               <span className="font-bold text-sm">How It Works</span>
            </Link>
          </div>
        </motion.div>

        {/* Enhanced Premium Product Images Grid */}
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative grid grid-cols-2 gap-4"
        >
          {/* Main product images */}
          <img 
            src={medicineImages.pharmaceutical[0]}
            className="rounded-[3rem] shadow-2xl mt-8 hover:rotate-2 transition-transform duration-500 hover:shadow-xl object-cover aspect-4/5"
            alt="Premium pharmaceutical products on white background"
          />
          <img 
            src={medicineImages.omega3[0]}
            className="rounded-[3rem] shadow-2xl hover:-rotate-2 transition-transform duration-500 hover:shadow-xl object-cover aspect-4/5"
            alt="Premium Omega-3 fish oil supplements"
          />
          
          {/* Third image spanning both columns */}
          <div className="col-span-2 mt-4">
            <img 
              src={medicineImages.vitamins[0]}
              className="rounded-[3rem] shadow-2xl w-full h-48 object-cover hover:scale-[1.02] transition-transform duration-500 hover:shadow-xl"
              alt="Vitamin and supplement collection"
            />
          </div>

          {/* Gradient overlay for depth */}
          <div className="absolute -z-10 bg-linear-to-tr from-blue-500/20 via-emerald-500/20 to-purple-500/20 inset-0 blur-3xl rounded-full" />
          
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border border-slate-200">
            <p className="text-sm font-black flex items-center gap-2">
              <span className="text-emerald-500">●</span> GMP Certified
            </p>

          </div>
        </motion.div>
      </section>

      {/* Featured Products Section */}
      <section className="relative z-20 container mx-auto px-6 py-16">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-between items-center mb-8"
        >
          <div>
            <h2 className="text-3xl font-black text-slate-900">Premium Omega-3 Collection</h2>
            <p className="text-slate-500 mt-1">Curated for your wellness journey</p>
          </div>
          <button 
            onClick={() => setShowOptions(true)}
            className="bg-white px-6 py-3 rounded-full border border-slate-200 font-bold text-sm hover:border-blue-300 transition-colors flex items-center gap-2"
          >
            View 3 More Options <span className="text-blue-600">→</span>
          </button>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {featuredProducts.map((product, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-white/70 backdrop-blur-sm rounded-4xl p-4 border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1 group"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-linear-to-br from-slate-50 to-blue-50 relative">
                <img 
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-blue-600">
                  {product.dosage}
                </div>
              </div>
              <div className="mt-4 flex justify-between items-center">
                <div>
                  <p className="text-xs text-blue-600 font-bold">{product.category}</p>
                  <h3 className="font-bold text-slate-900">{product.name}</h3>
                </div>
                <p className="font-black text-slate-900">{product.price}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3 More Options Modal/Panel */}
      <AnimatePresence>
        {showOptions && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/20 backdrop-blur-sm"
            onClick={() => setShowOptions(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-[3rem] p-8 max-w-4xl w-full shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-slate-900">More Omega-3 Options</h3>
                <button 
                  onClick={() => setShowOptions(false)}
                  className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200"
                >
                  ✕
                </button>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4">
                {medicineImages.omega3.map((img, index) => (
                  <div key={index} className="bg-slate-50 rounded-2xl p-4">
                    <img 
                      src={img} 
                      alt={`Omega-3 option ${index + 1}`}
                      className="w-full h-48 object-cover rounded-xl mb-3"
                    />
                    <p className="font-bold">Premium Omega-3 {index + 1}</p>
                    <p className="text-blue-600 font-black mt-1">${29.99 + index * 5}</p>
                    <button className="w-full mt-3 bg-blue-600 text-white py-2 rounded-xl font-bold text-sm">
                      Select
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trust Badges */}
      <section className="relative z-20 container mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "FDA Approved", icon: ShieldPlus },
            { label: "Cold Storage", icon: Thermometer },
            { label: "Free Shipping", icon: Zap },
            { label: "24/7 Support", icon: Activity }
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.8 + index * 0.1 }}
              className="bg-white/50 backdrop-blur-sm p-4 rounded-2xl border border-slate-200 flex items-center gap-3"
            >
              <item.icon className="text-blue-600" size={20} />
              <span className="font-bold text-sm text-slate-700">{item.label}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </main>
  );
}