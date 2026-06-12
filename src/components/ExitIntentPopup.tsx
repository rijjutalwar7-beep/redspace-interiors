import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { submitLead } from '../lib/api';

export function ExitIntentPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      // If mouse leaves the viewport from the top
      if (e.clientY <= 0) {
        if (!sessionStorage.getItem('exitIntentShown')) {
          setIsOpen(true);
          sessionStorage.setItem('exitIntentShown', 'true');
        }
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('loading');

    const formData = new FormData(e.currentTarget);
    const data = {
      phone: formData.get('phone') as string,
      source: 'Exit Intent Popup'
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
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-maroon/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-beige rounded-2xl w-full max-w-lg shadow-2xl relative overflow-hidden animate-in zoom-in-95 duration-300">
        
        <div className="bg-yellow p-8 text-center text-maroon relative">
          <button 
            onClick={handleClose}
            className="absolute top-4 right-4 text-maroon/80 hover:text-maroon bg-white/20 hover:bg-white/40 rounded-full p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h2 className="text-3xl font-bold font-display mb-2">Wait! Don't leave yet.</h2>
          <p className="text-maroon/80 font-semibold">Get a Free 3D Design Consultation worth ₹5000.</p>
        </div>

        <div className="p-8 text-center">
          {status === 'success' ? (
             <div className="py-4">
               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                 <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
               </div>
               <h3 className="text-2xl font-bold text-maroon mb-2">Got it!</h3>
               <p className="text-maroon/80 font-medium">We will call you right away.</p>
             </div>
          ) : (
            <form onSubmit={handleSubmit} className="max-w-xs mx-auto space-y-4">
              <p className="text-maroon/80 mb-6 font-medium">Drop your number and we will call you in 5 minutes.</p>
              
              <div>
                <input required name="phone" type="tel" className="w-full px-4 py-3 bg-white/80 border border-maroon/20 rounded-lg focus:bg-white focus:ring-2 focus:ring-yellow focus:border-yellow outline-none transition-all placeholder-maroon/50 text-maroon text-center font-bold text-lg tracking-wider" placeholder="+91 XXXXXXXXXX" />
              </div>

               {status === 'error' && (
                <p className="text-red-600 text-sm font-semibold">Failed to submit. Please try again.</p>
              )}

              <button 
                type="submit" 
                disabled={status === 'loading'}
                className="w-full bg-maroon hover:bg-maroon/90 text-beige font-bold py-4 rounded-lg shadow-md hover:shadow-lg transition-all disabled:opacity-70 disabled:cursor-not-allowed uppercase tracking-wide text-sm"
              >
                {status === 'loading' ? 'Processing...' : 'Claim Free Consultation'}
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}
