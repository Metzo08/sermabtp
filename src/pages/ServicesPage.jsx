import React, { useState } from 'react';
import {
  Calculator,
  Building2,
  Wrench,
  Hammer,
  ClipboardCheck,
  Route,
  Check,
  ArrowRight,
  Cpu,
  Activity,
  ShieldAlert,
  Compass,
  HardHat,
  Layers,
  CheckCircle2,
  ZoomIn,
  X,
  CalendarCheck,
  MapPin,
} from 'lucide-react';
import { services, technicalMeans, projects } from '../data/sermaData';
import {
  PRESTATION_TYPES,
  CONCRETE_USAGE_DOMAINS,
  STEEL_METAL_CATEGORIES,
} from '../data/sermaStructuredCatalog';
import { Link } from '../context/RouterContext';
import InteractiveBIMViewer from '../components/InteractiveBIMViewer';
import { Reveal, SpotlightCard, PageHero } from '../components/MotionEffects';

const iconMap = {
  Calculator,
  Building2,
  Bridge: Route,
  Wrench,
  Hammer,
  ClipboardCheck,
};

export default function ServicesPage() {
  const [selectedServiceId, setSelectedServiceId] = useState(services[0].id);
  const [activeConcreteTab, setActiveConcreteTab] = useState('residentiel');
  const [activeMeansTab, setActiveMeansTab] = useState('software');
  const [previewItem, setPreviewItem] = useState(null);

  const activeService = services.find((s) => s.id === selectedServiceId) || services[0];
  const IconComponent = iconMap[activeService.icon] || Building2;
  const serviceProjects = projects.filter((p) =>
    (activeService.relatedProjectIds || []).includes(p.id)
  );

  const activeConcrete =
    CONCRETE_USAGE_DOMAINS.find((c) => c.id === activeConcreteTab) || CONCRETE_USAGE_DOMAINS[0];
  const concreteProjects = projects.filter((p) =>
    activeConcrete.relatedProjectIds.includes(p.id)
  );

  return (
    <div className="pt-16 sm:pt-20 bg-white">
      {/* En-tête lumineux avec mêmes effets parallaxe & faisceau laser que l'accueil */}
      <PageHero
        badge="Services & prestations SERMA BTP"
        title="Nos solutions d’ingénierie,"
        highlight="domaines d’utilisation & moyens"
        description="De la conception (APS, APD, PRO, EXE, DAO / DCE) à la modélisation 3D / BIM, l’auscultation NDT et la supervision MOE / AMO / OPC des travaux."
        backgroundImage="/img/illustrations/serma-bim-3d-hero.jpg"
      />

      {/* 1. Les 4 Types de Prestations clairement identifiés */}
      <section className="py-20 sm:py-24 bg-slate-50/75 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="max-w-2xl space-y-2.5">
              <span className="text-xs font-bold tracking-[0.18em] text-red-600">
                1. Typologie des prestations
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                Nos 4 types de prestations d&apos;ingénierie
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRESTATION_TYPES.map((item, idx) => (
              <Reveal key={item.code} delay={idx * 80}>
                <SpotlightCard className="modern-card bg-white rounded-3xl p-6 border border-slate-200/80 shadow-[0_6px_24px_rgba(15,23,42,0.04)] flex flex-col justify-between space-y-5 h-full">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-8 h-8 rounded-xl bg-red-600 text-white text-xs font-black flex items-center justify-center shadow-sm">
                        {item.code}
                      </span>
                      <span className="text-[10px] font-bold text-red-700 bg-red-50 px-2.5 py-1 rounded-lg border border-red-100">
                        {item.acronym}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-950 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-slate-100">
                    {item.deliverables.map((d, i) => (
                      <li key={i} className="flex items-start gap-2 text-[11px] text-slate-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Pôles de Solutions -> Domaines d'utilisation -> Réalisations correspondantes */}
      <section className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold tracking-wider text-red-600">
              2. Solutions métiers &amp; réalisations associées
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Nos 6 pôles d&apos;ingénierie et leurs réalisations correspondantes
            </h2>
          </div>

          {/* Onglets des 6 pôles */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {services.map((srv) => {
              const TabIcon = iconMap[srv.icon] || Building2;
              const isSelected = srv.id === selectedServiceId;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setSelectedServiceId(srv.id)}
                  className={`p-3.5 rounded-xl text-center flex flex-col items-center justify-center transition-all border cursor-pointer ${
                    isSelected
                      ? 'bg-red-600 text-white font-bold border-red-600 shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-white hover:border-red-300 font-semibold'
                  }`}
                >
                  <TabIcon className={`w-5 h-5 mb-1.5 ${isSelected ? 'text-white' : 'text-red-600'}`} />
                  <span className="text-xs leading-tight line-clamp-2">{srv.badge}</span>
                </button>
              );
            })}
          </div>

          {/* Fiche de la solution suivie immédiatement de ses réalisations correspondantes */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10 shadow-xs space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-red-50 text-red-600 border border-red-100">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <div>
                    <span className="text-xs font-bold tracking-wider text-red-600">
                      {activeService.badge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                      {activeService.title}
                    </h3>
                  </div>
                </div>

                {/* Types de prestations du pôle */}
                <div className="flex flex-wrap gap-2">
                  {(activeService.prestationTypes || []).map((pt) => (
                    <span
                      key={pt}
                      className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 text-[11px] font-bold border border-slate-200"
                    >
                      {pt}
                    </span>
                  ))}
                </div>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {activeService.detailedText}
                </p>

                {/* Domaines et moyens d'utilisation associés */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-red-700">
                    Domaines &amp; moyens d&apos;utilisation associés :
                  </h4>
                  <ul className="space-y-1.5">
                    {(activeService.usageDomains || activeService.features).map((u, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 font-medium">
                        <Check className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link
                    to="/devis"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm transition-colors"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>Chiffrer cette prestation</span>
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-xs sm:text-sm transition-colors"
                  >
                    <CalendarCheck className="w-4 h-4 text-red-600" />
                    <span>Prendre RDV</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-xl overflow-hidden aspect-[4/3] border border-slate-200 bg-slate-100">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Réalisations correspondantes présentées directement après la solution */}
            {serviceProjects.length > 0 && (
              <div className="pt-6 border-t border-slate-200 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-xs sm:text-sm font-extrabold tracking-wider text-slate-900">
                    Réalisations correspondantes à cette solution ({serviceProjects.length})
                  </h4>
                  <Link
                    to="/realisations"
                    className="text-xs font-bold text-red-600 hover:text-red-700 inline-flex items-center gap-1"
                  >
                    <span>Voir l&apos;ensemble des réalisations</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {serviceProjects.slice(0, 3).map((proj) => (
                    <Link
                      key={proj.id}
                      to="/realisations"
                      className="group rounded-xl overflow-hidden border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-red-500 transition-all flex flex-col"
                    >
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img
                          src={proj.image}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-white/95 text-red-700 text-[10px] font-bold border border-slate-200">
                          {proj.category}
                        </span>
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h5 className="font-bold text-slate-900 text-sm group-hover:text-red-600 transition-colors line-clamp-2">
                            {proj.title}
                          </h5>
                          {proj.metalLabel && (
                            <p className="text-[11px] font-semibold text-red-700 mt-1">
                              {proj.metalLabel}
                            </p>
                          )}
                        </div>
                        <div className="pt-2.5 mt-2.5 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-red-600" />
                            {proj.location}
                          </span>
                          <span className="font-bold text-slate-700">{proj.year}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. Béton & Béton armé (BA) : Sous-catégories Résidentiel, Commercial et Industriel */}
      <section id="beton-arme" className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-bold tracking-wider text-red-600">
                3. Béton &amp; béton armé (BA) · Domaines d&apos;utilisation
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Sous-catégories : résidentiel, commercial &amp; industriel
              </h2>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-white border border-slate-200 shadow-2xs self-start">
              {CONCRETE_USAGE_DOMAINS.map((dom) => (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => setActiveConcreteTab(dom.id)}
                  className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    activeConcreteTab === dom.id
                      ? 'bg-red-600 text-white'
                      : 'text-slate-700 hover:text-red-600'
                  }`}
                >
                  {dom.title}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-3">
                <span className="inline-block px-2.5 py-1 rounded bg-red-50 text-red-700 text-xs font-bold border border-red-100">
                  {activeConcrete.badge}
                </span>
                <h3 className="text-xl font-black text-slate-900">{activeConcrete.subtitle}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {activeConcrete.description}
                </p>
                <p className="text-xs font-bold text-slate-700">
                  Référentiel normatif : <span className="text-red-600">{activeConcrete.norms}</span>
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-red-700">
                    Moyens d&apos;utilisation
                  </h4>
                  <ul className="space-y-1.5">
                    {activeConcrete.meansOfUse.map((m, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <h4 className="text-xs font-bold tracking-wider text-slate-900">
                    Produits &amp; matériaux associés
                  </h4>
                  <ul className="space-y-1.5">
                    {activeConcrete.productsAssociated.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Réalisations BA correspondantes */}
            <div className="pt-5 border-t border-slate-100 space-y-3">
              <h4 className="text-xs font-extrabold tracking-wider text-slate-800">
                Réalisations Béton Armé · Domaine {activeConcrete.title}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {concreteProjects.slice(0, 3).map((cp) => (
                  <Link
                    key={cp.id}
                    to="/realisations"
                    className="p-3.5 rounded-xl border border-slate-200 hover:border-red-500 bg-slate-50/50 hover:bg-white transition-all flex items-center gap-3"
                  >
                    <img
                      src={cp.image}
                      alt={cp.title}
                      className="w-16 h-14 rounded-lg object-cover shrink-0 border border-slate-200"
                    />
                    <div className="min-w-0">
                      <h5 className="text-xs font-bold text-slate-900 line-clamp-2">{cp.title}</h5>
                      <span className="text-[11px] text-red-600 font-semibold block mt-0.5">
                        {cp.location}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Charpente métallique (CM) : Catégorisation selon le métal concerné */}
      <section id="charpente-metallique" className="py-14 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="text-xs font-bold tracking-wider text-red-600">
              4. Constructions métalliques (CM) · Classification matière
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Charpente métallique &amp; chaudronnerie selon le métal concerné
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {STEEL_METAL_CATEGORIES.map((metal) => {
              const linked = projects.filter((p) => metal.relatedProjectIds.includes(p.id));
              return (
                <div
                  key={metal.id}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <span className="inline-block px-2.5 py-1 rounded bg-red-600 text-white text-[11px] font-bold">
                      {metal.metalBadge}
                    </span>
                    <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug">
                      {metal.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{metal.description}</p>

                    <div className="space-y-1.5 pt-2 border-t border-slate-200/80">
                      <span className="text-[11px] font-bold tracking-wider text-slate-800 block">
                        Moyens &amp; procédés :
                      </span>
                      {metal.meansOfUse.map((m, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                          <span>{m}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Réalisations associées à ce métal */}
                  <div className="pt-3 border-t border-slate-200 space-y-2">
                    <span className="text-[11px] font-extrabold tracking-wider text-red-700 block">
                      Réalisations avec ce métal :
                    </span>
                    {linked.slice(0, 2).map((pr) => (
                      <Link
                        key={pr.id}
                        to="/realisations"
                        className="block p-2.5 rounded-lg bg-white border border-slate-200 hover:border-red-500 text-xs font-semibold text-slate-800 hover:text-red-600 transition-colors truncate"
                      >
                        → {pr.title}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Moyens matériels, logiciels & EPI officiels (données MOYEN MATERIELS ET TECHNOLOGIQUES) */}
      <section className="py-20 sm:py-24 bg-slate-50/60 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2.5 max-w-2xl">
                <span className="text-xs font-bold tracking-[0.18em] text-red-600">
                  5. Moyens matériels &amp; technologiques
                </span>
                <h2 className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight">
                  Parc technique officiel SERMA BTP ({technicalMeans.software.length + technicalMeans.equipment.length + technicalMeans.safety.length} équipements &amp; licences)
                </h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {[
                  { id: 'software', label: `Nos logiciels (${technicalMeans.software.length})`, icon: Cpu },
                  { id: 'equipment', label: `Moyens d'auscultation (${technicalMeans.equipment.length})`, icon: Activity },
                  { id: 'safety', label: `Équipements EPI (${technicalMeans.safety.length})`, icon: ShieldAlert },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveMeansTab(tab.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-all cursor-pointer ${
                        activeMeansTab === tab.id
                          ? 'bg-red-600 text-white border-red-600 shadow-md shadow-red-600/20'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-red-300 hover:text-red-600'
                      }`}
                    >
                      <TabIcon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {activeMeansTab === 'software' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {technicalMeans.software.map((sw, idx) => (
                <SpotlightCard
                  key={idx}
                  className="modern-card group rounded-2xl bg-white border border-slate-200/80 hover:border-red-400 overflow-hidden flex flex-col justify-between shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
                >
                  <div>
                    <div
                      onClick={() => setPreviewItem(sw)}
                      className="relative aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-100 cursor-pointer"
                    >
                      <img
                        src={sw.image}
                        alt={sw.name}
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg bg-red-600 text-white font-bold text-[10px] shadow">
                        {sw.code}
                      </span>
                      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-xl bg-white/95 text-slate-900 flex items-center justify-center shadow opacity-85 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-bold tracking-wider text-red-600">
                        {sw.category}
                      </span>
                      <h4 className="font-bold text-slate-950 text-sm leading-snug">{sw.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{sw.description}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 text-[11px] text-slate-700 font-semibold flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{sw.norm}</span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}

          {activeMeansTab === 'equipment' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {technicalMeans.equipment.map((eq, idx) => (
                <SpotlightCard
                  key={idx}
                  className="modern-card group rounded-2xl bg-white border border-slate-200/80 hover:border-red-400 overflow-hidden flex flex-col justify-between shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
                >
                  <div>
                    <div
                      onClick={() => setPreviewItem({ ...eq, norm: eq.spec })}
                      className="relative aspect-[16/10] bg-white p-3 overflow-hidden border-b border-slate-100 cursor-pointer flex items-center justify-center"
                    >
                      <img
                        src={eq.image}
                        alt={eq.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg bg-slate-900 text-white font-bold text-[10px] shadow">
                        {eq.code}
                      </span>
                      <span className="absolute bottom-3 right-3 w-8 h-8 rounded-xl bg-white/95 text-slate-900 flex items-center justify-center shadow opacity-85 group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-bold tracking-wider text-red-600">
                        {eq.category}
                      </span>
                      <h4 className="font-bold text-slate-950 text-sm leading-snug">{eq.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{eq.description}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 text-[11px] text-slate-700 font-semibold flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{eq.spec}</span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}

          {activeMeansTab === 'safety' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {technicalMeans.safety.map((sf, idx) => (
                <SpotlightCard
                  key={idx}
                  className="modern-card group rounded-2xl bg-white border border-slate-200/80 hover:border-red-400 overflow-hidden flex flex-col justify-between shadow-[0_6px_22px_rgba(15,23,42,0.04)]"
                >
                  <div>
                    <div
                      onClick={() => setPreviewItem({ ...sf, category: 'Équipement de protection individuelle (EPI)' })}
                      className="relative aspect-[16/10] bg-white p-3 overflow-hidden border-b border-slate-100 cursor-pointer flex items-center justify-center"
                    >
                      <img
                        src={sf.image}
                        alt={sf.name}
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-lg bg-red-600 text-white font-bold text-[10px] shadow">
                        {sf.code}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <span className="text-[10px] font-bold tracking-wider text-red-600">
                        Sécurité &amp; prévention HSE
                      </span>
                      <h4 className="font-bold text-slate-950 text-sm leading-snug">{sf.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{sf.description}</p>
                    </div>
                  </div>
                  <div className="px-5 py-3 bg-slate-50/80 border-t border-slate-100 text-[11px] text-slate-700 font-semibold flex items-center gap-1.5">
                    <HardHat className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{sf.norm}</span>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {previewItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setPreviewItem(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-slate-100 border-b border-slate-200">
              <img
                src={previewItem.image}
                alt={previewItem.name}
                className="w-full h-full object-contain bg-white"
              />
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/85 text-white hover:bg-red-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute top-3 left-3 px-3 py-1 rounded bg-red-600 text-white text-xs font-bold">
                {previewItem.code}
              </span>
            </div>
            <div className="p-6 space-y-2.5">
              <span className="text-xs font-bold tracking-wider text-red-600">
                {previewItem.category}
              </span>
              <h3 className="text-xl font-black text-slate-900">{previewItem.name}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{previewItem.description}</p>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span>Norme / Spécification : {previewItem.norm || previewItem.spec}</span>
                <span className="text-red-600 font-bold">SERMA BTP</span>
              </div>
            </div>
          </div>
        </div>
      )}

      <InteractiveBIMViewer />
    </div>
  );
}
