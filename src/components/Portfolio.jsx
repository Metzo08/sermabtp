import React, { useState } from 'react';
import { Eye, MapPin, Calendar, Layers, X, ArrowUpRight } from 'lucide-react';
import { projects } from '../data/sermaData';

const categories = ["Tous", "Bâtiment", "Charpente", "Études", "Ouvrages d'Art", "Rénovation"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects = selectedCategory === "Tous"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-900 text-xs font-semibold tracking-wider mb-3">
            <span>Portfolio & Chantiers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Nos Réalisations Marquantes
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Découvrez un aperçu de nos projets conduits avec succès au Sénégal : bâtiments industriels, complexes tertiaires, ponts et calculs de structures.
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setActiveModalProject(project)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Image thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-slate-950/40 transition-colors" />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-900/85 backdrop-blur-sm text-red-500 text-[11px] font-bold tracking-wider">
                  {project.category}
                </span>
                <div className="absolute bottom-3 right-3 p-2 rounded-full bg-white/90 text-slate-900 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </div>

              {/* Content info */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors mb-2 line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-red-500" />
                    {project.location}
                  </span>
                  <span className="font-semibold text-slate-800">
                    {project.surface}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Details */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-100 overflow-hidden">
            <div className="relative aspect-video">
              <img
                src={activeModalProject.image}
                alt={activeModalProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-bold">
                {activeModalProject.category}
              </span>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 mb-2">
                  {activeModalProject.title}
                </h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold">Localisation</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{activeModalProject.location}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold">Surface / Envergure</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{activeModalProject.surface}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold">Délai Réalisation</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{activeModalProject.duration}</span>
                </div>
                <div>
                  <span className="block text-[11px] text-slate-400 font-bold">Client</span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-800">{activeModalProject.client}</span>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold transition-colors"
                >
                  Fermer
                </button>
                <a
                  href="#contact"
                  onClick={() => setActiveModalProject(null)}
                  className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-bold transition-colors"
                >
                  Projet similaire ? Contactez-nous
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
