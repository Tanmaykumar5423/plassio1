import React from 'react';
import { Icons } from '../ui/Icons';
import { CollectionItem, NavigationProps } from '../../types';
import { PROVENANCE_DATA } from '../../constants';

interface ProductDetailProps extends NavigationProps {
  item: CollectionItem;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ item, onBack, onNavigate }) => {
  return (
    <div className="min-h-screen bg-charcoal pt-20 animate-in fade-in duration-700">
      
      {/* Back Control */}
      <div className="fixed top-24 left-6 z-40 md:left-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest"
        >
          <Icons.ChevronRight className="rotate-180" size={14} />
          Back to Collection
        </button>
      </div>

      <div className="max-w-[1800px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* Sticky Image Section */}
        <div className="lg:col-span-7 relative h-[60vh] lg:h-auto lg:sticky lg:top-0 lg:max-h-screen overflow-hidden bg-black/20">
          <img 
            src={item.image} 
            alt={item.title} 
            className="w-full h-full object-cover opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80 lg:hidden"></div>
        </div>

        {/* Scrollable Details */}
        <div className="lg:col-span-5 px-6 md:px-12 py-12 lg:py-32 overflow-y-auto">
          
          <div className="mb-8">
            <div className="flex items-center gap-3 text-gold text-xs uppercase tracking-[0.2em] mb-4">
              {item.category}
              <span className="w-8 h-[1px] bg-gold/50"></span>
              {item.year}
            </div>
            
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-cream mb-6 leading-tight">
              {item.title}
            </h1>

            {item.limited && (
              <span className="inline-block px-3 py-1 border border-gold/30 text-gold text-[10px] uppercase tracking-widest mb-6">
                {item.limited}
              </span>
            )}

            <p className="font-sans text-cream/60 text-lg font-light leading-relaxed mb-10">
              {item.description}
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col gap-4 mb-16">
              <button 
                onClick={() => onNavigate('BOOKING')}
                className="w-full py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors text-center"
              >
                Inquire for Acquisition
              </button>
              <button className="w-full py-4 border border-white/10 text-cream font-medium text-xs uppercase tracking-[0.2em] hover:border-gold hover:text-gold transition-colors text-center">
                Download Condition Report
              </button>
            </div>
          </div>

          {/* Details Accordion (Simulated) */}
          <div className="space-y-8 border-t border-white/10 pt-8">
            <div>
              <h3 className="text-sm uppercase tracking-widest text-cream mb-4 flex items-center gap-2">
                <Icons.ShieldCheck size={14} className="text-gold" /> Provenance
              </h3>
              <ul className="space-y-4 border-l border-white/5 pl-6">
                {PROVENANCE_DATA.slice(0, 3).map((evt, i) => (
                  <li key={i}>
                    <span className="block text-xs font-mono text-cream/30 mb-1">{evt.year}</span>
                    <span className="text-sm text-cream/70 font-light">{evt.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="pt-8 border-t border-white/10">
               <h3 className="text-sm uppercase tracking-widest text-cream mb-4">Specifications</h3>
               <div className="grid grid-cols-2 gap-4 text-sm font-light text-cream/60">
                 <div>Material</div>
                 <div className="text-right">Original Spec</div>
                 <div>Dimensions</div>
                 <div className="text-right">Variable</div>
                 <div>Location</div>
                 <div className="text-right">Geneva Vault</div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;