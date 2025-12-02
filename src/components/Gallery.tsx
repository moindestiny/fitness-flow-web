"use client"
import React, { useState, useEffect, useCallback } from 'react';
import { Instagram, ZoomIn, X, ChevronRight, ChevronLeft, Filter } from 'lucide-react';
import Link from 'next/link';

interface GalleryItem {
  id: number;
  src: string;
  category: string;
  className: string; // Tailwind classes for layout spans
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
    category: "Strength",
    className: "md:col-span-2 md:row-span-2" // Large Hero Image
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1000&auto=format&fit=crop",
    category: "Community",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1000&auto=format&fit=crop",
    category: "Cardio",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=1000&auto=format&fit=crop",
    category: "Power",
    className: "md:col-span-1 md:row-span-2" // Tall Image
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?q=80&w=1000&auto=format&fit=crop",
    category: "Focus",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop",
    category: "Combat",
    className: "md:col-span-2 md:row-span-1" // Wide Image
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop",
    category: "Balance",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 8,
    src: "/weights.jpg",
    category: "Equipment",
    className: "md:col-span-1 md:row-span-1"
  },
  // Extra items for full gallery
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=1000&auto=format&fit=crop",
    category: "Strength",
    className: "md:col-span-1 md:row-span-1"
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1000&auto=format&fit=crop",
    category: "Cardio",
    className: "md:col-span-2 md:row-span-1"
  },
];

interface GalleryProps {
  limit?: number;
  showTitle?: boolean;
  enableFilters?: boolean;
}

const CATEGORIES = ["All", "Strength", "Cardio", "Community", "Power", "Combat"];

export const Gallery: React.FC<GalleryProps> = ({ limit, showTitle = true, enableFilters = false }) => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Filter logic
  const filteredItems = activeCategory === "All" 
    ? GALLERY_ITEMS 
    : GALLERY_ITEMS.filter(item => item.category === activeCategory);
    
  // Limit logic applied after filtering
  const displayItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const handleNext = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => 
      prev === displayItems.length - 1 ? 0 : (prev || 0) + 1
    );
  }, [selectedImageIndex, displayItems.length]);

  const handlePrev = useCallback(() => {
    if (selectedImageIndex === null) return;
    setSelectedImageIndex((prev) => 
      prev === 0 ? displayItems.length - 1 : (prev || 0) - 1
    );
  }, [selectedImageIndex, displayItems.length]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setSelectedImageIndex(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="py-24 bg-brand-gray relative overflow-hidden">
      {/* Background Text Decoration */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-[0.02]">
         <h2 className="text-[15rem] font-display font-bold uppercase text-white whitespace-nowrap leading-none select-none">
            Portfolio
         </h2>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {showTitle && (
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div>
                    <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-sm mb-4 block">Visuals</span>
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase leading-none">
                        Our <span className="text-outline">Atmosphere</span>
                    </h2>
                </div>
                {limit && (
                    <Link href="/gallery" className="group flex items-center gap-2 text-white font-bold uppercase tracking-widest text-sm hover:text-brand-red transition-colors">
                        View Full Gallery <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                )}
            </div>
        )}

        {/* Filter Bar */}
        {enableFilters && (
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in-up">
            <div className="flex items-center gap-2 text-brand-red font-bold uppercase tracking-widest text-sm mr-4">
              <Filter className="w-4 h-4" /> Filter:
            </div>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 text-sm font-bold uppercase tracking-wider skew-btn transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-brand-red text-white shadow-[0_0_15px_rgba(255,51,51,0.4)]' 
                    : 'bg-brand-dark border border-white/10 text-gray-400 hover:text-white hover:border-brand-red'
                }`}
              >
                <span className="block skew-btn-content">{cat}</span>
              </button>
            ))}
          </div>
        )}

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[300px] gap-4">
          {displayItems.length > 0 ? (
            displayItems.map((item, index) => (
              <div 
                key={item.id} 
                className={`group relative overflow-hidden cursor-pointer bg-brand-dark border border-white/5 ${item.className} animate-fade-in-up`}
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedImageIndex(index)}
              >
                {/* Image */}
                <img 
                  src={item.src} 
                  alt={item.category} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1 filter brightness-90 group-hover:brightness-100"
                />
                
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-red/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Hover Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-8 group-hover:translate-y-0">
                   <div className="bg-white text-brand-dark p-3 rounded-full mb-3 shadow-lg transform group-hover:scale-110 transition-transform">
                      <ZoomIn className="w-6 h-6" />
                   </div>
                   <h3 className="text-2xl font-display font-bold text-white uppercase tracking-wider drop-shadow-lg">{item.category}</h3>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 p-4 transform translate-x-full group-hover:translate-x-0 transition-transform duration-300 delay-100">
                    <Instagram className="w-5 h-5 text-white drop-shadow-md" />
                </div>
                
                {/* Border Effect */}
                <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 transition-colors duration-300 pointer-events-none"></div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center text-gray-500 font-display uppercase tracking-widest">
              No images found in this category.
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImageIndex !== null && (
        <div 
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in-up"
        >
            {/* Close Button */}
            <button 
                className="absolute top-6 right-6 z-50 text-white/50 hover:text-brand-red transition-colors bg-black/50 p-2 rounded-full"
                onClick={() => setSelectedImageIndex(null)}
            >
                <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button 
                className="absolute left-4 md:left-8 z-50 text-white/50 hover:text-white transition-colors bg-black/20 hover:bg-brand-red/80 p-3 rounded-full hidden md:block"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
            >
                <ChevronLeft size={40} />
            </button>
            <button 
                className="absolute right-4 md:right-8 z-50 text-white/50 hover:text-white transition-colors bg-black/20 hover:bg-brand-red/80 p-3 rounded-full hidden md:block"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
            >
                <ChevronRight size={40} />
            </button>

            {/* Main Image Container */}
            <div 
              className="relative max-w-7xl w-full h-full flex flex-col items-center justify-center"
              onClick={() => setSelectedImageIndex(null)} // Click outside image to close
            >
                <img 
                    src={displayItems[selectedImageIndex].src} 
                    alt="Gallery Fullscreen" 
                    className="max-h-[80vh] w-auto object-contain border-4 border-white/10 shadow-2xl animate-fade-in-up" 
                    onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
                />
                
                {/* Caption / Counter */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
                   <h3 className="text-2xl font-display font-bold text-white uppercase italic text-shadow">
                      {displayItems[selectedImageIndex].category}
                   </h3>
                   <div className="text-white/60 text-xs font-bold uppercase tracking-[0.3em]">
                      {selectedImageIndex + 1} / {displayItems.length}
                   </div>
                </div>
            </div>
        </div>
      )}
    </section>
  );
};