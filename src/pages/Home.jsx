import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Award, HeartHandshake, Gem, CheckCircle2, ArrowUpRight } from 'lucide-react';
import ProjectCard from '../components/ProjectCard';
import TestimonialCard from '../components/TestimonialCard';

export default function Home({ setCurrentPage, onOpenConsultation, onSelectProject }) {
  const featuredProjects = [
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
    }
  ];

  const servicesList = [
    {
      title: 'Residential Interior Design',
      desc: 'Complete turnkey interior design solutions tailored to your lifestyle, aesthetics, and architectural character.',
      image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Commercial Interior Design',
      desc: 'Elevating corporate offices, boutique retail, and high-end hospitality spaces that reinforce brand prestige.',
      image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Space Planning',
      desc: 'Optimizing spatial flow, ergonomics, and functional zoning for maximum comfort and architectural harmony.',
      image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Furniture Selection',
      desc: 'Curating iconic designer pieces, bespoke furnishings, and custom upholstery that tell your unique story.',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: '3D Interior Visualization',
      desc: 'Immersive photo-realistic 3D renderings and walkthroughs allowing you to experience your space before execution.',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Renovation Consultation',
      desc: 'Expert architectural oversight, material sourcing, and contractor collaboration throughout your renovation journey.',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const whyChooseUs = [
    {
      title: 'Creative Designs',
      desc: 'Innovative design concepts that balance striking visual poetry with timeless elegance.',
      icon: <Sparkles className="w-6 h-6 text-aura-gold" />
    },
    {
      title: 'Experienced Designers',
      desc: 'A multidisciplinary team of visionary architects and senior interior designers.',
      icon: <Award className="w-6 h-6 text-aura-gold" />
    },
    {
      title: 'Personalized Solutions',
      desc: 'Every concept is custom-crafted to reflect your personal taste, habits, and lifestyle.',
      icon: <HeartHandshake className="w-6 h-6 text-aura-gold" />
    },
    {
      title: 'Quality Materials',
      desc: 'Sourcing exclusively from elite global artisans, sustainable quarries, and premier mills.',
      icon: <Gem className="w-6 h-6 text-aura-gold" />
    },
    {
      title: 'Attention to Detail',
      desc: 'Meticulous curation down to hardware finishes, ambient lighting, and bespoke trim work.',
      icon: <ShieldCheck className="w-6 h-6 text-aura-gold" />
    }
  ];

  const testimonials = [
    {
      name: 'Victoria Montgomery',
      role: 'Homeowner',
      projectType: 'Penthouse Renovation',
      feedback: 'AuraSpace completely reimagined our Manhattan penthouse. Their ability to balance sophisticated minimalism with warm, livable comfort surpassed all our expectations.',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      rating: 5
    },
    {
      name: 'Alexander Wright',
      role: 'Real Estate Developer',
      projectType: 'Luxury Villa Project',
      feedback: 'Working with AuraSpace on our Hamptons villa was an absolute masterclass in professionalism. Their attention to material quality and architectural flow is unmatched.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      rating: 5
    },
    {
      name: 'Beatrice Chen',
      role: 'Tech Executive',
      projectType: 'Tribeca Loft',
      feedback: 'The 3D visualizations gave us absolute confidence, and the final execution was breathtaking. AuraSpace is truly in a league of its own for high-end interior design.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-aura-bg text-aura-charcoal">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=90" 
            alt="Luxury Interior Design Background" 
            className="w-full h-full object-cover object-center scale-105 animate-pulse duration-[10000ms]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-aura-charcoal/80 via-aura-charcoal/60 to-aura-charcoal/40" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white mt-16">
          <span className="inline-block text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold mb-6 animate-fadeIn">
            Bespoke Interior Architecture Studio
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light tracking-tight leading-[1.1] mb-8">
            Transforming Spaces Into <span className="italic font-normal text-aura-sand">Timeless Experiences.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-aura-sand/90 text-base md:text-xl font-light leading-relaxed mb-10">
            We craft refined residential and commercial interiors defined by architectural purity, understated luxury, and meticulous attention to detail.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <button 
              onClick={() => {
                setCurrentPage('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="w-full sm:w-auto bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              <span>Explore Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button 
              onClick={onOpenConsultation}
              className="w-full sm:w-auto bg-white/10 hover:bg-white/25 text-white border border-white/30 backdrop-blur-md px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center text-white/70">
          <span className="text-[10px] tracking-[0.2em] uppercase mb-2">Scroll to Discover</span>
          <div className="w-5 h-9 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
            <div className="w-1 h-2 bg-aura-gold rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section Preview */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold">
              About AuraSpace Studio
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-aura-charcoal leading-tight">
              Where architectural precision meets soulful elegance.
            </h2>
            <p className="text-aura-muted text-base md:text-lg font-light leading-relaxed">
              Founded on the belief that our surroundings deeply influence our wellbeing, AuraSpace is a creative interior architecture studio dedicated to designing functional, beautiful, and enduring spaces.
            </p>
            <p className="text-aura-muted text-sm md:text-base font-light leading-relaxed">
              We collaborate closely with our discerning clients to translate their aspirations into masterfully curated environments. From grand modern villas to intimate urban sanctuaries, our signature aesthetic rests on balanced proportions, tactile natural materials, and effortless sophistication.
            </p>
            <div className="pt-4">
              <button
                onClick={() => {
                  setCurrentPage('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-aura-charcoal hover:text-aura-gold transition-colors pb-1 border-b-2 border-aura-charcoal hover:border-aura-gold"
              >
                <span>Discover Our Philosophy</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80" 
                alt="Interior design detail" 
                className="rounded-xl shadow-md w-full h-64 object-cover"
              />
              <div className="bg-aura-sand/40 p-6 rounded-xl border border-[#E6DFD5]">
                <span className="block font-serif text-3xl md:text-4xl font-semibold text-aura-charcoal mb-1">150+</span>
                <span className="text-xs uppercase tracking-widest text-aura-muted">Completed Projects</span>
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="bg-aura-charcoal text-aura-cream p-6 rounded-xl shadow-lg">
                <span className="block font-serif text-3xl md:text-4xl font-semibold text-aura-gold mb-1">12+</span>
                <span className="text-xs uppercase tracking-widest text-aura-sand/80">Years of Excellence</span>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" 
                alt="Modern living space" 
                className="rounded-xl shadow-md w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="bg-[#F5F2EC] py-24 md:py-32 px-6 md:px-12 border-y border-[#E6DFD5]/60">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold mb-3 block">
                Portfolio Highlights
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-normal text-aura-charcoal">
                Featured Projects
              </h2>
            </div>
            <button
              onClick={() => {
                setCurrentPage('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="mt-6 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-aura-charcoal hover:text-aura-gold transition-colors"
            >
              <span>View All Projects ({featuredProjects.length})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                onSelect={(proj) => {
                  if (onSelectProject) onSelectProject(proj);
                  setCurrentPage('projects');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold mb-3 block">
            What We Offer
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-aura-charcoal mb-6">
            Our Core Services
          </h2>
          <p className="text-aura-muted text-base md:text-lg font-light leading-relaxed">
            Comprehensive interior architecture and design services tailored for discerning residential and commercial clients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <div 
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-[#E6DFD5]/60 flex flex-col"
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-aura-charcoal/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-aura-charcoal font-serif text-sm px-3 py-1 rounded-full">
                  0{index + 1}
                </span>
              </div>
              <div className="p-8 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="font-serif text-xl font-medium text-aura-charcoal mb-3 group-hover:text-aura-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-aura-muted text-sm font-light leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-[#E6DFD5]/40">
                  <button 
                    onClick={() => {
                      setCurrentPage('services');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-aura-charcoal hover:text-aura-gold transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-aura-charcoal text-aura-cream py-24 md:py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold">
                The AuraSpace Advantage
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-normal text-white leading-tight">
                Why Choose Our Studio
              </h2>
              <p className="text-aura-sand/80 text-base font-light leading-relaxed">
                We combine rigorous architectural discipline with uncompromising creative intuition to deliver spaces that are as functional as they are breathtaking.
              </p>
              <div className="pt-4">
                <button 
                  onClick={onOpenConsultation}
                  className="bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow"
                >
                  Schedule a Consultation
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyChooseUs.map((item, index) => (
                <div 
                  key={index}
                  className="bg-white/5 hover:bg-white/10 transition-colors p-8 rounded-xl border border-white/10 flex flex-col justify-between"
                >
                  <div className="mb-6">
                    <div className="w-12 h-12 rounded-full bg-aura-gold/10 flex items-center justify-center mb-4">
                      {item.icon}
                    </div>
                    <h3 className="font-serif text-xl font-medium text-white mb-2">
                      {item.title}
                    </h3>
                    <p className="text-aura-sand/70 text-sm font-light leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-aura-gold">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Guaranteed Excellence</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold mb-3 block">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-normal text-aura-charcoal mb-6">
            Client Experiences
          </h2>
          <p className="text-aura-muted text-base md:text-lg font-light leading-relaxed">
            Hear what our esteemed clients have to say about collaborating with AuraSpace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} testimonial={testimonial} />
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-aura-charcoal via-[#2a2926] to-aura-charcoal text-white p-12 md:p-20 text-center shadow-2xl border border-aura-gold/20">
          {/* Subtle background glow */}
          <div className="absolute -right-20 -top-20 w-96 h-96 bg-aura-gold/10 rounded-full blur-3xl" />
          <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-aura-gold/10 rounded-full blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold mb-4 block">
              Start Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-tight mb-6">
              Let&apos;s Create a Space You&apos;ll Love.닿
            </h2>
            <p className="text-aura-sand/80 text-base md:text-lg font-light leading-relaxed mb-10">
              Whether you are looking to revitalize a single room or commission a complete architectural interior transformation, our team is ready to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={onOpenConsultation}
                className="w-full sm:w-auto bg-aura-gold hover:bg-aura-sand text-aura-charcoal px-10 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-xl"
              >
                Book a Consultation
              </button>
              <button
                onClick={() => {
                  setCurrentPage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border border-white/30 px-10 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300"
              >
                Contact Studio
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
