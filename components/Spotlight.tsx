import React from 'react';
import { SPOTLIGHT_ITEM, PROVENANCE_DATA } from '../constants';
import { Icons } from './ui/Icons';
import { NavigationProps } from '../types';

const Spotlight: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <section id="spotlight" className="py-24 bg-cream text-charcoal">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left: Imagery & Media */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative aspect-video bg-gray-200 overflow-hidden shadow-2xl">
            <img 
              src={SPOTLIGHT_ITEM.image} 
              alt={SPOTLIGHT_ITEM.title}
              className="w-full h-full object-cover"
            />
            {/* 3D Model Trigger Simulator */}
            <div className="absolute bottom-6 left-6">
              <button 
                className="flex items-center gap-3 bg-white/90 backdrop-blur px-5 py-3 rounded-sm shadow-lg hover:bg-charcoal hover:text-white transition-all group"
                onClick={() => alert("Loading 3D Model Viewer... (Demo Only)")}
              >
                <Icons.ArrowUpRight size={18} />
                <span className="text-xs uppercase tracking-widest font-medium">3D View</span>
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-gray-200 overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 cursor-pointer">
                <img src={`https://picsum.photos/id/${150 + i}/400/400`} alt="Detail" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Narrative */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className="mb-2 flex items-center space-x-4">
            <span className="px-3 py-1 border border-charcoal/20 text-[10px] uppercase tracking-widest">
              Spotlight
            </span>
            <span className="text-charcoal/40 text-[10px] uppercase tracking-widest">
              Lot #8842
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-6 leading-tight">
            {SPOTLIGHT_ITEM.title}
          </h2>
          
          <p className="font-mono text-sm text-charcoal/60 mb-8 border-l-2 border-gold pl-4">
            {SPOTLIGHT_ITEM.maker} • {SPOTLIGHT_ITEM.year}
          </p>

          <div className="space-y-6 mb-10">
            <p className="font-serif text-lg leading-relaxed text-charcoal/80 italic">
              "{SPOTLIGHT_ITEM.note}"
            </p>
            <p className="font-sans font-light text-charcoal/70 leading-relaxed">
              {SPOTLIGHT_ITEM.description}
            </p>
          </div>

          {/* Collapsed Provenance Preview */}
          <div className="border-t border-charcoal/10 py-6 mb-8">
            <h4 className="text-xs uppercase tracking-widest mb-4 flex items-center gap-2">
              <Icons.Clock size={14} /> Key Provenance
            </h4>
            <ul className="space-y-3">
              {PROVENANCE_DATA.slice(0, 3).map((event, idx) => (
                <li key={idx} className="flex gap-4 text-sm font-light text-charcoal/70">
                  <span className="font-mono text-charcoal/40 w-12">{event.year}</span>
                  <span>{event.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => onNavigate('BOOKING')}
              className="flex-1 bg-charcoal text-cream py-4 text-xs uppercase tracking-[0.2em] hover:bg-gold hover:text-charcoal transition-colors shadow-xl"
            >
              Request Access
            </button>
            <button 
              onClick={() => onNavigate('MEMBERSHIP')}
              className="px-6 border border-charcoal/20 hover:border-charcoal transition-colors"
            >
              <Icons.Lock size={18} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Spotlight;