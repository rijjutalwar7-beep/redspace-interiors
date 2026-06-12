import React from 'react';

const projects = [
  {
    title: "Modern Minimalist Villa",
    category: "Residential Architecture",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Luxury Urban Apartment",
    category: "Interior Design",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Boutique Corporate Office",
    category: "Commercial Space",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Contemporary Kitchen",
    category: "Modular Design",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80"
  }
];

export function Portfolio() {
  return (
    <section className="py-24 bg-beige" id="portfolio">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-bold text-maroon mb-4 font-display hover:text-yellow transition-colors duration-300">Featured Installations</h2>
          <p className="text-xl text-maroon/80 font-medium">Explore our recent design installations and space transformations.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div key={idx} className="group relative rounded-2xl overflow-hidden cursor-pointer h-[400px] shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon/90 via-maroon/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="text-yellow text-sm font-bold tracking-wider uppercase mb-2 block transform -translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-100">{project.category}</span>
                <h3 className="text-3xl font-bold text-beige transform translate-y-4 group-hover:translate-y-0 transition-all duration-700 delay-200">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
