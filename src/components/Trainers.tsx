import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import { Trainer } from '@/lib/types';

const TRAINERS_DATA: Trainer[] = [
  { id: 1, name: "Alex Stallone", role: "Head Coach", image: "https://images.unsplash.com/photo-1597347343908-2937e7dcc560?q=80&w=1000&auto=format&fit=crop", socials: [] },
  { id: 2, name: "Sarah Connor", role: "CrossFit Expert", image: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?q=80&w=1000&auto=format&fit=crop", socials: [] },
  { id: 3, name: "Mike Tyson", role: "Boxing Coach", image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop", socials: [] },
  { id: 4, name: "Jane Doe", role: "Yoga Instructor", image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop", socials: [] },
];

export const Trainers: React.FC = () => {
  return (
    <section id="trainers" className="py-24 bg-brand-gray border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4">The Pros</span>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase leading-none">
            Meet The <span className="text-outline">Legends</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {TRAINERS_DATA.map((trainer) => (
            <div key={trainer.id} className="group relative">
              <div className="relative overflow-hidden h-[450px] w-full bg-brand-dark border-b-4 border-brand-red">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                
                {/* Social Overlay */}
                <div className="absolute inset-0 bg-brand-red/90 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-6 transform translate-y-full group-hover:translate-y-0">
                  <h3 className="text-2xl font-display font-bold text-white uppercase">{trainer.name}</h3>
                  <div className="flex gap-4">
                     <a href="#" className="bg-white text-brand-red p-2 hover:bg-black hover:text-white transition-colors"><Instagram size={20} /></a>
                     <a href="#" className="bg-white text-brand-red p-2 hover:bg-black hover:text-white transition-colors"><Twitter size={20} /></a>
                     <a href="#" className="bg-white text-brand-red p-2 hover:bg-black hover:text-white transition-colors"><Facebook size={20} /></a>
                  </div>
                </div>
              </div>
              
              <div className="bg-brand-dark p-6 mt-2 text-center">
                <h3 className="text-xl font-display font-bold text-white uppercase group-hover:text-brand-red transition-colors">{trainer.name}</h3>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">{trainer.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};