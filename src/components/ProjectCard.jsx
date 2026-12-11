import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, onSelect }) {
  return (
    <div 
      onClick={() => onSelect && onSelect(project)}
      className="group relative bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer flex flex-col border border-[#E6DFD5]/50"
    >
      {/* Image Container */}
      <div className="relative h-72 md:h-80 w-full overflow-hidden bg-[#E6DFD5]">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aura-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="bg-white/90 backdrop-blur-md text-aura-charcoal text-[11px] font-semibold tracking-widest uppercase px-3.5 py-1.5 rounded-full shadow-sm">
            {project.category}
          </span>
        </div>

        {/* Hover Action Icon */}
        <div className="absolute bottom-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="w-10 h-10 rounded-full bg-white text-aura-charcoal flex items-center justify-center shadow-lg">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-grow justify-between bg-[#FBF9F5]">
        <div>
          <h3 className="font-serif text-xl font-medium text-aura-charcoal group-hover:text-aura-gold transition-colors duration-300">
            {project.title}
          </h3>
          <p className="text-aura-muted text-sm mt-2 line-clamp-2 font-light leading-relaxed">
            {project.description}
          </p>
        </div>
        <div className="pt-4 mt-4 border-t border-[#E6DFD5]/40 flex items-center justify-between text-xs text-aura-muted font-medium">
          <span>{project.location || 'New York, NY'}</span>
          <span className="text-aura-gold font-semibold tracking-wider uppercase flex items-center gap-1 group-hover:underline">
            Explore <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
