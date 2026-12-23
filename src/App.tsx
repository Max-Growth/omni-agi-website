/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PlatformHighlights } from './components/PlatformHighlights';
import { StockSignalSection } from './components/StockSignalSection';
import { AgentsSection } from './components/AgentsSection';
import { AutomationSection } from './components/AutomationSection';
import { BusinessRadarSection } from './components/BusinessRadarSection';
import { YouTubeAutomationSection } from './components/YouTubeAutomationSection';
import { WorkflowVisualizer } from './components/WorkflowVisualizer';
import { WhyOmniSection } from './components/WhyOmniSection';
import { FinalCtaFooter } from './components/FinalCtaFooter';
import { InfoModal } from './components/InfoModal';
import {
  AboutPage,
  FaqPage,
  PrivacyPolicyPage,
  TermsOfServicePage,
} from './components/LegalPages';
import { DeleteAccountPage } from './components/DeleteAccountPage';
import type { ModalType, PageRoute } from './data/platformData';

function routeFromLocation(): PageRoute {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'privacy' || hash === 'privacy-policy') return 'privacy';
  if (hash === 'terms' || hash === 'terms-of-service') return 'terms';
  if (hash === 'delete-account' || hash === 'account-deletion' || hash === 'deleteaccount') {
    return 'delete-account';
  }
  if (hash === 'about') return 'about';
  if (hash === 'faq') return 'faq';

  const pathname = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (pathname === 'privacy' || pathname === 'privacy-policy') return 'privacy';
  if (pathname === 'terms' || pathname === 'terms-of-service') return 'terms';
  if (pathname === 'delete-account' || pathname === 'account-deletion' || pathname === 'deleteaccount') {
    return 'delete-account';
  }
  if (pathname === 'about') return 'about';
  if (pathname === 'faq') return 'faq';

  return 'home';
}

const ROUTE_PATHS: Record<PageRoute, string> = {
  home: '#/',
  about: '#/about',
  faq: '#/faq',
  privacy: '#/privacy',
  terms: '#/terms',
  'delete-account': '#/delete-account',
};

export default function App() {
  const [page, setPage] = useState<PageRoute>(() => routeFromLocation());
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  useEffect(() => {
    const onRouteChange = () => {
      const hash = window.location.hash;
      // Preserve in-page section anchors (#stock-signal, #ai-agents, etc.) on Home
      if (hash.startsWith('#/') || hash === '' || hash === '#top') {
        setPage(routeFromLocation());
      }
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  const navigateTo = (target: PageRoute) => {
    setPage(target);
    if (window.location.hash !== ROUTE_PATHS[target]) {
      window.history.pushState(null, '', ROUTE_PATHS[target]);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar
        currentPage={page}
        onNavigate={navigateTo}
        onOpenModal={setActiveModal}
      />

      <main>
        {page === 'home' && (
          <>
            <HeroSection onOpenModal={setActiveModal} />
            <PlatformHighlights />
            <StockSignalSection onOpenModal={setActiveModal} />
            <AgentsSection onOpenModal={setActiveModal} />
            <AutomationSection onOpenModal={setActiveModal} />
            <BusinessRadarSection onOpenModal={setActiveModal} />
            <YouTubeAutomationSection onOpenModal={setActiveModal} />
            <WorkflowVisualizer />
            <WhyOmniSection />
          </>
        )}

        {page === 'about' && (
          <AboutPage onBack={() => navigateTo('home')} onOpenModal={setActiveModal} />
        )}

        {page === 'faq' && (
          <FaqPage onBack={() => navigateTo('home')} onOpenModal={setActiveModal} />
        )}

        {page === 'privacy' && (
          <PrivacyPolicyPage onBack={() => navigateTo('home')} onOpenModal={setActiveModal} />
        )}

        {page === 'terms' && (
          <TermsOfServicePage onBack={() => navigateTo('home')} onOpenModal={setActiveModal} />
        )}

        {page === 'delete-account' && (
          <DeleteAccountPage
            onBack={() => navigateTo('home')}
            onNavigate={navigateTo}
            onOpenModal={setActiveModal}
          />
        )}
      </main>

      <FinalCtaFooter
        onNavigate={navigateTo}
        onOpenModal={setActiveModal}
        showCtaBanner={page === 'home'}
      />

      <InfoModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  );
}
