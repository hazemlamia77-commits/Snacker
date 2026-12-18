import { ArrowUpRight, Instagram, LockKeyhole, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Brand } from './ui';

export default function Footer({ onNavigate, onCrm }: { onNavigate: (section: string) => void; onCrm: () => void }) {
  const { t } = useApp();
  return (
    <footer className="site-footer">
      <div className="shell footer-top"><div className="footer-brand"><Brand onClick={() => onNavigate('home')} light /><p>{t('footerText')}</p><a href="https://www.instagram.com/snacker_off/" target="_blank" rel="noreferrer" className="footer-social"><Instagram size={17} />@snacker_off<ArrowUpRight size={14} /></a></div><div className="footer-links"><div><strong>{t('navMenu')}</strong><button onClick={() => onNavigate('menu')}>{t('exploreMenu')}</button><button onClick={() => onNavigate('featured')}>{t('featuredEyebrow')}</button></div><div><strong>{t('navReserve')}</strong><button onClick={() => onNavigate('reservation')}>{t('bookTable')}</button><button onClick={onCrm}><LockKeyhole size={13} />{t('navCrm')}</button></div><div><strong>{t('navContact')}</strong><span><MapPin size={13} />{t('addressValue')}</span><a href="https://www.instagram.com/snacker_off/" target="_blank" rel="noreferrer"><Instagram size={13} />@snacker_off</a></div></div></div>
      <div className="shell footer-bottom"><span>{t('footerRights')}</span><span>{t('footerDemo')}</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button></div>
    </footer>
  );
}
