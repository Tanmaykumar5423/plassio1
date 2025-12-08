import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import Spotlight from './components/Spotlight';
import Atelier from './components/Atelier';
import Auction from './components/Auction';
import Footer from './components/Footer';
import ProductDetail from './components/pages/ProductDetail';
import Booking from './components/pages/Booking';
import Membership from './components/pages/Membership';
import AuctionsPage from './components/pages/AuctionsPage';
import PrivateTreaty from './components/pages/PrivateTreaty';
import Valuations from './components/pages/Valuations';
import Vault from './components/pages/Vault';
import Legal from './components/pages/Legal';
import Sitemap from './components/pages/Sitemap';
import ConciergeChat from './components/ConciergeChat';
import { Icons } from './components/ui/Icons';
import { ViewState, CollectionItem } from './types';

function App() {
  const [view, setView] = useState<ViewState>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<CollectionItem | null>(null);
  const [scrollTarget, setScrollTarget] = useState<string | null>(null);

  // Handle Scroll Target when switching back to Home
  useEffect(() => {
    if (view === 'HOME' && scrollTarget) {
      setTimeout(() => {
        const el = document.getElementById(scrollTarget);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        setScrollTarget(null);
      }, 100); // Slight delay to ensure render
    }
  }, [view, scrollTarget]);

  const navigate = (newView: ViewState, sectionId?: string) => {
    // If navigating to home, we handle scroll. Otherwise, we scroll to top.
    if (newView !== 'HOME') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setView(newView);
    if (sectionId) {
      setScrollTarget(sectionId);
    }
  };

  const handleProductClick = (item: CollectionItem) => {
    setSelectedProduct(item);
    navigate('PRODUCT');
  };

  return (
    <div className="min-h-screen bg-charcoal text-cream font-sans selection:bg-gold selection:text-charcoal relative">
      <Navbar onNavigate={navigate} currentView={view} />
      
      {view === 'HOME' && (
        <main className="animate-in fade-in duration-500">
          <Hero onNavigate={navigate} />
          <Collections onViewProduct={handleProductClick} />
          <Spotlight onNavigate={navigate} />
          <Atelier onNavigate={navigate} />
          <Auction onNavigate={navigate} />
          
          {/* Membership Teaser Section */}
          <section id="membership" className="py-32 relative flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://picsum.photos/id/28/1920/1080')] bg-cover bg-center opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent" />
            
            <div className="relative z-10 text-center max-w-2xl px-6">
              <Icons.Globe className="mx-auto mb-8 text-gold opacity-80" size={32} strokeWidth={1} />
              <h3 className="font-serif text-4xl md:text-5xl text-cream mb-6">The Collector's Circle</h3>
              <p className="text-cream/60 font-light text-lg mb-10 leading-relaxed">
                Membership grants access to our global network of vaults, private viewings, and off-market opportunities.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 text-left">
                <div className="p-6 border border-white/10 bg-white/5 backdrop-blur hover:border-gold/50 transition-colors">
                  <span className="block text-gold text-xs uppercase tracking-widest mb-2">Tier I</span>
                  <h4 className="font-serif text-xl">Patron</h4>
                </div>
                <div className="p-6 border border-white/10 bg-white/5 backdrop-blur hover:border-gold/50 transition-colors">
                  <span className="block text-gold text-xs uppercase tracking-widest mb-2">Tier II</span>
                  <h4 className="font-serif text-xl">Founder</h4>
                </div>
                <div className="p-6 border border-white/10 bg-white/5 backdrop-blur hover:border-gold/50 transition-colors">
                  <span className="block text-gold text-xs uppercase tracking-widest mb-2">Tier III</span>
                  <h4 className="font-serif text-xl">Legacy</h4>
                </div>
              </div>
              <button 
                onClick={() => navigate('MEMBERSHIP')}
                className="text-gold text-xs uppercase tracking-[0.2em] hover:text-white transition-colors border-b border-gold hover:border-white pb-1"
              >
                Apply for Membership
              </button>
            </div>
          </section>

          <Footer onNavigate={navigate} />
        </main>
      )}

      {/* Pages */}
      {view === 'PRODUCT' && selectedProduct && (
        <>
          <ProductDetail 
            item={selectedProduct} 
            onBack={() => navigate('HOME')} 
            onNavigate={navigate}
          />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'AUCTIONS_PAGE' && (
        <>
          <AuctionsPage onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'PRIVATE_TREATY' && (
        <>
          <PrivateTreaty onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'VALUATION' && (
        <>
          <Valuations onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'VAULT' && (
        <>
          <Vault onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'PRIVACY' && (
        <>
          <Legal type="PRIVACY" onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'TERMS' && (
        <>
          <Legal type="TERMS" onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}

      {view === 'SITEMAP' && (
        <>
          <Sitemap onNavigate={navigate} />
          <Footer onNavigate={navigate} />
        </>
      )}


      {/* Modals */}
      {view === 'BOOKING' && (
        <Booking onClose={() => navigate('HOME')} onNavigate={navigate} />
      )}

      {view === 'MEMBERSHIP' && (
        <Membership onClose={() => navigate('HOME')} onNavigate={navigate} />
      )}

      {/* AI Concierge Chatbot - Available on all pages except modal overlays if desired, but kept global here */}
      {view !== 'BOOKING' && view !== 'MEMBERSHIP' && (
        <ConciergeChat />
      )}
    </div>
  );
}

export default App;