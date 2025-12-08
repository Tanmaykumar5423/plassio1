import React from 'react';
import { COLLECTIONS } from '../constants';
import { Icons } from './ui/Icons';
import { CollectionItem } from '../types';

interface CollectionsProps {
  onViewProduct: (item: CollectionItem) => void;
}

const Collections: React.FC<CollectionsProps> = ({ onViewProduct }) => {
  return (
    <section id="collections" className="py-24 bg-charcoal overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-12 flex justify-between items-end">
        <div>
          <h3 className="font-serif text-3xl md:text-4xl text-cream mb-4">Curated Collections</h3>
          <p className="text-cream/50 max-w-md font-light">
            Acquisitions from the world's most secluded vaults and private estates.
          </p>
        </div>
        <div className="hidden md:flex space-x-4">
          <button className="p-3 border border-white/10 rounded-full hover:border-gold text-cream hover:text-gold transition-all">
            <Icons.ArrowRight className="rotate-180" size={20} />
          </button>
          <button className="p-3 border border-white/10 rounded-full hover:border-gold text-cream hover:text-gold transition-all">
            <Icons.ArrowRight size={20} />
          </button>
        </div>
      </div>

      {/* Scroll Container */}
      <div className="flex overflow-x-auto pb-12 px-6 md:px-12 gap-8 hide-scrollbar snap-x snap-mandatory">
        {COLLECTIONS.map((item) => (
          <div 
            key={item.id} 
            className="flex-none w-[85vw] md:w-[400px] group cursor-pointer snap-center"
            onClick={() => onViewProduct(item)}
          >
            <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-white/5">
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
              
              {/* Badges */}
              <div className="absolute top-4 left-4">
                 {item.limited && (
                   <span className="inline-block px-3 py-1 bg-charcoal/80 backdrop-blur text-gold text-[10px] uppercase tracking-wider border border-white/10">
                     {item.limited}
                   </span>
                 )}
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center">
                  <span className="text-cream text-xs uppercase tracking-widest">View</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h4 className="font-serif text-xl text-cream group-hover:text-gold transition-colors">
                  {item.title}
                </h4>
                <span className="font-mono text-xs text-cream/40 pt-1">{item.year}</span>
              </div>
              <p className="text-sm text-cream/60 font-light leading-relaxed">
                {item.description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs text-gold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                <Icons.ShieldCheck size={12} />
                <span>Verified Provenance</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Collections;