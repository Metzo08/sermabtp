import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  MapPin,
  ArrowUpRight,
  X,
  Images,
  FileCheck2,
  Search,
  CheckCircle2,
  Building2,
  Calendar,
  Wrench,
} from 'lucide-react';
import { projects, chantierGallery, officialReferences } from '../data/sermaData';
import { STEEL_METAL_CATEGORIES, CONCRETE_USAGE_DOMAINS } from '../data/sermaStructuredCatalog';
import { Link } from '../context/RouterContext';
import SermaGalleryDomains from '../components/SermaGalleryDomains';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { PageHero, Reveal, SpotlightCard } from '../components/MotionEffects';

const categories = [
  'Tous',
  'Charpente métallique',
  'Bâtiment & architecture',
  'Génie civil industriel',
  "Ouvrages d'art",
  'Diagnostic & réhabilitation',
];

const referentielSections = [
  'Toutes les références',
  "Structures métalliques & ouvrages d'art",
  'Béton armé & lots techniques',
  'Supervision & suivi des travaux',
  'Pylônes télécoms & grande hauteur',
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState('projets');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedMetalFilter, setSelectedMetalFilter] = useState('all');
  const [selectedConcreteFilter, setSelectedConcreteFilter] = useState('all');

  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);

  const [selectedRefSection, setSelectedRefSection] = useState('Toutes les références');
  const [refSearch, setRefSearch] = useState('');
  const [activeChantierPhoto, setActiveChantierPhoto] = useState(null);

  const filteredProjects = projects.filter((p) => {
    const matchCategory = selectedCategory === 'Tous' || p.category === selectedCategory;
    const matchMetal = selectedMetalFilter === 'all' || p.metalCategory === selectedMetalFilter;
    const matchConcrete = selectedConcreteFilter === 'all' || p.concreteDomain === selectedConcreteFilter;
    return matchCategory && matchMetal && matchConcrete;
  });

  const filteredReferences = officialReferences.filter((ref) => {
    const matchesSection =
      selectedRefSection === 'Toutes les références' || ref.section === selectedRefSection;
    const q = refSearch.trim().toLowerCase();
    if (!q) return matchesSection;
    const hay = `${ref.beneficiary} ${ref.project} ${ref.locations} ${ref.funding} ${ref.year} ${ref.missions.join(' ')}`.toLowerCase();
    return matchesSection && hay.includes(q);
  });

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setSelectedMetalFilter('all');
    setSelectedConcreteFilter('all');
  };

  const openProjectModal = (project) => {
    setActiveModalProject(project);
    setActiveGalleryIdx(0);
  };

  useEffect(() => {
    if (!activeModalProject && !activeChantierPhoto) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
        setActiveChantierPhoto(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeModalProject, activeChantierPhoto]);

  return (
    <div className="pt-16 sm:pt-20 pb-20 bg-white">
      {/* En-tête lumineux avec mêmes effets parallaxe & faisceau laser que l'accueil */}
      <PageHero
        badge="Réalisations & référentiel certifié SERMA BTP"
        title="Nos réalisations classées par"
        highlight="solutions, matériaux & usages"
        description="Parcourez nos ouvrages d’ingénierie classés par type de structure, nuance de métal (CM) et domaine d’utilisation béton armé (Résidentiel, Commercial, Industriel)."
        backgroundImage="/img/illustrations/hero-realisations.jpg"
      />

      {/* Navigation par onglets claire */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20 mb-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 bg-white p-2 rounded-xl border border-slate-200 shadow-md">
          {[
            { id: 'projets', label: `Réalisations par catégorie (${projects.length})` },
            { id: 'domaines', label: 'Galerie SERMA · 8 domaines BIM' },
            { id: 'referentiel', label: `Référentiel PDF (${officialReferences.length} marchés)` },
            { id: 'chantiers', label: `Suivi de chantiers (${chantierGallery.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-3 rounded-lg text-xs sm:text-sm font-bold transition-all text-center cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ONGLET 1 : Réalisations structurées avec filtres Métal (CM) et Usage Béton armé (BA) */}
      {activeTab === 'projets' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Rappel synthétique Solutions -> Réalisations */}
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                  Filtrer les réalisations par famille d&apos;ouvrages, métal ou usage BA
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Chaque réalisation est rattachée à sa solution d&apos;ingénierie et à son domaine d&apos;utilisation.
                </p>
              </div>
              <Link
                to="/services"
                className="text-xs font-bold text-red-600 hover:text-red-700 whitespace-nowrap"
              >
                ← Revoir les solutions en amont
              </Link>
            </div>

            {/* Niveau 1 : Catégories principales */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:border-red-300 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Niveau 2 : Sous-filtres Charpente Métallique (selon le métal concerné) & Béton Armé (Résidentiel / Commercial / Industriel) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-3 border-t border-slate-200/80">
              <div className="space-y-1.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-red-600" />
                  Charpente métallique · Selon le métal concerné :
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedMetalFilter('all')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                      selectedMetalFilter === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-red-300'
                    }`}
                  >
                    Tous métaux
                  </button>
                  {STEEL_METAL_CATEGORIES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setSelectedMetalFilter(m.id);
                        setSelectedConcreteFilter('all');
                      }}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                        selectedMetalFilter === m.id
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'
                      }`}
                    >
                      {m.id === 'acier-lamine-chaud'
                        ? 'Acier laminé S235 / S355'
                        : m.id === 'acier-galvanise-anticorrosion'
                        ? 'Acier galvanisé ISO 1461'
                        : 'PRS, Chaudronnerie & Inox'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[11px] font-bold tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-red-600" />
                  Béton &amp; béton armé (BA) · Domaine d&apos;utilisation :
                </span>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedConcreteFilter('all')}
                    className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                      selectedConcreteFilter === 'all'
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-red-300'
                    }`}
                  >
                    Tous usages BA
                  </button>
                  {CONCRETE_USAGE_DOMAINS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setSelectedConcreteFilter(c.id);
                        setSelectedMetalFilter('all');
                      }}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                        selectedConcreteFilter === c.id
                          ? 'bg-red-600 text-white border-red-600'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-red-300'
                      }`}
                    >
                      {c.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Grille sobre et aérée des réalisations */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => openProjectModal(project)}
                className="modern-card group bg-white rounded-3xl overflow-hidden border border-slate-200/85 hover:border-red-400 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-white/95 text-red-700 text-[10px] font-extrabold border border-slate-200 shadow-xs">
                    {project.category}
                  </span>
                  {project.gallery && project.gallery.length > 1 && (
                    <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-slate-900/80 text-white text-[10px] font-semibold flex items-center gap-1">
                      <Images className="w-3 h-3 text-red-500" />
                      <span>{project.gallery.length} vues</span>
                    </span>
                  )}
                  <div className="absolute bottom-3 right-3 p-2 rounded-full bg-red-600 text-white opacity-0 group-hover:opacity-100 transition-opacity shadow">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
                  <div className="space-y-2">
                    {/* Badges d'usage BA ou nuance de métal CM */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.concreteDomain && (
                        <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[10px] font-bold">
                          BA · {project.concreteDomain}
                        </span>
                      )}
                      {project.metalLabel && (
                        <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 text-[10px] font-bold line-clamp-1">
                          {project.metalLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors leading-snug">
                      {project.title}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                    <span className="flex items-center gap-1 truncate">
                      <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                      <span className="truncate">{project.location}</span>
                    </span>
                    <span className="font-bold text-slate-800 shrink-0 ml-2">
                      {project.surface}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <BeforeAfterSlider />
        </section>
      )}

      {/* ONGLET 2 : Les 8 domaines de la Galerie SERMA */}
      {activeTab === 'domaines' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SermaGalleryDomains />
        </section>
      )}

      {/* ONGLET 3 : Référentiel officiel des 32 marchés */}
      {activeTab === 'referentiel' && (
        <section id="referentiel-pdf" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>Référentiel officiel SERMA BTP ({officialReferences.length} marchés)</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Catalogue des marchés d&apos;études, de vérification et de supervision
              </h2>
            </div>

            <div className="relative w-full lg:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={refSearch}
                onChange={(e) => setRefSearch(e.target.value)}
                placeholder="Rechercher (SHELL, AIBD, R+11, AGÉROUTE...)"
                className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-white border border-slate-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {referentielSections.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setSelectedRefSection(sec)}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedRefSection === sec
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-red-300'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredReferences.map((ref) => (
              <div
                key={ref.id}
                className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-red-400 shadow-2xs transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded bg-red-50 text-red-700 border border-red-100 text-[11px] font-bold">
                      {ref.beneficiary}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
                      <Calendar className="w-3.5 h-3.5 text-red-600" />
                      {ref.year}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {ref.project}
                  </h3>

                  <p className="text-xs text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-600 shrink-0" />
                    <span>{ref.locations}</span>
                  </p>

                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {ref.missions.map((m, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                        <CheckCircle2 className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                  <span>{ref.section}</span>
                  <span className="text-red-600 font-bold">SERMA BTP</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ONGLET 4 : Photothèque de chantiers sur fond clair et aéré */}
      {activeTab === 'chantiers' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold tracking-wider text-red-600">
              Terrain, auscultation NDT &amp; réceptions MOE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Photothèque d&apos;inspections et de suivi de chantiers
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {chantierGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setActiveChantierPhoto(item)}
                className="group rounded-xl overflow-hidden bg-white border border-slate-200 hover:border-red-500 shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-red-600 text-white text-[10px] font-bold">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 space-y-1.5">
                  <h3 className="font-bold text-slate-900 text-xs sm:text-sm group-hover:text-red-600 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Modale détail réalisation (rendue dans document.body pour centrage viewport parfait) */}
      {typeof document !== 'undefined' &&
        activeModalProject &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
            onClick={() => setActiveModalProject(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video bg-slate-950">
                <img
                  src={
                    activeModalProject.gallery && activeModalProject.gallery.length > 0
                      ? activeModalProject.gallery[activeGalleryIdx]
                      : activeModalProject.image
                  }
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-red-600 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <span className="absolute bottom-4 left-4 px-3 py-1 rounded bg-red-600 text-white text-xs font-bold">
                  {activeModalProject.category}
                </span>
              </div>

              {activeModalProject.gallery && activeModalProject.gallery.length > 1 && (
                <div className="px-6 pt-4 flex items-center gap-2.5 overflow-x-auto">
                  {activeModalProject.gallery.map((imgUrl, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveGalleryIdx(idx)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border-2 flex-shrink-0 transition-all cursor-pointer ${
                        activeGalleryIdx === idx
                          ? 'border-red-600 ring-2 ring-red-200'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={imgUrl} alt={`Vue ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-2">
                  {activeModalProject.metalLabel && (
                    <span className="inline-block px-2.5 py-1 rounded bg-red-50 text-red-700 text-xs font-bold">
                      {activeModalProject.metalLabel}
                    </span>
                  )}
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">
                    {activeModalProject.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {activeModalProject.details || activeModalProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">Localisation</span>
                    <span className="font-bold text-slate-800">{activeModalProject.location}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">Envergure</span>
                    <span className="font-bold text-slate-800">{activeModalProject.surface}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">Période</span>
                    <span className="font-bold text-slate-800">{activeModalProject.year}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold">Normes</span>
                    <span className="font-bold text-red-700">{activeModalProject.norms}</span>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setActiveModalProject(null)}
                    className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer"
                  >
                    Fermer
                  </button>
                  <Link
                    to="/devis"
                    onClick={() => setActiveModalProject(null)}
                    className="px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                  >
                    Estimer un projet similaire
                  </Link>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Lightbox chantier (rendue dans document.body pour centrage viewport parfait) */}
      {typeof document !== 'undefined' &&
        activeChantierPhoto &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
            onClick={() => setActiveChantierPhoto(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border border-slate-200 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video bg-black">
                <img
                  src={activeChantierPhoto.image}
                  alt={activeChantierPhoto.title}
                  className="w-full h-full object-contain"
                />
                <button
                  onClick={() => setActiveChantierPhoto(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-red-600 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded bg-red-50 text-red-700 text-xs font-bold">
                  {activeChantierPhoto.category}
                </span>
                <h3 className="text-lg font-black text-slate-900">{activeChantierPhoto.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{activeChantierPhoto.description}</p>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
