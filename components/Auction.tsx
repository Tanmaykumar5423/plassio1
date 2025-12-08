
import React, { useState, useEffect } from 'react';
import { AUCTION_ITEM } from '../constants';
import { Icons } from './ui/Icons';
import { NavigationProps } from '../types';
import { storageService } from '../services/storage';

const Auction: React.FC<NavigationProps> = ({ onNavigate }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [isBidding, setIsBidding] = useState(false);
  const [bidAmount, setBidAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bidStatus, setBidStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = AUCTION_ITEM.endsAt.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handlePlaceBid = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const amount = parseFloat(bidAmount.replace(/,/g, ''));
      if (isNaN(amount) || amount <= AUCTION_ITEM.currentBid) {
        setBidStatus('error');
        setIsSubmitting(false);
        return;
      }

      await storageService.placeBid({
        itemId: AUCTION_ITEM.id,
        itemTitle: AUCTION_ITEM.title,
        amount: amount,
        bidderName: 'Guest Bidder' // In a real app, this would come from auth context
      });

      setBidStatus('success');
      setTimeout(() => {
        setIsBidding(false);
        setBidStatus('idle');
        setBidAmount('');
      }, 2000);

    } catch (error) {
      console.error(error);
      setBidStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="auctions" className="py-24 bg-[#1a1818] relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
         <svg width="100%" height="100%">
           <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
             <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
           </pattern>
           <rect width="100%" height="100%" fill="url(#grid)" />
         </svg>
      </div>

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12 border border-white/5 bg-charcoal p-8 md:p-12 relative shadow-2xl">
          {/* Live Indicator */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-red-600 text-white px-4 py-1 text-[10px] uppercase tracking-widest font-bold rounded-full shadow-lg flex items-center gap-2">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
            Live Auction
          </div>

          <div className="w-full md:w-1/2 aspect-[4/3] relative overflow-hidden group">
            <img 
              src={AUCTION_ITEM.image} 
              alt={AUCTION_ITEM.title} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div className="w-full md:w-1/2 space-y-8 text-center md:text-left">
            <div>
              <h3 className="font-serif text-3xl md:text-4xl text-cream mb-2">{AUCTION_ITEM.title}</h3>
              <p className="text-cream/50 font-light">{AUCTION_ITEM.maker}</p>
            </div>

            <div className="grid grid-cols-2 gap-8 border-y border-white/10 py-6">
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-cream/40 mb-1">Current Bid</span>
                <span className="block font-serif text-3xl text-gold">
                  ${AUCTION_ITEM.currentBid.toLocaleString()}
                </span>
                <span className="text-xs text-cream/30">{AUCTION_ITEM.bids} Bids</span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-widest text-cream/40 mb-1">Ends In</span>
                <div className="flex items-baseline gap-1 font-mono text-2xl text-cream">
                  <span>{timeLeft.hours.toString().padStart(2, '0')}</span>:
                  <span>{timeLeft.minutes.toString().padStart(2, '0')}</span>:
                  <span className="text-cream/50">{timeLeft.seconds.toString().padStart(2, '0')}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {!isBidding ? (
                <>
                  <button 
                    onClick={() => setIsBidding(true)}
                    className="w-full py-4 bg-gold text-charcoal font-medium text-xs uppercase tracking-[0.2em] hover:bg-white transition-colors duration-300"
                  >
                    Place Bid
                  </button>
                  <p className="text-center text-[10px] text-cream/30 flex items-center justify-center gap-2">
                    <Icons.ShieldCheck size={12} />
                    Identity verification required (KYC)
                  </p>
                </>
              ) : (
                <div className="bg-white/5 p-6 border border-gold/30 animate-in fade-in zoom-in-95">
                  {bidStatus === 'success' ? (
                     <div className="text-center space-y-2">
                        <Icons.CheckCircle className="text-gold mx-auto" size={24} />
                        <p className="text-gold text-xs uppercase tracking-widest">Bid Accepted</p>
                     </div>
                  ) : (
                    <form onSubmit={handlePlaceBid} className="space-y-4">
                      <div>
                        <label className="text-[10px] uppercase tracking-widest text-cream/40 block mb-2">Enter Bid Amount</label>
                        <div className="relative">
                           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-cream/40">$</span>
                           <input 
                              type="number" 
                              value={bidAmount}
                              onChange={(e) => setBidAmount(e.target.value)}
                              min={AUCTION_ITEM.currentBid + 100}
                              placeholder={`${(AUCTION_ITEM.currentBid + 100).toLocaleString()}+`}
                              className="w-full bg-charcoal border border-white/10 py-2 pl-8 pr-4 text-cream focus:border-gold outline-none"
                              autoFocus
                           />
                        </div>
                        {bidStatus === 'error' && <p className="text-red-400 text-[10px] mt-1">Bid must be higher than current price.</p>}
                      </div>
                      <div className="flex gap-2">
                        <button 
                          type="button"
                          onClick={() => { setIsBidding(false); setBidStatus('idle'); }}
                          className="flex-1 py-3 border border-white/10 text-cream/60 text-[10px] uppercase tracking-widest hover:text-white"
                        >
                          Cancel
                        </button>
                        <button 
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 py-3 bg-gold text-charcoal text-[10px] uppercase tracking-widest font-bold hover:bg-white"
                        >
                          {isSubmitting ? '...' : 'Confirm'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Auction;
