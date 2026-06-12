import React from 'react';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { ConsultationForm } from '../ConsultationForm';

export function Contact() {
  const whatsappNumber = "919220660335";
  const whatsappMessage = "Hello Redspace Interiors, I would like to discuss a project.";

  return (
    <section className="py-24 bg-white" id="contact">
      <div className="container mx-auto px-4">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-maroon mb-4 font-display">Get In Touch</h2>
          <p className="text-xl text-maroon/80 font-medium">We would love to hear about your next project.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info & Map */}
          <div className="space-y-12">
            
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="bg-beige/40 p-6 rounded-2xl border border-maroon/10">
                <div className="w-12 h-12 bg-yellow/20 text-maroon rounded-xl flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold text-maroon mb-2">Office Address</h4>
                <p className="text-maroon/80 leading-relaxed font-medium">
                  1st Floor, 28/100 Feet Ring Road,<br/>
                  BTM Layout,<br/>
                  Bangalore - 560032
                </p>
              </div>

              <div className="bg-beige/40 p-6 rounded-2xl border border-maroon/10 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Phone className="w-5 h-5 text-yellow" />
                    <h4 className="font-bold text-maroon">Phone</h4>
                  </div>
                  <a href="tel:+919220660335" className="text-maroon/80 hover:text-yellow transition-colors font-semibold">+91 9220660335</a>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Mail className="w-5 h-5 text-yellow" />
                    <h4 className="font-bold text-maroon">Email</h4>
                  </div>
                  <a href="mailto:nasimmk@zohomail.in" className="text-maroon/80 hover:text-yellow transition-colors font-semibold">nasimmk@zohomail.in</a>
                </div>

                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <MessageCircle className="w-5 h-5 text-[#25D366]" />
                    <h4 className="font-bold text-maroon">WhatsApp</h4>
                  </div>
                  <a 
                    href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="text-maroon/80 hover:text-[#25D366] transition-colors font-semibold"
                  >
                    +91 9220660335
                  </a>
                </div>
              </div>
            </div>

            <div className="h-80 w-full rounded-2xl overflow-hidden shadow-md border border-maroon/10">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.802094215286!2d77.6083!3d12.9158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae14fc91a9f9d1%3A0xe6bf4b627ab7fa1f!2sBTM%20Layout%2C%20Bengaluru%2C%20Karnataka%20560076!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Office Location Map"
              ></iframe>
            </div>

          </div>

          {/* Form */}
          <div className="sticky top-24">
             <div className="bg-maroon rounded-3xl p-1 lg:p-2 shadow-2xl">
              <ConsultationForm className="shadow-none border-0" source="Contact Page" />
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
