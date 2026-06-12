/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Process } from './components/sections/Process';
import { Portfolio } from './components/sections/Portfolio';
import { Contact } from './components/sections/Contact';
import { FloatingButtons } from './components/FloatingButtons';
import { QuickEnquiryPopup } from './components/QuickEnquiryPopup';
import { ExitIntentPopup } from './components/ExitIntentPopup';
import { FlameEffect } from './components/FlameEffect';
import { CustomCursor } from './components/CustomCursor';

export default function App() {
  return (
    <div className="min-h-screen bg-beige font-sans text-maroon selection:bg-yellow selection:text-maroon overflow-x-hidden">
      <CustomCursor />
      <Navigation />
      <FlameEffect />
      <main>
        <Hero />
        <Services />
        <Process />
        <Portfolio />
        <Contact />
      </main>

      {/* Lead Generation Utilities */}
      <FloatingButtons />
      <QuickEnquiryPopup />
      <ExitIntentPopup />

      {/* Footer */}
      <footer className="bg-maroon text-beige py-12 text-center border-t border-maroon/20">
        <div className="container mx-auto px-4">
          <p className="mb-4 font-medium">© {new Date().getFullYear()} Redspace Interiors. All rights reserved.</p>
          <p className="text-sm opacity-80">Premium Interior Design Services in Bangalore.</p>
        </div>
      </footer>
    </div>
  );
}

