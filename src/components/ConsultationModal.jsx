import React, { useState } from 'react';
import { X, CheckCircle, Sparkles, Calendar, Clock, User, Mail, Phone, MessageSquare } from 'lucide-react';

export default function ConsultationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: 'Residential Interior Design',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email address is invalid';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.date) newErrors.date = 'Preferred date is required';
    if (!formData.time) newErrors.time = 'Preferred time is required';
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
      }, 1000);
    }
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      time: '',
      service: 'Residential Interior Design',
      notes: ''
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-aura-charcoal/80 backdrop-blur-sm animate-fadeIn">
      <div 
        className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-[#E6DFD5] p-6 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-10 h-10 rounded-full bg-aura-sand/50 text-aura-charcoal hover:bg-aura-charcoal hover:text-white flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {isSubmitted ? (
          <div className="text-center py-12 space-y-6">
            <div className="w-20 h-20 bg-aura-gold/20 text-aura-gold rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10" />
            </div>
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-[0.3em] text-aura-gold font-semibold">Request Received</span>
              <h3 className="font-serif text-3xl font-normal text-aura-charcoal">Consultation Booked</h3>
              <p className="text-aura-muted text-sm max-w-md mx-auto leading-relaxed">
                Thank you, <span className="font-medium text-aura-charcoal">{formData.name}</span>. Our senior design principal will reach out to your email (<span className="font-medium text-aura-charcoal">{formData.email}</span>) within 24 hours to confirm your {formData.service.toLowerCase()} session.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={handleReset}
                className="bg-aura-charcoal text-white hover:bg-aura-gold hover:text-aura-charcoal px-8 py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all shadow-md"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="space-y-2 pr-10">
              <div className="flex items-center gap-2 text-aura-gold text-xs uppercase tracking-[0.25em] font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>AuraSpace Studio</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-aura-charcoal">
                Book Your Consultation
              </h2>
              <p className="text-aura-muted text-xs sm:text-sm font-light">
                Schedule a complimentary initial design session with our expert architects.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Victoria Sterling"
                      className={`w-full pl-10 pr-4 py-3 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                        errors.name ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    />
                  </div>
                  {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="victoria@example.com"
                      className={`w-full pl-10 pr-4 py-3 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                        errors.email ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    />
                  </div>
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </div>
              </div>

              {/* Phone & Service */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 234-5678"
                      className={`w-full pl-10 pr-4 py-3 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                        errors.phone ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Service of Interest *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-aura-bg border border-[#E6DFD5] rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors"
                  >
                    <option value="Residential Interior Design">Residential Interior Design</option>
                    <option value="Commercial Interior Design">Commercial Interior Design</option>
                    <option value="Space Planning">Space Planning</option>
                    <option value="Furniture Selection">Furniture Selection & Curation</option>
                    <option value="3D Interior Visualization">3D Interior Visualization</option>
                    <option value="Renovation Consultation">Renovation Consultation</option>
                  </select>
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Preferred Date *
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                        errors.date ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    />
                  </div>
                  {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                    Preferred Time *
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-aura-muted" />
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className={`w-full pl-10 pr-4 py-3 bg-aura-bg border rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors ${
                        errors.time ? 'border-red-400' : 'border-[#E6DFD5]'
                      }`}
                    >
                      <option value="">Select time slot</option>
                      <option value="10:00 AM">10:00 AM EST</option>
                      <option value="11:30 AM">11:30 AM EST</option>
                      <option value="02:00 PM">02:00 PM EST</option>
                      <option value="04:00 PM">04:00 PM EST</option>
                    </select>
                  </div>
                  {errors.time && <p className="text-xs text-red-500 mt-1">{errors.time}</p>}
                </div>
              </div>

              {/* Notes */}
              <div className="space-y-1.5">
                <label className="block text-xs uppercase tracking-widest text-aura-charcoal font-semibold">
                  Project Vision / Notes
                </label>
                <div className="relative">
                  <textarea
                    name="notes"
                    rows="3"
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Briefly describe your space, scope or any specific questions..."
                    className="w-full p-4 bg-aura-bg border border-[#E6DFD5] rounded-xl text-sm text-aura-charcoal focus:outline-none focus:border-aura-gold transition-colors resize-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-aura-gold hover:bg-aura-sand text-aura-charcoal py-4 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <span>Processing Request...</span>
                  ) : (
                    <span>Confirm Consultation Booking</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
