import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';

const Vault: React.FC<NavigationProps> = ({ onNavigate }) => {
  const archives = [
    { title: "The Imperial Jade Seal", year: "1796", price: "Sold at Auction", img: "https://picsum.photos/id/10/600/600" },
    { title: "Daytona 'Paul Newman'", year: "1969", price: "Private Treaty", img: "https://picsum.photos/id/1069/600/600" },
    { title: "Basquiat 'Untitled'", year: "1982", price: "Sold to Member", img: "https://picsum.photos/id/103/600/600" },
    { title: "Bugatti Type 57SC", year: "1937", price: "Undisclosed", img: "https://picsum.photos/id/1071/600/600" },
  ];

  return (
    <div className="min-h-screen bg-charcoal pt-24 animate-in fade-in duration-500">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex justify-between items-center mb-16">
          <button 
            onClick={() => onNavigate('HOME')}
            className="flex items-center gap-2 text-cream/50 hover:text-gold transition-colors uppercase text-xs tracking-widest"
          >
            <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
          </button>
          <div className="text-right">
             <h1 className="font-serif text-3xl md:text-4xl text-cream">The Vault</h1>
             <p className="text-[10px] uppercase tracking-widest text-gold mt-2">Archives & Sold Lots</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {archives.map((item, idx) => (
             <div key={idx} className="group relative overflow-hidden aspect-[4/3] cursor-default">
               <img src={item.img} alt={item.title} className="w-full h-full object-cover grayscale opacity-60 group-hover:opacity-40 transition-all duration-700" />
               <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                 <h3 className="font-serif text-2xl md:text-3xl text-cream mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{item.title}</h3>
                 <span className="font-mono text-gold text-xs uppercase tracking-widest mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{item.year}</span>
                 <span className="px-4 py-2 border border-white/20 text-xs text-cream uppercase tracking-widest bg-charcoal/50 backdrop-blur-sm">
                   {item.price}
                 </span>
               </div>
             </div>
          ))}
        </div>

        <div className="py-24 text-center">
          <h2 className="font-serif text-2xl text-cream mb-6">Looking for a specific piece?</h2>
          <button 
             onClick={() => onNavigate('HOME', 'atelier')}
             className="text-gold text-xs uppercase tracking-[0.2em] hover:text-white transition-colors border-b border-gold hover:border-white pb-1"
          >
             Contact our sourcing team
          </button>
        </div>
      </div>
    </div>
  );
};

export default Vault;