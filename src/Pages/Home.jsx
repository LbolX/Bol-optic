import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiShield, FiClock, FiStar, FiArrowRight } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="bg-white selection:bg-blue-100">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center pt-20 pb-12 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-slate-50 rounded-l-[100px] hidden lg:block" />
        <div className="absolute top-40 right-40 -z-10 w-72 h-72 bg-blue-400/20 rounded-full blur-[120px]" />

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 font-bold text-xs uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              Now Accepting New Patients
            </div>

            <h1 className="text-6xl lg:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9]">
              Vision <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Redefined.
              </span>
            </h1>

            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-light">
              Experience the fusion of clinical precision and luxury aesthetics at Ghada Optic. Bizerte’s premier destination for advanced eye health.
            </p>

            <div className="flex flex-wrap gap-5">
              <Link to="/book" className="group flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-2xl font-bold hover:bg-blue-600 transition-all duration-500 shadow-2xl shadow-blue-200">
                <FiCalendar className="text-xl group-hover:rotate-12 transition-transform" />
                Book Appointment
              </Link>
              
              <div className="flex items-center gap-4 px-2">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+15}`} className="w-12 h-12 rounded-full border-4 border-white shadow-lg" alt="Patient" />
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 text-sm"><FiStar /><FiStar /><FiStar /><FiStar /><FiStar /></div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">Top Rated Clinic</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image with Floating Stats */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-[4rem] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
            <img 
              src="https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&q=80&w=1200" 
              className="relative rounded-[3.5rem] shadow-2xl border-8 border-white object-cover aspect-[4/5] lg:aspect-auto" 
              alt="Optical Clinic" 
            />
            {/* The Floating Glass Card (uses the bounce-slow animation we added to CSS) */}
            <div className="absolute bottom-10 -left-10 bg-white/80 backdrop-blur-xl p-8 rounded-[2.5rem] shadow-2xl border border-white/50 hidden xl:block animate-bounce-slow">
              <p className="text-4xl font-black text-slate-900">99%</p>
              <p className="text-slate-500 font-medium italic">Patient Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- DARK SERVICES SECTION --- */}
      <section className="py-32 relative bg-slate-900 rounded-[4rem] lg:rounded-[6rem] mx-2 lg:mx-6">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">Expertise you can see.</h2>
              <p className="text-slate-400 text-lg">We use the world's leading diagnostic equipment to detect eye conditions years before symptoms appear.</p>
            </div>
            <Link to="/services" className="text-blue-400 flex items-center gap-2 font-bold hover:text-blue-300 transition-colors group">
              View All Services <FiArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Digital Retina Exam", desc: "Ultra-widefield imaging to check your retinal health without dilation.", color: "bg-blue-500" },
              { title: "Dry Eye Clinic", desc: "Advanced therapeutic treatments for chronic dry eye syndrome.", color: "bg-cyan-500" },
              { title: "Luxury Frames", desc: "Curated eyewear from Paris, Milan, and Tokyo fashion houses.", color: "bg-indigo-500" }
            ].map((s, i) => (
              <div key={i} className="group p-10 rounded-[3rem] bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-500">
                <div className={`w-12 h-1.5 ${s.color} mb-8 rounded-full`} />
                <h3 className="text-2xl font-bold text-white mb-4">{s.title}</h3>
                <p className="text-slate-400 leading-relaxed mb-8">{s.desc}</p>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-all">
                  <FiArrowRight size={20} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TRUST ICONS SECTION --- */}
      <section className="py-24 max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-12">
        <div className="flex gap-6 items-start">
          <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0">
            <FiShield size={32} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900">Certified Clinic</h4>
            <p className="text-slate-500 mt-1 text-sm leading-relaxed">Official medical certification with the latest sanitary protocols.</p>
          </div>
        </div>
        <div className="flex gap-6 items-start">
          <div className="w-16 h-16 bg-cyan-100 rounded-2xl flex items-center justify-center text-cyan-600 shrink-0">
            <FiClock size={32} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900">Fast Results</h4>
            <p className="text-slate-500 mt-1 text-sm leading-relaxed">In-house lab for same-day glasses and instant exam reports.</p>
          </div>
        </div>
        <div className="flex gap-6 items-start">
          <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 shrink-0">
            <FiStar size={32} />
          </div>
          <div>
            <h4 className="text-xl font-bold text-slate-900">Premium Choice</h4>
            <p className="text-slate-500 mt-1 text-sm leading-relaxed">Exclusive dealer of high-end international eyewear brands.</p>
          </div>
        </div>
      </section>

      {/* --- CONVERSION FOOTER --- */}
      <section className="pb-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl lg:text-6xl font-black text-slate-900 mb-8 leading-tight">Your eyes deserve the best.</h2>
          <p className="text-xl text-slate-500 mb-12">Don't wait for symptoms. Protect your vision with a professional check-up today.</p>
          <Link to="/book" className="inline-block bg-blue-600 text-white px-12 py-6 rounded-3xl font-black text-xl hover:shadow-blue-glow hover:-translate-y-2 transition-all duration-300">
            Claim Your Appointment
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;