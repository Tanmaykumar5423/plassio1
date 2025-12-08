import React from 'react';
import { Icons } from './ui/Icons';
import { NavigationProps } from '../types';

const Atelier: React.FC<NavigationProps> = ({ onNavigate }) => {
  const steps = [
    { title: "Consultation", desc: "Private visioning session via secure video.", img: "https://picsum.photos/id/1/600/400" },
    { title: "Sourcing", desc: "Our network hunts for the raw rarity.", img: "https://picsum.photos/id/201/600/400" },
    { title: "Authentication", desc: "Forensic verification and provenance mapping.", img: "https://picsum.photos/id/180/600/400" },
    { title: "Acquisition", desc: "White-glove delivery to your vault.", img: "https://picsum.photos/id/366/600/400" },
  ];

  return (
    <section id="atelier" className="py-24 bg-cream border-t border-charcoal/5">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-xl">
            <span className="text-gold-dim text-xs uppercase tracking-[0.3em] font-medium mb-3 block">The Atelier</span>
            <h3 className="font-serif text-4xl text-charcoal mb-6">Bespoke Commissions</h3>
            <p className="font-sans text-charcoal/60 font-light leading-relaxed">
              For those who seek what does not yet exist, or wish to acquire what is hidden. Our sourcing team operates in the shadows of the art market.
            </p>
          </div>
          <button 
            onClick={() => onNavigate('BOOKING')}
            className="mt-8 md:mt-0 px-8 py-3 border border-charcoal text-charcoal text-xs uppercase tracking-[0.2em] hover:bg-charcoal hover:text-cream transition-colors"
          >
            Start a Commission
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="group cursor-default">
              <div className="relative mb-6 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-charcoal/10 group-hover:bg-gold transition-colors duration-500"></div>
                <span className="absolute top-4 left-0 font-mono text-4xl text-charcoal/10 group-hover:text-gold/50 transition-colors">
                  0{idx + 1}
                </span>
                <div className="mt-20 aspect-[4/3] overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700">
                  <img src={step.img} alt={step.title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                </div>
              </div>
              <h4 className="font-serif text-xl text-charcoal mb-2">{step.title}</h4>
              <p className="text-sm text-charcoal/60 font-light">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Atelier;