import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, ChevronDown, HardHat, Building2, Compass, Sparkles } from 'lucide-react';
import { Link } from '../context/RouterContext';

// Les 8 domaines d'études & d'intervention de SERMA BTP
const rotatingWords = [
  'modélisation 3D / BIM',
  'pylônes 15 à 75 m',
  'stations-service & ICPE',
  'charpente métallique > 42 m',
  'bâtiments & immeubles IGH',
  'maîtrise d\u2019œuvre MOE / AMO',
  'ouvrages hydrauliques',
  'lots techniques CFO/CFA & CVC',
];

export default function Hero() {
  const [wordIdx, setWordIdx] = useState(0);
  const [fade, setFade] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setWordIdx((i) => (i + 1) % rotatingWords.length);
        setFade(true);
      }, 360);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -18, y: ny * -12 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[94vh] flex items-center overflow-hidden bg-white"
    >
      {/* ===== Image de fond HD 3D BIM avec parallaxe 3D fluide ===== */}
      <div
        className="absolute -inset-6 bg-cover bg-right sm:bg-center will-change-transform"
        style={{
          backgroundImage: "url('/img/hero-bim-hd.jpg')",
          transform: loaded
            ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`
            : 'translate3d(0, 0, 0) scale(1.1)',
          transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Voile lumineux et aéré : contraste parfait à gauche, maquette 3D BIM cristalline à droite */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 38%, rgba(255,255,255,0.42) 65%, rgba(255,255,255,0.06) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0) 22%, rgba(255,255,255,0) 78%, rgba(255,255,255,0.96) 100%)',
        }}
      />

      {/* Effets architecturaux surprenants : grille blueprint subtile + faisceau laser de scan BIM */}
      <div className="absolute inset-0 opacity-40 blueprint-grid-light animate-hero-grid-drift pointer-events-none" />
      <div
        className="absolute inset-x-0 top-0 h-[2px] animate-arch-scan pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(220,38,38,0.45) 35%, rgba(132,204,22,0.55) 65%, transparent 95%)',
          boxShadow: '0 0 24px rgba(220,38,38,0.28)',
        }}
      />

      {/* Lueurs atmosphériques douces */}
      <div
        className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl opacity-35"
        style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.18), transparent 70%)' }}
      />

      {/* ===== Contenu aéré & moderne ===== */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 w-full">
        <div
          className="max-w-3xl space-y-8"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(26px)',
            transition: 'opacity 0.9s ease, transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Badge institutionnel verre dépoli */}
          <div
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_6px_24px_rgba(15,23,42,0.06)]"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 1.1s ease 0.12s',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-red-600 animate-ping-slow" />
            <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] text-slate-800">
              SERMA BTP · Ingénierie &amp; BIM 3D · Depuis 2012
            </span>
          </div>

          {/* Titre principal monumental, clair et respirant */}
          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-black text-slate-950 tracking-tight leading-[1.06]">
            <span className="block">Études techniques,</span>
            <span
              className={`block animated-gradient-text transition-all duration-500 ${
                fade ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
            >
              {rotatingWords[wordIdx]}
            </span>
            <span className="block text-slate-900">
              ouvrages d&rsquo;art &amp; BTP.
            </span>
          </h1>

          {/* Sous-titre court et lisible */}
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-xl font-medium">
            Bureau d&apos;études polytechnicien (EPT, CHEM Paris, ESP) spécialisé en béton armé (BA),
            charpente métallique (CM), auscultation NDT et supervision MOE / AMO.
          </p>

          {/* Boutons d'action modernes avec effet shimmer */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link
              to="/services"
              className="btn-shimmer group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm tracking-wider transition-all duration-300 shadow-[0_14px_34px_rgba(220,38,38,0.28)] hover:shadow-[0_18px_42px_rgba(220,38,38,0.42)] hover:-translate-y-0.5"
            >
              <span>Nos solutions</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/realisations"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/90 hover:bg-white text-slate-900 border border-slate-200 hover:border-red-400 backdrop-blur-md font-bold text-xs sm:text-sm tracking-wider transition-all duration-300 shadow-[0_8px_24px_rgba(15,23,42,0.06)] hover:-translate-y-0.5"
            >
              <span>Nos réalisations</span>
            </Link>
          </div>

          {/* Mini-cartes glassmorphism flottantes */}
          <div
            className="flex flex-wrap gap-4 pt-4"
            style={{
              opacity: loaded ? 1 : 0,
              transition: 'opacity 1.2s ease 0.35s',
            }}
          >
            {[
              { icon: Building2, label: 'Études & projets', value: '120+' },
              { icon: HardHat, label: 'Années d\u2019expertise', value: '14 ans' },
              { icon: Compass, label: 'Domaines BIM', value: '8 pôles' },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-[0_10px_30px_rgba(15,23,42,0.06)] hover:border-red-300 hover:shadow-[0_16px_36px_rgba(220,38,38,0.12)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="leading-tight">
                  <div className="text-lg font-black text-slate-950 tabular-nums">{value}</div>
                  <div className="text-[10px] tracking-wider text-slate-500 font-bold">{label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Badge flottant discret sur la maquette 3D à droite (desktop) */}
      <div className="hidden xl:flex items-center gap-2.5 absolute bottom-12 right-10 z-10 px-4 py-2.5 rounded-2xl bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-[0_12px_32px_rgba(15,23,42,0.08)] animate-float-subtle">
        <Sparkles className="w-4 h-4 text-red-600" />
        <div className="text-left leading-tight">
          <div className="text-[11px] font-black text-slate-900">Maquette BIM 3D &amp; calcul FEM</div>
          <div className="text-[10px] font-semibold text-slate-500">RSA · CBS · ArchiCAD · AutoCAD</div>
        </div>
      </div>

      {/* Indicateur scroll sobre */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-slate-500">
        <span className="text-[10px] tracking-[0.28em] font-bold">Découvrir</span>
        <ChevronDown className="w-4 h-4 text-red-600 animate-bounce" />
      </div>
    </section>
  );
}
