import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCalendar, FiClock, FiUser, FiCheckCircle, FiChevronRight, FiChevronLeft } from 'react-icons/fi';

const Appointment = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: ''
  });

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const services = [
    { id: 'exam', title: 'Comprehensive Exam', duration: '45 min', icon: '👁️' },
    { id: 'contact', title: 'Contact Lens Fitting', duration: '30 min', icon: '🔍' },
    { id: 'medical', title: 'Medical Consultation', duration: '20 min', icon: '🏥' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-20 px-6">
      <div className="max-w-2xl mx-auto">
        
        {/* Progress Bar */}
        <div className="mb-12 flex justify-between items-center relative">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-slate-200 -z-10 -translate-y-1/2" />
            <div 
                className="absolute top-1/2 left-0 h-1 bg-blue-600 -z-10 -translate-y-1/2 transition-all duration-500" 
                style={{ width: `${(step - 1) * 50}%` }}
            />
            {[1, 2, 3].map((num) => (
                <div key={num} className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors duration-500 ${step >= num ? 'bg-blue-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
                    {step > num ? <FiCheckCircle /> : num}
                </div>
            ))}
        </div>

        <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/60 p-8 md:p-12 overflow-hidden">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: SERVICE SELECTION */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-black text-slate-900">Select Service</h2>
                <div className="grid gap-4">
                  {services.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => { setFormData({...formData, service: s.title}); nextStep(); }}
                      className={`flex items-center justify-between p-6 rounded-2xl border-2 transition-all ${formData.service === s.title ? 'border-blue-600 bg-blue-50' : 'border-slate-100 hover:border-blue-200'}`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="text-3xl">{s.icon}</span>
                        <div className="text-left">
                          <p className="font-bold text-slate-900">{s.title}</p>
                          <p className="text-sm text-slate-500">{s.duration}</p>
                        </div>
                      </div>
                      <FiChevronRight className="text-slate-400" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP 2: DATE & TIME */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -20, opacity: 0 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-black text-slate-900">Choose Time</h2>
                <div className="space-y-4">
                    <input 
                        type="date" 
                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-blue-600 outline-none"
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                    />
                    <div className="grid grid-cols-3 gap-3">
                        {['09:00', '10:30', '14:00', '15:30', '17:00'].map((t) => (
                            <button 
                                key={t}
                                onClick={() => setFormData({...formData, time: t})}
                                className={`p-3 rounded-xl border-2 font-bold ${formData.time === t ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-100'}`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
                <div className="flex gap-4 pt-6">
                    <button onClick={prevStep} className="flex-1 p-4 rounded-xl font-bold bg-slate-100 text-slate-600">Back</button>
                    <button onClick={nextStep} disabled={!formData.date || !formData.time} className="flex-[2] p-4 rounded-xl font-bold bg-blue-600 text-white disabled:opacity-50">Next Step</button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: PERSONAL INFO */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-black text-slate-900">Patient Details</h2>
                <div className="space-y-4">
                    <div className="relative">
                        <FiUser className="absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            className="w-full p-4 pl-12 rounded-xl border-2 border-slate-100 focus:border-blue-600 outline-none"
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                    </div>
                    <input 
                        type="tel" 
                        placeholder="Phone Number" 
                        className="w-full p-4 rounded-xl border-2 border-slate-100 focus:border-blue-600 outline-none"
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    />
                </div>
                <button 
                    onClick={() => alert('Appointment Confirmed!')} 
                    className="w-full bg-blue-600 text-white p-5 rounded-2xl font-black text-xl hover:shadow-xl transition-all"
                >
                    Confirm Booking
                </button>
                <button onClick={prevStep} className="w-full text-slate-400 font-bold">Edit previous details</button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* Dynamic Summary Card */}
        {formData.service && (
            <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="mt-8 p-6 bg-blue-900 rounded-3xl text-white flex justify-between items-center shadow-xl">
                <div>
                    <p className="text-blue-300 text-xs uppercase font-bold tracking-widest">Selected Service</p>
                    <p className="font-bold text-lg">{formData.service}</p>
                </div>
                {formData.time && (
                    <div className="text-right">
                        <p className="text-blue-300 text-xs uppercase font-bold tracking-widest">Time</p>
                        <p className="font-bold text-lg">{formData.date} at {formData.time}</p>
                    </div>
                )}
            </motion.div>
        )}
      </div>
    </div>
  );
};

export default Appointment;