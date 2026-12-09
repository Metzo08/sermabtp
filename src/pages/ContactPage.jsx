import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  Calendar,
  Building2,
  HardHat,
  Video,
  MessageSquare,
  CalendarCheck,
} from 'lucide-react';
import { companyInfo, faqs as officialFaqs } from '../data/sermaData';
import { PageHero, Reveal, SpotlightCard } from '../components/MotionEffects';

const timeSlots = [
  '08h30 – 09h30',
  '10h00 – 11h00',
  '11h30 – 12h30',
  '14h30 – 15h30',
  '16h00 – 17h00',
  '17h00 – 18h00',
];

const appointmentModes = [
  {
    id: 'bureau',
    label: 'Au bureau d’études',
    sub: 'HLM Hann Mariste, Lot Z/22, Dakar',
    icon: Building2,
  },
  {
    id: 'chantier',
    label: 'Visite sur chantier',
    sub: 'Déplacement d’ingénieurs sur site',
    icon: HardHat,
  },
  {
    id: 'visio',
    label: 'Visioconférence',
    sub: 'Revue de plans & maquette BIM 3D',
    icon: Video,
  },
];

function getNextBusinessDays(count = 5) {
  const days = [];
  const cursor = new Date();
  while (days.length < count) {
    cursor.setDate(cursor.getDate() + 1);
    if (cursor.getDay() !== 0) {
      const iso = cursor.toISOString().split('T')[0];
      const formatted = cursor.toLocaleDateString('fr-FR', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
      });
      days.push({
        iso,
        label: formatted.charAt(0).toUpperCase() + formatted.slice(1).toLowerCase(),
      });
    }
  }
  return days;
}

export default function ContactPage() {
  const upcomingDays = getNextBusinessDays(5);
  const [activeTab, setActiveTab] = useState('rdv');

  const [rdvData, setRdvData] = useState({
    mode: 'bureau',
    date: upcomingDays[0]?.iso || '2026-11-27',
    timeSlot: '10h00 – 11h00',
    department: 'Direction technique (DT) · Études BA & CM',
    name: '',
    phone: '',
    email: '',
    location: 'Dakar, Sénégal',
    notes: '',
  });
  const [rdvConfirmed, setRdvConfirmed] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Études Béton armé (BA) & modélisation BIM 3D',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleRdvSubmit = async (e) => {
    e.preventDefault();
    const refCode = `RDV-SERMA-${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = { ...rdvData, reference: refCode, source: 'Module RDV SERMA BTP' };

    try {
      await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } catch {
      // Fallback hors-ligne
    }
    setRdvConfirmed(payload);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, source: 'Formulaire de contact SERMA BTP' }),
      });
    } catch {
      // Fallback hors-ligne
    }
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: 'Études Béton armé (BA) & modélisation BIM 3D',
        message: '',
      });
    }, 6000);
  };

  return (
    <div className="pt-16 sm:pt-20 pb-24 space-y-20 bg-white">
      {/* En-tête lumineux avec mêmes effets parallaxe & faisceau laser que l'accueil */}
      <PageHero
        badge="Audience technique & Études BTP"
        title="Contact &"
        highlight="prise de RDV"
        description="Nos ingénieurs vous reçoivent au siège de HLM Hann Mariste (Lot Z/22), interviennent sur site ou organisent une revue de maquette BIM 3D à distance."
        backgroundImage="/img/illustrations/hero-contact.jpg"
      />

      {/* Coordonnées & formulaires */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Colonne gauche */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 space-y-5">
              <div>
                <span className="text-xs font-bold tracking-wider text-red-600">
                  RC : {companyInfo.rc}
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-0.5">
                  Coordonnées officielles SERMA BTP
                </h2>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-400">Siège social</h3>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">
                      {companyInfo.contact.address}<br />
                      {companyInfo.contact.city}, {companyInfo.contact.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-400">Lignes directes &amp; WhatsApp</h3>
                    <div className="text-sm font-semibold text-slate-800 mt-0.5 space-y-1">
                      {companyInfo.contact.phones.map((p, i) => (
                        <p key={i}>
                          <a href={`tel:${p}`} className="hover:text-red-600 transition-colors">
                            {p}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-400">Courriels</h3>
                    <div className="text-sm font-semibold text-slate-800 mt-0.5 space-y-1">
                      {companyInfo.contact.emails.map((m, i) => (
                        <p key={i}>
                          <a href={`mailto:${m}`} className="hover:text-red-600 transition-colors">
                            {m}
                          </a>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-red-50 text-red-600 border border-red-100 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-400">Horaires</h3>
                    <p className="text-sm font-semibold text-slate-800 mt-0.5">
                      {companyInfo.contact.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Carte Google Maps */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-[16/10] bg-slate-100 relative">
              <iframe
                title="Siège SERMA BTP HLM Hann Mariste Dakar"
                src="https://maps.google.com/maps?q=Hann%20Maristes,%20Dakar,%20Senegal&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Colonne droite */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-2 gap-2 p-1.5 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setActiveTab('rdv')}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === 'rdv' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
                }`}
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Planifier un RDV</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  activeTab === 'message' ? 'bg-red-600 text-white shadow-xs' : 'text-slate-700 hover:bg-white'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Envoyer un message</span>
              </button>
            </div>

            {activeTab === 'rdv' ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
                  Prendre un rendez-vous technique
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  Sélectionnez le format d&apos;entretien, la date et le créneau souhaité.
                </p>

                {rdvConfirmed ? (
                  <div className="p-6 rounded-2xl bg-slate-50 border border-red-200 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-bold text-red-600 block">
                          Référence : {rdvConfirmed.reference}
                        </span>
                        <h3 className="text-lg font-black text-slate-900">
                          Demande de RDV enregistrée
                        </h3>
                        <p className="text-xs text-slate-600 mt-1">
                          Créneau réservé : <strong>{rdvConfirmed.date}</strong> ({rdvConfirmed.timeSlot}) · {rdvConfirmed.department}.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={`https://wa.me/221788321279?text=${encodeURIComponent(
                          `Bonjour SERMA BTP, je confirme ma demande de RDV (${rdvConfirmed.reference}) le ${rdvConfirmed.date} à ${rdvConfirmed.timeSlot} pour ${rdvConfirmed.name}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs"
                      >
                        Confirmer sur WhatsApp
                      </a>
                      <button
                        type="button"
                        onClick={() => setRdvConfirmed(null)}
                        className="px-4 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-700 text-xs font-bold cursor-pointer"
                      >
                        Nouveau RDV
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleRdvSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {appointmentModes.map((mode) => {
                        const ModeIcon = mode.icon;
                        const isSelected = rdvData.mode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setRdvData({ ...rdvData, mode: mode.id })}
                            className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-red-50/70 border-red-600 ring-1 ring-red-600'
                                : 'bg-slate-50 border-slate-200 hover:bg-white'
                            }`}
                          >
                            <ModeIcon className="w-5 h-5 text-red-600 mb-2" />
                            <span className="text-xs font-bold text-slate-900 block">{mode.label}</span>
                            <span className="text-[11px] text-slate-500 block mt-0.5">{mode.sub}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Date souhaitée *</label>
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {upcomingDays.map((d) => (
                            <button
                              key={d.iso}
                              type="button"
                              onClick={() => setRdvData({ ...rdvData, date: d.iso })}
                              className={`px-2.5 py-1 rounded text-[11px] font-bold border cursor-pointer ${
                                rdvData.date === d.iso
                                  ? 'bg-red-600 text-white border-red-600'
                                  : 'bg-slate-50 text-slate-700 border-slate-200'
                              }`}
                            >
                              {d.label}
                            </button>
                          ))}
                        </div>
                        <input
                          type="date"
                          required
                          value={rdvData.date}
                          onChange={(e) => setRdvData({ ...rdvData, date: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Créneau horaire *</label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setRdvData({ ...rdvData, timeSlot: slot })}
                              className={`py-2 px-2 rounded-lg text-xs font-bold border cursor-pointer ${
                                rdvData.timeSlot === slot
                                  ? 'bg-slate-900 text-white border-slate-900'
                                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-red-300'
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Pôle technique concerné *</label>
                      <select
                        value={rdvData.department}
                        onChange={(e) => setRdvData({ ...rdvData, department: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 bg-white"
                      >
                        <option>Direction technique (DT) · Études BA &amp; CM</option>
                        <option>Pôle Béton armé (BA) · Résidentiel, commercial IGH/ERP, industriel</option>
                        <option>Pôle Charpente métallique (CM), Pylônes &amp; stations-service</option>
                        <option>Pôle diagnostic NDT (Ferroscan, Pundit Lab, Scléromètre)</option>
                        <option>Pôle ouvrages d&apos;art, Hydraulique &amp; VRD</option>
                        <option>Supervision MOE / AMO / OPC de chantier</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={rdvData.name}
                        onChange={(e) => setRdvData({ ...rdvData, name: e.target.value })}
                        placeholder="Nom complet ou société *"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                      <input
                        type="tel"
                        required
                        value={rdvData.phone}
                        onChange={(e) => setRdvData({ ...rdvData, phone: e.target.value })}
                        placeholder="Téléphone / WhatsApp *"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        required
                        value={rdvData.email}
                        onChange={(e) => setRdvData({ ...rdvData, email: e.target.value })}
                        placeholder="Courriel professionnel *"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                      <input
                        type="text"
                        value={rdvData.location}
                        onChange={(e) => setRdvData({ ...rdvData, location: e.target.value })}
                        placeholder="Localisation du projet"
                        className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                      />
                    </div>

                    <textarea
                      rows={3}
                      value={rdvData.notes}
                      onChange={(e) => setRdvData({ ...rdvData, notes: e.target.value })}
                      placeholder="Objet technique du rendez-vous (surface, niveaux R+, type d’étude APS/APD/EXE)..."
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Valider le rendez-vous ({rdvData.date} • {rdvData.timeSlot})</span>
                    </button>
                  </form>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">
                  Transmettre un cahier des charges ou un message
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  Réponse sous 24 heures ouvrées par la Direction Technique de SERMA BTP.
                </p>

                {submitted && (
                  <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>Message transmis avec succès à SERMA BTP.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Nom complet ou organisme *"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Courriel *"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Téléphone / WhatsApp *"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                    />
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 bg-white"
                    >
                      <option>Études Béton armé (BA) &amp; modélisation BIM 3D</option>
                      <option>Charpente métallique (CM), Pylônes &amp; stations-service</option>
                      <option>Diagnostic NDT &amp; réhabilitation</option>
                      <option>Ouvrages d&apos;art, hydraulique &amp; VRD</option>
                      <option>Maîtrise d&apos;œuvre MOE / AMO / OPC</option>
                    </select>
                  </div>

                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre besoin technique..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                  />

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Envoyer ma demande</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 space-y-1">
          <span className="text-xs font-bold tracking-wider text-red-600">FAQ</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Questions fréquentes
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {officialFaqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-2"
            >
              <h3 className="font-bold text-slate-900 text-sm sm:text-base flex items-start gap-2">
                <HelpCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <span>{faq.q}</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 pl-7 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
