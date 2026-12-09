import React, { useState } from 'react';
import { Calculator, Building2, Wrench, Hammer, ClipboardCheck, Route, ArrowRight, Check } from 'lucide-react';
import { services } from '../data/sermaData';

const iconMap = {
  Calculator: Calculator,
  Building2: Building2,
  Bridge: Route,
  Wrench: Wrench,
  Hammer: Hammer,
  ClipboardCheck: ClipboardCheck,
};

export default function Services() {
  const [activeTab, setActiveTab] = useState(services[0].id);
  const activeService = services.find((s) => s.id === activeTab) || services[0];
  const IconComponent = iconMap[activeService.icon] || Building2;

  return (
    <section id="services" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-100 text-red-900 text-xs font-bold tracking-wider mb-3">
            <span>Pôles d'Expertise</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 text-slate-900">
            Nos Services en Ingénierie & travaux
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            De l'étude de faisabilité à la livraison clé en main, nous déployons une maîtrise technique complète à chaque étape de votre projet.
          </p>
        </div>

        {/* Tab Buttons for Services */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-10">
          {services.map((srv) => {
            const TabIcon = iconMap[srv.icon] || Building2;
            const isSelected = srv.id === activeTab;
            return (
              <button
                key={srv.id}
                onClick={() => setActiveTab(srv.id)}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-xl text-center transition-all duration-200 border ${
                  isSelected
                    ? 'bg-red-600 text-white font-black border-red-500 shadow-md scale-102 ring-2 ring-red-400/50'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100 hover:text-slate-950 font-bold'
                }`}
              >
                <TabIcon className={`w-6 h-6 mb-2 ${isSelected ? 'text-slate-950' : 'text-red-600'}`} />
                <span className="text-xs font-bold line-clamp-2 leading-tight">
                  {srv.title.split('&')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detailed Service Showcase Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-red-100 text-red-700 border border-red-200">
                  <IconComponent className="w-8 h-8" />
                </div>
                <div>
                  <span className="text-xs font-black tracking-widest text-red-600">
                    {activeService.badge}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {activeService.title}
                  </h3>
                </div>
              </div>

              <p className="text-slate-600 text-base leading-relaxed">
                {activeService.desc}
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs tracking-wider font-extrabold text-slate-500">
                  Prestations incluses dans ce pôle :
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeService.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <div className="p-1 rounded-full bg-red-100 text-red-700 flex-shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs sm:text-sm text-slate-700 font-medium">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-extrabold text-sm shadow-md transition-all active:scale-95"
                >
                  <span>Demander une étude technique</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-lg border border-slate-200">
                <img
                  src={activeService.image}
                  alt={activeService.title}
                  className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/95 backdrop-blur-sm border border-slate-200 text-xs text-slate-800 font-bold shadow-sm">
                  <span className="text-red-600">Garantie décennale & Normes internationales</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
