import React from 'react';
import {
  Award,
  GraduationCap,
  ShieldCheck,
  Target,
  Compass,
  ArrowRight,
  HeartHandshake,
  Users,
  Flame,
  Quote,
  Building2,
  CheckCircle2,
  CalendarCheck,
  ExternalLink,
} from 'lucide-react';
import { companyInfo, historyMilestones, partners } from '../data/sermaData';
import { MAGATTE_NIANG_ENTITY_SERMA } from '../data/sermaStructuredCatalog';
import { Link } from '../context/RouterContext';
import { PageHero, Reveal, SpotlightCard } from '../components/MotionEffects';

export default function AboutPage() {
  return (
    <div className="pt-16 sm:pt-20 pb-24 space-y-20 bg-white">
      {/* En-tête lumineux avec mêmes effets parallaxe & faisceau laser que l'accueil */}
      <PageHero
        badge={`RC : ${companyInfo.rc} • Fondée le 02 mars 2012`}
        title="À propos de"
        highlight="SERMA BTP"
        description={`${companyInfo.fullName}. Pôle d’études techniques, de modélisation 3D / BIM et de maîtrise d’œuvre (MOE / AMO) de l’écosystème Magatte NIANG.`}
        backgroundImage="/img/illustrations/serma-supervision-chantier.jpg"
      />

      {/* Mission officielle & Indicateurs vérifiés (données magatteniang-expert.sn/entites/serma-btp) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider">
              Identité &amp; mission d&apos;ingénierie
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
              Rigueur académique polytechnicienne et maîtrise des grands ouvrages
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              SERMA BTP est née de l&apos;initiative d&apos;ingénieurs et d&apos;enseignants-chercheurs diplômés de l&apos;École Polytechnique de Thiès (EPT), du Centre des Hautes Études de la Construction (CHEM à Paris) et de l&apos;École Supérieure Polytechnique (ESP de Dakar).
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              {MAGATTE_NIANG_ENTITY_SERMA.mission}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-red-50/60 border border-red-100">
                <Target className="w-6 h-6 text-red-600 mb-2" />
                <h3 className="font-bold text-slate-900 text-sm mb-1">Notre mission</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Garantir la sécurité structurelle, l&apos;optimisation économique et la pérennité de chaque ouvrage étudié, modélisé en 3D / BIM ou supervisé.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Compass className="w-6 h-6 text-red-600 mb-2" />
                <h3 className="font-bold text-slate-900 text-sm mb-1">Notre vision</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Incarner un bureau d&apos;études de référence en génie civil (BA), charpente métallique (CM) et infrastructures en Afrique de l&apos;Ouest.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <img
                src="/img/real-projects/mosquee-darou-mousty.jpg"
                alt="Étude et rénovation par SERMA BTP"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* 4 indicateurs vérifiés de l'entité */}
            <div className="grid grid-cols-2 gap-3">
              {MAGATTE_NIANG_ENTITY_SERMA.verifiedIndicators.map((ind, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-lg font-black text-red-600">{ind.value}</div>
                  <div className="text-[11px] text-slate-600 font-medium mt-0.5">{ind.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mot intégral du Directeur général */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-40 h-48 rounded-2xl overflow-hidden border-2 border-red-600 shadow-sm bg-white mb-4">
                <img
                  src={companyInfo.dgMessage.photo}
                  alt={companyInfo.dgMessage.author}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <h3 className="text-lg font-black text-slate-900">{companyInfo.dgMessage.author}</h3>
              <p className="text-xs font-bold text-red-600 mt-0.5">{companyInfo.dgMessage.role}</p>
              <a
                href={MAGATTE_NIANG_ENTITY_SERMA.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-red-600"
              >
                <span>magatteniang-expert.sn</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-red-700 border border-red-200 text-xs font-bold">
                <Quote className="w-3.5 h-3.5 text-red-600" />
                <span>{companyInfo.dgMessage.title}</span>
              </div>
              <div className="space-y-3 text-slate-700 text-sm leading-relaxed">
                {companyInfo.dgMessage.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valeurs fondamentales */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold tracking-wider text-red-600">
            Principes directeurs
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Nos valeurs d&apos;entreprise
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
          <div className="modern-card p-8 rounded-3xl bg-white border border-slate-200/85 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-950 text-base">Le partage</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Transmission continue des savoirs et insertion professionnelle des jeunes ingénieurs et techniciens (EPT, ESP, SUP TP, ONFP).
            </p>
          </div>

          <div className="modern-card p-8 rounded-3xl bg-white border border-slate-200/85 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-950 text-base">La solidarité</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Esprit d&apos;équipe pluridisciplinaire, écoute active des maîtres d&apos;ouvrage et synergie opérationnelle sur le terrain.
            </p>
          </div>

          <div className="modern-card p-8 rounded-3xl bg-white border border-slate-200/85 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center">
              <Flame className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-950 text-base">L&apos;engagement</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Respect strict des normes de calcul (Eurocodes, BAEL 91, CM66, IGH), des délais contractuels et des procédures HSE.
            </p>
          </div>
        </div>
      </section>

      {/* Chronologie synthétique */}
      <section className="bg-slate-50 py-14 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-1">
            <span className="text-xs font-bold tracking-wider text-red-600">
              Jalons clés (2012 – {new Date().getFullYear()})
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Parcours et évolution de SERMA BTP
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-5">
            {historyMilestones.map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <span className="text-xl font-black text-red-600 mb-1.5 block">
                    {item.year}
                  </span>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Présentation simple des partenaires · SANS développer ni détailler les projets réalisés */}
      <section id="partenaires" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 text-red-700 border border-red-200 text-xs font-bold tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Écosystème &amp; confiance</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
            Nos partenaires institutionnels, bureaux de contrôle et grands comptes
          </h2>
          <p className="text-slate-600 text-sm">
            Acteurs publics, industriels et organismes de certification accompagnant SERMA BTP.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {partners.map((partner, idx) => (
            <div
              key={idx}
              className="partner-logo-card p-5 rounded-xl bg-white border border-slate-200 flex flex-col items-center text-center justify-between gap-3"
            >
              <div className="h-12 flex items-center justify-center">
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="max-h-11 max-w-[140px] w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">{partner.name}</h3>
                <p className="text-[11px] text-slate-500 mt-0.5">{partner.sector}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Garanties et CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <ShieldCheck className="w-7 h-7 text-red-600" />
            <h3 className="font-bold text-slate-900 text-base">Validation bureaux de contrôle</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Plans EXE et notes de calcul approuvés par les organismes agréés (BUREAU VERITAS, SOCOTEC, SGS) avec garantie décennale.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <Award className="w-7 h-7 text-red-600" />
            <h3 className="font-bold text-slate-900 text-base">Normes Eurocodes, BAEL 91 &amp; CM66</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Dimensionnement conforme aux Eurocodes 1 à 8, BAEL 91 révisé 99, CM66 / NV65 et réglementation incendie IGH / ERP.
            </p>
          </div>

          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <GraduationCap className="w-7 h-7 text-red-600" />
            <h3 className="font-bold text-slate-900 text-base">Ancrage académique (EPT · ESP · CHEM)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Partenariat permanent avec les écoles polytechniques et l&apos;ONFP pour former les ingénieurs de demain.
            </p>
          </div>
        </div>

        <div className="text-center flex flex-wrap justify-center gap-3">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-red-600 text-white font-bold text-xs sm:text-sm hover:bg-red-700 transition-colors"
          >
            <span>Consulter nos services &amp; prestations</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-slate-900 text-white font-bold text-xs sm:text-sm hover:bg-slate-800 transition-colors"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Prendre un RDV technique</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
