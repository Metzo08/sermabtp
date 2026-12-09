import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';
import { companyInfo } from '../data/sermaData';

export default function Contact({ prefilledData }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Demande de devis / étude technique',
    projectType: 'Bâtiment Résidentiel / Commercial',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledData) {
      setFormData((prev) => ({
        ...prev,
        projectType: prefilledData.projectType || prev.projectType,
        message: `Simulation effectuée via l'estimateur en ligne :
- Type de projet : ${prefilledData.projectType} · Surface approximative : ${prefilledData.surface} · Gamme de finition : ${prefilledData.finishing} · Estimation budgétaire indicative : ${prefilledData.estimatedTotal}

Merci de me recontacter avec une proposition technique détaillée.`,
      }));
    }
  }, [prefilledData]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
    }, 6000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-100 text-red-900 text-xs font-semibold tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-red-700" />
            <span>Échangeons sur votre projet</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
            Contactez les Ingénieurs SERMA BTP
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Une question technique, un appel d'offres ou un projet de construction au Sénégal ? Nos experts vous répondent sous 24h ouvrées.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Direct Info & Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-slate-900">
                Nos Coordonnées Officielles
              </h3>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 flex-shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-400">Siège Social</h4>
                    <p className="text-sm font-semibold text-slate-800">
                      {companyInfo.contact.address}<br />
                      {companyInfo.contact.city} · {companyInfo.contact.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 flex-shrink-0 mt-0.5">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-400">Téléphones</h4>
                    {companyInfo.contact.phones.map((tel, idx) => (
                      <p key={idx} className="text-sm font-semibold text-slate-800">
                        <a href={`tel:${tel}`} className="hover:text-red-600 transition-colors">
                          {tel}
                        </a>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 flex-shrink-0 mt-0.5">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-400">Adresse Email</h4>
                    <p className="text-sm font-semibold text-slate-800">
                      <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-red-600 transition-colors">
                        {companyInfo.contact.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-600 flex-shrink-0 mt-0.5">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider text-slate-400">Horaires d'Ouverture</h4>
                    <p className="text-sm font-semibold text-slate-800">
                      {companyInfo.contact.hours}
                    </p>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Callout */}
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs">
                <span className="font-bold block mb-1">Assistance Chantiers Rapide</span>
                Ligne directe joignable pour les urgences techniques et appels d'offres en cours.
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-md">
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                Demande d'Étude ou de Devis Gratuit
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Remplissez les informations ci-dessous. Vos données restent strictement confidentielles.
              </p>

              {isSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <p className="text-xs sm:text-sm font-semibold">
                    Merci ! Votre demande a été transmise à la direction technique de SERMA BTP. Nous vous contacterons sous 24h.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-600 mb-1">
                      Nom complet / Entreprise *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex: M. Amadou Diallo / SARL BTP"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-600 mb-1">
                      Email Professionnel *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="votre.email@domaine.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-600 mb-1">
                      Téléphone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+221 XX XXX XX XX"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold tracking-wider text-slate-600 mb-1">
                      Type de Projet
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
                    >
                      <option>Bâtiment Résidentiel / Commercial</option>
                      <option>Hangar Industriel / Charpente Métallique</option>
                      <option>Étude d'Ingénierie & Calculs BA/CM</option>
                      <option>Ouvrage d'Art / Pont / Dalot</option>
                      <option>Voiries & Réseaux Divers (VRD)</option>
                      <option>Rénovation & Renforcement</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-slate-600 mb-1">
                    Détail du projet ou message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Précisez la surface, la localisation géographique du terrain, les délais souhaités..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold text-sm shadow-md transition-all active:scale-98 flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Envoyer ma Demande de Devis</span>
                </button>
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
