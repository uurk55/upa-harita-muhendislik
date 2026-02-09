import React from 'react';
import { Target, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white relative">
        {/* Decorative line */}
        <div className="absolute top-0 left-0 w-2 h-full bg-brand-primary hidden lg:block"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Text Content */}
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <h2 className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-3">Kurumsal</h2>
            <h3 className="text-4xl md:text-5xl font-black text-brand-primary mb-8 leading-tight">
              UPA HARİTA MÜHENDİSLİĞİ <br/>
              <span className="text-brand-secondary/80">ÇÖZÜM ORTAĞINIZ</span>
            </h3>
            
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              Sektördeki 20 yılı aşkın tecrübesiyle <strong>UPA Harita Mühendisliği</strong>; harita mühendisliği ve inşaat taahhüt alanlarında güvenilirliğin simgesi olmuştur. Modern ekipmanlarımız, yasal mevzuata hakimiyetimiz ve müşteri odaklı yaklaşımımızla projelerinizi en doğru şekilde yönetiyoruz.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-gray-100 pt-8">
                <div className="flex flex-col gap-2">
                    <Target className="text-brand-accent w-8 h-8" />
                    <h4 className="font-bold text-brand-primary">Hassas Ölçüm</h4>
                    <p className="text-sm text-slate-500">Maksimum doğruluk payı ile çalışma.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Award className="text-brand-accent w-8 h-8" />
                    <h4 className="font-bold text-brand-primary">Garantili İş</h4>
                    <p className="text-sm text-slate-500">Resmi kurum süreçlerinde tam destek.</p>
                </div>
                <div className="flex flex-col gap-2">
                    <Users className="text-brand-accent w-8 h-8" />
                    <h4 className="font-bold text-brand-primary">Uzman Ekip</h4>
                    <p className="text-sm text-slate-500">Alanında uzman mühendis kadrosu.</p>
                </div>
            </div>
          </div>

          {/* Image Content - More geometric */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2 relative">
            <div className="relative z-10">
                <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="İnşaat ve Harita Projesi" 
                className="w-full h-[500px] object-cover filter contrast-125"
                />
                {/* Overlay Text Box */}
                <div className="absolute -bottom-10 -left-10 bg-brand-primary p-8 hidden md:block max-w-xs shadow-2xl">
                    <p className="text-4xl font-black text-white mb-1">500+</p>
                    <p className="text-brand-accent font-bold uppercase tracking-wider text-sm">Tamamlanan Proje</p>
                </div>
            </div>
            {/* Background Accent */}
            <div className="absolute -top-6 -right-6 w-full h-full border-4 border-brand-accent z-0"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
