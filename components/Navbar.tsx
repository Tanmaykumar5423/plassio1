import React, { useState, useEffect } from 'react';
import { Icons } from './ui/Icons';
import { NAV_LINKS } from '../constants';
import { NavigationProps } from '../types';

interface NavbarProps extends NavigationProps {
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    onNavigate('HOME', sectionId);
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b border-white/5 
          ${isScrolled || currentView !== 'HOME' ? 'bg-charcoal/90 backdrop-blur-md py-4' : 'bg-transparent py-8'}`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <button onClick={() => onNavigate('HOME')} className="z-50 group">
            <h1 className={`font-serif tracking-widest text-cream transition-all duration-500 
              ${isScrolled || currentView !== 'HOME' ? 'text-2xl' : 'text-4xl'}`}>
              PLASSIO
              <span className="text-gold text-sm ml-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">.</span>
            </h1>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-12">
            <div className="flex space-x-8">
              {NAV_LINKS.map((link) => (
                <button 
                  key={link.label} 
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-gold transition-colors duration-300"
                >
                  {link.label}
                </button>
              ))}
            </div>
            
            <div className="flex items-center space-x-6 pl-8 border-l border-white/10">
              <button className="text-cream/70 hover:text-gold transition-colors">
                <Icons.Search size={18} strokeWidth={1} />
              </button>
              <button 
                onClick={() => onNavigate('BOOKING')}
                className="text-cream/70 hover:text-gold transition-colors relative"
              >
                <Icons.ShoppingBag size={18} strokeWidth={1} />
                <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-gold rounded-full"></span>
              </button>
              <button 
                onClick={() => onNavigate('MEMBERSHIP')}
                className="text-cream/70 hover:text-gold transition-colors"
              >
                <Icons.User size={18} strokeWidth={1} />
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 text-cream"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <Icons.X /> : <Icons.Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-charcoal z-40 flex items-center justify-center transition-opacity duration-500 
        ${isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center space-y-8">
          {NAV_LINKS.map((link) => (
            <button 
              key={link.label} 
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-2xl font-serif text-cream hover:text-gold transition-colors"
            >
              {link.label}
            </button>
          ))}
          <button onClick={() => { onNavigate('MEMBERSHIP'); setIsMenuOpen(false); }} className="text-lg text-cream/50 mt-8">
            Member Access
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;