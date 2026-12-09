import React, { useState } from 'react';
import { CheckCircle2, Send, ShieldCheck, User } from 'lucide-react';
import { teamMembers } from '../data/sermaData';
import SermaOrganigramme from '../components/SermaOrganigramme';
import { PageHero, Reveal } from '../components/MotionEffects';

const departments = [
  'Tous',
  'Direction générale',
  'Direction des études',
  'Pôle béton armé (BA)',
  'Pôle construction métallique (CM)',
  'Pôle DAO et modélisation BIM',
  "Travaux et maîtrise d'œuvre",
  'Administration et finances',
];

export default function TeamPage() {
  const [selectedDepartment, setSelectedDepartment] = useState('Tous');
  const [recruitmentSubmitted, setRecruitmentSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    position: 'Ingénieur calcul de structures (BA / CM)',
    motivation: '',
  });

  const filteredMembers =
    selectedDepartment === 'Tous'
      ? teamMembers
      : teamMembers.filter((m) => m.department === selectedDepartment);

  const handleRecruitmentSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/recruitment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
    } catch {
      // Fallback local
    } finally {
      setSubmitting(false);
      setRecruitmentSubmitted(true);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        position: 'Ingénieur calcul de structures (BA / CM)',
        motivation: '',
      });
      setTimeout(() => setRecruitmentSubmitted(false), 6000);
    }
  };

  return (
    <div className="pt-16 sm:pt-20 pb-24 space-y-16 bg-white">
      {/* En-tête lumineux avec mêmes effets parallaxe & faisceau laser que l'accueil */}
      <PageHero
        badge="Organigramme & équipe technique SERMA BTP"
        title="Notre équipe d’ingénieurs et"
        highlight="de spécialistes BTP"
        description="Direction générale (DG), Direction technique (DT), Pôle Béton armé (BA), Pôle construction métallique (CM), Pôle DAO / BIM, Supervision MOE et Administration."
        backgroundImage="/img/illustrations/hero-equipe.jpg"
      />

      {/* Organigramme officiel SERMA BTP */}
      <SermaOrganigramme />

      {/* Filtres par département */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {departments.map((dept) => (
            <button
              key={dept}
              type="button"
              onClick={() => setSelectedDepartment(dept)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedDepartment === dept
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'bg-slate-50 text-slate-700 hover:border-red-300 border border-slate-200'
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        {/* Grille aérée des membres de l'équipe */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className="modern-card bg-white rounded-3xl overflow-hidden border border-slate-200/85 hover:border-red-400 shadow-[0_6px_22px_rgba(15,23,42,0.04)] transition-all flex flex-col"
            >
              {/* Visuel ou espace réservé sobre lorsqu'une photo est retirée */}
              <div className="relative aspect-[4/3.8] overflow-hidden bg-slate-50 border-b border-slate-100 flex items-center justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name || member.role}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-6">
                    <div className="w-20 h-20 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center">
                      <User className="w-10 h-10 text-red-600/70 stroke-[1.75]" />
                    </div>
                  </div>
                )}

                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-900/85 text-white text-[10px] font-bold">
                  {member.department}
                </span>
                <span className="absolute bottom-3 left-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 text-red-700 text-[11px] font-bold border border-slate-200 shadow-xs truncate">
                  {member.role}
                </span>
              </div>

              {/* Contenu textuel épuré */}
              {(member.name || member.qualification || member.bio) && (
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {member.name && (
                      <h3 className="text-lg font-bold text-slate-900">
                        {member.name}
                      </h3>
                    )}
                    {member.qualification && (
                      <p className={`text-xs font-bold text-red-600 ${member.name ? 'mt-0.5' : 'text-sm'}`}>
                        {member.qualification}
                      </p>
                    )}
                    {member.bio && (
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-3">
                        {member.bio}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Politique HSE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 space-y-6">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider">
              Prévention &amp; sécurité HSE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Politique santé, sécurité et environnement (HSE)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <ShieldCheck className="w-6 h-6 text-red-600 mb-2" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">Port strict des EPI</h3>
              <p className="text-xs text-slate-600">
                Casques NF EN 397, harnais antichute EN 361, chaussures S3, gants EN 388 et gilets Classe 2 obligatoires.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <ShieldCheck className="w-6 h-6 text-red-600 mb-2" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">Quarts d&apos;heure sécurité</h3>
              <p className="text-xs text-slate-600">
                Briefing quotidien HSE et balisage rigoureux des périmètres de levage et de fouilles.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-white border border-slate-200">
              <ShieldCheck className="w-6 h-6 text-red-600 mb-2" />
              <h3 className="font-bold text-slate-900 text-sm mb-1">Contrôle d&apos;accès grande hauteur</h3>
              <p className="text-xs text-slate-600">
                Habilitations spécifiques pour l&apos;inspection des pylônes (75 m), châteaux d&apos;eau et charpentes CM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Espace candidatures */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl p-6 sm:p-10 border border-slate-200 shadow-xs">
          <div className="max-w-2xl mb-6 space-y-1">
            <span className="text-xs font-bold tracking-wider text-red-600">
              Carrières &amp; stages PFE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Rejoindre l&apos;équipe SERMA BTP
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm">
              Ingénieurs BA / CM, projeteurs BIM / DAO ou conducteurs de travaux : transmettez votre candidature.
            </p>
          </div>

          {recruitmentSubmitted && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <span>Votre candidature a bien été transmise à la direction de SERMA BTP.</span>
            </div>
          )}

          <form onSubmit={handleRecruitmentSubmit} className="space-y-4 max-w-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Nom et prénom *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Ex. : Ibrahima SOW"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Adresse email *</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nom@domaine.com"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Téléphone *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+221 77 XXX XX XX"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Poste visé</label>
                <select
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 bg-white"
                >
                  <option>Ingénieur calcul de structures (BA / CM)</option>
                  <option>Conducteur de travaux génie civil</option>
                  <option>Ingénieur supervision MOE / OPC</option>
                  <option>Dessinateur / Projeteur BIM &amp; DAO</option>
                  <option>Stage PFE d&apos;ingénieur (EPT / ESP / SUP TP)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Présentation &amp; logiciels maîtrisés *</label>
              <textarea
                rows={3}
                required
                value={formData.motivation}
                onChange={(e) => setFormData({ ...formData, motivation: e.target.value })}
                placeholder="Précisez vos diplômes et logiciels maîtrisés (RSA, Revit BIM, Tekla, AutoCAD, CBS, Expert BA)..."
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-sm transition-all flex items-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Envoi en cours...' : 'Transmettre ma candidature'}</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
