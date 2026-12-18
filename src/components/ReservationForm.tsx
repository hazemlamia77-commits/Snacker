import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CalendarDays, Check, CheckCircle2, Clock3, Minus, Phone, Plus, Users } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dateOffset } from '../data/demo';
import type { Reservation } from '../types';
import { Field, formatDate } from './ui';

const times = ['11:30', '12:30', '13:30', '17:00', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'];
const occasionKeys: Record<string, string> = { birthday: 'occasionBirthday', business: 'occasionBusiness', family: 'occasionFamily', date: 'occasionDate', other: 'occasionOther' };

export default function ReservationForm({ onSuccess, successView = true, submitLabel }: { onSuccess?: (reservation: Reservation) => void; successView?: boolean; submitLabel?: string }) {
  const { lang, t, addReservation, notify } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', date: dateOffset(1), time: '19:30', guests: 2, occasion: '', notes: '' });
  const [error, setError] = useState('');
  const [created, setCreated] = useState<Reservation | null>(null);

  const update = (key: keyof typeof form, value: string | number) => setForm((current) => ({ ...current, [key]: value }));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[0-9+\s()-]{8,}$/.test(form.phone.trim()) || !form.date || !form.time) {
      setError(t('reservationRequired'));
      return;
    }
    setError('');
    const reservation = addReservation({ ...form, name: form.name.trim(), phone: form.phone.trim() });
    setCreated(reservation);
    notify(t('reservationAdded'));
    onSuccess?.(reservation);
    if (!successView) setForm({ name: '', phone: '', date: dateOffset(1), time: '19:30', guests: 2, occasion: '', notes: '' });
  };

  if (created && successView) {
    return (
      <div className="reservation-success">
        <div className="success-icon"><CheckCircle2 size={34} /></div>
        <div className="eyebrow"><span className="eyebrow-line" />{t('reservationReference')}</div>
        <h3>{t('reservationSuccessTitle')}</h3>
        <p>{t('reservationSuccessText', { name: created.name, reference: created.id })}</p>
        <div className="success-reference"><span>{t('reservationReference')}</span><strong>{created.id}</strong></div>
        <div className="success-summary"><span><CalendarDays size={16} />{formatDate(created.date, lang)}</span><span><Clock3 size={16} />{created.time}</span><span><Users size={16} />{t('crmGuestCount', { count: created.guests })}</span></div>
        <div className="success-actions"><button className="button button-dark" onClick={() => setCreated(null)}>{t('makeAnother')}<ArrowUpRight size={16} /></button><a className="button button-outline" href="tel:+213550584862"><Phone size={16} />{t('callUs')}</a></div>
      </div>
    );
  }

  return (
    <form className="reservation-form" onSubmit={submit}>
      <div className="form-grid two-columns">
        <Field label={t('name')} required><input value={form.name} onChange={(event) => update('name', event.target.value)} placeholder={t('namePlaceholder')} autoComplete="name" /></Field>
        <Field label={t('phone')} required><input value={form.phone} onChange={(event) => update('phone', event.target.value)} placeholder={t('phonePlaceholder')} autoComplete="tel" inputMode="tel" /></Field>
        <Field label={t('date')} required><input type="date" min={dateOffset(0)} value={form.date} onChange={(event) => update('date', event.target.value)} /></Field>
        <Field label={t('guests')} required><div className="guest-stepper"><button type="button" onClick={() => update('guests', Math.max(1, form.guests - 1))} aria-label="Minus"><Minus size={15} /></button><span><Users size={15} /><b>{form.guests}</b></span><button type="button" onClick={() => update('guests', Math.min(20, form.guests + 1))} aria-label="Plus"><Plus size={15} /></button></div></Field>
      </div>
      <Field label={t('time')} required><div className="time-slots">{times.map((time) => <button type="button" key={time} className={form.time === time ? 'selected' : ''} onClick={() => update('time', time)}>{time}{form.time === time && <Check size={12} />}</button>)}</div></Field>
      <div className="form-grid two-columns">
        <Field label={t('occasion')}><select value={form.occasion} onChange={(event) => update('occasion', event.target.value)}><option value="">{t('selectOccasion')}</option>{Object.entries(occasionKeys).map(([value, key]) => <option key={value} value={value}>{t(key)}</option>)}</select></Field>
        <Field label={t('notes')}><input value={form.notes} onChange={(event) => update('notes', event.target.value)} placeholder={t('notesPlaceholder')} /></Field>
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="button button-gold button-large reservation-submit" type="submit">{submitLabel || t('submitReservation')}<ArrowUpRight size={18} /></button>
      <p className="form-privacy"><Check size={13} />{t('footerDemo')}</p>
    </form>
  );
}
