import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiBookOpen, FiMapPin, FiHeart } from 'react-icons/fi';

const About = () => {
  const achievements = [
    { icon: <FiAward />, title: "15+ Years", desc: "Of clinical experience in Bizerte." },
    { icon: <FiBookOpen />, title: "Doctorate", desc: "Specialized in advanced Optometry." },
    { icon: <FiHeart />, title: "10k+ Patients", desc: "Trusted by families across the region." },
  ];

  return (
    <div className="bg-white pt-28 pb-20 overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-50 rounded-full -z-10" />
          <div className="rounded-[4rem] overflow-hidden shadow-2xl border-[12px] border-white relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800" 
              alt="Dr. Ghada" 
              className="w-full h-[600px] object-cover"
            />
          </div>
          {/* Glass floating card */}
          <div className="absolute bottom-10 -right-8 bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50 z-20 hidden md:block">
            <p className="text-blue-600 font-black text-4xl mb-1">9.8/10</p>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Patient Rating</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <h1 className="text-6xl font-black text-slate-900 leading-[0.9] tracking-tighter">
            Meet <br />
            <span className="text-blue-600">Dr. Ghada.</span>
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed font-light">
            With a passion for vision science and a commitment to patient comfort, Dr. Ghada has spent over a decade modernizing eye care in Bizerte. She believes that every patient deserves a personalized approach to their visual health.
          </p>
          
          <div className="space-y-4">
            {achievements.map((item, i) => (
              <div key={i} className="flex items-center gap-6 p-4 rounded-2xl hover:bg-slate-50 transition-colors group">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 text-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{item.title}</h4>
                  <p className="text-slate-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* --- CLINIC PHILOSOPHY --- */}
      <section className="bg-slate-900 py-32 mx-2 lg:mx-6 rounded-[4rem] lg:rounded-[6rem] relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 text-center text-white relative z-10">
          <h2 className="text-4xl lg:text-5xl font-bold mb-8">Vision without compromise.</h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-12">
            "My mission is simple: to combine the warmth of a family practice with the precision of a high-tech surgical center. We don't just sell glasses; we provide the clarity you need to enjoy life's best moments."
          </p>
          <div className="flex justify-center items-center gap-4 text-blue-400 font-bold">
            <FiMapPin /> <span>Menzel Abderrahmane, Bizerte</span>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full" />
      </section>
    </div>
  );
};

export default About;