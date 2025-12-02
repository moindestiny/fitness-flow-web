import React from 'react';
import { ArrowRight, Clock, Flame } from 'lucide-react';
import { CLASSES_DATA } from '@/lib/data';
import Link from 'next/link';

export const Classes: React.FC = () => {
  return (
    <section id="classes" className="py-24 bg-brand-dark relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-red/5 skew-x-12 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
               <span className="h-[2px] w-12 bg-brand-red"></span>
               <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm">Our Classes</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white uppercase leading-none italic">
              Forge Your <span className="text-outline-red">Legacy</span>
            </h2>
          </div>
          <Link href="/classes" className="hidden md:block bg-white/5 border border-white/10 hover:bg-brand-red hover:border-brand-red text-white px-10 py-4 uppercase font-display font-bold tracking-wider skew-btn transition-all duration-300 group">
            <span className="skew-btn-content inline-flex items-center gap-2">
              Full Schedule <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CLASSES_DATA.map((item) => (
            <Link key={item.id} href={`/classes/${item.id}`} className="group relative block h-[500px] w-full overflow-hidden bg-brand-gray border-b-4 border-transparent hover:border-brand-red transition-all duration-300">
              {/* Image Layer */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>
                <div className="absolute inset-0 bg-brand-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
              </div>

              {/* Top Meta Badges - Slide in from top */}
              <div className="absolute top-6 right-6 z-20 flex flex-col items-end gap-2 translate-y-[-20px] opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                 <div className="bg-white text-black px-4 py-1 skew-x-[-10deg] shadow-lg">
                    <span className="block skew-x-[10deg] text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                       <Clock className="w-3 h-3" /> {item.duration}
                    </span>
                 </div>
                 <div className={`px-4 py-1 skew-x-[-10deg] shadow-lg ${
                     item.intensity === 'Extreme' ? 'bg-brand-red text-white' : 'bg-black text-white border border-white/20'
                 }`}>
                    <span className="block skew-x-[10deg] text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                       <Flame className="w-3 h-3" /> {item.intensity}
                    </span>
                 </div>
              </div>

              {/* Bottom Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end z-20">
                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-brand-red font-bold uppercase text-xs tracking-[0.2em] mb-3 block opacity-80 group-hover:opacity-100 transition-opacity">
                    {item.time.split(':')[0]} 
                  </span>
                  
                  {/* Title transitions to outline on hover */}
                  <h3 className="text-4xl font-display font-bold text-white uppercase italic mb-4 transition-all duration-300 group-hover:text-white group-hover:text-outline-white">
                    {item.title}
                  </h3>
                  
                  {/* Expanded Content */}
                  <div className="overflow-hidden max-h-0 group-hover:max-h-40 transition-all duration-500 ease-in-out">
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 border-l-2 border-brand-red pl-4">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm group/btn">
                        <span className="border-b-2 border-brand-red pb-1 group-hover/btn:text-brand-red transition-colors">Join Session</span>
                        <ArrowRight className="w-5 h-5 transform group-hover/btn:translate-x-2 transition-transform text-brand-red" />
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Border */}
              <div className="absolute inset-0 border border-white/10 group-hover:border-brand-red/30 transition-colors duration-500 z-30 pointer-events-none"></div>
            </Link>
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-12 text-center md:hidden">
            <Link href="/classes" className="inline-block bg-brand-red text-white px-8 py-3 uppercase font-display font-bold tracking-wider skew-btn">
                <span className="skew-btn-content">View Full Schedule</span>
            </Link>
        </div>
      </div>
    </section>
  );
};