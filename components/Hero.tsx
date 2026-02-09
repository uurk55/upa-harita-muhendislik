import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center bg-brand-primary overflow-hidden">
      {/* Background Image with stronger overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" 
          alt="Modern Architecture Construction" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-brand-primary/80 mix-blend-multiply"></div>
        {/* Geometric shapes */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-secondary/10 skew-x-12 transform translate-x-20"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-brand-accent/10 -skew-x-12 transform -translate-x-10"></div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-block px-4 py-1.5 mb-6 border border-brand-accent/50 bg-brand-accent/10 backdrop-blur-sm">
          <span className="text-brand-accent text-xs font-bold tracking-[0.2em] uppercase">
            Profesyonel Harita & İnşaat Çözümleri
          </span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-8">
          GELECEĞİ <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-yellow-500">ÖLÇÜYORUZ</span>, <br />
          SAĞLAM TEMELLER ATIYORUZ
        </h1>
        
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
          <strong className="text-white font-semibold">UPA Harita Mühendisliği</strong> ile parselasyon, aplikasyon ve müteahhitlik projelerinizde sıfır hata payı.
          Teknoloji ve tecrübeyi birleştirerek değer üretiyoruz.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#services" 
            className="w-full sm:w-auto px-10 py-4 bg-brand-accent text-white font-bold text-sm uppercase tracking-wider hover:bg-orange-600 transition-colors shadow-lg shadow-orange-900/20"
          >
            Hizmetlerimiz
          </a>
          
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-10 py-4 bg-transparent border border-white text-white font-bold text-sm uppercase tracking-wider hover:bg-white hover:text-brand-primary transition-colors flex items-center justify-center gap-2 group"
          >
            İletişime Geç
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 hidden md:block">
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
