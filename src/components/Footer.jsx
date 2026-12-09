import React from 'react';
import { Phone, Mail, MapPin, ArrowUp } from 'lucide-react';
import { companyInfo } from '../data/sermaData';
import { Link } from '../context/RouterContext';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="print:hidden bg-slate-950 text-white pt-14 pb-8 border-t-2 border-red-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1 rounded-md">
                <img src="/img/LOGO.png" alt="Logo SERMA BTP" className="h-8 w-auto" />
              </div>
              <div>
                <span className="text-lg font-black text-white">
                  SERMA <span className="text-red-500">BTP</span>
                </span>
                <p className="text-[11px] text-slate-400">
                  RC : {companyInfo.rc} • Fondée en 2012
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Ingénierie structurelle, modélisation 3D / BIM, béton armé (BA), charpente métallique (CM), ouvrages d&apos;art et maîtrise d&apos;œuvre (EPT · CHEM Paris · ESP).
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
              <a
                href="https://www.magatteniang-expert.sn"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-slate-900 hover:bg-red-600 text-slate-200 border border-slate-800 transition-colors font-semibold"
              >
                Écosystème Magatte NIANG ↗
              </a>
              <a
                href="http://localhost:3006"
                target="_blank"
                rel="noopener noreferrer"
                className="px-2.5 py-1 rounded-lg bg-[#1B4F8A]/30 hover:bg-[#1B4F8A] text-sky-200 hover:text-white border border-sky-500/30 transition-colors font-semibold"
              >
                SB-S GROUP (Construction) ↗
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-[11px] font-bold tracking-widest text-slate-400">
              Rubriques
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li><Link to="/" className="hover:text-white transition-colors">Accueil</Link></li>
              <li><Link to="/a-propos" className="hover:text-white transition-colors">À propos &amp; partenaires</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services &amp; prestations</Link></li>
              <li><Link to="/realisations" className="hover:text-white transition-colors">Réalisations</Link></li>
              <li><Link to="/equipe" className="hover:text-white transition-colors">Équipe</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact &amp; RDV</Link></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h4 className="text-[11px] font-bold tracking-widest text-slate-400">
              Siège social
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                <span>{companyInfo.contact.address}, {companyInfo.contact.city}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <a href={`tel:${companyInfo.contact.phones[0]}`} className="hover:text-white transition-colors">
                  {companyInfo.contact.phones[0]} / {companyInfo.contact.phones[1]}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-red-500 shrink-0" />
                <a href={`mailto:${companyInfo.contact.email}`} className="hover:text-white transition-colors">
                  {companyInfo.contact.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
            <span>© {new Date().getFullYear()} SERMA BTP</span>
            <span>•</span>
            <span>
              Plateforme développée par{' '}
              <a
                href="https://www.senecarte.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-slate-200 hover:text-red-400 underline-offset-2 hover:underline transition-colors"
              >
                Sen-E-Carte
              </a>{' '}
              (<a href="tel:+221776026783" className="text-red-500 hover:underline">77 602 67 83</a>)
            </span>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-slate-900 hover:bg-red-600 text-slate-300 hover:text-white border border-slate-800 transition-colors cursor-pointer"
          >
            <span>Haut</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
