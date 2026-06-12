import React, { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { submitLead } from '../lib/api';
import { X } from 'lucide-react';

export function QuickEnquiryPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const timer = setTimeout(() => {
      // Check if they already closed it
      if (!sessionStorage.getItem('popupClosed')) {
        setIsOpen(true);
      }
    }, 15000); // 15 seconds

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('popupClosed', 'true');
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get('name') as string,
      phone: formData.get('phone') as string,
      location: formData.get('location') as string,
      source: 'Quick Enquiry Popup'
    };

    try {
      await submitLead(data);
      setStatus('success');
      setTimeout(() => {
        handleClose();
        setStatus('idle');
      }, 3000);
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-300">
        <button 
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {status === 'success' ? (
           <div className="text-center py-8">
             <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
               <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
             </div>
             <h3 className="text-2xl font-bold text-maroon mb-2">Thank You!</h3>
             <p className="text-maroon/80 font-medium">Our team will call you back shortly.</p>
           </div>
        ) : (
          <>
            <h3 className="text-2xl font-bold text-maroon mb-2 font-display">Get Free Interior Design Consultation</h3>
            <p className="text-maroon/80 mb-6 font-medium">Leave your details for an instant callback.</p>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <input required name="name" type="text" className="w-full px-4 py-3 bg-beige/30 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all placeholder-maroon/50 text-maroon" placeholder="Your Name" />
              </div>
              
              <div>
                <input required name="phone" type="tel" className="w-full px-4 py-3 bg-beige/30 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all placeholder-maroon/50 text-maroon" placeholder="Your Phone Number" />
              </div>
              
              <div>
                <input required name="location" type="text" className="w-full px-4 py-3 bg-beige/30 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all placeholder-maroon/50 text-maroon" placeholder="Your Location" />
              </div>

               {status === 'error' && (
                <p className="text-red-600 text-sm font-semibold">Failed to submit. Please try again.</p>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-maroon hover:bg-maroon/90 text-beige font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed mt-2"
              >
                {status === 'loading' ? 'Sending...' : 'Request Callback'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
