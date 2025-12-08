import React, { useState } from 'react';
import { Icons } from './ui/Icons';
import { NavigationProps } from '../types';

const Hero: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with simple parallax effect via fixed attachment or transform */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-105"
        style={{ 
          backgroundImage: 'url("https://picsum.photos/id/433/1920/1080")', // Dark, moody interior
          transform: isHovering ? 'scale(1.1)' : 'scale(1.05)'
        }}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/30 via-transparent to-charcoal" />
      </div>

      <div className="relative z-10 text-center max-w-4xl px-6 mt-20">
        <p className="text-gold text-xs uppercase tracking-[0.4em] mb-6 animate-pulse">
          Est. 2024 • London • New York • Tokyo
        </p>
        
        <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl text-cream mb-8 leading-tight">
          Curators of the <br/>
          <span className="italic">Rare & Remarkable</span>
        </h2>
        
        <p className="font-sans text-cream/70 text-lg md:text-xl font-light tracking-wide mb-12 max-w-2xl mx-auto">
          Handpicked objects, private viewings. Join a circle of collectors who expect more than service — they expect discretion.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-6">
          <button 
            onClick={() => onNavigate('BOOKING')}
            className="px-10 py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors duration-300"
          >
            Request Private Viewing
          </button>
          
          <button 
            onClick={() => onNavigate('HOME', 'collections')}
            className="px-10 py-4 border border-cream/20 text-cream font-medium text-xs uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-colors duration-300 flex items-center gap-2"
          >
            Explore Collections
            <Icons.ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-cream/30">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-cream/50 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;