import React from 'react';
import { Facebook, Instagram, Linkedin, Compass } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t-4 border-brand-accent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-6 text-white">
               <Compass size={32} strokeWidth={1.5} />
               <div className="flex flex-col">
                 <span className="text-xl font-black leading-none tracking-tight">UPA</span>
                 <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Harita Mühendisliği</span>
               </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Mühendislik etiği ve modern teknolojiyi birleştirerek, sürdürülebilir ve güvenilir harita çözümleri sunuyoruz.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-slate-800 text-white hover:bg-brand-accent transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 text-white hover:bg-brand-accent transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-slate-800 text-white hover:bg-brand-accent transition-colors">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm border-b border-slate-800 pb-2 inline-block">Hızlı Erişim</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="hover:text-brand-accent transition-colors">Anasayfa</a></li>
              <li><a href="#about" className="hover:text-brand-accent transition-colors">Kurumsal</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Hizmetler</a></li>
              <li><a href="#references" className="hover:text-brand-accent transition-colors">Referanslar</a></li>
              <li><a href="#contact" className="hover:text-brand-accent transition-colors">İletişim</a></li>
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm border-b border-slate-800 pb-2 inline-block">Hizmetlerimiz</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Sınır Tespiti</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">İmar Uygulamaları</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">TUS Hizmetleri</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">Halihazır Harita</a></li>
              <li><a href="#services" className="hover:text-brand-accent transition-colors">3B Modelleme</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6 text-sm border-b border-slate-800 pb-2 inline-block">Bize Ulaşın</h4>
            <ul className="space-y-3 text-sm">
              <li>Çankaya Mah. UPA Plaza No:42<br/>Ankara, Türkiye</li>
              <li className="pt-2"><a href="tel:+903120000000" className="text-brand-accent hover:text-white transition-colors font-bold">+90 (312) 555 99 99</a></li>
              <li><a href="mailto:iletisim@upaharita.com" className="hover:text-white transition-colors">iletisim@upaharita.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} UPA Harita Mühendisliği</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Kullanım Şartları</a>
            <a href="#" className="hover:text-white transition-colors">Gizlilik</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
