import React, { Suspense, lazy, useState } from 'react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SermaDataProvider } from './context/SermaDataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RouteSeo from './components/RouteSeo';
import HomePage from './pages/HomePage';
import DottedGlobeIcon from './components/DottedGlobeIcon';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage'));
const TeamPage = lazy(() => import('./pages/TeamPage'));
const EstimatorPage = lazy(() => import('./pages/EstimatorPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const AdminPage = lazy(() => import('./pages/AdminPage'));
const AIAssistantModal = lazy(() => import('./components/AIAssistantModal'));

function PageLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-3">
        <div className="w-9 h-9 rounded-full border-3 border-slate-200 border-t-red-600 animate-spin" />
        <span className="text-xs font-semibold text-slate-500">Chargement SERMA BTP…</span>
      </div>
    </div>
  );
}

function MainContent() {
  const { currentPath, navigate } = useRouter();
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [isGlobeLaunching, setIsGlobeLaunching] = useState(false);
  const [isGlobeHovered, setIsGlobeHovered] = useState(false);

  const handleTriggerAI = () => {
    if (isAIOpen) return;
    setIsGlobeLaunching(true);
    setTimeout(() => {
      setIsAIOpen(true);
      setIsGlobeLaunching(false);
    }, 420);
  };

  const renderCurrentPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onOpenAI={handleTriggerAI} onOpenEstimator={() => navigate('/devis')} />;
      case '/a-propos':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/realisations':
        return <PortfolioPage />;
      case '/equipe':
        return <TeamPage />;
      case '/devis':
        return <EstimatorPage />;
      case '/contact':
        return <ContactPage />;
      case '/admin':
        return <AdminPage />;
      default:
        return <HomePage onOpenAI={handleTriggerAI} onOpenEstimator={() => navigate('/devis')} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-800 flex flex-col justify-between selection:bg-red-600 selection:text-white">
      <RouteSeo />
      <Navbar />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <div key={currentPath} className="animate-page-enter">
            {renderCurrentPage()}
          </div>
        </Suspense>
      </main>

      <Footer />

      {isAIOpen && (
        <Suspense fallback={null}>
          <AIAssistantModal
            isOpen={isAIOpen}
            onClose={() => setIsAIOpen(false)}
          />
        </Suspense>
      )}

      {!isAIOpen && currentPath !== '/admin' && (
        <div className="print:hidden fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-40 group">
          <div
            className={`absolute bottom-full right-2 mb-2 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-semibold tracking-wide border border-red-500/40 shadow-xl whitespace-nowrap transition-all duration-300 pointer-events-none ${
              isGlobeHovered && !isGlobeLaunching
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2'
            }`}
          >
            <span className="inline-block w-2 h-2 rounded-full bg-red-500 mr-1.5 animate-pulse" />
            Assistant technique SERMA BTP
          </div>

          <button
            type="button"
            onClick={handleTriggerAI}
            onMouseEnter={() => setIsGlobeHovered(true)}
            onMouseLeave={() => setIsGlobeHovered(false)}
            aria-label="Ouvrir l'assistant technique SERMA BTP"
            title="Assistant technique SERMA BTP"
            className={`relative w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-transparent border-0 p-0 flex items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none select-none ${
              isGlobeLaunching ? 'scale-125' : 'hover:scale-105 active:scale-95'
            }`}
            style={{
              filter: 'drop-shadow(0 8px 20px rgba(185, 28, 28, 0.28))',
            }}
          >
            <span className="absolute inset-2 rounded-full border border-red-500/25 animate-globe-aura pointer-events-none" />

            {isGlobeLaunching && (
              <>
                <span className="absolute inset-0 rounded-full border-2 border-red-600 animate-globe-launch-ring1 pointer-events-none" />
                <span className="absolute inset-0 rounded-full border border-red-400/80 animate-globe-launch-ring2 pointer-events-none" />
              </>
            )}

            <div className={isGlobeLaunching ? 'animate-globe-launch-warp' : ''}>
              <DottedGlobeIcon
                size={76}
                isAnimating={isGlobeHovered}
                isTriggering={isGlobeLaunching}
                color="#dc2626"
                secondaryColor="#0f172a"
                highlightColor="#ef4444"
              />
            </div>
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <SermaDataProvider>
      <RouterProvider>
        <MainContent />
      </RouterProvider>
    </SermaDataProvider>
  );
}
