import React from 'react';
import { GraduationCap, Award, User } from 'lucide-react';
import { teamMembers } from '../data/sermaData';
import SermaOrganigramme from './SermaOrganigramme';

export default function Team() {
  return (
    <section id="team" className="py-16 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider mb-3">
            <GraduationCap className="w-4 h-4 text-red-600" />
            <span>Direction &amp; Encadrement Technique</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
            Une équipe d&apos;ingénieurs polytechniciens
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Ingénieurs de conception et spécialistes formés aux grandes écoles (EPT, CHEM Paris, ESP).
          </p>
        </div>

        <div className="mb-12">
          <SermaOrganigramme />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {teamMembers.map((member, i) => (
            <div
              key={member.id || i}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-red-500 shadow-xs hover:shadow-md transition-all flex flex-col"
            >
              <div className="relative aspect-square overflow-hidden bg-slate-100 flex items-center justify-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name || member.role}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-400 p-4">
                    <div className="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xs">
                      <User className="w-8 h-8 text-red-600/70" />
                    </div>
                  </div>
                )}
                <div className="absolute bottom-2 left-2 right-2">
                  <span className="inline-block px-2.5 py-1 rounded-md bg-white/95 text-red-700 text-[10px] font-bold border border-slate-200 shadow-xs">
                    {member.role}
                  </span>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  {member.name && (
                    <h3 className="font-bold text-slate-900 text-sm">
                      {member.name}
                    </h3>
                  )}
                  {member.qualification && (
                    <p className="text-[11px] font-bold text-red-600 mt-0.5">
                      {member.qualification}
                    </p>
                  )}
                  {member.bio && (
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {member.bio}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-red-600 text-white">
              <Award className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-bold text-slate-900">
                Assurance Décennale &amp; Validation bureaux de contrôle
              </h4>
              <p className="text-xs sm:text-sm text-slate-600">
                Études d&apos;exécution visées par BUREAU VERITAS et SOCOTEC selon les normes Eurocodes, BAEL 91 et CM66.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
