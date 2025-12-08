import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';
import { AUCTION_ITEM } from '../../constants';

const AuctionsPage: React.FC<NavigationProps> = ({ onNavigate }) => {
  // Mocking multiple items based on the constant for UI purposes
  const items = [
    { ...AUCTION_ITEM, id: 'a1', title: 'Leica M3 "Olive Bundeseigentum"' },
    { ...AUCTION_ITEM, id: 'a2', title: 'Patek Philippe Ref. 1518', currentBid: 1200000, bids: 42, image: 'https://picsum.photos/id/175/800/600' },
    { ...AUCTION_ITEM, id: 'a3', title: '1962 Ferrari 250 GTO Model', currentBid: 55000, bids: 12, image: 'https://picsum.photos/id/111/800/600' },
    { ...AUCTION_ITEM, id: 'a4', title: 'First Edition "Great Gatsby"', currentBid: 12500, bids: 8, image: 'https://picsum.photos/id/24/800/600' },
  ];

  return (
    <div className="min-h-screen bg-charcoal pt-24 animate-in fade-in duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/5 pb-12">
          <div>
            <button 
              onClick={() => onNavigate('HOME')}
              className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest mb-6"
            >
              <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
            </button>
            <h1 className="font-serif text-4xl md:text-6xl text-cream mb-4">Current Auctions</h1>
            <p className="text-cream/50 max-w-xl font-light leading-relaxed">
              Exceptional rarities available for immediate bidding. All lots have undergone rigorous authentication by Plassio's curatorial team.
            </p>
          </div>
          <div className="flex gap-4 mt-8 md:mt-0">
             <div className="px-4 py-2 border border-white/10 text-xs uppercase tracking-widest text-cream/60">
               Live: {items.length} Lots
             </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-24">
          {items.map((item) => (
            <div key={item.id} className="group bg-white/5 border border-white/5 hover:border-gold/30 transition-all duration-300">
              <div className="aspect-square overflow-hidden relative">
                 <img src={item.image} alt={item.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                 <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded-sm">
                   Live
                 </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-serif text-lg text-cream mb-1 group-hover:text-gold transition-colors">{item.title}</h3>
                    <p className="text-xs text-cream/40 uppercase tracking-wider">{item.maker}</p>
                  </div>
                </div>
                
                <div className="flex justify-between items-end pt-4 border-t border-white/10">
                  <div>
                    <span className="text-[10px] uppercase text-cream/30 tracking-widest block mb-1">Current Bid</span>
                    <span className="font-mono text-lg text-cream">${item.currentBid.toLocaleString()}</span>
                  </div>
                  <button 
                    onClick={() => onNavigate('BOOKING')}
                    className="px-4 py-2 bg-charcoal border border-white/10 text-cream text-[10px] uppercase tracking-widest hover:bg-gold hover:text-charcoal transition-colors"
                  >
                    Bid Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AuctionsPage;