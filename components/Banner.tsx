import React from 'react';

const Banner: React.FC = () => {
  return (
    <section className="bg-brand-accent py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h3 className="text-3xl md:text-5xl font-black text-white mb-6 uppercase tracking-tight">
          3D Sayısal Yapı Modelleme
        </h3>
        <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
          Projelerinizi dijital dünyaya taşıyın. XYZ Mühendislik farkıyla yapılarınızı üç boyutlu olarak görünür kılın.
        </p>
        
        <a 
            href="#contact" 
            className="inline-block px-12 py-5 bg-brand-primary text-white font-bold uppercase tracking-widest hover:bg-brand-secondary transition-colors shadow-2xl"
          >
            Hemen Sorgulayın
        </a>
      </div>
    </section>
  );
};

export default Banner;