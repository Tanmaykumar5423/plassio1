import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';

const Valuations: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-charcoal pt-24 animate-in fade-in duration-500 flex flex-col items-center">
      <div className="max-w-4xl w-full px-6">
        <button 
          onClick={() => onNavigate('HOME')}
          className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest mb-12"
        >
          <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
        </button>

        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl text-cream mb-6">Valuation Services</h1>
          <p className="text-cream/60 text-lg font-light max-w-2xl mx-auto leading-relaxed">
             Plassio offers USPAP-compliant appraisals for insurance, estate planning, and charitable donations. 
             Our team of specialists leverages global market data to provide accurate, confidential assessments.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 p-8 md:p-12 shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div className="space-y-6">
               <div className="w-12 h-12 bg-charcoal border border-gold/30 rounded-full flex items-center justify-center text-gold mb-4">
                 <span className="font-serif text-xl">1</span>
               </div>
               <h3 className="font-serif text-xl text-cream">Digital Assessment</h3>
               <p className="text-sm text-cream/50 font-light">
                 Upload high-resolution imagery and documentation for a preliminary review by our category specialists.
               </p>
            </div>
            <div className="space-y-6">
               <div className="w-12 h-12 bg-charcoal border border-gold/30 rounded-full flex items-center justify-center text-gold mb-4">
                 <span className="font-serif text-xl">2</span>
               </div>
               <h3 className="font-serif text-xl text-cream">Physical Inspection</h3>
               <p className="text-sm text-cream/50 font-light">
                 For high-value items, we arrange a secure inspection at your residence or one of our global secure facilities.
               </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-12">
            <h3 className="text-center text-sm uppercase tracking-widest text-cream mb-8">Request a Valuation</h3>
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Request submitted."); onNavigate('HOME'); }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Name" className="bg-charcoal border border-white/10 px-4 py-3 text-cream focus:border-gold outline-none" />
                <input type="email" placeholder="Email" className="bg-charcoal border border-white/10 px-4 py-3 text-cream focus:border-gold outline-none" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <select className="bg-charcoal border border-white/10 px-4 py-3 text-cream/70 focus:border-gold outline-none">
                  <option>Select Category</option>
                  <option>Fine Art</option>
                  <option>Watches</option>
                  <option>Jewelry</option>
                  <option>Automotive</option>
                </select>
                <input type="text" placeholder="Estimated Value (Optional)" className="bg-charcoal border border-white/10 px-4 py-3 text-cream focus:border-gold outline-none" />
              </div>
              <textarea rows={4} placeholder="Describe the item (Condition, Provenance, Year)..." className="w-full bg-charcoal border border-white/10 px-4 py-3 text-cream focus:border-gold outline-none"></textarea>
              
              <div className="text-center pt-4">
                <button className="px-10 py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors">
                  Submit Request
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Valuations;