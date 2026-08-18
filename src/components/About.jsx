import React from 'react';
import { profileData } from '../data/portfolioData';
import { Award, Briefcase, Smile } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export default function About() {
  const highlights = [
    {
      id: 1,
      icon: <Briefcase className="w-6 h-6 text-teal-400" />,
      title: "Deneyim",
      subtitle: "4+ Yıl Sektör Tecrübesi"
    },
    {
      id: 2,
      icon: <Award className="w-6 h-6 text-violet-400" />,
      title: "Projeler",
      subtitle: "20+ Başarılı Teslimat"
    },
    {
      id: 3,
      icon: <Smile className="w-6 h-6 text-emerald-400" />,
      title: "Memnuniyet",
      subtitle: "Temiz ve Sürdürülebilir Kod"
    }
  ];

  return (
    <section 
      id="about" 
      className="py-24 relative overflow-hidden bg-slate-950/20 border-t border-slate-900/50"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full pointer-events-none">
        <div className="absolute top-1/3 right-5 w-72 h-72 bg-teal-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center md:text-left mb-16">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Hakkımda
            </h2>
            <div className="h-1.5 w-12 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full mt-3 mx-auto md:mx-0"></div>
          </div>
        </ScrollReveal>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Bio text (Left) */}
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal delay={100}>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-100 leading-snug">
                Modern Teknolojilerle Geleceğin Arayüzlerini Tasarlıyorum.
              </h3>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                {profileData.bio}
              </p>
            </ScrollReveal>
            <ScrollReveal delay={300}>
              <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
                Kullanıcıların dijital dünyada geçirdiği vakti daha keyifli hale getiren, hızlı, erişilebilir ve SEO dostu çözümler üretiyorum. Hem istemci tarafındaki (Front-End) görsel mimarilerle hem de sunucu tarafındaki (Back-End) veri yönetimleriyle uçtan uca modern sistemler inşa etmek en büyük tutkum.
              </p>
            </ScrollReveal>
          </div>

          {/* Highlights grid (Right) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {highlights.map((item, index) => (
              <ScrollReveal key={item.id} delay={150 + index * 100}>
                <div 
                  className="flex items-center space-x-4 p-5 rounded-2xl border border-slate-900 bg-slate-900/30 backdrop-blur-sm hover:border-slate-800 hover:bg-slate-900/50 hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800/80">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-sm text-slate-400 font-medium">{item.title}</h4>
                    <p className="text-base font-semibold text-slate-200 mt-0.5">{item.subtitle}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
