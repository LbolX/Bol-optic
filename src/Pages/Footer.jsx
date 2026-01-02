import React from 'react';
import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiInstagram, FiFacebook } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* 1. BRAND IDENTITY */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black tracking-tighter">
              GHADA<span className="text-blue-500">OPTIC</span>
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Providing premium eye care and luxury eyewear in the heart of Menzel Abderrahmane, Bizerte.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all">
                <FiInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all">
                <FiFacebook />
              </a>
            </div>
          </div>

          {/* 2. QUICK LINKS */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Practice</h4>
            <ul className="space-y-4 text-slate-400 font-medium">
              <li><Link to="/services" className="hover:text-blue-400 transition-colors">Medical Services</Link></li>
              <li><Link to="/eyewear" className="hover:text-blue-400 transition-colors">Frame Collection</Link></li>
              <li><Link to="/about" className="hover:text-blue-400 transition-colors">Our Doctor</Link></li>
              <li><Link to="/book" className="hover:text-blue-400 transition-colors">Book Online</Link></li>
            </ul>
          </div>

          {/* 3. OPENING HOURS */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Opening Hours</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex justify-between"><span>Mon - Fri</span> <span className="text-white font-bold">09:00 - 18:00</span></li>
              <li className="flex justify-between"><span>Saturday</span> <span className="text-white font-bold">09:00 - 14:00</span></li>
              <li className="flex justify-between text-red-400"><span>Sunday</span> <span>Closed</span></li>
            </ul>
          </div>

          {/* 4. CONTACT DIRECT */}
          <div>
            <h4 className="font-bold mb-6 text-lg">Get in Touch</h4>
            <div className="space-y-4">
              <a href="tel:+21672000000" className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FiPhone />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Call Us</p>
                  <p className="font-bold">+216 72 000 000</p>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">
                  <FiMapPin />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Location</p>
                  <p className="font-bold text-sm leading-tight">Menzel Abderrahmane, Bizerte</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
          <p>© 2026 Ghada Optic. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;