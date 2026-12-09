import React from 'react';
import Hero from '../components/Hero';
import SermaGalleryDomains from '../components/SermaGalleryDomains';
import { Reveal, AnimatedCounter, SpotlightCard } from '../components/MotionEffects';
import {
  ArrowRight,
  Award,
  Layers,
  Factory,
  Compass,
  Flag,
  Building2,
  Wrench,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { partners, projects } from '../data/sermaData';
import { KPI_HIGHLIGHTS } from '../data/sermaStructuredCatalog';
import { Link } from '../context/RouterContext';

const kpiIconMap = {
  Award,
  Layers,
  Factory,
  Compass,
  Flag,
};

export default function HomePage() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. Hero lumineux et aéré avec l'image HD 3D BIM */}
      <Hero />

      {/* 2. SERMA BTP en chiffres (aéré, compteurs animés, cartes spotlight) */}
      <section className="bg-[#f8fafc] border-y border-slate-100 py-24 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0 blueprint-grid-light opacity-70 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-12">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold tracking-[0.2em] text-red-600 block">
                  Indicateurs clés
                </span>
                <h2 className="text-2xl sm:text-3xl tracking-tight">
                  <span className="font-black text-slate-950">SERMA BTP en chiffres : </span>
                  <span className="font-normal text-red-600">8 domaines d&apos;études &amp; d&apos;intervention</span>
                </h2>
              </div>

              <Link
                to="/realisations"
                className="btn-shimmer inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wider shadow-[0_8px_24px_rgba(220,38,38,0.22)] transition-all self-start sm:self-auto"
              >
                Notre brochure
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-7xl mx-auto">
            {KPI_HIGHLIGHTS.map((item, idx) => {
              const IconComp = kpiIconMap[item.icon] || Award;
              return (
                <Reveal key={item.id} delay={idx * 90}>
                  <SpotlightCard className="modern-card group bg-white rounded-3xl border border-slate-200/70 shadow-[0_8px_28px_rgba(15,23,42,0.04)] px-6 py-12 flex flex-col items-center text-center justify-between h-full">
                    <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-600 transition-all duration-300">
                      <IconComp className="w-8 h-8 text-red-600 group-hover:text-white stroke-[1.9] transition-colors duration-300" />
                    </div>
                    <p className="text-sm sm:text-base text-slate-500 font-medium leading-snug mt-6">
                      {item.label}
                    </p>
                    <div className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-slate-950 to-red-700 bg-clip-text text-transparent mt-3 tabular-nums">
                      <AnimatedCounter value={item.value} />
                    </div>
                  </SpotlightCard>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-12 h-1 w-full rounded-full bg-gradient-to-r from-red-700 via-red-600 to-red-600/10" />
        </div>
      </section>

      {/* 3. Nos 8 domaines de la Galerie SERMA (respiration généreuse) */}
      <section id="galerie-serma" className="py-24 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SermaGalleryDomains showHeader={true} showFeaturedMedia={false} />
          </Reveal>
        </div>
      </section>

      {/* 4. Solutions & Réalisations associées (synthèse aérée & fluide) */}
      <section className="py-24 sm:py-28 bg-slate-50/75 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* 3 grands axes de solutions */}
          <div className="space-y-10">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="space-y-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-0.5 bg-red-600" />
                    <span className="text-xs font-bold tracking-widest text-red-600">
                      Solutions &amp; prestations
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                    Nos pôles d&apos;expertise technique
                  </h2>
                </div>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 group"
                >
                  <span>Voir le détail des services</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {[
                {
                  to: '/services#beton-arme',
                  icon: Building2,
                  title: 'Béton & béton armé (BA)',
                  desc: "Études APS / APD / EXE structurées selon 3 domaines d'utilisation : Résidentiel, Commercial (IGH / ERP) et Industriel.",
                },
                {
                  to: '/services#charpente-metallique',
                  icon: Wrench,
                  title: 'Charpente métallique (CM)',
                  desc: 'Ouvrages classés par métal : Acier laminé S235 / S355, Acier galvanisé ISO 1461, profilés PRS et chaudronnerie Inox.',
                },
                {
                  to: '/services',
                  icon: ShieldCheck,
                  title: 'Auscultation NDT & Supervision MOE',
                  desc: "Diagnostic non destructif (Ferroscan, scléromètre digital & Schmidt, station totale), pilotage OPC et contrôle HSE jusqu'au DOE.",
                },
              ].map((pole, idx) => {
                const PoleIcon = pole.icon;
                return (
                  <Reveal key={pole.title} delay={idx * 100}>
                    <Link to={pole.to} className="block h-full">
                      <SpotlightCard className="modern-card group bg-white rounded-3xl p-9 border border-slate-200/80 hover:border-red-400 transition-all space-y-5 h-full flex flex-col justify-between">
                        <div className="space-y-5">
                          <div className="w-14 h-14 rounded-2xl bg-red-50 flex items-center justify-center group-hover:bg-red-600 transition-all duration-300">
                            <PoleIcon className="w-6 h-6 text-red-600 group-hover:text-white transition-colors duration-300" />
                          </div>
                          <h3 className="text-lg font-bold text-slate-950 group-hover:text-red-600 transition-colors">
                            {pole.title}
                          </h3>
                          <p className="text-sm text-slate-500 leading-relaxed">
                            {pole.desc}
                          </p>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-red-600">
                          <span>Explorer ce pôle</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </SpotlightCard>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* 3 réalisations correspondantes */}
          <div className="space-y-10">
            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <h3 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
                  Sélection de réalisations récentes
                </h3>
                <Link
                  to="/realisations"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-red-600 hover:text-red-700 group"
                >
                  <span>Toutes nos réalisations ({projects.length})</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredProjects.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 110}>
                  <Link to="/realisations" className="block h-full">
                    <SpotlightCard className="modern-card group bg-white rounded-3xl overflow-hidden border border-slate-200/80 hover:border-red-400 transition-all flex flex-col h-full">
                      <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                        <div>
                          <span className="text-[10px] font-bold tracking-wider text-red-600">
                            {proj.category}
                          </span>
                          <h4 className="font-bold text-slate-950 text-base mt-1.5 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                            {proj.title}
                          </h4>
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                          <span className="inline-flex items-center gap-1.5 truncate">
                            <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                            <span className="truncate">{proj.location}</span>
                          </span>
                          <span className="text-slate-800 font-bold shrink-0">{proj.year}</span>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Partenaires sobres (logos uniquement + nom) & Contact épuré */}
      <section className="py-24 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal>
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold tracking-[0.2em] text-slate-400">
                  Ils nous font confiance
                </p>
                <Link to="/a-propos#partenaires" className="text-xs font-bold text-red-600 hover:underline">
                  Tous nos partenaires →
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
                {partners.slice(0, 8).map((partner, idx) => (
                  <div
                    key={idx}
                    className="partner-logo-card h-24 px-3 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white transition-all flex flex-col items-center justify-center gap-2"
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="max-h-9 max-w-[100px] w-auto object-contain"
                    />
                    <span className="text-[10px] font-semibold text-slate-600 text-center truncate w-full">
                      {partner.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Bandeau de contact aéré & moderne */}
          <Reveal direction="scale">
            <div className="relative overflow-hidden rounded-3xl bg-slate-950 text-white px-8 py-12 sm:px-14 sm:py-14 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-2xl">
              <div className="absolute inset-0 blueprint-grid-red opacity-25 pointer-events-none" />
              <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-red-600/25 blur-3xl pointer-events-none" />
              <div className="space-y-2 text-center sm:text-left relative z-10">
                <span className="text-[11px] font-bold tracking-[0.2em] text-red-400 block">
                  Accompagnement sur mesure
                </span>
                <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                  Un projet d&apos;étude BIM 3D, de structure ou de supervision ?
                </h3>
                <p className="text-xs sm:text-sm text-slate-400">
                  HLM Hann Mariste, Lot Z/22, Dakar • Tél. : +221 78 832 12 79
                </p>
              </div>
              <div className="flex items-center gap-3.5 shrink-0 relative z-10">
                <Link
                  to="/contact"
                  className="btn-shimmer px-6 py-3.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wider transition-all shadow-lg shadow-red-600/25"
                >
                  Nous contacter
                </Link>
                <Link
                  to="/devis"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-bold tracking-wider transition-all backdrop-blur-sm"
                >
                  Estimer un devis
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
