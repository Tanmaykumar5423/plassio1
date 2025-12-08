import React from 'react';
import { Icons } from './ui/Icons';
import { NavigationProps } from '../types';

const Footer: React.FC<NavigationProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#050404] text-cream pt-24 pb-12 border-t border-white/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Brand */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl tracking-widest">PLASSIO</h2>
            <p className="text-cream/40 text-sm font-light leading-relaxed max-w-xs">
              The world's premier destination for rare collectibles, bridging the gap between historical significance and modern luxury.
            </p>
          </div>

          {/* Concierge */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Concierge</h4>
            <div className="flex items-center gap-3 text-sm text-cream/60 hover:text-cream cursor-pointer transition-colors">
              <Icons.Phone size={16} />
              <span>+44 20 7123 4567</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-cream/60 hover:text-cream cursor-pointer transition-colors">
              <Icons.Mail size={16} />
              <span>private@plassio.com</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-cream/60 hover:text-cream cursor-pointer transition-colors">
              <Icons.MapPin size={16} />
              <span>Mayfair, London</span>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold mb-6">Explore</h4>
            <ul className="space-y-3 text-sm text-cream/60 font-light">
              <li><button onClick={() => onNavigate('AUCTIONS_PAGE')} className="hover:text-cream transition-colors text-left">Current Auctions</button></li>
              <li><button onClick={() => onNavigate('PRIVATE_TREATY')} className="hover:text-cream transition-colors text-left">Private Treaty</button></li>
              <li><button onClick={() => onNavigate('VALUATION')} className="hover:text-cream transition-colors text-left">Valuation Services</button></li>
              <li><button onClick={() => onNavigate('VAULT')} className="hover:text-cream transition-colors text-left">The Vault</button></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="text-xs uppercase tracking-[0.2em] text-gold">Salon Dispatch</h4>
            <p className="text-xs text-cream/40 font-light">Receive one exclusive preview per quarter.</p>
            <div className="flex border-b border-white/20 pb-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent border-none outline-none text-cream placeholder-cream/20 text-sm w-full"
              />
              <button className="text-cream/60 hover:text-gold uppercase text-[10px] tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 text-[10px] text-cream/30 uppercase tracking-widest">
          <p>© 2024 Plassio Holdings Ltd.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <button onClick={() => onNavigate('PRIVACY')} className="hover:text-cream">Privacy</button>
            <button onClick={() => onNavigate('TERMS')} className="hover:text-cream">Terms</button>
            <button onClick={() => onNavigate('SITEMAP')} className="hover:text-cream">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;