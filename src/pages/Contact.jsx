import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function Contact({ onOpenConsultation }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Residential Interior Design',
    budget: '$50,000 - $100,000',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide a brief message about your project';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1200);
    }
  };

  const handleResetForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: 'Residential Interior Design',
      budget: '$50,000 - $100,000',
      message: ''
    });
  };

  return (
    <div className="min-h-screen bg-aura-bg text-aura-charcoal pt-28 pb-32">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16">
        <div className="inline-flex items-center gap-2 text-aura-gold text-xs uppercase tracking-[0.3em] font-semibold mb-3">
          <Sparkles className="w-4 h-4" />
          <span>Get in Touch</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-aura-charcoal mb-6">
          Let's Discuss Your Vision
        </h1>
        <p className="max-w-2xl mx-auto text-aura-muted text-base md:text-lg font-light leading-relaxed">
          Whether you are planning a complete residential transformation, a luxury commercial headquarters, or a bespoke room redesign, our studio is at your disposal.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Contact Info & Studio details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E6DFD5] shadow-sm space-y-8">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold block">
                  Connect Directly
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-aura-charcoal">
                  Studio Headquarters
                </h2>
                <p className="text-aura-muted text-sm font-light leading-relaxed">
                  Our flagship design studio is located in Manhattan. We welcome client visits by scheduled appointment.
                </p>
              </div>

              <div className="space-y-6 pt-2 border-t border-[#E6DFD5]/60">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-aura-sand/40 text-aura-gold flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-aura-charcoal font-semibold mb-1">Location</h4>
                    <p className="text-sm text-aura-muted font-light">450 Madison Avenue, 24th Floor<br />New York, NY 10022</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-aura-sand/40 text-aura-gold flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-aura-charcoal font-semibold mb-1">Email Us</h4>
                    <p className="text-sm text-aura-muted font-light">inquiries@auraspace.design<br />studio@auraspace.design</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-aura-sand/40 text-aura-gold flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-aura-charcoal font-semibold mb-1">Call Us</h4>
                    <p className="text-sm text-aura-muted font-light">+1 (212) 555-8392<br />+1 (212) 555-8393</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-aura-sand/40 text-aura-gold flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-aura-charcoal font-semibold mb-1">Studio Hours</h4>
                    <p className="text-sm text-aura-muted font-light">Monday – Friday: 9:00 AM – 6:00 PM EST<br />Saturday: By Appointment Only</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E6DFD5]/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <span className="text-xs text-aura-muted font-light">Prefer an immediate video session?</span>
                <button
                  onClick={onOpenConsultation}
                  className="bg-aura-gold text-aura-charcoal hover:bg-aura-charcoal hover:text-white px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-colors shadow-sm"
                >
                  Book Consultation
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form with Validation */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E6DFD5] shadow-sm relative">
              {isSubmitted ? (
                <div className="text-center py-16 space-y-6">
                  <div className="w-20 h-20 bg-aura-gold/20 text-aura-gold rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold">Message Delivered</span>
                    <h3 className="font-serif text-3xl font-normal text-aura-charcoal">Thank You, {formData.name}</h3>
                    <p className="text-aura-muted text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                      We have received your project inquiry and budget preference. Our design principal will review your message and contact you at <span className="font-medium text-aura-charcoal">{formData.email}</span> within 24 business hours.
                    </p>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={handleResetForm}
                      className="bg-aura-charcoal text-white hover:bg-aura-gold hover:text-aura-charcoal px-8 py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-md"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2 mb-8">
                    <span className="text-xs uppercase tracking-[0.25em] text-aura-gold font-semibold">
                      Inquiry Form
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-aura-charcoal">
                      Tell Us About Your Project
                    </h3>
                    <p className="text-aura-muted text-sm font-light">
                      Please fill out the form below with your project details and requirements.
                    </p>
                  </div>

                  {/* Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jonathan Sterling"
                        className={`w-full px-4.py-3 px-4 py-3.5 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                          errors.name ? 'border-red-400' : 'border-[#E6DFD5]'
                        }`}
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jonathan@example.com"
                        className={`w-full px-4.py-3.5 px-4 py-3.5 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                          errors.email ? 'border-red-400' : 'border-[#E6DFD5]'
                        }`}
                      />
                      {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  {/* Phone & Service */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 987-6543"
                        className={`w-full px-4.py-3.5 px-4 py-3.5 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                          errors.phone ? 'border-red-400' : 'border-[#E6DFD5]'
                        }`}
                      />
                      {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                    </div>

                    <div className="space-y-2">
                      <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4.py-3.5 px-4 py-3.5 bg-aura-bg border border-[#E6DFD5] rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors"
                      >
                        <option value="Residential Interior Design">Residential Interior Design</option>
                        <option value="Commercial Interior Design">Commercial Interior Design</option>
                        <option value="Space Planning">Space Planning & Architecture</option>
                        <option value="Furniture Selection">Furniture Selection & Curation</option>
                        <option value="3D Interior Visualization">3D Interior Visualization</option>
                        <option value="Renovation Consultation">Renovation Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget Selection */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                      Estimated Project Budget *
                    </label>
                    <select
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4.py-3.5 px-4 py-3.5 bg-aura-bg border border-[#E6DFD5] rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors"
                    >
                      <option value="$25,000 - $50,000">$25,000 - $50,000</option>
                      <option value="$50,000 - $100,000">$50,000 - $100,000</option>
                      <option value="$100,000 - $250,000">$100,000 - $250,000</option>
                      <option value="$250,000 - $500,000+">$250,000 - $500,000+</option>
                      <option value="$500,000+ (Luxury Estate)">$500,000+ (Luxury Estate)</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div className="space-y-2">
                    <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                      Project Message & Details *
                    </label>
                    <textarea
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your property location, desired timeline, aesthetic preferences, and specific architectural goals..."
                      className={`w-full p-4 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors resize-none ${
                        errors.message ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    />
                    {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-aura-charcoal hover:bg-aura-gold hover:text-aura-charcoal text-white py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Transmitting Inquiry...</span>
                      ) : (
                        <>
                          <span>Send Project Inquiry</span>
                          <Send className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
