import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';

const PrivateTreaty: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#0A0A0A] pt-24 animate-in fade-in duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <button 
          onClick={() => onNavigate('HOME')}
          className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest mb-12"
        >
          <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center min-h-[70vh]">
          
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-gold/30"></div>
            <img 
              src="https://picsum.photos/id/1078/900/1200" 
              alt="Private Treaty" 
              className="w-full h-auto object-cover grayscale opacity-80"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-b border-r border-gold/30"></div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <span className="text-gold text-xs uppercase tracking-[0.4em]">Off-Market Acquisitions</span>
            <h1 className="font-serif text-5xl md:text-7xl text-cream leading-tight">
              The Art of <br/><span className="italic text-white/40">Private Treaty</span>.
            </h1>
            <p className="font-sans text-cream/60 text-lg leading-relaxed max-w-xl">
              For assets of significant historical importance, the public auction room is often too loud. 
              Our Private Treaty division facilitates discreet transactions between buyers and sellers, 
              ensuring anonymity, price certainty, and bespoke terms.
            </p>
            
            <div className="border-l-2 border-gold pl-6 py-2 my-8">
              <p className="font-serif text-xl italic text-cream/80">
                "True luxury is silence. We navigate the complexities of high-value asset transfer so you don't have to."
              </p>
            </div>

            <div className="pt-8">
              <h3 className="text-sm uppercase tracking-widest text-cream mb-6">Services Include</h3>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Icons.Lock size={14} className="text-gold" /> Anonymity Protocols
                </li>
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Icons.Globe size={14} className="text-gold" /> Cross-border Logistics
                </li>
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Icons.ShieldCheck size={14} className="text-gold" /> Escrow Management
                </li>
                <li className="flex items-center gap-3 text-sm text-cream/60">
                  <Icons.Search size={14} className="text-gold" /> Provenance Research
                </li>
              </ul>
              
              <button 
                onClick={() => onNavigate('BOOKING')}
                className="px-8 py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors"
              >
                Schedule Consultation
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default PrivateTreaty;