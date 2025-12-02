import React from 'react';

export const Marquee: React.FC = () => {
  return (
    <div className="bg-brand-red py-4 overflow-hidden relative z-30 transform -rotate-1 shadow-2xl border-y-4 border-black">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center mx-8">
            <span className="text-4xl font-display font-bold uppercase text-black italic tracking-wider">
              Train Hard • No Limits • Be Strong •
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};