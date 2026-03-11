"use client";
import { motion } from "framer-motion";
import { 
  Activity, 
  Heart, 
  ShieldPlus, 
  Zap, 
  Microscope, 
  Pill, 
  Thermometer, 
  Droplets,
  Truck,
  Clock,
  CheckCircle,
  CreditCard,
  Package,
  TestTube,
  Stethoscope,
  Sparkles
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const floatingIcons = [
    { Icon: Heart, color: "text-red-400", top: "15%", left: "10%", delay: 0 },
    { Icon: Zap, color: "text-yellow-400", top: "20%", left: "80%", delay: 1 },
    { Icon: Microscope, color: "text-blue-400", top: "70%", left: "15%", delay: 2 },
    { Icon: ShieldPlus, color: "text-emerald-400", top: "75%", left: "85%", delay: 0.5 },
    { Icon: Pill, color: "text-purple-400", top: "40%", left: "25%", delay: 1.5 },
    { Icon: Droplets, color: "text-cyan-400", top: "60%", left: "70%", delay: 2.5 },
  ];

  const steps = [
    {
      icon: Stethoscope,
      title: "Consult Online",
      description: "Connect with licensed healthcare professionals from the comfort of your home. Secure video consultations available 24/7.",
      image: "https://images.pexels.com/photos/8376269/pexels-photo-8376269.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: TestTube,
      title: "Get Prescription",
      description: "Receive digital prescriptions instantly after consultation. All prescriptions are verified and securely stored.",
      image: "https://images.pexels.com/photos/4386467/pexels-photo-4386467.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      color: "from-emerald-500 to-teal-500"
    },
    {
      icon: Package,
      title: "Order Medicines",
      description: "Choose from thousands of medicines and healthcare products. Add to cart and checkout securely.",
      image: "https://png.pngtree.com/png-clipart/20240705/original/pngtree-online-ordering-of-medications-according-to-the-doctor-form-rx-png-image_15492640.png",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "Get your order delivered to your doorstep in 2-4 hours. Temperature-controlled packaging for sensitive medicines.",
      image: "https://images.pexels.com/photos/4391470/pexels-photo-4391470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      color: "from-orange-500 to-red-500"
    }
  ];

  const features = [
    {
      icon: ShieldPlus,
      title: "Verified Medicines",
      description: "All medicines are sourced from licensed pharmacies and verified for authenticity."
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Round-the-clock access to healthcare professionals and medicine delivery."
    },
    {
      icon: CreditCard,
      title: "Secure Payments",
      description: "Multiple payment options with bank-grade security encryption."
    },
    {
      icon: CheckCircle,
      title: "Quality Assured",
      description: "Strict quality checks and temperature-controlled storage for all medicines."
    }
  ];

  const stats = [
    { value: "50K+", label: "Happy Customers" },
    { value: "1000+", label: "Medicines Available" },
    { value: "24/7", label: "Customer Support" },
    { value: "2-4hrs", label: "Delivery Time" }
  ];

  return (
    <main className="relative min-h-screen bg-[#f8fafc] overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-100/60 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-100/50 rounded-full blur-[120px]" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-purple-100/40 rounded-full blur-[100px] animate-pulse" />
      </div>

      {/* Floating Icons */}
      {floatingIcons.map(({ Icon, color, top, left, delay }, i) => (
        <motion.div
          key={i}
          initial={{ y: 0 }}
          animate={{ y: [0, -30, 0], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay }}
          style={{ top, left }}
          className={`absolute z-10 p-4 bg-white/60 backdrop-blur-md rounded-3xl shadow-xl ${color} border border-white/20 hidden lg:block`}
        >
          <Icon size={24} />
        </motion.div>
      ))}

      {/* Hero Section */}
      <section className="relative z-20 pt-24 pb-16 container mx-auto px-6">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="bg-blue-600/10 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-blue-600/20 inline-flex items-center gap-2">
            <Sparkles size={14} /> Simple & Transparent
          </span>
          <h1 className="text-6xl font-black text-slate-900 mt-6 leading-[1.1]">
            How Vitalis 
            <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-emerald-500"> Works</span>
          </h1>
          <p className="text-slate-500 text-xl mt-6">
            Your journey to better health starts here. Simple, secure, and professional healthcare delivery.
          </p>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              className="bg-white/70 backdrop-blur-sm p-6 rounded-3xl border border-slate-200 text-center"
            >
              <p className="text-3xl font-black text-blue-600">{stat.value}</p>
              <p className="text-sm text-slate-600 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Steps Section */}
      <section className="relative z-20 container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ x: index % 2 === 0 ? -50 : 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-4xl p-8 border border-slate-100 hover:shadow-xl transition-all group relative"
            >
              <div className="flex gap-6">
                <div className={`w-20 h-20 rounded-3xl bg-linear-to-br ${step.color} p-5 shrink-0 group-hover:scale-110 transition-transform`}>
                  <step.icon className="w-full h-full text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-black text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-600 mb-4">{step.description}</p>
                  
                  {/* Step Image */}
                  <div className="rounded-2xl overflow-hidden h-40 mt-4">
                    <img 
                      src={step.image}
                      alt={step.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>

                  {/* Step Number Badge */}
                  <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-black text-slate-400">
                    {index + 1}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-20 container mx-auto px-6 py-16">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-black text-slate-900">Why Choose Vitalis</h2>
          <p className="text-slate-500 mt-2">Experience healthcare reimagined</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/70 backdrop-blur-sm p-6 rounded-3xl border border-slate-200 hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-100 p-3 mb-4">
                <feature.icon className="w-full h-full text-blue-600" />
              </div>
              <h3 className="font-black text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-slate-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-20 container mx-auto px-6 py-16">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="bg-linear-to-br from-slate-900 to-indigo-900 rounded-4xl p-12 text-center text-white"
        >
          <h2 className="text-4xl font-black mb-4">Ready to Get Started?</h2>
          <p className="text-slate-300 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Vitalis for their healthcare needs.
          </p>
          <div className="flex gap-4 justify-center">
            <Link 
              href="/products" 
              className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
            >
              Browse Medicines
            </Link>
            <Link 
              href="/contact" 
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white/10 transition-all"
            >
              Contact Support
            </Link>
          </div>
        </motion.div>
      </section>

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
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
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