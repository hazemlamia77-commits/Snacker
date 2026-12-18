import { useEffect, useState, type FormEvent } from 'react';
import { PackagePlus, Plus, UserRound, WalletCards } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dateOffset } from '../data/demo';
import type { InventoryItem } from '../types';
import { Field, Modal } from './ui';

export function CustomerFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, addCustomer, notify } = useApp();
  const [form, setForm] = useState({ name: '', phone: '', segment: 'new' as 'new' | 'regular' | 'vip' });
  const [error, setError] = useState('');
  useEffect(() => { if (open) { setForm({ name: '', phone: '', segment: 'new' }); setError(''); } }, [open]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^[0-9+\s()-]{8,}$/.test(form.phone.trim())) { setError(t('crmRequired')); return; }
    addCustomer({ name: form.name.trim(), phone: form.phone.trim(), segment: form.segment });
    notify(t('crmCustomerAdded'));
    onClose();
  };
  return <Modal open={open} onClose={onClose} label={t('crmNewCustomer')} className="crm-form-modal"><div className="crm-modal-heading"><span className="crm-modal-icon"><UserRound size={22} /></span><div><span className="eyebrow">{t('crmCustomers')}</span><h3>{t('crmNewCustomer')}</h3></div></div><form onSubmit={submit} className="crm-modal-form"><Field label={t('name')} required><input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder={t('namePlaceholder')} /></Field><Field label={t('phone')} required><input value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder={t('phonePlaceholder')} inputMode="tel" /></Field><Field label={t('crmSegment')}><select value={form.segment} onChange={(event) => setForm({ ...form, segment: event.target.value as typeof form.segment })}><option value="new">{t('crmNew')}</option><option value="regular">{t('crmRegular')}</option><option value="vip">{t('crmVip')}</option></select></Field>{error && <p className="form-error">{error}</p>}<button className="button button-dark button-large" type="submit"><Plus size={17} />{t('crmSaveCustomer')}</button></form></Modal>;
}

export function SaleFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, customers, addSale, notify } = useApp();
  const [form, setForm] = useState({ customer: 'Walk-in', items: '', total: '', date: dateOffset(0), payment: 'cash' as 'cash' | 'card', status: 'paid' as 'paid' | 'pending' });
  const [error, setError] = useState('');
  useEffect(() => { if (open) { setForm({ customer: 'Walk-in', items: '', total: '', date: dateOffset(0), payment: 'cash', status: 'paid' }); setError(''); } }, [open]);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!form.customer.trim() || !form.items.trim() || !Number.isFinite(Number(form.total)) || Number(form.total) <= 0 || !form.date) { setError(t('crmRequired')); return; }
    addSale({ customer: form.customer.trim(), items: form.items.trim(), total: Number(form.total), date: form.date, payment: form.payment, status: form.status });
    notify(t('crmSaleAdded'));
    onClose();
  };
  return <Modal open={open} onClose={onClose} label={t('crmNewSale')} className="crm-form-modal"><div className="crm-modal-heading"><span className="crm-modal-icon"><WalletCards size={22} /></span><div><span className="eyebrow">{t('crmSales')}</span><h3>{t('crmNewSale')}</h3></div></div><form onSubmit={submit} className="crm-modal-form"><Field label={t('crmCustomer')} required><input list="crm-customer-list" value={form.customer} onChange={(event) => setForm({ ...form, customer: event.target.value })} /><datalist id="crm-customer-list"><option value="Walk-in" />{customers.map((customer) => <option key={customer.id} value={customer.name} />)}</datalist></Field><Field label={t('crmItems')} required><textarea rows={3} value={form.items} onChange={(event) => setForm({ ...form, items: event.target.value })} placeholder="Smash burger · Iced coffee" /></Field><div className="form-grid two-columns"><Field label={t('crmAmount')} required><input type="number" min="1" value={form.total} onChange={(event) => setForm({ ...form, total: event.target.value })} placeholder="1500" /></Field><Field label={t('crmDate')} required><input type="date" value={form.date} onChange={(event) => setForm({ ...form, date: event.target.value })} /></Field><Field label={t('crmPayment')}><select value={form.payment} onChange={(event) => setForm({ ...form, payment: event.target.value as 'cash' | 'card' })}><option value="cash">{t('crmCash')}</option><option value="card">{t('crmCard')}</option></select></Field><Field label={t('crmPaymentStatus')}><select value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value as 'paid' | 'pending' })}><option value="paid">{t('crmPaid')}</option><option value="pending">{t('crmUnpaid')}</option></select></Field></div>{error && <p className="form-error">{error}</p>}<button className="button button-dark button-large" type="submit"><Plus size={17} />{t('crmSaveSale')}</button></form></Modal>;
}

export function RestockModal({ item, onClose }: { item: InventoryItem | null; onClose: () => void }) {
  const { t, lang, restockItem, notify } = useApp();
  const [quantity, setQuantity] = useState(5);
  useEffect(() => setQuantity(5), [item?.id]);
  if (!item) return <Modal open={false} onClose={onClose} label={t('crmRestock')}><span /></Modal>;
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!Number.isFinite(quantity) || quantity <= 0) return;
    restockItem(item.id, quantity);
    notify(t('crmRestocked'));
    onClose();
  };
  return <Modal open={Boolean(item)} onClose={onClose} label={t('crmRestock')} className="crm-form-modal crm-restock-modal"><div className="crm-modal-heading"><span className="crm-modal-icon"><PackagePlus size={22} /></span><div><span className="eyebrow">{t('crmInventory')}</span><h3>{t('crmRestock')}</h3></div></div><div className="restock-product"><strong>{item.name[lang]}</strong><span>{item.category[lang]} · {item.stock} {item.unit[lang]}</span></div><form onSubmit={submit} className="crm-modal-form"><Field label={t('crmQuantity')} required><input type="number" min="1" value={quantity} onChange={(event) => setQuantity(Number(event.target.value))} /></Field><div className="restock-preview"><span>{t('crmStock')}</span><strong>{item.stock} → {item.stock + (Number.isFinite(quantity) ? Math.max(0, quantity) : 0)} {item.unit[lang]}</strong></div><button className="button button-dark button-large" type="submit"><PackagePlus size={17} />{t('crmRestock')}</button></form></Modal>;
}
