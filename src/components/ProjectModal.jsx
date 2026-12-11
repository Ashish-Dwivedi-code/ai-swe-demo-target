import React from 'react';
import { X, MapPin, User, Calendar, Layers, ArrowUpRight } from 'lucide-react';

export default function ProjectModal({ project, onClose, onOpenConsultation }) {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 bg-aura-charcoal/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-[#E6DFD5] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-aura-charcoal hover:bg-aura-charcoal hover:text-white flex items-center justify-center shadow-lg transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Header */}
        <div className="relative h-72 sm:h-96 w-full bg-aura-charcoal">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-aura-charcoal/70 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="inline-block bg-aura-gold text-aura-charcoal text-xs font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full mb-3">
              {project.category}
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-white">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-10 space-y-8 bg-aura-bg">
          {/* Project Details Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-white rounded-xl border border-[#E6DFD5]/60 shadow-sm">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-aura-gold text-xs uppercase tracking-widest font-semibold">
                <MapPin className="w-3.5 h-3.5" />
                <span>Location</span>
              </div>
              <p className="text-sm text-aura-charcoal font-medium">{project.location || 'New York, NY'}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-aura-gold text-xs uppercase tracking-widest font-semibold">
                <User className="w-3.5 h-3.5" />
                <span>Client</span>
              </div>
              <p className="text-sm text-aura-charcoal font-medium">{project.client || 'Private Client'}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-aura-gold text-xs uppercase tracking-widest font-semibold">
                <Calendar className="w-3.5 h-3.5" />
                <span>Year</span>
              </div>
              <p className="text-sm text-aura-charcoal font-medium">{project.year || '2023'}</p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-aura-gold text-xs uppercase tracking-widest font-semibold">
                <Layers className="w-3.5 h-3.5" />
                <span>Scope</span>
              </div>
              <p className="text-sm text-aura-charcoal font-medium">{project.scope || 'Interior Design'}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-normal text-aura-charcoal">
              Project Overview
            </h3>
            <p className="text-aura-muted text-base md:text-lg font-light leading-relaxed">
              {project.description}
            </p>
            <p className="text-aura-muted text-base font-light leading-relaxed">
              Every detail of this {project.category.toLowerCase()} project was carefully engineered to balance tactile warmth, architectural purity, and uncompromised daily functionality. Custom millwork, ambient layered lighting, and exquisite material selections create an atmosphere of quiet luxury.
            </p>
          </div>

          {/* CTA Footer inside modal */}
          <div className="pt-6 border-t border-[#E6DFD5] flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 className="font-serif text-lg font-medium text-aura-charcoal">Inspired by this design?</h4>
              <p className="text-xs text-aura-muted">Let's discuss how we can transform your space.</p>
            </div>
            <button
              onClick={() => {
                onClose();
                if (onOpenConsultation) onOpenConsultation();
              }}
              className="w-full sm:w-auto bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}