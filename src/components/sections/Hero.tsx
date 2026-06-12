import React from 'react';
import { ConsultationForm } from '../ConsultationForm';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
      {/* Background Video with Overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          src="https://www.pexels.com/download/video/5823680/" 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-maroon/60 mix-blend-multiply" />
        <div className="absolute inset-0 bg-beige/10 mix-blend-overlay" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-beige space-y-6 max-w-xl">
            <div className="inline-block bg-yellow text-maroon font-bold px-4 py-1.5 rounded-full text-sm tracking-wide shadow-md">
              PREMIUM INTERIOR DESIGN
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight font-display tracking-tight drop-shadow-md text-beige">
              Architecture is a <span className="text-yellow block mt-2 drop-shadow-lg">Visual Art.</span>
            </h1>
            <p className="text-xl md:text-2xl text-beige/90 font-medium max-w-lg leading-relaxed drop-shadow-sm">
              We create spaces that speak for themselves. Transform your home with Redspace Interiors.
            </p>
            
            <div className="flex gap-4 pt-4">
              <div className="bg-white/10 backdrop-blur border border-white/20 rounded-xl max-w-sm"></div>
            </div>
          </div>

          <div className="lg:pl-10">
            <ConsultationForm />
          </div>

        </div>
      </div>
    </section>
  );
}
