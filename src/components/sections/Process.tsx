import React from 'react';

const steps = [
  {
    num: "01",
    title: "Initial Consultation",
    desc: "We discuss your vision, space requirements, and budget to understand your unique needs."
  },
  {
    num: "02",
    title: "Design & Planning",
    desc: "Our experts create detailed 3D models and layouts to visualize your future space."
  },
  {
    num: "03",
    title: "Execution",
    desc: "Precision crafting and installation by our skilled artisans and project managers."
  },
  {
    num: "04",
    title: "Final Handover",
    desc: "We deliver your transformed space on time, beautifully finished and ready to enjoy."
  }
];

export function Process() {
  return (
    <section className="py-24 bg-maroon relative overflow-hidden" id="process">
      {/* Decorative items */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-yellow/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-beige/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-beige mb-4 font-display">Our Working Process</h2>
          <p className="text-xl text-beige/80">From concept to completion, we make interior design seamless.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group perspective-1000">
              <div className="bg-beige/5 border border-beige/10 p-8 rounded-2xl h-full hover:bg-beige/10 transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-xl">
                <div className="text-6xl font-display font-bold text-yellow/30 mb-6 transition-colors group-hover:text-yellow/70">
                  {step.num}
                </div>
                <h3 className="text-2xl font-bold text-beige mb-3">{step.title}</h3>
                <p className="text-beige/70 leading-relaxed font-medium">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
