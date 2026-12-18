import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Eye, EyeOff, Globe2, LockKeyhole, ShieldCheck, Sparkles, UserRound } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { languageShort } from '../lib/i18n';
import { LANGUAGES } from '../types';
import { Brand, Field } from './ui';

export default function CRMLogin({ onBack, onSuccess }: { onBack: () => void; onSuccess: () => void }) {
  const { t, lang, setLang, login } = useApp();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('snacker2026');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    window.setTimeout(() => {
      if (login(username, password)) onSuccess();
      else setError(t('invalidLogin'));
      setLoading(false);
    }, 450);
  };

  return (
    <main className="crm-login-page">
      <section className="crm-login-visual">
        <img src="/images/hero-feast.jpg" alt="" className="crm-login-bg" />
        <div className="crm-login-overlay" />
        <div className="ornament-pattern" />
        <div className="crm-login-visual-top"><Brand onClick={onBack} light /><button className="back-site-button" onClick={onBack}><ArrowLeft size={16} />{t('backToSite')}</button></div>
        <div className="crm-login-quote"><div className="eyebrow"><span className="eyebrow-line" />{t('crmDemoBadge')}</div><h1>{t('heroCardTitle')}<br /><em>{t('heroCardText')}</em></h1><p>{t('storyTextA')}</p><div className="crm-login-points"><span><Check size={14} />{t('crmReservations')}</span><span><Check size={14} />{t('crmCustomers')}</span><span><Check size={14} />{t('crmSales')}</span><span><Check size={14} />{t('crmInventory')}</span></div></div>
        <div className="crm-login-visual-bottom"><span><Sparkles size={15} />SNACKER · BY HÔTEL CH</span><span>BATNA · DZ</span></div>
      </section>
      <section className="crm-login-form-side">
        <div className="crm-login-language"><Globe2 size={16} /><div>{LANGUAGES.map((item) => <button key={item} className={lang === item ? 'active' : ''} onClick={() => setLang(item)}>{languageShort[item]}</button>)}</div></div>
        <motion.div className="crm-login-form-wrap" initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
          <div className="crm-login-mobile-brand"><Brand onClick={onBack} /></div>
          <div className="crm-lock-icon"><LockKeyhole size={25} /></div>
          <div className="eyebrow"><span className="eyebrow-line" />{t('navCrm')}</div>
          <h2>{t('crmLoginTitle')}</h2>
          <p className="crm-login-subtitle">{t('crmLoginSubtitle')}</p>
          <form onSubmit={submit} className="crm-login-form">
            <Field label={t('username')} required><div className="input-with-icon"><UserRound size={17} /><input value={username} onChange={(event) => setUsername(event.target.value)} placeholder={t('usernamePlaceholder')} autoComplete="username" /></div></Field>
            <Field label={t('password')} required><div className="input-with-icon"><LockKeyhole size={17} /><input type={showPassword ? 'text' : 'password'} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={t('passwordPlaceholder')} autoComplete="current-password" /><button type="button" className="password-toggle" onClick={() => setShowPassword((current) => !current)} aria-label={showPassword ? t('crmPasswordHide') : t('crmPasswordShow')}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div></Field>
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-dark button-large crm-login-submit" type="submit" disabled={loading}>{loading ? <span className="spinner" /> : <LockKeyhole size={17} />}{t('login')}<ArrowRight size={17} /></button>
          </form>
          <div className="demo-credentials"><div><span><ShieldCheck size={17} /></span><strong>{t('demoCredentials')}</strong></div><p>{t('demoHint')}</p><code>admin <i>/</i> snacker2026</code></div>
          <p className="crm-secure-note">{t('crmSecureNote')}</p>
        </motion.div>
        <div className="crm-login-footer"><span>{t('crmLoginFooter')}</span><button onClick={onBack}>{t('backToSite')} ↗</button></div>
      </section>
    </main>
  );
}
