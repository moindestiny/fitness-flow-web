import React from 'react';
import { Clock, Trophy, Dumbbell, Users } from 'lucide-react';

export const Features: React.FC = () => {
  const stats = [
    { icon: <Clock className="w-8 h-8" />, value: "24/7", label: "Gym Access" },
    { icon: <Users className="w-8 h-8" />, value: "50+", label: "Expert Trainers" },
    { icon: <Dumbbell className="w-8 h-8" />, value: "100+", label: "Modern Machines" },
    { icon: <Trophy className="w-8 h-8" />, value: "5k+", label: "Success Stories" },
  ];

  return (
    <section className="bg-brand-red py-12 relative z-20">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center justify-center text-center group">
              <div className="text-brand-dark mb-2 transform group-hover:scale-110 transition-transform duration-300">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-display font-bold text-white italic">{stat.value}</h3>
              <p className="text-brand-dark font-bold uppercase tracking-wider text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};