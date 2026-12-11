import React, { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

export default function Projects({ onOpenConsultation, selectedProjectFromHome, onClearSelectedProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Residential', 'Commercial', 'Bedroom', 'Living Room', 'Kitchen'];

  const allProjects = [
    {
      id: 1,
      title: 'Modern Living Room',
      category: 'Living Room',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      description: 'A harmonious blend of warm neutral tones, bespoke travertine coffee tables, and tactile linen upholstery for sophisticated daily living.',
      location: 'Manhattan Penthouse, NY',
      client: 'Jonathan & Claire Sterling',
      year: '2023',
      scope: 'Full Interior Architecture & Styling'
    },
    {
      id: 2,
      title: 'Luxury Bedroom',
      category: 'Bedroom',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      description: 'An undisturbed sanctuary featuring custom walnut millwork, layered ambient lighting, and rich organic textures.',
      location: 'Greenwich, CT',
      client: 'Dr. Marcus Vance',
      year: '2023',
      scope: 'Master Suite Redesign'
    },
    {
      id: 3,
      title: 'Minimalist Kitchen',
      category: 'Kitchen',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      description: 'Clean architectural lines meet state-of-the-art culinary efficiency with monolithic marble islands and hidden cabinetry.',
      location: 'Tribeca Loft, NY',
      client: 'Elena Rostova',
      year: '2024',
      scope: 'Kitchen & Dining Architecture'
    },
    {
      id: 4,
      title: 'Contemporary Office',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      description: 'An executive workspace designed to inspire focus and prestige with acoustic oak paneling and bespoke executive seating.',
      location: 'SoHo, NY',
      client: 'Vanguard Capital Partners',
      year: '2023',
      scope: 'Commercial Headquarters'
    },
    {
      id: 5,
      title: 'Luxury Apartment',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      description: 'Breathtaking urban dwelling elevated through curated vintage lighting, brass accents, and calming monochrome palettes.',
      location: 'Upper East Side, NY',
      client: 'Sophia Laurent',
      year: '2024',
      scope: 'Full Apartment Transformation'
    },
    {
      id: 6,
      title: 'Modern Villa',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      description: 'Seamless indoor-outdoor living framed by floor-to-ceiling glass, natural stone flooring, and earthy minimalist furnishings.',
      location: 'Hamptons, NY',
      client: 'David & Rachel Miller',
      year: '2023',
      scope: 'Complete Villa Architecture & Interior Design'
    },
    {
      id: 7,
      title: 'Serene Master Bath',
      category: 'Residential',
      image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80',
      description: 'Spa-inspired bathing retreat featuring book-matched Calacatta marble, freestanding soaking tub, and concealed architectural LED lighting.',
      location: 'Palm Beach, FL',
      client: 'Marcus & Rachel Sterling',
      year: '2024',
      scope: 'Bathroom Architecture & Wellness Spa'
    },
    {
      id: 8,
      title: 'Boutique Flagship Store',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      description: 'Immersive retail environment designed with fluted limestone walls, brushed brass displays, and tactile terrazzo flooring.',
      location: 'Fifth Avenue, NY',
      client: 'Maison de Joaillerie',
      year: '2023',
      scope: 'Retail Flagship Interior Design'
    },
    {
      id: 9,
      title: 'Penthouse Dining Lounge',
      category: 'Living Room',
      image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80',
      description: 'Sophisticated open-concept dining space anchored by a monolithic smoky oak table and sculptural hand-blown glass chandelier.',
      location: 'Chicago, IL',
      client: 'The Henderson Family',
      year: '2024',
      scope: 'Living & Dining Curation'
    }
  ];

  useEffect(() => {
    if (selectedProjectFromHome) {
      setSelectedProject(selectedProjectFromHome);
      if (onClearSelectedProject) onClearSelectedProject();
    }
  }, [selectedProjectFromHome, onClearSelectedProject]);

  const filteredProjects = activeCategory === 'All' 
    ? allProjects 
    : allProjects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-aura-bg text-aura-charcoal pt-28 pb-32">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
        <span className="text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold mb-3 block">
          Curated Portfolio
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-aura-charcoal mb-6">
          Our Architectural & Design Works
        </h1>
        <p className="max-w-2xl mx-auto text-aura-muted text-base md:text-lg font-light leading-relaxed">
          Explore our comprehensive collection of luxury residential, commercial, and bespoke room interiors crafted with precision and soul.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="flex items-center justify-start md:justify-center overflow-x-auto pb-4 gap-2 md:gap-3 no-scrollbar">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 whitespace-nowrap ${
                activeCategory === category
                  ? 'bg-aura-charcoal text-white shadow-md'
                  : 'bg-white text-aura-charcoal hover:bg-aura-sand/50 border border-[#E6DFD5]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-[#E6DFD5]">
            <p className="text-aura-muted text-base mb-4">No projects found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="bg-aura-gold text-aura-charcoal px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-widest"
            >
              View All Projects
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onSelect={(proj) => setSelectedProject(proj)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Consultation Banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-32">
        <div className="bg-aura-charcoal text-white rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="relative z-10 max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold mb-3 block">
              Start Your Journey
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal mb-4">
              Have a unique space in mind? Let's bring it to life.
            </h3>
            <p className="text-aura-sand/80 text-sm sm:text-base font-light">
              Schedule a consultation with our senior interior architects to discuss your vision, timeline, and architectural requirements.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-8.py-4 px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)}
          onOpenConsultation={onOpenConsultation}
        />
      )}
    </div>
  );
}