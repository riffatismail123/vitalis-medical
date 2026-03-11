"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send, MessageSquare, HeadphonesIcon } from "lucide-react";
import { useState, FormEvent } from "react";

interface FormData {
  name: string;
  email: string;
  message: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    message: ""
  });

  const contactInfo = [
    { icon: Phone, title: "Phone", value: "+92 (300) 123-4567", action: "Call now", color: "blue" },
    { icon: Mail, title: "Email", value: "medi@vitalis.com", action: "Send email", color: "emerald" },
    { icon: MapPin, title: "Location", value: "8-Avenue Vitalis-Medical, Commercial Market, Rawalpindi", action: "Get directions", color: "purple" },
    { icon: Clock, title: "Hours", value: "24/7 Support", action: "Always open", color: "amber" }
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    alert("Message sent! We'll respond within 24 hours.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <main className="min-h-screen bg-[#f8fafc] pt-24 pb-16">
      {/* Header */}
      <div className="container mx-auto px-6 mb-12">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="bg-blue-600/10 text-blue-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest inline-flex items-center gap-2 mb-4">
            <HeadphonesIcon size={14} /> 24/7 Support
          </span>
          <h1 className="text-5xl font-black text-slate-900 mb-4">Get in Touch</h1>
          <p className="text-slate-500">Questions? Concerns? We're here to help, anytime.</p>
        </motion.div>
      </div>

      {/* Contact Grid */}
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-4">
            {contactInfo.map((item, index) => {
              const IconComponent = item.icon;
              const colorClasses = {
                blue: "bg-blue-100 text-blue-600",
                emerald: "bg-emerald-100 text-emerald-600",
                purple: "bg-purple-100 text-purple-600",
                amber: "bg-amber-100 text-amber-600"
              };
              
              return (
                <motion.div
                  key={index}
                  initial={{ x: -30, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 rounded-3xl border border-slate-200 hover:shadow-lg transition-all group"
                >
                  <div className={`w-12 h-12 rounded-2xl ${colorClasses[item.color as keyof typeof colorClasses].split(' ')[0]} p-3 mb-3 group-hover:scale-110 transition-transform`}>
                    <IconComponent className={`w-full h-full ${colorClasses[item.color as keyof typeof colorClasses].split(' ')[1]}`} />
                  </div>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1">{item.value}</p>
                  <button className="text-xs font-bold text-blue-600 mt-3 flex items-center gap-1 hover:gap-2 transition-all">
                    {item.action} <Send size={12} />
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ x: 30, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="lg:col-span-2 bg-white rounded-4xl p-8 border border-slate-200 shadow-xl"
          >
            <h2 className="text-2xl font-black text-slate-900 mb-6">Send a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="Waqar Ahmad"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none"
                  placeholder="waqar@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 block">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-slate-50 border-none p-4 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                  placeholder="How can we help you today?"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-linear-to-r from-blue-600 to-emerald-600 text-white py-5 rounded-2xl font-bold hover:scale-[1.02] transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2"
              >
                <MessageSquare size={18} />
                Send Message
              </button>
            </form>

            {/* Quick Response Badge */}
            <div className="mt-6 p-4 bg-emerald-50 rounded-2xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                <Clock size={18} className="text-emerald-600" />
              </div>
              <div>
                <p className="text-xs text-emerald-600 font-bold">TYPICAL RESPONSE TIME</p>
                <p className="text-sm font-black text-emerald-800">{"<"} 2 hours</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Simple Map/Location Preview */}
      <div className="container mx-auto px-6 mt-12">
        <div className="bg-slate-900 text-white p-6 rounded-4xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <MapPin className="text-emerald-400" size={24} />
            <div>
              <p className="text-sm text-slate-400">VISIT OUR FLAGSHIP STORE</p>
              <p className="font-bold">8-Avenue Vitalis-Medical, Commercial Market, Rawalpindi</p>
            </div>
          </div>
          <button className="bg-white/10 px-6 py-3 rounded-full text-sm font-bold hover:bg-white/20 transition-colors">
            Get Directions →
          </button>
        </div>
      </div>
    </main>
  );
}