import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { submitLead } from '../lib/api';

interface ConsultationFormProps {
  className?: string;
  source?: string;
  onSuccess?: () => void;
}

export function ConsultationForm({ className, source = 'Hero Section', onSuccess }: ConsultationFormProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      email: formData.get('email') as string,
      propertyType: formData.get('propertyType') as string,
      location: formData.get('location') as string,
      budget: formData.get('budget') as string,
      services: formData.get('services') as string,
      message: formData.get('message') as string,
      source
    };

    try {
      const res = await submitLead(data);
      setStatus('success');
      setSuccessMsg(res.message || "Thank you for contacting Redspace Interiors. Our design expert will contact you within 24 hours.");
      
      // Auto redirect to WhatsApp after 3 seconds or show success popup
      if (onSuccess) {
        onSuccess();
      } else {
        setTimeout(() => {
          window.location.href = `https://wa.me/919220660335?text=Hello Redspace Interiors, ${data.name} here. I just submitted a consultation form.`;
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div className={cn("bg-green-50 p-8 rounded-xl border border-green-200 text-center", className)}>
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
        </div>
        <h3 className="text-xl font-bold text-green-800 mb-2">Request Received!</h3>
        <p className="text-green-700 font-medium">{successMsg}</p>
        <p className="text-sm text-green-600 mt-4">Redirecting to WhatsApp...</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={cn("bg-beige/50 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-xl border border-maroon/10", className)}>
      <h3 className="text-2xl font-bold text-maroon mb-6 font-display drop-shadow-sm">Get Free Consultation</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-maroon/80 mb-1">Full Name *</label>
          <input required name="name" type="text" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon" placeholder="John Doe" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Phone Number *</label>
            <input required name="phone" type="tel" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon" placeholder="+91 XXXXXXXXXX" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Email Address *</label>
            <input required name="email" type="email" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon" placeholder="john@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Property Type</label>
            <select name="propertyType" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon">
              <option value="Home">Home</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="Office">Office</option>
              <option value="Commercial">Commercial</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Project Location *</label>
            <input required name="location" type="text" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon" placeholder="e.g. BTM Layout, Bangalore" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Budget Range *</label>
            <select required name="budget" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon">
              <option value="">Select Budget</option>
              <option value="Under 5 Lakhs">Under 5 Lakhs</option>
              <option value="5 - 10 Lakhs">5 - 10 Lakhs</option>
              <option value="10 - 25 Lakhs">10 - 25 Lakhs</option>
              <option value="25+ Lakhs">25+ Lakhs</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-maroon/80 mb-1">Services Required *</label>
            <select required name="services" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all text-maroon">
              <option value="">Select Service</option>
              <option value="Full Home Interior">Full Home Interior</option>
              <option value="Modular Kitchen">Modular Kitchen</option>
              <option value="Wardrobes">Wardrobes</option>
              <option value="Living Room">Living Room</option>
              <option value="Commercial Space">Commercial Space</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-maroon/80 mb-1">Message *</label>
          <textarea required name="message" rows={3} className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all resize-none text-maroon" placeholder="Tell us more about your project needs..."></textarea>
        </div>

        {status === 'error' && (
          <p className="text-red-600 text-sm font-semibold">Failed to submit. Please try again or contact us directly.</p>
        )}

        <button 
          type="submit" 
          disabled={status === 'loading'}
          className="w-full bg-yellow hover:bg-yellow/90 text-maroon font-bold py-4 px-8 rounded-lg shadow-[0_4px_14px_0_rgba(209,184,117,0.39)] hover:shadow-[0_6px_20px_rgba(209,184,117,0.23)] hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide"
        >
          {status === 'loading' ? 'Submitting...' : 'Get Free Consultation'}
          {status !== 'loading' && <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>}
        </button>
      </div>
    </form>
  );
}
