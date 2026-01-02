import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiMaximize2, FiShoppingBag, FiInfo } from 'react-icons/fi';

const Eyewear = () => {
  const [filter, setFilter] = useState('All');

  const frames = [
    { id: 1, name: "Aviator Classic", brand: "Ray-Ban", category: "Sun", price: "450 DT", img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Wayfarer Ease", brand: "Ray-Ban", category: "Sun", price: "380 DT", img: "https://images.unsplash.com/photo-1511499767390-a7335958beba?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Titanium Pro", brand: "Oakley", category: "Optical", price: "520 DT", img: "https://images.unsplash.com/photo-1509100104064-d1e9ef9135d6?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Cat-Eye Gold", brand: "Vogue", category: "Luxury", price: "610 DT", img: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "Clear Minimalist", brand: "Carrera", category: "Optical", price: "340 DT", img: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "Night Vision Elite", brand: "Gucci", category: "Luxury", price: "890 DT", img: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&q=80&w=800" },
  ];

  const filteredFrames = filter === 'All' ? frames : frames.filter(f => f.category === filter);

  return (
    <div className="bg-white pt-28 min-h-screen">
      <section className="max-w-7xl mx-auto px-6 mb-12 text-center lg:text-left">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-8">
          <div className="max-w-xl">
            <h1 className="text-6xl font-black text-slate-900 mb-4 tracking-tighter">The <span className="text-blue-600 italic">Collection.</span></h1>
            <p className="text-slate-500 text-lg font-light italic">Hand-picked frames from the world's most iconic fashion houses.</p>
          </div>
          
          <div className="flex bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            {['All', 'Sun', 'Optical', 'Luxury'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === cat ? 'bg-white text-blue-600 shadow-md' : 'text-slate-500 hover:text-slate-900'}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          <AnimatePresence>
            {filteredFrames.map((frame) => (
              <motion.div
                key={frame.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] bg-slate-50 border border-slate-100 transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-blue-100">
                  <img src={frame.img} alt={frame.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="absolute top-6 right-6 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-500">
                    <button className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
                      <FiMaximize2 />
                    </button>
                    <button className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-slate-900 hover:bg-blue-600 hover:text-white transition-colors">
                      <FiShoppingBag />
                    </button>
                  </div>

                  <div className="absolute bottom-6 left-6 right-6 p-6 translate-y-24 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-4 border border-white/50 shadow-xl">
                      <p className="text-blue-600 font-black text-xs uppercase tracking-widest mb-1">{frame.brand}</p>
                      <div className="flex justify-between items-center">
                        <h3 className="font-bold text-slate-900">{frame.name}</h3>
                        <span className="font-black text-slate-900">{frame.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* VIRTUAL TRY ON BANNER */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="bg-slate-900 rounded-[4rem] p-12 lg:p-20 relative overflow-hidden text-center">
            <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6 relative z-10">Not sure which fits?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">Visit our store in Bizerte for a professional face-shape analysis and styling advice.</p>
            <Link to="/book" className="relative z-10 inline-flex items-center gap-3 bg-blue-600 text-white px-10 py-5 rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl">
                Book a Style Consultation <FiInfo />
            </Link>
        </div>
      </section>
    </div>
  );
};

export default Eyewear;