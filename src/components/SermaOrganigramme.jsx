import React, { useState } from 'react';
import { Users, Briefcase, Wrench, ShieldCheck, Calculator, User } from 'lucide-react';

const TECHNICAL_POLES = [
  {
    id: 'pole-cm',
    pole: 'Charpente métallique (CM)',
    responsable: 'Ndèye Sokhna BAKHOUM',
    role: 'Responsable pôle CM',
    qualification: 'Ingénieure polytechnicienne · ESP',
    photo: '/img/team/7.jpeg',
    sub: {
      id: 'sub-cm',
      role: 'Dessinateur DAO / BIM',
      name: 'Mamadou Lamine DIALLO',
      qualification: 'Pôle DAO & modélisation BIM',
      photo: null,
    },
    accent: 'border-red-200 bg-red-50/50 hover:border-red-500',
  },
  {
    id: 'pole-ba',
    pole: 'Béton armé (BA)',
    responsable: 'Mouhamed DIENG',
    role: 'Études BA, IGH & fondations',
    qualification: 'Ingénieur génie civil · ESP',
    photo: null,
    sub: {
      id: 'sub-ba',
      role: 'Dessinatrice DAO',
      name: 'Adjia MARÈME',
      qualification: 'Plans de coffrage & ferraillage BA',
      photo: null,
    },
    accent: 'border-slate-200 bg-slate-50 hover:border-red-400',
  },
  {
    id: 'pole-hydro',
    pole: 'Hydraulique & élaboration',
    responsable: null,
    role: 'Études hydrauliques, OA & VRD',
    qualification: 'Châteaux d’eau, bassins, dalots & VRD',
    photo: null,
    sub: null,
    accent: 'border-slate-200 bg-slate-50 hover:border-red-400',
  },
  {
    id: 'pole-moe',
    pole: 'Supervision & diagnostic NDT',
    responsable: 'Ousseynou FALL',
    role: 'Responsable MOE, OPC & NDT',
    qualification: 'Ingénieur polytechnicien · ESP (Génie civil)',
    photo: '/img/team/4.jpeg',
    sub: {
      id: 'sub-moe',
      role: 'Dessinateur / Projeteur',
      name: 'Mouhamed DIALLO',
      qualification: 'Technicien en génie civil',
      photo: '/img/team/10.jpeg',
    },
    accent: 'border-red-200 bg-red-50/50 hover:border-red-500',
  },
  {
    id: 'pole-mep',
    pole: 'Lots techniques (MEP & SSI)',
    responsable: 'Cheikh BÈYE',
    role: 'Responsable CFO/CFA, CVC & SSI',
    qualification: 'Fluides, électricité & synthèse BIM MEP',
    photo: null,
    sub: {
      id: 'sub-mep',
      role: 'Dessinateur MEP',
      name: 'Pôle lots techniques',
      qualification: 'Coordination CFO/CFA, CVC & SSI',
      photo: null,
    },
    accent: 'border-slate-200 bg-slate-50 hover:border-red-400',
  },
];

function PhotoPopover({ isOpen, name, role, qualification, photo }) {
  return (
    <div
      className={`pointer-events-none absolute left-1/2 bottom-full mb-3 z-50 w-56 -translate-x-1/2 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isOpen
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-3 scale-95'
      }`}
    >
      <div className="rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 shadow-[0_22px_50px_rgba(15,23,42,0.22)] overflow-hidden text-center">
        <div className="relative h-44 w-full bg-slate-100 overflow-hidden flex items-center justify-center">
          {photo ? (
            <img
              src={photo}
              alt={name || role}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center">
              <User className="w-8 h-8 text-red-600/75" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950/60 to-transparent" />
        </div>
        <div className="p-3 space-y-0.5 bg-white">
          <div className="text-xs font-black text-slate-950 leading-snug">
            {name || role}
          </div>
          <div className="text-[10px] font-bold text-red-600 leading-tight">
            {role}
          </div>
          {qualification && (
            <div className="text-[10px] text-slate-500 leading-tight pt-1">
              {qualification}
            </div>
          )}
        </div>
      </div>
      {/* Petite flèche vers la case */}
      <div className="w-3 h-3 bg-white border-r border-b border-slate-200 rotate-45 mx-auto -mt-1.5 shadow-xs" />
    </div>
  );
}

export default function SermaOrganigramme() {
  const [activeId, setActiveId] = useState(null);

  const toggleNode = (id, e) => {
    e.stopPropagation();
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      onClick={() => setActiveId(null)}
    >
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider mb-3">
          <Users className="w-3.5 h-3.5" />
          <span>Organigramme officiel · SERMA BTP</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight">
          Organisation hiérarchique &amp; pôles techniques
        </h2>
        <p className="text-slate-600 text-sm sm:text-base mt-2">
          Direction générale (DG), Direction technique (DT), Direction administrative (RAF) et 5 pôles spécialisés.
          <span className="block text-xs text-red-600 font-semibold mt-1">
            Survolez ou touchez une case pour afficher le portrait du responsable.
          </span>
        </p>
      </div>

      <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-[0_10px_34px_rgba(15,23,42,0.05)] overflow-visible">
        {/* Niveau 1 : DG */}
        <div className="flex flex-col items-center">
          <div
            role="button"
            tabIndex={0}
            onMouseEnter={() => setActiveId('dg')}
            onMouseLeave={() => setActiveId(null)}
            onClick={(e) => toggleNode('dg', e)}
            onKeyDown={(e) => e.key === 'Enter' && toggleNode('dg', e)}
            className="relative px-8 py-4 rounded-2xl bg-red-700 hover:bg-red-600 text-white shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all text-center min-w-[260px] cursor-pointer select-none"
          >
            <PhotoPopover
              isOpen={activeId === 'dg'}
              name="Mr. Magatte NIANG"
              role="Directeur général (DG)"
              qualification="Ingénieur polytechnicien (EPT & CHEM Paris)"
              photo="/img/team/magatte-niang.jpg"
            />
            <div className="text-[11px] tracking-widest text-red-100 font-bold">
              Directeur général (DG)
            </div>
            <div className="text-lg sm:text-xl font-black mt-0.5">Mr. Magatte NIANG</div>
          </div>
          <div className="w-0.5 h-7 bg-slate-300" />
        </div>

        <div className="hidden md:block max-w-4xl mx-auto">
          <div className="h-0.5 bg-slate-300 mx-[22%]" />
        </div>

        {/* Niveau 2 : DT + RAF */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-2 md:mt-0">
          <div className="md:col-span-7 flex flex-col items-center">
            <div className="hidden md:block w-0.5 h-6 bg-slate-300" />
            <div
              role="button"
              tabIndex={0}
              onMouseEnter={() => setActiveId('dt')}
              onMouseLeave={() => setActiveId(null)}
              onClick={(e) => toggleNode('dt', e)}
              onKeyDown={(e) => e.key === 'Enter' && toggleNode('dt', e)}
              className="relative w-full max-w-xs px-6 py-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-sm hover:shadow-xl hover:-translate-y-0.5 transition-all text-center border-t-4 border-red-600 cursor-pointer select-none"
            >
              <PhotoPopover
                isOpen={activeId === 'dt'}
                name="Fatima BA"
                role="Directrice technique (DT)"
                qualification="Ingénieure polytechnicienne · ESP"
                photo="/img/team/3.jpeg"
              />
              <div className="text-[10px] tracking-wider text-red-400 font-bold flex items-center justify-center gap-1">
                <Wrench className="w-3.5 h-3.5" /> Direction technique (DT)
              </div>
              <div className="text-base sm:text-lg font-bold mt-0.5">Fatima BA</div>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col items-center">
            <div className="hidden md:block w-0.5 h-6 bg-slate-300" />
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              <div
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveId('raf')}
                onMouseLeave={() => setActiveId(null)}
                onClick={(e) => toggleNode('raf', e)}
                onKeyDown={(e) => e.key === 'Enter' && toggleNode('raf', e)}
                className="relative px-5 py-4 rounded-2xl bg-white text-slate-900 shadow-xs hover:shadow-lg hover:border-red-400 hover:-translate-y-0.5 transition-all text-center border border-slate-300 min-w-[200px] cursor-pointer select-none"
              >
                <PhotoPopover
                  isOpen={activeId === 'raf'}
                  name="Fatoumata BALDÉ"
                  role="Administration & finances (RAF)"
                  qualification="Gestion administrative, financière & marchés BTP"
                  photo="/img/team/2.jpeg"
                />
                <div className="text-[10px] tracking-wider text-red-600 font-bold flex items-center justify-center gap-1">
                  <Briefcase className="w-3.5 h-3.5" /> Administration &amp; finances (RAF)
                </div>
                <div className="text-base font-bold mt-0.5">Fatoumata BALDÉ</div>
              </div>
              <div className="hidden sm:block w-5 h-0.5 bg-slate-300 shrink-0" />
              <div
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveId('compta')}
                onMouseLeave={() => setActiveId(null)}
                onClick={(e) => toggleNode('compta', e)}
                className="relative px-4 py-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-red-300 transition-all text-center min-w-[130px] cursor-pointer select-none"
              >
                <PhotoPopover
                  isOpen={activeId === 'compta'}
                  name="Service comptable"
                  role="Comptabilité & Gestion"
                  qualification="Suivi comptable & fiscal SERMA BTP"
                  photo={null}
                />
                <div className="text-[10px] tracking-wider text-slate-500 font-bold flex items-center justify-center gap-1">
                  <Calculator className="w-3.5 h-3.5 text-red-600" /> Comptabilité
                </div>
                <div className="text-xs font-bold text-slate-800 mt-0.5">Service comptable</div>
              </div>
            </div>
          </div>
        </div>

        {/* Connecteur vers les 5 pôles */}
        <div className="flex flex-col items-center my-6">
          <div className="w-0.5 h-5 bg-red-300" />
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-bold text-red-700">
            <ShieldCheck className="w-3.5 h-3.5" /> 5 Pôles Techniques sous la Direction technique (DT)
          </div>
          <div className="w-0.5 h-5 bg-red-300" />
        </div>

        {/* 5 Pôles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TECHNICAL_POLES.map((p) => (
            <div key={p.id} className="flex flex-col items-center">
              <div
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActiveId(p.id)}
                onMouseLeave={() => setActiveId(null)}
                onClick={(e) => toggleNode(p.id, e)}
                onKeyDown={(e) => e.key === 'Enter' && toggleNode(p.id, e)}
                className={`relative w-full rounded-2xl border p-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg cursor-pointer select-none ${p.accent}`}
              >
                <PhotoPopover
                  isOpen={activeId === p.id}
                  name={p.responsable || p.pole}
                  role={p.role}
                  qualification={p.qualification}
                  photo={p.photo}
                />
                <div className="text-[10px] font-extrabold tracking-wider text-red-700">
                  {p.pole}
                </div>
                {p.responsable && (
                  <div className="text-sm sm:text-base font-black text-slate-900 mt-1">
                    {p.responsable}
                  </div>
                )}
                <div className="text-[11px] text-slate-600 font-medium mt-1">
                  {p.role}
                </div>
              </div>

              {p.sub && (
                <>
                  <div className="w-0.5 h-4 bg-slate-200" />
                  <div
                    role="button"
                    tabIndex={0}
                    onMouseEnter={() => setActiveId(p.sub.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={(e) => toggleNode(p.sub.id, e)}
                    onKeyDown={(e) => e.key === 'Enter' && toggleNode(p.sub.id, e)}
                    className="relative w-full rounded-xl bg-white border border-slate-200 hover:border-red-400 hover:shadow-md transition-all p-2.5 text-center cursor-pointer select-none"
                  >
                    <PhotoPopover
                      isOpen={activeId === p.sub.id}
                      name={p.sub.name}
                      role={p.sub.role}
                      qualification={p.sub.qualification}
                      photo={p.sub.photo}
                    />
                    <div className="text-[10px] text-slate-400 font-bold">
                      {p.sub.role}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 mt-0.5">
                      {p.sub.name}
                    </div>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
