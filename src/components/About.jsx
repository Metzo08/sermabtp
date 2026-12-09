import React from 'react';
import { ShieldCheck, CheckCircle2, GraduationCap, Compass, Target, Building2, Layers } from 'lucide-react';
import { companyInfo } from '../data/sermaData';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visuals & Experience card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img
                src="/img/about/1.jpg"
                alt="Présentation SERMA BTP"
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700 text-white">
                <div className="flex items-center gap-3 mb-1">
                  <GraduationCap className="w-5 h-5 text-red-500" />
                  <span className="font-bold text-sm text-red-500">Fondation Académique & Rigueur</span>
                </div>
                <p className="text-xs text-slate-300">
                  Créée par des enseignants-chercheurs et ingénieurs formés aux plus grandes écoles polytechniques.
                </p>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-6 -right-6 hidden sm:flex items-center gap-3 bg-red-600 text-white px-5 py-3.5 rounded-xl shadow-xl font-bold text-sm border-2 border-white">
              <ShieldCheck className="w-6 h-6" />
              <div>
                <p className="text-xs tracking-wider text-slate-900 font-extrabold">Qualité Certifiée</p>
                <p className="text-base font-black">Eurocodes & BAEL</p>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Pillars */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-semibold tracking-wider mb-4">
              <Building2 className="w-3.5 h-3.5" />
              <span>Qui sommes-nous</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
              L'alliance de la recherche scientifique et de l'ingénierie de terrain
            </h2>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
              <strong className="text-slate-900">{companyInfo.fullName} (SERMA-BTP)</strong> a été créée le <strong>{companyInfo.foundingDate}</strong>. 
              Notre ambition : matérialiser les exigences les plus complexes de nos clients à travers des calculs infaillibles, un respect rigoureux des normes et une exécution irréprochable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-red-400/60 transition-colors">
                <div className="flex items-center gap-2.5 text-slate-900 font-bold mb-2">
                  <Target className="w-5 h-5 text-red-500" />
                  <h3>Notre Mission</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Accompagner nos clients dès la phase d'esquisse et de calculs techniques jusqu'à la livraison complète dans les délais impartis.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-red-400/60 transition-colors">
                <div className="flex items-center gap-2.5 text-slate-900 font-bold mb-2">
                  <Compass className="w-5 h-5 text-red-500" />
                  <h3>Partenariat & Formation</h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Partenariat continu avec les écoles polytechniques pour intégrer et former les meilleurs talents d'ingénierie BTP de demain.
                </p>
              </div>
            </div>

            {/* Commitments list */}
            <div className="space-y-3">
              {[
                "Conception conforme aux normes internationales de calcul (Eurocodes, BAEL, CM66)",
                "Contrôle strict des matériaux en laboratoire agréé (béton, armatures, aciers)",
                "Sécurité et santé au travail (HSE) au cœur de chaque chantier",
                "Optimisation économique des coûts sans compromis sur la solidité"
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
