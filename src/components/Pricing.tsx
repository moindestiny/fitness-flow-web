"use client"
import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { Plan } from '@/lib/types';

const PLANS: Plan[] = [
  { 
    id: 1, 
    name: 'Basic', 
    price: '$29', 
    features: ['Access to gym floor', 'Locker access', 'Free WiFi', '1 Guest pass/month'],
    recommended: false
  },
  { 
    id: 2, 
    name: 'Pro', 
    price: '$59', 
    features: ['All Basic features', 'Group classes included', 'Sauna access', 'Free fitness assessment', '5 Guest passes/month'],
    recommended: true
  },
  { 
    id: 3, 
    name: 'Elite', 
    price: '$99', 
    features: ['All Standard features', 'Unlimited personal training', 'Nutrition plan', 'Massage therapy', 'Exclusive merchandise'],
    recommended: false
  },
];

export const Pricing: React.FC = () => {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    goal: 'Muscle Gain',
    message: ''
  });

  const handleClose = () => {
    setSelectedPlan(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert(`Thanks ${formData.name}! We've received your request for the ${selectedPlan?.name} plan. We'll contact you at ${formData.phone} shortly.`);
    handleClose();
    setFormData({ name: '', email: '', phone: '', goal: 'Muscle Gain', message: '' });
  };

  return (
    <section id="pricing" className="py-24 bg-brand-dark relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Membership</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase">
            Start Your <span className="text-outline">Journey</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative p-10 flex flex-col ${
                plan.recommended 
                  ? 'bg-brand-gray border-t-4 border-brand-red transform md:-translate-y-4' 
                  : 'bg-brand-dark border border-white/5'
              } transition-all hover:bg-brand-gray group`}
            >
              {plan.recommended && (
                <div className="absolute top-0 right-0 bg-brand-red text-white px-3 py-1 text-xs font-bold uppercase tracking-widest">
                  Popular
                </div>
              )}
              
              <h3 className="text-3xl font-display font-bold text-white uppercase mb-2 italic">{plan.name}</h3>
              <div className="flex items-start gap-1 mb-8">
                <span className="text-lg text-gray-500 mt-1">$</span>
                <span className="text-5xl font-display font-bold text-white">{plan.price.replace('$','')}</span>
                <span className="text-gray-500 self-end mb-1">/ mo</span>
              </div>

              <ul className="space-y-4 mb-10 flex-1">
                {plan.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                    <Check className="w-5 h-5 text-brand-red shrink-0" />
                    {feat}
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => setSelectedPlan(plan)}
                className={`w-full py-4 text-center font-display font-bold uppercase tracking-wider skew-btn transition-colors ${
                  plan.recommended 
                    ? 'bg-brand-red text-white hover:bg-white hover:text-black' 
                    : 'bg-transparent border border-white/20 text-white hover:border-brand-red hover:text-brand-red'
                }`}
              >
                <span className="block skew-btn-content">Choose Plan</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedPlan && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/05 backdrop-blur-md"
            onClick={handleClose}
          ></div>
          
          {/* Modal Content */}
          <div className="relative w-full max-w-lg bg-brand-gray border border-white/10 shadow-2xl animate-fade-in-up">
            <button 
              onClick={handleClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-brand-red transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="p-8">
              <div className="mb-8">
                <span className="text-brand-red font-bold uppercase tracking-wider text-xs block mb-2">Selected Plan</span>
                <h3 className="text-3xl font-display font-bold text-white uppercase italic">
                  Join <span className="text-outline-red">{selectedPlan.name}</span>
                </h3>
                <p className="text-gray-400 text-sm mt-2">
                  Complete the form below to start your membership application.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors"
                      placeholder="(555) 000-0000"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Fitness Goal</label>
                  <select 
                    name="goal"
                    value={formData.goal}
                    onChange={handleInputChange}
                    className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors"
                  >
                    <option value="Muscle Gain">Muscle Gain & Strength</option>
                    <option value="Weight Loss">Weight Loss & Toning</option>
                    <option value="Endurance">Endurance & Cardio</option>
                    <option value="Flexibility">Flexibility & Mobility</option>
                    <option value="General Health">General Health & Wellness</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold uppercase text-gray-500 tracking-wider">Message (Optional)</label>
                  <textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full bg-brand-dark border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors resize-none"
                    placeholder="Any specific requirements or questions..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-brand-red text-white py-4 font-display font-bold uppercase tracking-widest text-lg hover:bg-white hover:text-black transition-colors skew-btn mt-4"
                >
                  <span className="block skew-btn-content">Submit Request</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};