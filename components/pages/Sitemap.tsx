import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps, ViewState } from '../../types';

const Sitemap: React.FC<NavigationProps> = ({ onNavigate }) => {
  const sections = [
    {
      title: "Main",
      links: [
        { label: "Home", view: 'HOME' as ViewState },
        { label: "Collections", view: 'HOME' as ViewState, section: 'collections' },
        { label: "Spotlight", view: 'HOME' as ViewState, section: 'spotlight' },
        { label: "Atelier", view: 'HOME' as ViewState, section: 'atelier' },
        { label: "Membership Info", view: 'HOME' as ViewState, section: 'membership' },
      ]
    },
    {
      title: "Services",
      links: [
        { label: "Current Auctions", view: 'AUCTIONS_PAGE' as ViewState },
        { label: "Private Treaty", view: 'PRIVATE_TREATY' as ViewState },
        { label: "Valuations", view: 'VALUATION' as ViewState },
        { label: "The Vault", view: 'VAULT' as ViewState },
        { label: "Concierge Booking", view: 'BOOKING' as ViewState },
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", view: 'PRIVACY' as ViewState },
        { label: "Terms of Service", view: 'TERMS' as ViewState },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-charcoal pt-24 animate-in fade-in duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <button 
          onClick={() => onNavigate('HOME')}
          className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest mb-16"
        >
          <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
        </button>

        <h1 className="font-serif text-4xl text-cream mb-12">Sitemap</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {sections.map((section, idx) => (
            <div key={idx} className="space-y-6">
              <h3 className="text-gold text-xs uppercase tracking-[0.2em] border-b border-white/10 pb-4">
                {section.title}
              </h3>
              <ul className="space-y-4">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <button 
                      onClick={() => onNavigate(link.view, link.section)}
                      className="text-cream/70 hover:text-white transition-colors text-sm font-light hover:translate-x-1 duration-300 inline-block"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sitemap;