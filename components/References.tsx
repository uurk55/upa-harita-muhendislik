import React from 'react';
import { clients } from '../data';

const References: React.FC = () => {
  return (
    <section id="references" className="py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-brand-primary font-bold text-2xl uppercase tracking-widest">Referanslarımız</h2>
          <div className="w-16 h-1 bg-brand-accent mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {clients.map((client) => (
            <div 
              key={client.id} 
              className="flex items-center justify-center p-6 border border-gray-100 hover:border-brand-primary/20 bg-gray-50/50 hover:bg-white transition-all duration-300 group cursor-default"
            >
              <div className="text-center opacity-60 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 mx-auto bg-slate-300 rounded-sm mb-3 group-hover:bg-brand-primary transition-colors"></div>
                <span className="text-xs font-bold text-slate-500 group-hover:text-brand-primary uppercase tracking-wide transition-colors">{client.logoPlaceholder}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default References;