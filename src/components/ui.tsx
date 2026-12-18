import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Brand({ onClick, light = false, compact = false }: { onClick?: () => void; light?: boolean; compact?: boolean }) {
  const { t } = useApp();
  return (
    <button className={`brand ${light ? 'brand-light' : ''} ${compact ? 'brand-compact' : ''}`} onClick={onClick} aria-label="Snacker home">
      <span className="brand-mark"><img src="/images/arch-mark.png" alt="" /></span>
      <span className="brand-type">
        <strong>SNACKER</strong>
        <small>{t('brandTag')}</small>
      </span>
    </button>
  );
}

export function SectionHeading({ eyebrow, title, description, light = false, align = 'start' }: { eyebrow: string; title: string; description?: string; light?: boolean; align?: 'start' | 'center' }) {
  return (
    <motion.div
      className={`section-heading section-heading-${align} ${light ? 'section-heading-light' : ''}`}
      initial={{ opacity: 1, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="eyebrow"><span className="eyebrow-line" />{eyebrow}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

export function Modal({ open, onClose, children, className = '', label }: { open: boolean; onClose: () => void; children: ReactNode; className?: string; label: string }) {
  const { t } = useApp();
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
          <motion.div
            className={`modal-panel ${className}`}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
          >
            <button className="modal-close icon-button" onClick={onClose} aria-label={t('close')}><X size={19} /></button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Toast() {
  const { toast, t } = useApp();
  return (
    <AnimatePresence>
      {toast && (
        <motion.div className="toast" role="status" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }}>
          <CheckCircle2 size={19} />
          <span>{toast}</span>
          <span className="toast-label">{t('crmLiveDemo')}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function StatusPill({ status, label }: { status: string; label: string }) {
  return <span className={`status-pill status-${status}`}><span className="status-dot" />{label}</span>;
}

export function Field({ label, required, children, hint }: { label: string; required?: boolean; children: ReactNode; hint?: string }) {
  return <label className="field"><span className="field-label">{label}{required && <b> *</b>}</span>{children}{hint && <small className="field-hint">{hint}</small>}</label>;
}

export function formatDate(value: string, lang: string, options?: Intl.DateTimeFormatOptions): string {
  if (!value) return '—';
  const date = new Date(`${value.slice(0, 10)}T12:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-DZ' : lang === 'fr' ? 'fr-FR' : lang === 'tr' ? 'tr-TR' : 'en-GB', options ?? { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}

export function initials(name: string): string {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}
