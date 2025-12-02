import React from 'react';
import { Target, Zap, Heart } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Image Grid - Portfolio Style */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1000&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-80 object-cover rounded-none mb-8"
              />
              <img 
                src="/weights.jpg" 
                alt="Weights" 
                className="w-full h-80 object-cover rounded-none mt-8"
              />
            </div>
            {/* Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-white/5 -z-10 skew-y-6"></div>
          </div>

          {/* Text Content */}
          <div>
            <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">About Us</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold text-white uppercase leading-none mb-8">
              We Are <span className="text-outline text-transparent">More Than</span> <br /> Just A Gym
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              FitnessFlow was born from a passion for pushing boundaries. We aren't just a place to lift weights; we are a sanctuary for transformation. Our portfolio of success stories speaks for itself.
            </p>

            <div className="space-y-8">
              {[
                { icon: <Target className="w-8 h-8" />, title: "Focused Training", desc: "Customized plans that target your specific goals." },
                { icon: <Zap className="w-8 h-8" />, title: "High Energy", desc: "An atmosphere that fuels your drive every single day." },
                { icon: <Heart className="w-8 h-8" />, title: "Community First", desc: "Join a tribe of like-minded individuals." }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-6 group">
                   <div className="w-16 h-16 bg-brand-gray border border-white/10 flex items-center justify-center text-brand-red group-hover:bg-brand-red group-hover:text-white transition-all duration-300 skew-btn shrink-0">
                     <div className="skew-btn-content">{item.icon}</div>
                   </div>
                   <div>
                     <h4 className="text-xl font-display font-bold text-white uppercase mb-2">{item.title}</h4>
                     <p className="text-gray-400 text-sm">{item.desc}</p>
                   </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};