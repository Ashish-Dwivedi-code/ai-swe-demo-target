import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Contact from './pages/Contact';
import { ArrowUp } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-aura-bg text-aura-charcoal flex flex-col selection:bg-aura-gold selection:text-aura-charcoal relative">
      {/* Navigation Bar */}
      <Navbar 
        currentPage={currentPage} 
        onNavigate={handleNavigate} 
        onOpenConsultation={() => setIsConsultationOpen(true)} 
      />

      {/* Main View Router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <Home 
            onNavigate={handleNavigate} 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
          />
        )}
        {currentPage === 'projects' && (
          <Projects 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
          />
        )}
        {currentPage === 'services' && (
          <Services 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
          />
        )}
        {currentPage === 'about' && (
          <Home 
            onNavigate={handleNavigate} 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
          />
        )}
        {currentPage === 'contact' && (
          <Contact 
            onOpenConsultation={() => setIsConsultationOpen(true)} 
          />
        )}
      </main>

      {/* Footer */}
      <Footer 
        onNavigate={handleNavigate} 
        onOpenConsultation={() => setIsConsultationOpen(true)} 
      />

      {/* Consultation Modal */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
      />

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 bg-aura-charcoal text-white rounded-full flex items-center justify-center shadow-2xl hover:bg-aura-gold hover:text-aura-charcoal transition-all duration-300 group"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      )}
    </div>
  );
}
