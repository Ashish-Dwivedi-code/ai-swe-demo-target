import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar({ currentPage, setCurrentPage, onOpenConsultation }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Projects', id: 'projects' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' }
  ];

  const handleNavClick = (id) => {
    setCurrentPage(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FBF9F5]/90 backdrop-blur-md shadow-sm py-4 border-b border-[#E6DFD5]/50' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="group text-left focus:outline-none"
        >
          <span className="font-serif text-2xl md:text-3xl font-semibold tracking-wider text-aura-charcoal flex items-center gap-2">
            Aura<span className="text-aura-gold font-light">Space</span>
          </span>
          <span className="block text-[10px] tracking-[0.25em] uppercase text-aura-muted font-sans">
            Interior Architecture
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-sm tracking-wide transition-colors relative py-1 focus:outline-none ${
                currentPage === link.id 
                  ? 'text-aura-charcoal font-semibold after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-aura-gold' 
                  : 'text-aura-muted hover:text-aura-charcoal font-medium'
              }`}
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Consultation CTA Button */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onOpenConsultation}
            className="group bg-aura-charcoal hover:bg-aura-dark text-aura-bg px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center gap-2 shadow-sm hover:shadow"
          >
            <span>Consultation</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-aura-charcoal p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-[#FBF9F5] border-b border-[#E6DFD5] shadow-xl py-8 px-6 transition-all duration-300 animate-fadeIn">
          <nav className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left text-lg font-serif transition-colors py-2 border-b border-[#E6DFD5]/40 ${
                  currentPage === link.id
                    ? 'text-aura-charcoal font-bold pl-2 border-l-2 border-aura-gold'
                    : 'text-aura-muted hover:text-aura-charcoal'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="pt-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full bg-aura-charcoal text-aura-bg py-4 rounded-full text-xs font-semibold tracking-widest uppercase flex items-center justify-center gap-2 shadow"
              >
                <span>Get a Consultation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
