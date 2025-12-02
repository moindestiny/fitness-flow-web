import React from 'react';
import { About as AboutSection } from '@/components/About';
import { Features } from '@/components/Features';
import { Award, Users, TrendingUp, Star } from 'lucide-react';
import { PageHeader } from '@/components/PageHeader';

export default function About() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <PageHeader title="About Us" subtitle="Our Story" />
      
      {/* Existing Intro Section */}
      <AboutSection />

      {/* NEW: Mission Manifesto */}
      <section className="py-24 bg-black relative overflow-hidden">
        {/* Background Texture Overlay */}
         <div 
            className="absolute inset-0 opacity-30" 
            style={{ backgroundImage: 'radial-gradient(circle at center, #222 1px, transparent 1px)', backgroundSize: '20px 20px' }}
         ></div>
         
         <div className="container mx-auto px-6 relative z-10 text-center">
            <div className="inline-block mb-6">
                <Star className="w-8 h-8 text-brand-red mx-auto mb-2 animate-pulse" />
                <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-xs">The Mission</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white uppercase leading-tight mb-10 max-w-5xl mx-auto">
               "We don't just build bodies.<br/> We build <span className="text-outline-red">character</span>."
            </h2>
            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-brand-red to-transparent mx-auto mb-10"></div>
            <p className="max-w-3xl mx-auto text-gray-400 text-lg md:text-xl leading-relaxed font-light">
               Founded on the principles of grit, determination, and community, FitnessFlow was created to be the antidote to the average commercial gym. No judgment, no shortcuts, just pure, unadulterated hard work. We are the sanctuary for those who refuse to settle for average.
            </p>
         </div>
      </section>
       {/* Existing Features Reuse */}
      <Features />

      {/* NEW: Timeline / History */}
      <section className="py-24 bg-brand-gray border-y border-white/5 relative">
         <div className="container mx-auto px-6">
            <div className="text-center mb-20">
               <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Evolution</span>
               <h3 className="text-4xl font-display font-bold text-white uppercase">Our Journey</h3>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
               {/* Vertical Line */}
               <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-px bg-white/10 top-0"></div>
               
               {/* Item 1 */}
               <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center mb-16 w-full group">
                  <div className="md:w-5/12 md:text-right md:pr-12 pl-12 md:pl-0">
                     <h4 className="text-3xl font-display font-bold text-white italic group-hover:text-brand-red transition-colors">2020</h4>
                     <h5 className="text-white font-bold uppercase tracking-wider text-sm mt-1 mb-2">The Concept Born</h5>
                     <p className="text-gray-400 text-sm leading-relaxed">Started in a modest garage with just a squat rack, a few plates, and a dream to change lives through strength.</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-brand-red rounded-full border-4 border-brand-gray z-10 shadow-[0_0_15px_rgba(255,51,51,0.5)]"></div>
                  <div className="md:w-5/12"></div>
               </div>

               {/* Item 2 */}
               <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center mb-16 w-full group">
                  <div className="md:w-5/12 hidden md:block"></div>
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-4 border-brand-gray z-10 group-hover:bg-brand-red transition-colors"></div>
                  <div className="md:w-5/12 md:pl-12 pl-12">
                     <h4 className="text-3xl font-display font-bold text-white italic group-hover:text-brand-red transition-colors">2022</h4>
                     <h5 className="text-white font-bold uppercase tracking-wider text-sm mt-1 mb-2">First Location</h5>
                     <p className="text-gray-400 text-sm leading-relaxed">Opened our first 5,000 sq ft facility. We quickly grew to 500+ active members who call this place home.</p>
                  </div>
               </div>

               {/* Item 3 */}
                <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center w-full group">
                  <div className="md:w-5/12 md:text-right md:pr-12 pl-12 md:pl-0">
                     <h4 className="text-3xl font-display font-bold text-white italic group-hover:text-brand-red transition-colors">2024</h4>
                     <h5 className="text-white font-bold uppercase tracking-wider text-sm mt-1 mb-2">The Digital Era</h5>
                     <p className="text-gray-400 text-sm leading-relaxed">Launched the FitnessFlow app and expanded our class offerings. We are now redefining hybrid fitness training.</p>
                  </div>
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white rounded-full border-4 border-brand-gray z-10 group-hover:bg-brand-red transition-colors"></div>
                  <div className="md:w-5/12"></div>
               </div>
            </div>
         </div>
      </section>

      {/* NEW: Core Values */}
      <section className="py-24 bg-brand-dark">
          <div className="container mx-auto px-6">
              <div className="grid md:grid-cols-3 gap-8 text-center">
                  <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group skew-y-1 hover:skew-y-0">
                      <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                          <Award className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
                      </div>
                      <h4 className="text-2xl font-display font-bold text-white uppercase mb-4 italic">Excellence</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">We don't settle for good. We strive for greatness in every rep, every set, and every interaction.</p>
                  </div>
                   <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group -skew-y-1 hover:skew-y-0 relative z-10 shadow-2xl">
                      <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                          <Users className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
                      </div>
                      <h4 className="text-2xl font-display font-bold text-white uppercase mb-4 italic">Community</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">A brotherhood and sisterhood of iron. We lift each other up, literally and figuratively.</p>
                  </div>
                   <div className="p-10 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] hover:border-brand-red transition-all duration-300 group skew-y-1 hover:skew-y-0">
                      <div className="bg-brand-gray w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 border border-white/10 group-hover:border-brand-red group-hover:scale-110 transition-all">
                          <TrendingUp className="w-8 h-8 text-white group-hover:text-brand-red transition-colors" />
                      </div>
                      <h4 className="text-2xl font-display font-bold text-white uppercase mb-4 italic">Progression</h4>
                      <p className="text-gray-500 text-sm leading-relaxed">Stagnation is the enemy. We are obsessed with the 1% improvement every single day.</p>
                  </div>
              </div>
          </div>
      </section>

     
    </div>
  );
};