import React, { useEffect, useRef, useState } from 'react';

/**
 * Reveal · Apparition fluide au défilement (IntersectionObserver)
 * Respecte prefers-reduced-motion et anime uniquement transform + opacity (60/120 FPS).
 */
export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.01,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin: '120px 0px 120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-28px, 0, 0)'
      : direction === 'right'
      ? 'translate3d(28px, 0, 0)'
      : direction === 'scale'
      ? 'scale(0.95) translate3d(0, 16px, 0)'
      : 'translate3d(0, 28px, 0)';

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transition: `opacity 0.72s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform 0.72s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
        willChange: visible ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

/**
 * AnimatedCounter · Compteur animé progressif pour les chiffres clés
 * Ex: "14 ans", "120+", "4 500 T/an", "+32 marchés"
 */
export function AnimatedCounter({ value, duration = 1400 }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const match = String(value).match(/^([^\d]*)(\d+(?:\s+\d+)*)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const prefix = match[1];
    const rawNum = match[2];
    const suffix = match[3];
    const hasSpaceSep = rawNum.includes(' ');
    const target = parseInt(rawNum.replace(/\s+/g, ''), 10);

    if (Number.isNaN(target)) {
      setDisplay(value);
      return;
    }

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const current = Math.round(eased * target);
            const formatted = hasSpaceSep
              ? current.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
              : String(current);
            setDisplay(`${prefix}${formatted}${suffix}`);
            if (progress < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, duration]);

  return <span ref={ref}>{display}</span>;
}

/**
 * SpotlightCard - Carte moderne avec halo lumineux réactif au curseur + élévation douce
 */
export function SpotlightCard({ children, className = '', spotlightColor = 'rgba(220, 38, 38, 0.08)', ...props }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, active: false }))}
      className={`relative overflow-hidden ${className}`}
      {...props}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * PageHero · En-tête lumineux, aéré et interactif partagé sur toutes les pages
 * Reprend les mêmes effets que la page d'accueil : parallaxe 3D souris,
 * grille blueprint animée, faisceau laser architectural, badge verre dépoli et titre dégradé animé.
 */
export function PageHero({
  badge,
  title,
  highlight,
  description,
  backgroundImage = '/img/hero-bim-hd.jpg',
  children,
}) {
  const sectionRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 40);
    return () => clearTimeout(t);
  }, []);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: nx * -16, y: ny * -10 });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setParallax({ x: 0, y: 0 })}
      className="relative overflow-hidden bg-white border-b border-slate-100 py-20 sm:py-24"
    >
      {/* Image de fond avec parallaxe 3D fluide */}
      <div
        className="absolute -inset-6 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage: `url('${backgroundImage}')`,
          transform: loaded
            ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.03)`
            : 'translate3d(0, 0, 0) scale(1.08)',
          transition: 'transform 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      {/* Voile lumineux et aéré blanc dégradé (même direction artistique que l'accueil) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(96deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.90) 46%, rgba(255,255,255,0.52) 76%, rgba(255,255,255,0.18) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,255,255,0.50) 0%, rgba(255,255,255,0) 25%, rgba(255,255,255,0) 75%, rgba(255,255,255,0.96) 100%)',
        }}
      />

      {/* Grille blueprint animée + faisceau laser architectural */}
      <div className="absolute inset-0 opacity-45 blueprint-grid-light animate-hero-grid-drift pointer-events-none" />
      <div
        className="absolute inset-x-0 top-0 h-[2px] animate-arch-scan pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(220,38,38,0.45) 35%, rgba(132,204,22,0.5) 65%, transparent 95%)',
          boxShadow: '0 0 22px rgba(220,38,38,0.25)',
        }}
      />

      {/* Lueur atmosphérique douce */}
      <div
        className="absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full pointer-events-none blur-3xl opacity-30"
        style={{ background: 'radial-gradient(circle, rgba(220,38,38,0.18), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className="max-w-3xl space-y-5"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {badge && (
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-slate-200/90 shadow-[0_6px_20px_rgba(15,23,42,0.06)]">
              <span className="w-2 h-2 rounded-full bg-red-600 animate-ping-slow" />
              <span className="text-[11px] font-extrabold tracking-[0.16em] text-slate-800">
                {badge}
              </span>
            </div>
          )}

          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-[1.08]">
            {title}
            {highlight && (
              <>
                {' '}
                <span className="animated-gradient-text">{highlight}</span>
              </>
            )}
          </h1>

          {description && (
            <p className="text-slate-600 text-sm sm:text-lg leading-relaxed font-medium max-w-2xl">
              {description}
            </p>
          )}

          {children}
        </div>
      </div>
    </section>
  );
}
