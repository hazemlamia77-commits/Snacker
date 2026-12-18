import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarDays, ChevronDown, Globe2, LockKeyhole, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { languageLabels, languageShort } from '../lib/i18n';
import { LANGUAGES, type Lang } from '../types';
import { Brand } from './ui';

export default function Header({ onNavigate, onCrm }: { onNavigate: (section: string) => void; onCrm: () => void }) {
  const { lang, setLang, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (section: string) => {
    setMobileOpen(false);
    setLanguageOpen(false);
    onNavigate(section);
  };

  const links = [
    ['home', t('navHome')],
    ['menu', t('navMenu')],
    ['story', t('navStory')],
    ['reservation', t('navReserve')],
    ['contact', t('navContact')],
  ];

  return (
    <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
      <div className="header-inner shell">
        <Brand onClick={() => go('home')} light />
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}</button>)}
        </nav>
        <div className="header-actions">
          <div className="language-picker">
            <button className="language-trigger" onClick={() => setLanguageOpen((open) => !open)} aria-expanded={languageOpen}>
              <Globe2 size={16} /><span>{languageShort[lang]}</span><ChevronDown size={13} className={languageOpen ? 'rotate-180' : ''} />
            </button>
            <AnimatePresence>
              {languageOpen && (
                <motion.div className="language-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
                  {LANGUAGES.map((item: Lang) => (
                    <button key={item} className={lang === item ? 'active' : ''} onClick={() => { setLang(item); setLanguageOpen(false); }}>
                      <span>{languageShort[item]}</span>{languageLabels[item]}{lang === item && <i />}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button className="header-crm" onClick={onCrm}><LockKeyhole size={15} /><span>{t('navCrm')}</span></button>
          <button className="button button-gold header-book" onClick={() => go('reservation')}><CalendarDays size={16} /><span>{t('bookTable')}</span></button>
          <button className="mobile-menu-button icon-button" onClick={() => setMobileOpen((open) => !open)} aria-label={t('crmMobileMenu')}>{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
            <div className="shell mobile-nav-inner">
              {links.map(([id, label]) => <button key={id} onClick={() => go(id)}>{label}<span>↗</span></button>)}
              <button onClick={() => { setMobileOpen(false); onCrm(); }}><LockKeyhole size={17} />{t('navCrm')}</button>
              <div className="mobile-languages">
                {LANGUAGES.map((item) => <button key={item} className={lang === item ? 'active' : ''} onClick={() => setLang(item)}>{languageShort[item]}</button>)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
