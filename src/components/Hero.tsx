import { Component, lazy, Suspense, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Sparkles, Star } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { menuItems } from '../data/menu';

const HeroScene = lazy(() => import('./HeroScene'));

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed ? <div className="hero-scene hero-scene-fallback" /> : this.props.children;
  }
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero({ onNavigate }: { onNavigate: (section: string) => void }) {
  const { t } = useApp();
  return (
    <>
      <section className="hero" id="home">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="ornament-pattern" />
        <div className="shell hero-grid">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }}>
            <div className="eyebrow hero-eyebrow"><span className="eyebrow-line" />{t('heroEyebrow')}</div>
            <h1>{t('heroTitleA')} <em>{t('heroTitleAccent')}</em> {t('heroTitleB')}</h1>
            <p className="hero-description">{t('heroDescription')}</p>
            <div className="hero-actions">
              <button className="button button-gold button-large" onClick={() => onNavigate('reservation')}>{t('heroPrimary')}<ArrowUpRight size={18} /></button>
              <button className="button button-ghost button-large" onClick={() => onNavigate('menu')}>{t('heroSecondary')}<span className="button-arrow">↗</span></button>
            </div>
            <div className="hero-note"><span className="note-check"><Check size={12} strokeWidth={3} /></span>{t('heroNote')}</div>
            <div className="hero-proof">
              <div className="avatar-stack"><span>AB</span><span>YH</span><span>SM</span><span>+</span></div>
              <div><div className="stars"><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /><Star size={13} fill="currentColor" /></div><small>4.9 · {t('heroStatRating')}</small></div>
            </div>
          </motion.div>

          <motion.div className="hero-visual" initial={{ opacity: 0, x: 45, rotate: 2 }} animate={{ opacity: 1, x: 0, rotate: 0 }} transition={{ duration: 1.1, delay: 0.12, ease }}>
            <div className="hero-image-frame">
              <img src="/images/hero-feast.jpg" alt="Snacker Turkish grill and fast food selection" />
              <div className="hero-image-overlay" />
              <div className="hero-image-caption"><span>01 /</span><strong>{t('heroCardTitle')}</strong><small>{t('heroCardText')}</small></div>
            </div>
            <div className="hero-open-pill"><span className="live-dot" />{t('openNow')}</div>
            <SceneBoundary><Suspense fallback={<div className="hero-scene hero-scene-fallback" />}><HeroScene /></Suspense></SceneBoundary>
            <motion.div className="hero-floating-card" animate={{ y: [0, -9, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <span className="floating-icon"><Sparkles size={18} /></span>
              <div><small>{t('heroCardLabel')}</small><strong>{t('heroCardTitle')}</strong></div>
            </motion.div>
            <div className="hero-stamp"><span>SNACKER</span><small>EST. · BATNA</small></div>
          </motion.div>
        </div>
        <div className="shell hero-bottom">
          <div className="hero-stats">
            <div><strong>{menuItems.length}</strong><span>{t('heroStatDishes')}</span></div>
            <i />
            <div><strong>04</strong><span>{t('heroStatLanguages')}</span></div>
            <i />
            <div><strong>4.9<sup>★</sup></strong><span>{t('heroStatRating')}</span></div>
          </div>
          <button className="scroll-cue" onClick={() => onNavigate('featured')}><span>{t('scrollDiscover')}</span><ArrowDown size={16} /></button>
        </div>
      </section>
      <div className="marquee" aria-hidden="true"><div className="marquee-track">
        {Array.from({ length: 2 }).map((_, index) => <div className="marquee-group" key={index}><span>TURKISH GRILL</span><b>✦</b><span>SMASH BURGERS</span><b>✦</b><span>SHAWARMA</span><b>✦</b><span>MOCKTAILS</span><b>✦</b><span>DESSERTS</span><b>✦</b><span>BY HÔTEL CH</span><b>✦</b></div>)}
      </div></div>
    </>
  );
}
