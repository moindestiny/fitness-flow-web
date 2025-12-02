import React from 'react';
import { ArrowRight, Play, Instagram, Twitter, Facebook } from 'lucide-react';
import Link from 'next/link';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-black">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10"></div> {/* Darker overlay for text readability */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          className="w-full h-full object-cover scale-105" 
        >
          <source src="https://videos.pexels.com/video-files/855828/855828-hd_1920_1080_30fps.mp4" type="video/mp4" />
          {/* Fallback image is handled by poster */}
        </video>
        {/* Gradient Overlay for bottom blending */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-brand-dark to-transparent z-10"></div>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-6 relative z-20 pt-20">
        <div className="flex flex-col lg:flex-row items-center justify-between">
            
            {/* Left Text Block */}
            <div className="max-w-4xl w-full">
                <div className="inline-flex items-center gap-3 mb-8 animate-fade-in-up">
                    <span className="h-0.5 w-12 bg-brand-red"></span>
                    <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-sm">Est. 2024</span>
                </div>
                
                <h1 className="text-7xl md:text-[9rem] lg:text-[11rem] font-display font-bold leading-[0.85] text-white mb-10 uppercase italic tracking-tighter animate-fade-in-up">
                    <span className="block text-outline-red opacity-90 hover:opacity-100 transition-opacity duration-500">Defy</span>
                    <span className="block pl-4 md:pl-20 text-white relative">
                        Limits
                        {/* Ghost Text Effect */}
                        <span className="absolute -z-10 top-4 left-24 md:left-28 text-transparent text-outline blur-[2px] opacity-30 select-none">Limits</span>
                    </span>
                </h1>
                
                <p className="text-gray-300 text-lg md:text-xl max-w-xl leading-relaxed mb-12 border-l-2 border-white/20 pl-8 animate-fade-in-up delay-100">
                    Welcome to the sanctuary of strength. Where excuses die and legends are born. 
                    Join the elite community of movers and shakers.
                </p>

                <div className="flex flex-wrap gap-6 animate-fade-in-up delay-200">
                    <Link href="#pricing" className="group relative bg-brand-red px-12 py-6 text-white overflow-hidden skew-btn">
                        <div className="absolute inset-0 w-full h-full bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                        <span className="relative skew-btn-content flex items-center gap-4 font-display font-bold uppercase tracking-wider text-lg group-hover:text-black transition-colors">
                            Start Your Journey <ArrowRight className="w-5 h-5" />
                        </span>
                    </Link>
                    
                    <button className="group px-10 py-6 border border-white/20 hover:border-brand-red transition-all duration-300 skew-btn backdrop-blur-sm">
                        <span className="skew-btn-content flex items-center gap-3 text-white font-display font-bold uppercase tracking-wide group-hover:text-brand-red transition-colors">
                            <Play className="w-5 h-5 fill-current" />
                            Watch Showreel
                        </span>
                    </button>
                </div>
            </div>

            {/* Right Side Stats (Desktop Only) */}
            <div className="hidden xl:flex flex-col gap-8 animate-fade-in-up delay-300 translate-y-12">
                <div className="bg-white/5 backdrop-blur-md p-6 border-l-4 border-brand-red w-72 skew-x-[-10deg] hover:bg-white/10 transition-colors">
                    <div className="skew-x-10">
                        <h3 className="text-5xl font-display font-bold text-white italic">500<span className="text-brand-red">+</span></h3>
                        <p className="text-gray-400 text-xs uppercase tracking-widest mt-2 font-bold">Active Members</p>
                    </div>
                </div>
                <div className="bg-white/5 backdrop-blur-md p-6 border-l-4 border-white w-72 skew-x-[-10deg] ml-12 hover:bg-white/10 transition-colors">
                    <div className="skew-x-10">
                         <h3 className="text-5xl font-display font-bold text-transparent text-outline italic">24/7</h3>
                         <p className="text-gray-400 text-xs uppercase tracking-widest mt-2 font-bold">Access Control</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* Social Sidebar */}
      <div className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 flex-col gap-8 items-center z-30">
        <div className="w-px h-24 bg-linear-to-b from-transparent to-white/30"></div>
        <Link href="#" className="text-white/40 hover:text-brand-red transition-all duration-300 transform hover:scale-125 hover:-rotate-12"><Instagram size={20} /></Link>
        <Link href="#" className="text-white/40 hover:text-brand-red transition-all duration-300 transform hover:scale-125 hover:-rotate-12"><Facebook size={20} /></Link>
        <Link href="#" className="text-white/40 hover:text-brand-red transition-all duration-300 transform hover:scale-125 hover:-rotate-12"><Twitter size={20} /></Link>
        <div className="w-px h-24 bg-linear-to-t from-transparent to-white/30"></div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3 opacity-60 animate-bounce">
         <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white">Scroll</span>
         <div className="w-px h-16 bg-linear-to-b from-brand-red to-transparent"></div>
      </div>
    </section>
  );
};