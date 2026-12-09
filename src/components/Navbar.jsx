import React, { useState, useEffect } from 'react';
import { Menu, X, Calculator, ChevronRight, Lock } from 'lucide-react';
import { Link, useRouter } from '../context/RouterContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { currentPath } = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Accueil', path: '/' },
    { label: 'À propos', path: '/a-propos' },
    { label: 'Services', path: '/services' },
    { label: 'Réalisations', path: '/realisations' },
    { label: 'Équipe', path: '/equipe' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <header className="print:hidden fixed top-0 left-0 right-0 z-40">
      <nav
        className={`relative bg-white/95 backdrop-blur-md transition-all duration-200 ${
          isScrolled
            ? 'shadow-xs py-3 border-b border-slate-200/80'
            : 'py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Logo officiel Rouge & Blanc */}
          <Link to="/" className="flex items-center gap-3 group flex-shrink-0">
            <img
              src="/img/LOGO.png"
              alt="Logo SERMA BTP"
              className="h-9 sm:h-10 w-auto object-contain"
            />
            <div className="whitespace-nowrap">
              <div className="text-lg sm:text-xl font-black tracking-tight text-slate-900 leading-none">
                <span>SERMA </span>
                <span className="text-red-600">BTP</span>
              </div>
              <p className="text-[10px] text-slate-400 font-semibold tracking-widest mt-0.5">
                Ingénierie &amp; BIM 3D
              </p>
            </div>
          </Link>

          {/* Navigation centrale épurée */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative py-1.5 text-sm transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-red-600 font-bold'
                      : 'text-slate-600 hover:text-slate-950 font-medium'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-red-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Actions sobres à droite */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <Link
              to="/admin"
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-lg border transition-all whitespace-nowrap ${
                currentPath === '/admin'
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-red-400 hover:text-red-600'
              }`}
              title="Espace admin & logiciel RAF SERMA BTP"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>

            <Link
              to="/devis"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-lg bg-red-600 hover:bg-red-700 text-white transition-all shadow-2xs whitespace-nowrap"
            >
              <Calculator className="w-3.5 h-3.5" />
              <span>Devis en ligne</span>
            </Link>
          </div>

          {/* Menu mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/devis"
              className="px-3 py-2 rounded-lg bg-red-600 text-white text-xs font-bold"
            >
              Devis
            </Link>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Barre fine de progression de lecture */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden pointer-events-none">
          <div
            className="h-full bg-red-600 transition-[width] duration-100 ease-out"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-5 pt-2 pb-5 shadow-lg">
            <div className="flex flex-col divide-y divide-slate-100">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between text-sm py-3 ${
                    currentPath === link.path ? 'text-red-600 font-bold' : 'text-slate-700 font-medium'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </Link>
              ))}
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-sm py-3 text-red-600 font-bold"
              >
                <span className="inline-flex items-center gap-2"><Lock className="w-4 h-4" /> Espace admin RAF</span>
                <ChevronRight className="w-4 h-4 text-red-500" />
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
