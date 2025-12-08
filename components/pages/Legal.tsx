import React from 'react';
import { Icons } from '../ui/Icons';
import { NavigationProps } from '../../types';

interface LegalProps extends NavigationProps {
  type: 'PRIVACY' | 'TERMS';
}

const Legal: React.FC<LegalProps> = ({ onNavigate, type }) => {
  const title = type === 'PRIVACY' ? 'Privacy Policy' : 'Terms of Service';
  const lastUpdated = "October 24, 2024";

  return (
    <div className="min-h-screen bg-cream text-charcoal pt-24 animate-in fade-in duration-500">
      <div className="max-w-3xl mx-auto px-6 pb-24">
        <button 
          onClick={() => onNavigate('HOME')}
          className="flex items-center gap-2 text-charcoal/50 hover:text-gold transition-colors uppercase text-xs tracking-widest mb-12"
        >
          <Icons.ChevronRight className="rotate-180" size={14} /> Back to Salon
        </button>

        <h1 className="font-serif text-4xl md:text-5xl mb-4">{title}</h1>
        <p className="text-xs uppercase tracking-widest text-charcoal/40 mb-12">Last Updated: {lastUpdated}</p>

        <div className="prose prose-sm md:prose-base prose-headings:font-serif prose-headings:font-normal prose-p:font-light prose-p:text-charcoal/80 max-w-none">
          {type === 'PRIVACY' ? (
            <>
              <h3>1. Data Collection & Usage</h3>
              <p>
                At Plassio, discretion is our currency. We collect only the data necessary to provide our white-glove services, 
                authenticate transactions, and ensure compliance with global anti-money laundering (AML) regulations. 
                We do not sell, rent, or trade your personal information to third parties.
              </p>
              <h3>2. The Vault & Security</h3>
              <p>
                Your digital footprint within The Vault is encrypted using banking-grade security protocols. 
                Information regarding your collection, provenance documents, and valuation reports is stored on 
                air-gapped servers where appropriate.
              </p>
              <h3>3. Concierge Communications</h3>
              <p>
                Communications with our concierge team are strictly confidential. Video consultations are 
                conducted via secure, end-to-end encrypted channels.
              </p>
            </>
          ) : (
            <>
              <h3>1. Membership & Access</h3>
              <p>
                Access to Plassio is a privilege, not a right. We reserve the right to revoke membership 
                at any time for conduct unbecoming of a collector, including but not limited to failure 
                to honor bid commitments or attempting to circumvent our authentication protocols.
              </p>
              <h3>2. Bidding & Acquisitions</h3>
              <p>
                By placing a bid, you enter into a legally binding contract. All lots are sold "as is," 
                though we provide extensive condition reports and provenance guarantees. 
                A buyer's premium of 20% applies to all auction lots.
              </p>
              <h3>3. Logistics & Customs</h3>
              <p>
                Plassio arranges white-glove delivery, but the buyer is responsible for all applicable 
                import duties, VAT, and customs fees. We provide full documentation to facilitate 
                smooth entry into your jurisdiction.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Legal;