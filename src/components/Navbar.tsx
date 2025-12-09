'use client'; // Required for hooks

import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import Link from 'next/link'; // Changed from react-router-dom
import { usePathname } from 'next/navigation'; // Changed from useLocation

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname(); // Changed from location.pathname

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Classes', path: '/classes' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-brand-dark/95 backdrop-blur-sm border-b border-white/5 py-4 shadow-lg' : 'bg-transparent py-6 border-b border-transparent'
      }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="text-brand-red">
            <Dumbbell className="w-8 h-8" strokeWidth={2.5} />
          </div>
          <span className="text-3xl font-display font-bold uppercase tracking-tighter text-white italic">
            FITNESS<span className="text-brand-red">FLOW</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.path}
              className={`text-sm font-bold uppercase tracking-widest transition-colors duration-200 hover:text-brand-red ${
                pathname === link.path ? 'text-brand-red' : 'text-white/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link 
            href="/pricing"
            className="relative overflow-hidden bg-brand-red px-8 py-3 text-white transition-all hover:bg-white hover:text-brand-dark skew-btn group"
          >
            <span className="block skew-btn-content font-display font-bold uppercase tracking-wider text-sm">Join Now</span>
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-white hover:text-brand-red transition-colors"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden fixed top-0 left-0 w-full h-screen bg-brand-dark z-40 flex flex-col items-center justify-center gap-8 animate-fade-in-up">
           <button className="absolute top-8 right-6 text-white hover:text-brand-red" onClick={() => setIsOpen(false)}>
            <X size={32} />
          </button>
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.path}
              className={`text-3xl font-display font-bold hover:text-brand-red uppercase tracking-wider ${
                pathname === link.path ? 'text-brand-red' : 'text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link href="/pricing" className="mt-4 bg-brand-red px-10 py-4 text-white font-display font-bold uppercase tracking-widest text-xl skew-btn">
            <span className="block skew-btn-content">Join Now</span>
          </Link>
        </div>
      )}
    </nav>
  );
};