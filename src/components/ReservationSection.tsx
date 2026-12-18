import { motion } from 'framer-motion';
import { ArrowUpRight, CalendarCheck, Check, Clock3, MapPin, MessageCircle, Phone, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ReservationForm from './ReservationForm';
import { SectionHeading } from './ui';

export default function ReservationSection() {
  const { t } = useApp();
  return (
    <section className="reservation-section section-pad" id="reservation">
      <div className="reservation-pattern" />
      <div className="shell reservation-grid">
        <motion.div className="reservation-intro" initial={{ opacity: 1, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.7 }}>
          <SectionHeading eyebrow={t('reservationEyebrow')} title={t('reservationTitle')} description={t('reservationDescription')} light />
          <div className="reservation-perks">
            <div><span><CalendarCheck size={19} /></span><p>{t('reservationPerk1')}</p><Check size={16} /></div>
            <div><span><ShieldCheck size={19} /></span><p>{t('reservationPerk2')}</p><Check size={16} /></div>
            <div><span><Phone size={19} /></span><p>{t('reservationPerk3')}</p><Check size={16} /></div>
          </div>
          <div className="reservation-contact-card"><div className="contact-card-icon"><MessageCircle size={22} /></div><div><small>{t('phoneLabel')}</small><a href="tel:+213550584862" dir="ltr">0550 58 48 62</a><a href="tel:+213559110182" dir="ltr">0559 11 01 82</a></div><a className="contact-card-arrow" href="https://wa.me/213550584862" target="_blank" rel="noreferrer" aria-label="WhatsApp"><ArrowUpRight size={19} /></a></div>
          <div className="reservation-mini-note"><Sparkles size={15} /><span>{t('reservationSideText')}</span></div>
        </motion.div>
        <motion.div className="reservation-form-card" initial={{ opacity: 1, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: 0.1 }}>
          <div className="form-card-heading"><div><span className="form-card-kicker"><Clock3 size={14} />{t('openNow')}</span><h3>{t('reservationFormTitle')}</h3></div><span className="form-card-icon"><Users size={22} /></span></div>
          <ReservationForm />
        </motion.div>
      </div>
      <div className="shell reservation-bottom"><span><MapPin size={15} />{t('addressValue')}</span><span>{t('reservationSideTitle')}</span></div>
    </section>
  );
}
