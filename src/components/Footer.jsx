import React from 'react';
import { Instagram, Facebook, Pinterest, Linkedin, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export default function Footer({ setCurrentPage, onOpenConsultation }) {
  const handleNav = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-aura-charcoal text-aura-cream pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand */}
          <div className="space-y-6">
            <div>
              <span className="font-serif text-3xl font-semibold tracking-wider text-white">
                Aura<span className="text-aura-gold font-light">Space</span>
              </span>
              <span className="block text-[10px] tracking-[0.25em] uppercase text-aura-sand/70 font-sans mt-1">
                Interior Architecture & Design
              </span>
            </div>
            <p className="text-aura-sand/80 text-sm leading-relaxed font-light">
              Transforming spaces into timeless experiences. We craft bespoke residential and commercial interiors defined by elegance, functionality, and immaculate detail.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <a href="#instagram" className="w-10 h-10 rounded-full bg-white/5 hover:bg-aura-gold/20 flex items-center justify-center text-aura-cream transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#pinterest" className="w-10 h-10 rounded-full bg-white/5 hover:bg-aura-gold/20 flex items-center justify-center text-aura-cream transition-colors">
                <Pinterest className="w-4 h-4" />
              </a>
              <a href="#linkedin" className="w-10 h-10 rounded-full bg-white/5 hover:bg-aura-gold/20 flex items-center justify-center text-aura-cream transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#facebook" className="w-10 h-10 rounded-full bg-white/5 hover:bg-aura-gold/20 flex items-center justify-center text-aura-cream transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide mb-6">Quick Links</h3>
            <ul className="space-y-3 font-light text-sm">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-aura-gold transition-colors flex items-center gap-1.5">
                  <span>Home</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('projects')} className="hover:text-aura-gold transition-colors flex items-center gap-1.5">
                  <span>Our Projects</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('services')} className="hover:text-aura-gold transition-colors flex items-center gap-1.5">
                  <span>Services</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('about')} className="hover:text-aura-gold transition-colors flex items-center gap-1.5">
                  <span>About Studio</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('contact')} className="hover:text-aura-gold transition-colors flex items-center gap-1.5">
                  <span>Contact Us</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide mb-6">Our Services</h3>
            <ul className="space-y-3 font-light text-sm text-aura-sand/80">
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>Residential Interior Design</li>
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>Commercial Interiors</li>
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>Space Planning & Layout</li>
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>Custom Furniture Selection</li>
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>3D Interior Visualization</li>
              <li className="hover:text-aura-gold transition-colors cursor-pointer" onClick={() => handleNav('services')}>Renovation Consultation</li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold text-white tracking-wide mb-6">Studio & Contact</h3>
            <ul className="space-y-4 font-light text-sm text-aura-sand/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-aura-gold shrink-0 mt-0.5" />
                <span>742 Evergreen Terrace, Suite 400<br />New York, NY 10012</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-aura-gold shrink-0" />
                <span>+1 (555) 382-9421</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-aura-gold shrink-0" />
                <span>concierge@auraspace.design</span>
              </li>
            </ul>
            <div className="mt-6">
              <button
                onClick={onOpenConsultation}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-aura-gold font-semibold hover:text-white transition-colors"
              >
                <span>Book Private Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-aura-sand/60 font-light">
          <p>&copy; {new Date().getFullYear()} AuraSpace Design Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-aura-gold transition-colors">Privacy Policy</a>
            <a href="#terms" className="hover:text-aura-gold transition-colors">Terms of Service</a>
            <a href="#cookies" className="hover:text-aura-gold transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
