import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend } from 'react-icons/fi';

const Contact = () => {
  return (
    <div className="bg-white pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* --- HEADER --- */}
        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl font-black text-slate-900 tracking-tighter"
          >
            Get in <span className="text-blue-600">Touch.</span>
          </motion.h1>
          <p className="mt-6 text-xl text-slate-500 font-light max-w-2xl mx-auto">
            Have a question about your vision or insurance? Our team in Menzel Abderrahmane is here to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          
          {/* --- LEFT: CONTACT INFO & MAP --- */}
          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                <FiPhone className="text-blue-600 text-2xl mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">Phone</h3>
                <p className="text-slate-600 font-medium">+216 72 000 000</p>
              </div>
              <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                <FiMail className="text-blue-600 text-2xl mb-4" />
                <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                <p className="text-slate-600 font-medium">contact@ghadaoptic.tn</p>
              </div>
            </div>

            {/* INTEGRATED MAP PLACEHOLDER */}
            <div className="relative h-[400px] w-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12753.447474477815!2d9.855!3d37.26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12e31f0000000000%3A0x0!2zMzfCsDE1JzM2LjAiTiA5wrA1MScxOC4wIkU!5e0!3m2!1sen!2stn!4v1700000000000!5m2!1sen!2stn" 
                className="absolute inset-0 w-full h-full grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl flex items-center gap-3">
                <FiMapPin className="text-blue-600" />
                <span className="font-bold text-slate-900">Menzel Abderrahmane, Bizerte</span>
              </div>
            </div>
          </div>

          {/* --- RIGHT: THE ADVANCED FORM --- */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-slate-900 p-10 lg:p-14 rounded-[4rem] text-white shadow-3xl"
          >
            <h2 className="text-3xl font-bold mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-2">Your Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors" placeholder="Ghada..." />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-2">Email Address</label>
                  <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors" placeholder="name@email.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-2">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors appearance-none">
                  <option className="bg-slate-900">General Inquiry</option>
                  <option className="bg-slate-900">Insurance Question</option>
                  <option className="bg-slate-900">Order Tracking</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400 pl-2">Message</label>
                <textarea rows="4" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-blue-500 transition-colors" placeholder="How can we help you today?"></textarea>
              </div>
              <button className="w-full bg-blue-600 text-white font-black py-5 rounded-[2rem] text-lg flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 group">
                Send Message <FiSend className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default Contact;