import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

export function FloatingButtons() {
  const whatsappNumber = "919220660335";
  const whatsappMessage = "Hello Redspace Interiors, I would like to discuss my interior design project.";
  const phone = "+919220660335";

  return (
    <>
      {/* WhatsApp Button - Bottom Right */}
      <a 
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-[#25D366] hover:bg-[#20bd5a] text-white p-4 rounded-full shadow-2xl hover:shadow-[#25d366]/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center group"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-gray-800 text-sm font-bold py-2 px-4 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>

      {/* Call Button - Bottom Left */}
      <a 
        href={`tel:${phone}`}
        className="fixed bottom-6 left-6 z-40 bg-maroon hover:bg-maroon/90 text-beige py-3 px-6 rounded-full shadow-2xl hover:shadow-maroon/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3 group md:hidden lg:flex"
      >
        <div className="bg-yellow/20 p-2 rounded-full animate-pulse text-yellow">
          <Phone className="w-5 h-5" />
        </div>
        <span className="font-bold tracking-wide">Call Now</span>
      </a>
    </>
  );
}
