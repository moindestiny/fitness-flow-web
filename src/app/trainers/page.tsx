import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import { Trainers as TrainersSection } from '@/components/Trainers';
import { Dumbbell, Heart, Brain, Zap, Quote, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Trainers() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="Trainers" subtitle="The Experts" />
      
      {/* Existing Trainers Grid */}
      <TrainersSection />

      {/* Specialties Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Expertise</span>
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white uppercase italic">
                    Beyond <span className="text-outline-red">Lifting</span>
                </h2>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
                {[
                    { icon: <Dumbbell className="w-8 h-8" />, title: "Biomechanics", desc: "Optimizing movement patterns for maximum efficiency and injury prevention." },
                    { icon: <Heart className="w-8 h-8" />, title: "Nutrition", desc: "Fueling strategies tailored specifically to your metabolic type and goals." },
                    { icon: <Brain className="w-8 h-8" />, title: "Psychology", desc: "Mental conditioning to break through self-imposed limits and barriers." },
                    { icon: <Zap className="w-8 h-8" />, title: "Recovery", desc: "Advanced protocols including cryotherapy guidance to keep you training peak." }
                ].map((item, idx) => (
                    <div key={idx} className="bg-brand-gray border border-white/5 p-8 hover:border-brand-red transition-colors group">
                        <div className="text-brand-red mb-6 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                        <h3 className="text-xl font-display font-bold text-white uppercase mb-3">{item.title}</h3>
                        <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-gray border-y border-white/5">
         <div className="container mx-auto px-6">
            <h2 className="text-4xl font-display font-bold text-white uppercase text-center mb-16">Client <span className="text-brand-red">Wins</span></h2>
            <div className="grid md:grid-cols-3 gap-8">
                {[
                    { quote: "Coach Alex didn't just change my body, he changed my entire mindset towards pain and progress. I'm stronger at 40 than I was at 20.", author: "James D.", role: "Member since 2021" },
                    { quote: "The level of knowledge here is unmatched. I've been to 5 gyms in this city, nothing compares to the attention to detail.", author: "Sarah L.", role: "Pro Athlete" },
                    { quote: "I came for the equipment, I stayed for the coaching. They actually care about your form and long-term health.", author: "Mike R.", role: "Powerlifter" }
                ].map((t, idx) => (
                    <div key={idx} className="bg-brand-dark p-8 relative border border-white/5 hover:border-brand-red/30 transition-colors">
                        <Quote className="w-10 h-10 text-brand-red/20 absolute top-4 right-4" />
                        <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">"{t.quote}"</p>
                        <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center text-white font-bold">{t.author[0]}</div>
                            <div>
                                <h4 className="text-white font-bold uppercase text-sm">{t.author}</h4>
                                <span className="text-xs text-brand-red uppercase tracking-wider">{t.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
         </div>
      </section>

      {/* Join Team CTA */}
      
    </div>
  );
};