import React, { useState, useEffect } from 'react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-beige/90 backdrop-blur-md shadow-md py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a href="#" className={`text-2xl font-bold font-display tracking-tight transition-colors ${isScrolled ? 'text-maroon' : 'text-beige'}`}>
          REDSPACE <span className="text-yellow drop-shadow-sm">INTERIORS</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className={`font-medium transition-colors hover:text-yellow ${isScrolled ? 'text-maroon/80' : 'text-beige/90'}`}>Services</a>
          <a href="#contact" className={`font-medium transition-colors hover:text-yellow ${isScrolled ? 'text-maroon/80' : 'text-beige/90'}`}>Contact Us</a>
          <a href="tel:+919220660335" className="bg-yellow hover:bg-yellow/90 text-maroon font-bold px-6 py-2.5 rounded-full transition-transform hover:-translate-y-0.5 shadow-lg">
            Call +91 9220660335
          </a>
        </div>
      </div>
    </nav>
  );
}
