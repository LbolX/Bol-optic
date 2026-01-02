import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiActivity, FiEye, FiSettings, FiPlus, FiMinus, FiCheck } from 'react-icons/fi';

const Services = () => {
  const [activeFaq, setActiveFaq] = useState(null);

  const medicalServices = [
    {
      title: "Digital Retina Mapping",
      desc: "We use ultra-widefield imaging to capture 200° of your retina in a single flash. No dilation required in most cases.",
      icon: <FiActivity />,
      tech: "Optos® Imaging"
    },
    {
      title: "Dry Eye Therapy",
      desc: "Advanced clinical treatments for chronic dry eye, including localized heat therapy and gland expression.",
      icon: <FiEye />,
      tech: "iLux® Technology"
    },
    {
      title: "Pediatric Optometry",
      desc: "Specialized vision testing for children to ensure proper visual development and school performance.",
      icon: <FiSettings />,
      tech: "Pediatric Care"
    }
  ];

  const faqs = [
    { q: "How often should I have an eye exam?", a: "For most adults, every 12 to 24 months. However, if you have diabetes or a family history of glaucoma, once a year is recommended." },
    { q: "Do you accept insurance?", a: "Yes, we work with all major local and international insurance providers. Contact us to verify your specific plan." },
    { q: "How long does a contact lens fitting take?", a: "A standard fitting takes about 30-45 minutes, including a trial period to ensure comfort." }
  ];

  return (
    <div className="bg-white pt-28">
      {/* --- HEADER --- */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-5xl lg:text-7xl font-black text-slate-900 mb-6">Clinical <span className="text-blue-600">Excellence.</span></h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-light">
            We combine medical expertise with the world's most advanced diagnostic technology to protect your vision.
          </p>
        </motion.div>
      </section>

      {/* --- TECH SERVICES GRID --- */}
      <section className="bg-slate-50 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {medicalServices.map((service, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-200/50 border border-slate-100"
            >
              <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-2xl mb-8 shadow-lg shadow-blue-200">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8">{service.desc}</p>
              <div className="inline-block px-4 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-400 uppercase tracking-widest">
                Tech: {service.tech}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- WHY US / ACCURACY --- */}
      <section className="py-32 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl font-black text-slate-900 mb-8 leading-tight">Advanced Diagnostics <br/>for Earlier Detection.</h2>
          <div className="space-y-6">
            {['Glaucoma Screening', 'Macular Degeneration Tracking', 'Diabetic Eye Care', 'Myopia Management'].map((item, i) => (
              <div key={i} className="flex items-center gap-4 text-lg font-medium text-slate-700">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                  <FiCheck size={14} strokeWidth={4} />
                </div>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="bg-blue-600 rounded-[4rem] p-12 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-3xl font-bold mb-4">Urgent Eye Care?</h3>
            <p className="text-blue-100 mb-8 text-lg">We prioritize medical emergencies like sudden vision loss, infections, or foreign objects in the eye.</p>
            <a href="tel:+21600000000" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-2xl font-black hover:scale-105 transition-transform">
              Call Emergency Line
            </a>
          </div>
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        </div>
      </section>

      {/* --- FAQ SECTION --- */}
      <section className="py-24 bg-slate-900 text-white rounded-[4rem] lg:rounded-[6rem] mb-12 mx-2 lg:mx-6">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">Common Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="border-b border-white/10 pb-4">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full flex justify-between items-center py-4 text-left hover:text-blue-400 transition-colors"
                >
                  <span className="text-xl font-bold">{faq.q}</span>
                  {activeFaq === i ? <FiMinus /> : <FiPlus />}
                </button>
                {activeFaq === i && (
                  <motion.p 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="text-slate-400 leading-relaxed pb-4"
                  >
                    {faq.a}
                  </motion.p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;