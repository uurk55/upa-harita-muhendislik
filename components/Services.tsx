import React from 'react';
import { services } from '../data';
import { ArrowUpRight } from 'lucide-react';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-brand-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-3">Hizmetlerimiz</h2>
            <h3 className="text-4xl font-black text-brand-primary">
              UÇTAN UCA <span className="text-slate-400">MÜHENDİSLİK</span>
            </h3>
          </div>
          <a href="#contact" className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:text-brand-accent transition-colors">
            Tüm Hizmetler İçin İletişime Geçin <ArrowUpRight />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border-t border-l border-gray-200 bg-white shadow-xl">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group relative border-r border-b border-gray-200 p-8 md:p-10 hover:bg-brand-primary transition-all duration-300"
            >
              <div className="mb-6 overflow-hidden h-48 w-full bg-gray-100 relative">
                  <img 
                    src={service.imageUrl} 
                    alt={service.title}
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500 transform group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-brand-primary/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              
              <h4 className="text-xl font-bold text-brand-primary group-hover:text-white mb-3 transition-colors">
                {service.title}
              </h4>
              <p className="text-slate-500 text-sm leading-relaxed group-hover:text-gray-300 transition-colors mb-6">
                {service.description}
              </p>
              
              <div className="flex justify-end">
                <span className="inline-flex items-center justify-center w-10 h-10 bg-brand-light text-brand-primary group-hover:bg-brand-accent group-hover:text-white transition-all">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
             <a href="#contact" className="inline-flex items-center gap-2 text-brand-primary font-bold">
            Tüm Hizmetler İçin İletişime Geçin <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;