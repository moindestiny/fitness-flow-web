import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  bgImage?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({ 
  title, 
  subtitle, 
  bgImage = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
}) => {
  return (
    <div className="relative h-[40vh] min-h-[300px] flex items-center justify-center bg-brand-dark overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-fixed opacity-40"
        style={{ backgroundImage: `url("${bgImage}")` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 via-brand-dark/80 to-brand-dark z-10"></div>
      
      {/* Content */}
      <div className="relative z-20 text-center animate-fade-in-up pt-20">
        <div className="inline-block mb-4">
          <span className="text-brand-red font-bold uppercase tracking-[0.3em] text-sm relative px-8">
            <span className="absolute left-0 top-1/2 -translate-y-1/2 w-6 h-[2px] bg-brand-red"></span>
            {subtitle}
            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-[2px] bg-brand-red"></span>
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-display font-bold text-white uppercase italic tracking-wide">
          {title}
        </h1>
      </div>
    </div>
  );
};