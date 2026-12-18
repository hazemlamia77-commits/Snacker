import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useApp } from './context/AppContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Featured from './components/Featured';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import { Contact, Story } from './components/StoryContact';
import Footer from './components/Footer';
import { Toast } from './components/ui';

const CRMLogin = lazy(() => import('./components/CRMLogin'));
const CRMDashboard = lazy(() => import('./components/CRMDashboard'));

type Route = 'site' | 'crm';

function routeFromHash(): Route {
  return window.location.hash.replace('#', '') === 'crm' ? 'crm' : 'site';
}

export default function App() {
  const { isAuthenticated, t } = useApp();
  const [route, setRoute] = useState<Route>(routeFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = routeFromHash();
      setRoute(nextRoute);
      if (nextRoute === 'crm') window.scrollTo({ top: 0 });
      else {
        const section = window.location.hash.replace('#', '') || 'home';
        window.setTimeout(() => {
          if (section === 'home') window.scrollTo({ top: 0, behavior: 'smooth' });
          else document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    const initialSection = window.location.hash.replace('#', '');
    if (initialSection && initialSection !== 'crm') window.setTimeout(() => document.getElementById(initialSection)?.scrollIntoView({ behavior: 'smooth' }), 120);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (section: string) => {
    if (route !== 'site') {
      window.location.hash = section;
      setRoute('site');
      window.setTimeout(() => document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' }), 100);
      return;
    }
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${section}`);
  };

  const openCrm = () => {
    window.location.hash = 'crm';
    setRoute('crm');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backToSite = () => {
    window.location.hash = 'home';
    setRoute('site');
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 80);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {route === 'crm' ? (
          <motion.div key="crm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Suspense fallback={<div className="route-loading"><span className="spinner" /></div>}>
              {isAuthenticated ? <CRMDashboard onBack={backToSite} /> : <CRMLogin onBack={backToSite} onSuccess={() => setRoute('crm')} />}
            </Suspense>
          </motion.div>
        ) : (
          <motion.div key="site" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
            <Header onNavigate={navigate} onCrm={openCrm} />
            <main>
              <Hero onNavigate={navigate} />
              <Featured onNavigate={navigate} />
              <MenuSection onNavigate={navigate} />
              <ReservationSection />
              <Story />
              <Contact />
            </main>
            <Footer onNavigate={navigate} onCrm={openCrm} />
            <a className="floating-whatsapp" href="https://wa.me/213550584862" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={22} /><span>{t('callUs')}</span></a>
          </motion.div>
        )}
      </AnimatePresence>
      <Toast />
    </>
  );
}
