import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Classes', path: '/classes' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    { name: 'Pricing', path: '/pricing' },
  ];

  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="text-brand-red">
                <Dumbbell className="w-6 h-6" />
              </div>
              <span className="text-2xl font-display font-bold uppercase tracking-wider text-white italic">
                Fitness<span className="text-brand-red">Flow</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              We are a community dedicated to physical and mental evolution. 
              Join the movement.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-white/5 p-3 hover:bg-brand-red hover:text-white transition-all text-gray-400"><Instagram size={18} /></a>
              <a href="#" className="bg-white/5 p-3 hover:bg-brand-red hover:text-white transition-all text-gray-400"><Facebook size={18} /></a>
              <a href="#" className="bg-white/5 p-3 hover:bg-brand-red hover:text-white transition-all text-gray-400"><Twitter size={18} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-display font-bold uppercase text-lg mb-6 tracking-wide">Explore</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-gray-500 hover:text-brand-red transition-colors text-sm uppercase tracking-wide font-medium">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-bold uppercase text-lg mb-6 tracking-wide">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-4 items-start">
                <MapPin className="text-brand-red w-5 h-5 shrink-0 mt-1" />
                <span className="text-gray-500 text-sm">123 Iron Avenue, Muscle Beach,<br/> CA 90210</span>
              </li>
              <li className="flex gap-4 items-center">
                <Phone className="text-brand-red w-5 h-5 shrink-0" />
                <span className="text-gray-500 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex gap-4 items-center">
                <Mail className="text-brand-red w-5 h-5 shrink-0" />
                <span className="text-gray-500 text-sm">hello@fitnessflow.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-display font-bold uppercase text-lg mb-6 tracking-wide">Newsletter</h4>
            <p className="text-gray-500 text-sm mb-4">Stay updated with our latest news.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-brand-red transition-colors placeholder:text-gray-600"
              />
              <button className="w-full bg-brand-red text-white py-3 font-bold uppercase font-display hover:bg-white hover:text-black transition-colors skew-btn">
                <span className="block skew-btn-content">Subscribe</span>
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs uppercase tracking-wider">
            &copy; {new Date().getFullYear()} FitnessFlow. All Rights Reserved.
          </p>
          <div className="flex gap-6">
             <a href="#" className="text-gray-600 hover:text-white text-xs uppercase">Privacy Policy</a>
             <a href="#" className="text-gray-600 hover:text-white text-xs uppercase">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};