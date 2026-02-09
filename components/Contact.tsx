import React, { useState } from 'react';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    kvkk: false
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckbox = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, kvkk: e.target.checked }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Mesajınız UPA Harita Mühendisliği ekibine iletilmiştir.');
    setFormData({ name: '', phone: '', email: '', message: '', kvkk: false });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-gray-200 shadow-2xl">
          
          {/* Left Column: Dark Info Area */}
          <div className="bg-brand-primary text-white p-12 lg:p-16 flex flex-col justify-between">
            <div>
                <h2 className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-3">İletişim</h2>
                <h3 className="text-3xl lg:text-4xl font-black mb-8">BİZE ULAŞIN</h3>
                <p className="text-gray-300 mb-12 leading-relaxed">
                Her türlü harita ve mühendislik talebiniz için profesyonel ekibimiz hizmetinizdedir.
                </p>

                <div className="space-y-8">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-brand-accent mt-1" size={24} />
                        <div>
                            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Adres</h4>
                            <p className="text-gray-400">Çankaya Mah. UPA Plaza No:42<br />Ankara, Türkiye</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Phone className="text-brand-accent mt-1" size={24} />
                        <div>
                            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">Telefon</h4>
                            <p className="text-gray-400">+90 (312) 555 99 99</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Mail className="text-brand-accent mt-1" size={24} />
                        <div>
                            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-1">E-Posta</h4>
                            <p className="text-gray-400">iletisim@upaharita.com</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="mt-12 pt-12 border-t border-brand-secondary/30">
                <p className="text-xs text-gray-500 uppercase tracking-widest">UPA Harita Mühendisliği © 2025</p>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-white p-12 lg:p-16">
            <h4 className="text-2xl font-bold text-brand-primary mb-8">Formu Doldurun</h4>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Ad Soyad</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-all font-medium text-brand-primary"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Telefon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-all font-medium text-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">E-posta</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-all font-medium text-brand-primary"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Mesajınız</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 focus:border-brand-accent focus:ring-0 outline-none transition-all font-medium text-brand-primary"
                ></textarea>
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="kvkk"
                  checked={formData.kvkk}
                  onChange={handleCheckbox}
                  required
                  className="mt-1 w-4 h-4 text-brand-accent border-gray-300 rounded-none focus:ring-brand-accent"
                />
                <label htmlFor="kvkk" className="text-sm text-slate-500">
                  Kişisel verilerimin işlenmesini kabul ediyorum.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-brand-primary text-white font-bold uppercase tracking-widest hover:bg-brand-secondary transition-colors flex items-center justify-center gap-2"
              >
                Gönder
                <ArrowRight size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
