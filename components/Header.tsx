import React, { useState, useEffect } from 'react';
import { Menu, X, Compass, Phone } from 'lucide-react';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Anasayfa', href: '#home' },
    { name: 'Kurumsal', href: '#about' },
    { name: 'Hizmetlerimiz', href: '#services' },
    { name: 'Referanslar', href: '#references' },
    { name: 'SSS', href: '#faq' },
    { name: 'İletişim', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed w-full top-0 z-50 transition-all duration-300 border-b ${
        scrolled 
          ? 'bg-white border-gray-200 py-3 shadow-sm' 
          : 'bg-brand-primary border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className={`p-1.5 ${scrolled ? 'bg-brand-primary text-white' : 'bg-white text-brand-primary'}`}>
              <Compass size={28} strokeWidth={2} />
            </div>
            <div className="flex flex-col">
              <span className={`text-xl font-black tracking-tighter leading-none ${scrolled ? 'text-brand-primary' : 'text-white'}`}>
                UPA
              </span>
              <span className={`text-xs font-bold tracking-widest uppercase ${scrolled ? 'text-brand-accent' : 'text-brand-accent'}`}>
                HARİTA MÜHENDİSLİĞİ
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-brand-accent ${
                   scrolled ? 'text-slate-600' : 'text-slate-300'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex items-center">
             <a 
              href="#contact"
              className={`px-6 py-2.5 font-bold uppercase text-xs tracking-widest transition-all border-2 flex items-center gap-2 ${
                scrolled 
                  ? 'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white' 
                  : 'border-white text-white hover:bg-white hover:text-brand-primary'
              }`}
            >
              <Phone size={14} />
              Teklif Al
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${scrolled ? 'text-brand-primary' : 'text-white'} focus:outline-none`}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-brand-primary absolute w-full border-t border-brand-secondary">
          <div className="flex flex-col p-4 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-sm font-bold uppercase text-white hover:bg-brand-secondary/50"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block mt-4 text-center w-full px-4 py-3 bg-brand-accent text-white font-bold uppercase"
            >
              Teklif Al
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
