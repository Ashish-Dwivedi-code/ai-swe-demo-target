import React from 'react';
import { ArrowRight, CheckCircle2, Home, Building2, Layout, Armchair, Box, Wrench, Sparkles } from 'lucide-react';

export default function Services({ onOpenConsultation }) {
  const servicesList = [
    {
      id: 'residential',
      icon: <Home className="w-8 h-8 text-aura-gold" />,
      title: 'Residential Interior Design',
      tagline: 'Tailored Sanctuaries for Modern Living',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
      description: 'We craft deeply personalized residential interiors that balance aesthetic brilliance with the organic flow of daily life. From penthouse apartments to countryside estates, every room is treated as a masterpiece of tactile comfort.',
      benefits: [
        'Comprehensive spatial flow and architectural integration',
        'Bespoke millwork and cabinetry design',
        'Curated color palettes and material storytelling',
        'Lighting design and acoustic optimization'
      ]
    },
    {
      id: 'commercial',
      icon: <Building2 className="w-8 h-8 text-aura-gold" />,
      title: 'Commercial Interior Design',
      tagline: 'Inspiring Workspaces & Flagship Stores',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
      description: 'Elevate your brand identity through sophisticated commercial environments. We design executive offices, luxury showrooms, and hospitality venues that command prestige and captivate clients.',
      benefits: [
        'Brand-aligned interior architecture and aesthetic',
        'Ergonomic workstation and lounge layouts',
        'Acoustic control and advanced lighting engineering',
        'Durable, high-traffic luxury material selection'
      ]
    },
    {
      id: 'space-planning',
      icon: <Layout className="w-8 h-8 text-aura-gold" />,
      title: 'Space Planning & Architecture',
      tagline: 'Optimizing Every Square Foot with Precision',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      description: 'Effective interior design begins with flawless architecture. Our spatial planning service reimagines floor plans to maximize natural light, open sightlines, and seamless circulation throughout your property.',
      benefits: [
        'Detailed 2D floor plans and zoning strategies',
        'Maximization of natural illumination and ventilation',
        'Structural flow enhancement and barrier-free design',
        'Custom furniture placement blueprints'
      ]
    },
    {
      id: 'furniture',
      icon: <Armchair className="w-8 h-8 text-aura-gold" />,
      title: 'Furniture Selection & Curation',
      tagline: 'Handcrafted Pieces & Bespoke Furnishings',
      image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80',
      description: 'We curate exclusive furniture, rare vintage pieces, and custom-designed soft furnishings from elite international artisans to imbue your space with unique character and uncompromised comfort.',
      benefits: [
        'Access to exclusive trade-only furniture houses',
        'Custom upholstery, rugs, and textile selection',
        'Art curation and sculpture placement',
        'White-glove delivery, placement, and styling'
      ]
    },
    {
      id: 'visualization',
      icon: <Box className="w-8 h-8 text-aura-gold" />,
      title: '3D Interior Visualization',
      tagline: 'Photorealistic Previews Before Construction',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      description: 'Eliminate guesswork with state-of-the-art 3D rendering and virtual reality walkthroughs. Experience exact lighting, textures, and spatial proportions before a single wall is touched.',
      benefits: [
        'Hyper-realistic photometric 3D renderings',
        'Virtual reality (VR) immersive walkthroughs',
        'Material, finish, and color moodboard variations',
        'Absolute confidence in final design execution'
      ]
    },
    {
      id: 'renovation',
      icon: <Wrench className="w-8 h-8 text-aura-gold" />,
      title: 'Renovation Consultation',
      tagline: 'End-to-End Project Supervision',
      image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
      description: 'Navigating a complex renovation requires rigorous oversight. We partner with elite general contractors and master craftsmen to ensure your project is executed flawlessly on schedule and budget.',
      benefits: [
        'Rigorous contractor bidding and oversight',
        'Construction milestone tracking and quality assurance',
        'Budget management and transparent procurement',
        'Stress-free turn-key project delivery'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-aura-bg text-aura-charcoal pt-28 pb-32">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-20">
        <div className="inline-flex items-center gap-2 text-aura-gold text-xs uppercase tracking-[0.3em] font-semibold mb-3">
          <Sparkles className="w-4 h-4" />
          <span>Our Offerings</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-aura-charcoal mb-6">
          Crafted Interior Design Services
        </h1>
        <p className="max-w-2xl mx-auto text-aura-muted text-base md:text-lg font-light leading-relaxed">
          From initial architectural concept to white-glove final styling, AuraSpace delivers uncompromising luxury, meticulous craftsmanship, and timeless spatial design.
        </p>
      </div>

      {/* Services List Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-24">
        {servicesList.map((service, index) => (
          <div 
            key={service.id}
            className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-16 ${
              index % 2 === 1 ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Image Side */}
            <div className="w-full lg:w-1/2 relative group">
              <div className="absolute -inset-2 bg-aura-gold/20 rounded-3xl blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative h-80 sm:h-96 lg:h-[450px] rounded-2xl overflow-hidden shadow-xl bg-aura-charcoal">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aura-charcoal/40 via-transparent to-transparent" />
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full lg:w-1/2 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-white border border-[#E6DFD5] flex items-center justify-center shadow-sm">
                {service.icon}
              </div>
              <div className="space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold">
                  {service.tagline}
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl font-normal text-aura-charcoal">
                  {service.title}
                </h2>
              </div>
              <p className="text-aura-muted text-base font-light leading-relaxed">
                {service.description}
              </p>

              {/* Benefits list */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase tracking-widest text-aura-charcoal font-semibold mb-3">
                  Key Service Deliverables:
                </h4>
                {service.benefits.map((benefit, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-aura-gold shrink-0 mt-0.5" />
                    <span className="text-sm text-aura-charcoal font-light">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  onClick={onOpenConsultation}
                  className="inline-flex items-center gap-2 bg-aura-charcoal text-white hover:bg-aura-gold hover:text-aura-charcoal px-8.py-4 px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md"
                >
                  <span>Inquire About This Service</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Process Section */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-36">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold block">
            Our Methodology
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-aura-charcoal">
            The Design Journey
          </h2>
          <p className="text-aura-muted text-sm sm:text-base font-light">
            A seamless, transparent four-step process designed to turn your aspiration into architectural reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[ 
            { step: '01', title: 'Discovery & Brief', desc: 'In-depth consultation to understand your lifestyle, aesthetic vision, spatial requirements, and investment target.' },
            { step: '02', title: 'Concept & Curation', desc: 'Development of architectural floor plans, 3D visualizations, material moodboards, and bespoke furniture concepts.' },
            { step: '03', title: 'Execution & Oversight', desc: 'Rigorous project management, contractor coordination, and meticulous construction or renovation supervision.' },
            { step: '04', title: 'White-Glove Reveal', desc: 'Final styling, art placement, professional photography, and welcoming you into your transformed sanctuary.' }
          ].map((item, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-8 border border-[#E6DFD5]/80 shadow-sm relative group hover:-translate-y-1 transition-all duration-300">
              <span className="font-serif text-5xl font-light text-aura-gold/40 mb-4 block group-hover:text-aura-gold transition-colors">
                {item.step}
              </span>
              <h3 className="font-serif text-xl font-medium text-aura-charcoal mb-3">
                {item.title}
              </h3>
              <p className="text-aura-muted text-sm font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-32">
        <div className="bg-aura-charcoal text-white rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          <div className="relative z-10 max-w-xl">
            <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold mb-3 block">
              Begin Your Transformation
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal mb-4">
              Ready to elevate your living or working environment?
            </h3>
            <p className="text-aura-sand/80 text-sm sm:text-base font-light">
              Book a personal consultation with our principal interior architects today and explore tailored solutions for your property.
            </p>
          </div>
          <div className="relative z-10 shrink-0">
            <button
              onClick={onOpenConsultation}
              className="bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
