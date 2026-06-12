import React from 'react';
import { MessageCircle } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';

const services = [
  {
    title: 'Full Home Interior',
    description: 'Complete end-to-end interior design and execution for your entire home.',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Modular Kitchen',
    description: 'Smart, functional, and beautiful modular kitchens customized for you.',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Living Room Design',
    description: 'Elegant living spaces that reflect your personality and style.',
    image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Bedroom & Wardrobes',
    description: 'Relaxing bedrooms with customized space-saving wardrobe solutions.',
    image: 'https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Commercial Spaces',
    description: 'Inspiring office and retail space designs to boost productivity.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Renovation Projects',
    description: 'Breathe new life into your old spaces with our expert renovation services.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
  }
];

function ServiceCard3D({ service, getWhatsAppLink }: { service: any, getWhatsAppLink: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useMotionTemplate`${mouseYSpring}deg`;
  const rotateY = useMotionTemplate`${mouseXSpring}deg`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!e.currentTarget) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const rX = ((mouseY / height) - 0.5) * -15; // Max tilt up/down
    const rY = ((mouseX / width) - 0.5) * 15; // Max tilt left/right

    x.set(rY);
    y.set(rX);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div style={{ perspective: 1000 }} className="group">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="bg-white/80 backdrop-blur-md rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-beige/60 relative h-full flex flex-col"
      >
        <div 
          className="h-64 overflow-hidden relative"
          style={{ transform: "translateZ(30px)" }}
        >
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
        <div className="p-8 flex flex-col flex-grow bg-gradient-to-br from-white to-beige/30" style={{ transform: "translateZ(50px)" }}>
          <h3 className="text-2xl font-bold text-maroon mb-3 drop-shadow-sm">{service.title}</h3>
          <p className="text-maroon/80 mb-8 leading-relaxed font-medium flex-grow">{service.description}</p>
          
          <a 
            href={getWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 px-6 rounded-lg transition-transform hover:-translate-y-1 shadow-md"
            style={{ transform: "translateZ(70px)" }}
          >
            <MessageCircle className="w-5 h-5" />
            Get Quote on WhatsApp
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export function Services() {
  const whatsappNumber = "919220660335";

  const getWhatsAppLink = (serviceName: string) => {
    const msg = `Hello Redspace Interiors,\n\nI am interested in:\n${serviceName}\n\nMy Name:\n[Your Name]\n\nLocation:\n[Your Location]\n\nPlease share a quotation.`;
    return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section className="py-24 bg-beige relative overflow-hidden" id="services">
      {/* Decorative circle 1 */}
      <div className="absolute -top-[20%] -left-[10%] w-[500px] h-[500px] bg-yellow/20 rounded-full blur-3xl mix-blend-multiply pointer-events-none" />
      {/* Decorative circle 2 */}
      <div className="absolute top-[40%] -right-[15%] w-[600px] h-[600px] bg-maroon/10 rounded-full blur-3xl mix-blend-multiply pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-maroon mb-4 font-display tracking-tight drop-shadow-sm">3D Custom Installations</h2>
          <p className="text-xl text-maroon/80 font-medium">Interactive tailored interior solutions to transform your spaces.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
          {services.map((service, idx) => (
            <ServiceCard3D 
              key={idx} 
              service={service} 
              getWhatsAppLink={getWhatsAppLink(service.title)} 
            />
          ))}
        </div>

      </div>
    </section>
  );
}
