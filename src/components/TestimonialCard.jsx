import React from 'react';
import { Star, Quote } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-[#E6DFD5]/60 flex flex-col justify-between relative">
      <div className="absolute top-6 right-6 text-aura-gold/20">
        <Quote className="w-10 h-10" />
      </div>
      <div>
        <div className="flex items-center space-x-1 mb-4">
          {[...Array(testimonial.rating || 5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-aura-gold text-aura-gold" />
          ))}
        </div>
        <p className="text-aura-charcoal/90 text-base md:text-lg font-light leading-relaxed italic mb-8">
          &ldquo;{testimonial.feedback}&rdquo;
        </p>
      </div>
      <div className="flex items-center space-x-4 pt-4 border-t border-[#E6DFD5]/40">
        <img 
          src={testimonial.avatar} 
          alt={testimonial.name}
          className="w-12 h-12 rounded-full object-cover border border-aura-gold/30"
        />
        <div>
          <h4 className="font-serif text-base font-semibold text-aura-charcoal">
            {testimonial.name}
          </h4>
          <p className="text-xs text-aura-muted tracking-wide font-sans">
            {testimonial.role}, {testimonial.projectType}
          </p>
        </div>
      </div>
    </div>
  );
}
