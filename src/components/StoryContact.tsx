import { motion } from 'framer-motion';
import { ArrowUpRight, Clock3, Coffee, Flame, Instagram, Leaf, MapPin, Phone, Sparkles, UtensilsCrossed } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SectionHeading } from './ui';

export function Story() {
  const { t } = useApp();
  const points = [
    { icon: <Flame size={20} />, label: t('storyPoint1'), number: '01' },
    { icon: <UtensilsCrossed size={20} />, label: t('storyPoint2'), number: '02' },
    { icon: <Coffee size={20} />, label: t('storyPoint3'), number: '03' },
  ];
  return (
    <section className="story-section section-pad" id="story">
      <div className="shell story-grid">
        <motion.div className="story-visual" initial={{ opacity: 1, x: -35 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}>
          <div className="story-image-frame"><img src="/images/interior.jpg" alt="Snacker restaurant interior" /><div className="story-image-overlay" /><span className="story-image-label">SNACKER · BATNA</span></div>
          <motion.div className="story-logo-card" animate={{ y: [0, -8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}><img src="/images/snacker-logo.jpg" alt="Snacker By Hôtel CH logo" /><span>{t('brandTag')}</span></motion.div>
          <div className="story-experience-tag"><Sparkles size={16} /><span>{t('heroCardLabel')}</span></div>
        </motion.div>
        <motion.div className="story-copy" initial={{ opacity: 1, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}>
          <SectionHeading eyebrow={t('storyEyebrow')} title={t('storyTitle')} />
          <p className="story-text">{t('storyTextA')}</p>
          <p className="story-text story-text-muted">{t('storyTextB')}</p>
          <div className="story-points">{points.map((point) => <div key={point.number} className="story-point"><span className="story-point-icon">{point.icon}</span><strong>{point.label}</strong><small>{point.number}</small></div>)}</div>
          <div className="story-stats"><div><strong>100%</strong><span>{t('storyStat1')}</span></div><div><strong>∞</strong><span>{t('storyStat2')}</span></div><div><strong>DZ</strong><span>{t('storyStat3')}</span></div></div>
        </motion.div>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useApp();
  return (
    <section className="contact-section section-pad" id="contact">
      <div className="contact-glow" />
      <div className="shell contact-grid">
        <div className="contact-copy"><SectionHeading eyebrow={t('contactEyebrow')} title={t('contactTitle')} description={t('contactText')} light />
          <div className="contact-details">
            <div className="contact-detail"><span><MapPin size={20} /></span><div><small>{t('address')}</small><strong>{t('addressValue')}</strong></div></div>
            <div className="contact-detail"><span><Clock3 size={20} /></span><div><small>{t('hours')}</small><strong>{t('hoursValue')}</strong><em>{t('hoursNote')}</em></div></div>
            <div className="contact-detail"><span><Phone size={20} /></span><div><small>{t('phoneLabel')}</small><a href="tel:+213550584862" dir="ltr">0550 58 48 62</a><a href="tel:+213559110182" dir="ltr">0559 11 01 82</a></div></div>
          </div>
          <div className="contact-actions"><a className="button button-gold" href="https://www.google.com/maps/search/?api=1&query=Hotel+Chaker+Batna" target="_blank" rel="noreferrer">{t('getDirections')}<ArrowUpRight size={17} /></a><a className="button button-ghost" href="https://www.instagram.com/snacker_off/" target="_blank" rel="noreferrer"><Instagram size={17} />{t('followInstagram')}</a></div>
        </div>
        <motion.div className="contact-map-wrap" initial={{ opacity: 1, scale: 0.94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8 }}>
          <div className="contact-map"><div className="map-road map-road-one" /><div className="map-road map-road-two" /><div className="map-road map-road-three" /><div className="map-block map-block-one" /><div className="map-block map-block-two" /><div className="map-block map-block-three" /><div className="map-pin"><span><MapPin size={25} fill="currentColor" /></span><i /></div><span className="map-label map-label-one">BATNA</span><span className="map-label map-label-two">HÔTEL CHAKER</span><span className="map-label map-label-three">SNACKER</span></div>
          <div className="map-card"><div className="map-card-mark"><img src="/images/arch-mark.png" alt="" /></div><div><small>{t('address')}</small><strong>Hôtel Chaker</strong><span>Batna · Algeria</span></div><a href="https://www.google.com/maps/search/?api=1&query=Hotel+Chaker+Batna" target="_blank" rel="noreferrer"><ArrowUpRight size={18} /></a></div>
        </motion.div>
      </div>
    </section>
  );
}
