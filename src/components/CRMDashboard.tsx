import { useMemo, useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';

import {
  ArrowLeft, ArrowUpRight, BarChart3, Bell, Boxes, CalendarCheck, CalendarDays, Check, CheckCircle2,
  ChevronDown, CircleDollarSign, Download, Eye, EyeOff, LayoutDashboard, LockKeyhole, LogOut,
  Menu, PackagePlus, Plus, ReceiptText, Search, Settings, ShoppingBag, SlidersHorizontal, Sparkles,
  Trash2, TrendingUp, UserRound, Users, UtensilsCrossed, WalletCards, XCircle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { dateOffset } from '../data/demo';
import { categoryLabels, formatPrice, itemName, menuItems } from '../data/menu';
import { languageShort } from '../lib/i18n';
import { LANGUAGES, type CategoryId, type InventoryItem, type ReservationStatus } from '../types';
import { CustomerFormModal, RestockModal, SaleFormModal } from './CRMForms';
import ReservationForm from './ReservationForm';
import { Brand, Field, Modal, StatusPill, formatDate, initials } from './ui';

type Section = 'overview' | 'reservations' | 'customers' | 'sales' | 'inventory' | 'menu' | 'settings';
type ModalName = 'reservation' | 'customer' | 'sale' | null;

const statusKeys: Record<ReservationStatus, string> = { pending: 'crmPending', confirmed: 'crmConfirmed', cancelled: 'crmCancelled', completed: 'crmCompleted' };
const sectionKeys: Record<Section, string> = { overview: 'crmOverview', reservations: 'crmReservations', customers: 'crmCustomers', sales: 'crmSales', inventory: 'crmInventory', menu: 'crmMenu', settings: 'crmSettings' };

function PageHeading({ eyebrow, title, text, actions }: { eyebrow?: string; title: string; text?: string; actions?: ReactNode }) {
  return <div className="crm-page-heading"><div>{eyebrow && <span className="crm-demo-badge">{eyebrow}</span>}<h1>{title}</h1>{text && <p>{text}</p>}</div>{actions && <div className="crm-page-actions">{actions}</div>}</div>;
}

function MetricCard({ icon, label, value, note, tone = 'gold' }: { icon: ReactNode; label: string; value: string; note: string; tone?: string }) {
  return <motion.div className={`crm-metric-card metric-${tone}`} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}><div className="metric-top"><span className="metric-icon">{icon}</span><span className="metric-trend"><TrendingUp size={13} />+8.4%</span></div><strong>{value}</strong><span className="metric-label">{label}</span><small>{note}</small></motion.div>;
}

function Progress({ value, tone = 'gold' }: { value: number; tone?: string }) {
  return <div className={`progress-track progress-${tone}`}><motion.span initial={{ width: 0 }} animate={{ width: `${Math.min(100, Math.max(0, value))}%` }} transition={{ duration: 0.8 }} /></div>;
}

export default function CRMDashboard({ onBack }: { onBack: () => void }) {
  const {
    lang, setLang, t, reservations, customers, sales, inventory, hiddenMenuIds, notify, notificationsEnabled, setNotificationsEnabled,
    updateReservationStatus, deleteReservation, deleteCustomer, deleteSale, toggleMenuItem,
    resetDemo, logout,
  } = useApp();
  const [active, setActive] = useState<Section>('overview');
  const [modal, setModal] = useState<ModalName>(null);
  const [restocking, setRestocking] = useState<InventoryItem | null>(null);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ReservationStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [mobileNav, setMobileNav] = useState(false);

  const money = (value: number) => formatPrice(value, lang);
  const paidSales = useMemo(() => sales.filter((sale) => sale.status === 'paid'), [sales]);
  const totalSales = useMemo(() => paidSales.reduce((sum, sale) => sum + sale.total, 0), [paidSales]);
  const today = dateOffset(0);
  const todayReservations = reservations.filter((reservation) => reservation.date === today && reservation.status !== 'cancelled');
  const averageBasket = paidSales.length ? totalSales / paidSales.length : 0;
  const lowStock = inventory.filter((item) => item.stock <= item.min);
  const weeklyData = useMemo(() => Array.from({ length: 7 }, (_, index) => {
    const date = dateOffset(index - 6);
    return { date, value: paidSales.filter((sale) => sale.date === date).reduce((sum, sale) => sum + sale.total, 0) };
  }), [paidSales]);
  const maxWeekly = Math.max(1, ...weeklyData.map((day) => day.value));
  const confirmedCount = reservations.filter((reservation) => ['confirmed', 'completed'].includes(reservation.status)).length;
  const confirmationRate = reservations.length ? Math.round((confirmedCount / reservations.length) * 100) : 0;
  const retentionRate = customers.length ? Math.round((customers.filter((customer) => customer.visits > 1).length / customers.length) * 100) : 0;
  const stockHealth = inventory.length ? Math.round((inventory.filter((item) => item.stock > item.min).length / inventory.length) * 100) : 0;

  const filteredReservations = useMemo(() => reservations.filter((reservation) => {
    const matchesStatus = statusFilter === 'all' || reservation.status === statusFilter;
    const needle = query.toLocaleLowerCase();
    return matchesStatus && (!needle || `${reservation.id} ${reservation.name} ${reservation.phone}`.toLocaleLowerCase().includes(needle));
  }), [query, reservations, statusFilter]);
  const filteredCustomers = useMemo(() => customers.filter((customer) => `${customer.name} ${customer.phone}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [customers, query]);
  const filteredSales = useMemo(() => sales.filter((sale) => `${sale.id} ${sale.customer} ${sale.items}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [query, sales]);
  const filteredInventory = useMemo(() => inventory.filter((item) => `${item.name[lang]} ${item.category[lang]}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [inventory, lang, query]);
  const filteredMenu = useMemo(() => menuItems.filter((item) => (categoryFilter === 'all' || item.category === categoryFilter) && `${itemName(item, lang)} ${categoryLabels[item.category][lang]}`.toLocaleLowerCase().includes(query.toLocaleLowerCase())), [categoryFilter, lang, query]);

  const navItems: { id: Section; icon: typeof LayoutDashboard; label: string; badge?: number }[] = [
    { id: 'overview', icon: LayoutDashboard, label: t('crmOverview') },
    { id: 'reservations', icon: CalendarCheck, label: t('crmReservations'), badge: reservations.filter((item) => item.status === 'pending').length },
    { id: 'customers', icon: Users, label: t('crmCustomers') },
    { id: 'sales', icon: ReceiptText, label: t('crmSales') },
    { id: 'inventory', icon: Boxes, label: t('crmInventory'), badge: lowStock.length },
    { id: 'menu', icon: UtensilsCrossed, label: t('crmMenu') },
    { id: 'settings', icon: Settings, label: t('crmSettings') },
  ];

  const topDishes = [
    { id: 'karisik-izgara-tabagi', count: 38, revenue: 190000 },
    { id: 'smash-burger', count: 64, revenue: 19200 },
    { id: 'tacos-poulet', count: 51, revenue: 22950 },
    { id: 'baklava', count: 47, revenue: 11750 },
    { id: 'cheesecake-classic', count: 29, revenue: 11600 },
  ].map((dish) => ({ ...dish, item: menuItems.find((item) => item.id === dish.id)! }));

  const changeSection = (section: Section) => {
    setActive(section);
    setQuery('');
    setStatusFilter('all');
    setCategoryFilter('all');
    setMobileNav(false);
  };

  const exportCsv = () => {
    let rows: (string | number)[][] = [];
    if (active === 'customers') rows = [['ID', 'Name', 'Phone', 'Visits', 'Spent'], ...filteredCustomers.map((customer) => [customer.id, customer.name, customer.phone, customer.visits, customer.spent])];
    else if (active === 'sales') rows = [['ID', 'Date', 'Customer', 'Items', 'Total', 'Payment', 'Status'], ...filteredSales.map((sale) => [sale.id, sale.date, sale.customer, sale.items, sale.total, sale.payment, sale.status])];
    else if (active === 'inventory') rows = [['ID', 'Product', 'Category', 'Stock', 'Minimum', 'Unit'], ...filteredInventory.map((item) => [item.id, item.name[lang], item.category[lang], item.stock, item.min, item.unit[lang]])];
    else rows = [['ID', 'Name', 'Phone', 'Date', 'Time', 'Guests', 'Status'], ...filteredReservations.map((reservation) => [reservation.id, reservation.name, reservation.phone, reservation.date, reservation.time, reservation.guests, reservation.status])];
    const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `snacker-${active}-${today}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    notify(t('crmExported'));
  };

  const remove = (kind: 'reservation' | 'customer' | 'sale', id: string) => {
    if (!window.confirm(t('crmDeleteConfirm'))) return;
    if (kind === 'reservation') deleteReservation(id);
    if (kind === 'customer') deleteCustomer(id);
    if (kind === 'sale') deleteSale(id);
    notify(t('crmDeleted'));
  };

  const statusLabel = (status: ReservationStatus) => t(statusKeys[status]);
  const reservationActions = (id: string, status: ReservationStatus) => <div className="table-actions">{status === 'pending' && <button className="table-action confirm" onClick={() => { updateReservationStatus(id, 'confirmed'); notify(t('crmReservationConfirmed')); }} title={t('crmActionConfirm')}><Check size={15} /></button>}{status === 'confirmed' && <button className="table-action complete" onClick={() => updateReservationStatus(id, 'completed')} title={t('crmActionComplete')}><CheckCircle2 size={15} /></button>}{!['cancelled', 'completed'].includes(status) && <button className="table-action cancel" onClick={() => updateReservationStatus(id, 'cancelled')} title={t('crmActionCancel')}><XCircle size={15} /></button>}<button className="table-action delete" onClick={() => remove('reservation', id)} title={t('crmDelete')}><Trash2 size={14} /></button></div>;

  const renderOverview = () => <>
    <PageHeading eyebrow={t('crmDemoBadge')} title={t('crmWelcome')} text={t('crmToday')} actions={<><button className="button button-white" onClick={exportCsv}><Download size={16} />{t('crmExport')}</button><button className="button button-dark" onClick={() => setModal('reservation')}><Plus size={16} />{t('crmNewReservation')}</button></>} />
    <div className="crm-metrics-grid">
      <MetricCard icon={<CircleDollarSign size={21} />} label={t('crmTotalSales')} value={money(totalSales)} note={t('crmSalesGrowth')} tone="gold" />
      <MetricCard icon={<CalendarCheck size={21} />} label={t('crmReservationsToday')} value={String(todayReservations.length)} note={`${reservations.filter((item) => item.status === 'pending').length} ${t('crmPending').toLocaleLowerCase()}`} tone="blue" />
      <MetricCard icon={<Users size={21} />} label={t('crmCustomersTotal')} value={String(customers.length)} note={`${customers.filter((item) => item.segment === 'vip').length} ${t('crmVip')}`} tone="green" />
      <MetricCard icon={<WalletCards size={21} />} label={t('crmAvgBasket')} value={money(Math.round(averageBasket))} note={`${paidSales.length} ${t('crmOrders').toLocaleLowerCase()}`} tone="purple" />
    </div>
    <div className="crm-overview-grid">
      <section className="crm-card crm-chart-card"><div className="crm-card-heading"><div><h3>{t('crmWeeklySales')}</h3><p>{t('crmWeeklySalesText')}</p></div><span className="card-chip"><BarChart3 size={14} />{t('crmThisWeek')}</span></div><div className="chart-summary"><strong>{money(weeklyData.reduce((sum, day) => sum + day.value, 0))}</strong><span><TrendingUp size={14} />+12.8% {t('crmSalesGrowth')}</span></div><div className="chart-bars">{weeklyData.map((day, index) => <div className="chart-column" key={day.date}><div className="chart-bar-track"><motion.div className={`chart-bar ${index === 6 ? 'chart-bar-active' : ''}`} initial={{ height: 0 }} animate={{ height: `${Math.max(5, (day.value / maxWeekly) * 100)}%` }} transition={{ duration: 0.7, delay: index * 0.06 }}><span>{day.value > 0 ? money(day.value) : '—'}</span></motion.div></div><strong>{formatDate(day.date, lang, { weekday: 'short' })}</strong><small>{formatDate(day.date, lang, { day: '2-digit', month: '2-digit' })}</small></div>)}</div></section>
      <section className="crm-card crm-performance-card"><div className="crm-card-heading"><div><h3>{t('crmAccountPerformance')}</h3><p>{t('crmPerformanceText')}</p></div><span className="performance-spark"><Sparkles size={17} /></span></div><div className="performance-ring-wrap"><div className="performance-ring" style={{ background: `conic-gradient(var(--gold) ${confirmationRate * 3.6}deg, var(--crm-border) 0deg)` }}><div><strong>{confirmationRate}%</strong><span>{t('crmConversion')}</span></div></div></div><div className="performance-list"><div><span>{t('crmRetention')}</span><strong>{retentionRate}%</strong></div><Progress value={retentionRate} tone="blue" /><div><span>{t('crmStockHealth')}</span><strong>{stockHealth}%</strong></div><Progress value={stockHealth} tone="green" /></div><p className="performance-footnote">{t('crmDemoNotice')}</p></section>
      <section className="crm-card crm-recent-card"><div className="crm-card-heading"><div><h3>{t('crmRecentReservations')}</h3><p>{t('crmReservationRef', { reference: '—' })}</p></div><button className="text-link" onClick={() => changeSection('reservations')}>{t('crmViewAll')}<ArrowUpRight size={15} /></button></div><div className="crm-table-wrap"><table className="crm-table"><thead><tr><th>{t('crmCustomer')}</th><th>{t('crmDate')}</th><th>{t('crmGuests')}</th><th>{t('crmStatus')}</th><th /></tr></thead><tbody>{reservations.slice(0, 5).map((reservation) => <tr key={reservation.id}><td><div className="customer-cell"><span className="table-avatar">{initials(reservation.name)}</span><div><strong>{reservation.name}</strong><small dir="ltr">{reservation.phone}</small></div></div></td><td><strong className="table-primary">{formatDate(reservation.date, lang, { day: '2-digit', month: 'short' })}</strong><small className="table-secondary">{reservation.time}</small></td><td>{reservation.guests}</td><td><StatusPill status={reservation.status} label={statusLabel(reservation.status)} /></td><td>{reservationActions(reservation.id, reservation.status)}</td></tr>)}</tbody></table></div></section>
      <div className="crm-overview-side"><section className="crm-card crm-top-dishes"><div className="crm-card-heading"><div><h3>{t('crmTopDishes')}</h3><p>{t('crmThisWeek')}</p></div><UtensilsCrossed size={18} /></div><div className="top-dishes-list">{topDishes.map((dish, index) => <div className="top-dish" key={dish.id}><span className="dish-rank">0{index + 1}</span><img src={dish.item.image || '/images/hero-feast.jpg'} alt="" /><div><strong>{itemName(dish.item, lang)}</strong><small>{dish.count} {t('crmOrders').toLocaleLowerCase()}</small></div><b>{money(dish.revenue)}</b></div>)}</div></section><section className="crm-card crm-quick-actions"><div className="crm-card-heading"><div><h3>{t('crmQuickActions')}</h3><p>{t('crmQuickActionsText')}</p></div></div><div className="quick-action-grid"><button onClick={() => setModal('reservation')}><CalendarDays size={18} /><span>{t('crmNewReservation')}</span><Plus size={14} /></button><button onClick={() => setModal('sale')}><ReceiptText size={18} /><span>{t('crmNewSale')}</span><Plus size={14} /></button><button onClick={() => setModal('customer')}><UserRound size={18} /><span>{t('crmNewCustomer')}</span><Plus size={14} /></button><button onClick={() => changeSection('inventory')}><PackagePlus size={18} /><span>{t('crmInventory')}</span><ArrowUpRight size={14} /></button></div></section></div>
    </div>
  </>;

  const renderReservations = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmReservations')} text={t('crmDemoNotice')} actions={<><button className="button button-white" onClick={exportCsv}><Download size={16} />{t('crmExport')}</button><button className="button button-dark" onClick={() => setModal('reservation')}><Plus size={16} />{t('crmNewReservation')}</button></>} />
    <div className="crm-filter-bar"><div className="crm-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearch')} /></div><div className="crm-filter-tabs">{(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((status) => <button key={status} className={statusFilter === status ? 'active' : ''} onClick={() => setStatusFilter(status)}>{status === 'all' ? t('crmAll') : statusLabel(status)}<span>{status === 'all' ? reservations.length : reservations.filter((item) => item.status === status).length}</span></button>)}</div></div>
    <section className="crm-card crm-table-card"><div className="crm-table-wrap"><table className="crm-table crm-table-large"><thead><tr><th>{t('crmReservationRef', { reference: '' })}</th><th>{t('crmCustomer')}</th><th>{t('crmDate')}</th><th>{t('time')}</th><th>{t('crmGuests')}</th><th>{t('occasion')}</th><th>{t('crmStatus')}</th><th>{t('crmQuickActions')}</th></tr></thead><tbody>{filteredReservations.map((reservation) => <tr key={reservation.id}><td><strong className="table-id">{reservation.id}</strong></td><td><div className="customer-cell"><span className="table-avatar">{initials(reservation.name)}</span><div><strong>{reservation.name}</strong><small dir="ltr">{reservation.phone}</small></div></div></td><td>{formatDate(reservation.date, lang)}</td><td><span className="time-cell">{reservation.time}</span></td><td>{reservation.guests}</td><td>{reservation.occasion ? t(`occasion${reservation.occasion.charAt(0).toUpperCase()}${reservation.occasion.slice(1)}`) : '—'}</td><td><StatusPill status={reservation.status} label={statusLabel(reservation.status)} /></td><td>{reservationActions(reservation.id, reservation.status)}</td></tr>)}</tbody></table>{filteredReservations.length === 0 && <div className="crm-empty">{t('crmNoReservations')}</div>}</div></section>
  </>;

  const renderCustomers = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmCustomers')} text={t('crmDemoNotice')} actions={<><button className="button button-white" onClick={exportCsv}><Download size={16} />{t('crmExport')}</button><button className="button button-dark" onClick={() => setModal('customer')}><Plus size={16} />{t('crmAddCustomer')}</button></>} />
    <div className="crm-mini-metrics"><div><span className="mini-metric-icon gold"><Users size={19} /></span><p>{t('crmCustomersTotal')}<strong>{customers.length}</strong></p></div><div><span className="mini-metric-icon blue"><Sparkles size={19} /></span><p>{t('crmVip')}<strong>{customers.filter((customer) => customer.segment === 'vip').length}</strong></p></div><div><span className="mini-metric-icon green"><TrendingUp size={19} /></span><p>{t('crmRetention')}<strong>{retentionRate}%</strong></p></div></div>
    <div className="crm-filter-bar"><div className="crm-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearchCustomers')} /></div><span className="filter-result-count">{filteredCustomers.length} {t('crmCustomers').toLocaleLowerCase()}</span></div>
    <section className="crm-card crm-table-card"><div className="crm-table-wrap"><table className="crm-table crm-table-large"><thead><tr><th>{t('crmCustomer')}</th><th>{t('crmPhoneNumber')}</th><th>{t('crmSegment')}</th><th>{t('crmVisits')}</th><th>{t('crmTotalSpent')}</th><th>{t('crmLastVisit')}</th><th /></tr></thead><tbody>{filteredCustomers.map((customer) => <tr key={customer.id}><td><div className="customer-cell"><span className="table-avatar avatar-blue">{initials(customer.name)}</span><div><strong>{customer.name}</strong><small>{customer.id}</small></div></div></td><td><span dir="ltr">{customer.phone}</span></td><td><span className={`segment-pill segment-${customer.segment}`}>{t(`crm${customer.segment.charAt(0).toUpperCase()}${customer.segment.slice(1)}`)}</span></td><td><strong>{customer.visits}</strong></td><td><strong>{money(customer.spent)}</strong></td><td>{formatDate(customer.lastVisit, lang)}</td><td><button className="table-action delete" onClick={() => remove('customer', customer.id)}><Trash2 size={14} /></button></td></tr>)}</tbody></table>{filteredCustomers.length === 0 && <div className="crm-empty">{t('crmNoCustomers')}</div>}</div></section>
  </>;

  const renderSales = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmSales')} text={t('crmDemoNotice')} actions={<><button className="button button-white" onClick={exportCsv}><Download size={16} />{t('crmExport')}</button><button className="button button-dark" onClick={() => setModal('sale')}><Plus size={16} />{t('crmAddSale')}</button></>} />
    <div className="crm-mini-metrics"><div><span className="mini-metric-icon gold"><CircleDollarSign size={19} /></span><p>{t('crmRevenue')}<strong>{money(totalSales)}</strong></p></div><div><span className="mini-metric-icon blue"><ShoppingBag size={19} /></span><p>{t('crmOrders')}<strong>{paidSales.length}</strong></p></div><div><span className="mini-metric-icon green"><WalletCards size={19} /></span><p>{t('crmAvgBasket')}<strong>{money(Math.round(averageBasket))}</strong></p></div></div>
    <div className="crm-filter-bar"><div className="crm-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearch')} /></div><span className="filter-result-count">{filteredSales.length} {t('crmOrders').toLocaleLowerCase()}</span></div>
    <section className="crm-card crm-table-card"><div className="crm-table-wrap"><table className="crm-table crm-table-large"><thead><tr><th>{t('crmSaleId')}</th><th>{t('crmDate')}</th><th>{t('crmCustomer')}</th><th>{t('crmItems')}</th><th>{t('crmTotal')}</th><th>{t('crmPayment')}</th><th>{t('crmStatus')}</th><th /></tr></thead><tbody>{filteredSales.map((sale) => <tr key={sale.id}><td><strong className="table-id">{sale.id}</strong></td><td>{formatDate(sale.date, lang)}</td><td><strong>{sale.customer}</strong></td><td><span className="sale-items">{sale.items}</span></td><td><strong className="sale-total">{money(sale.total)}</strong></td><td><span className="payment-cell">{sale.payment === 'cash' ? <WalletCards size={14} /> : <ReceiptText size={14} />}{sale.payment === 'cash' ? t('crmCash') : t('crmCard')}</span></td><td><StatusPill status={sale.status} label={sale.status === 'paid' ? t('crmPaid') : t('crmUnpaid')} /></td><td><button className="table-action delete" onClick={() => remove('sale', sale.id)}><Trash2 size={14} /></button></td></tr>)}</tbody></table>{filteredSales.length === 0 && <div className="crm-empty">{t('crmNoSales')}</div>}</div></section>
  </>;

  const renderInventory = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmInventory')} text={t('crmDemoNotice')} actions={<button className="button button-white" onClick={exportCsv}><Download size={16} />{t('crmExport')}</button>} />
    {lowStock.length > 0 && <div className="stock-alert"><span><Boxes size={19} /></span><div><strong>{lowStock.length} {t('crmLowStock').toLocaleLowerCase()}</strong><p>{lowStock.map((item) => item.name[lang]).join(' · ')}</p></div><button onClick={() => setRestocking(lowStock[0])}>{t('crmRestock')}<ArrowUpRight size={15} /></button></div>}
    <div className="crm-filter-bar"><div className="crm-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearch')} /></div><span className="filter-result-count">{t('crmInventoryValue')}: {lowStock.length}</span></div>
    <section className="crm-card crm-table-card"><div className="crm-table-wrap"><table className="crm-table crm-table-large"><thead><tr><th>{t('crmInventoryItem')}</th><th>{t('crmCategory')}</th><th>{t('crmStock')}</th><th>{t('crmMinStock')}</th><th>{t('crmStockHealth')}</th><th>{t('crmStatus')}</th><th>{t('crmQuickActions')}</th></tr></thead><tbody>{filteredInventory.map((item) => { const percentage = Math.round((item.stock / Math.max(item.min * 2, 1)) * 100); const low = item.stock <= item.min; return <tr key={item.id}><td><div className="inventory-product"><span className="inventory-icon"><Boxes size={17} /></span><div><strong>{item.name[lang]}</strong><small>{item.id}</small></div></div></td><td>{item.category[lang]}</td><td><strong>{item.stock} <small>{item.unit[lang]}</small></strong></td><td>{item.min} <small>{item.unit[lang]}</small></td><td><div className="stock-progress-cell"><Progress value={percentage} tone={low ? 'red' : 'green'} /><span>{Math.min(percentage, 100)}%</span></div></td><td><StatusPill status={low ? 'cancelled' : 'confirmed'} label={low ? t('crmLowStock') : t('crmInStock')} /></td><td><button className="button button-small button-outline" onClick={() => setRestocking(item)}><PackagePlus size={14} />{t('crmRestock')}</button></td></tr>; })}</tbody></table></div></section>
  </>;

  const renderMenu = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmMenu')} text={t('crmMenuManagerText')} actions={<button className="button button-dark" onClick={onBack}>{t('crmViewSite')}<ArrowUpRight size={16} /></button>} />
    <div className="crm-filter-bar"><div className="crm-search"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearchMenu')} /></div><select className="crm-select" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value as CategoryId | 'all')}><option value="all">{t('crmAllCategories')}</option>{Object.entries(categoryLabels).map(([id, label]) => <option key={id} value={id}>{label[lang]}</option>)}</select><span className="filter-result-count">{t('crmItemCount', { count: filteredMenu.length })}</span></div>
    <div className="crm-menu-grid">{filteredMenu.map((item) => { const hidden = hiddenMenuIds.includes(item.id); return <motion.article layout key={item.id} className={`crm-menu-item ${hidden ? 'is-hidden' : ''}`}><img src={item.image || '/images/hero-feast.jpg'} alt="" /><div className="crm-menu-item-info"><span>{categoryLabels[item.category][lang]}</span><h3>{itemName(item, lang)}</h3><strong>{money(item.price)}</strong></div><div className="crm-menu-item-actions"><span className={`visibility-label ${hidden ? 'hidden' : ''}`}>{hidden ? <EyeOff size={13} /> : <Eye size={13} />}{hidden ? t('crmInactive') : t('crmActive')}</span><button className={`toggle-switch ${hidden ? '' : 'on'}`} onClick={() => toggleMenuItem(item.id)} aria-label={t('crmToggle')}><span /></button></div></motion.article>; })}</div>
  </>;

  const renderSettings = () => <>
    <PageHeading eyebrow={t('crmDataLocal')} title={t('crmSettings')} text={t('crmSettingsText')} />
    <div className="settings-grid"><section className="crm-card settings-card"><div className="crm-card-heading"><div><h3>{t('crmLanguage')}</h3><p>{t('crmLanguageText')}</p></div><SlidersHorizontal size={19} /></div><div className="settings-language-grid">{LANGUAGES.map((item) => <button key={item} className={lang === item ? 'active' : ''} onClick={() => setLang(item)}><span>{languageShort[item]}</span><strong>{item === 'ar' ? 'العربية' : item === 'fr' ? 'Français' : item === 'en' ? 'English' : 'Türkçe'}</strong>{lang === item && <Check size={16} />}</button>)}</div><div className="settings-divider" /><div className="setting-row"><div><strong>{t('crmNotification')}</strong><p>{t('crmNotificationText')}</p></div><button className={`toggle-switch ${notificationsEnabled ? 'on' : ''}`} onClick={() => setNotificationsEnabled(!notificationsEnabled)}><span /></button></div></section><section className="crm-card settings-card"><div className="crm-card-heading"><div><h3>{t('crmDataDemo')}</h3><p>{t('crmDemoNotice')}</p></div><LockKeyhole size={19} /></div><div className="settings-data-box"><div><span>{t('crmDataLocal')}</span><strong>{reservations.length + customers.length + sales.length + inventory.length} records</strong></div><div><span>{t('crmLastUpdated')}</span><strong>{formatDate(today, lang)}</strong></div></div><button className="button button-outline settings-reset" onClick={() => { if (window.confirm(t('crmResetData') + '?')) { resetDemo(); notify(t('crmResetConfirm')); } }}><Trash2 size={16} />{t('crmResetData')}</button><p className="crm-secure-note">{t('crmSecureNote')}</p></section></div>
  </>;

  return (
    <div className="crm-shell">
      {mobileNav && <button className="crm-nav-overlay" onClick={() => setMobileNav(false)} aria-label={t('close')} />}
      <aside className={`crm-sidebar ${mobileNav ? 'crm-sidebar-open' : ''}`}>
        <div className="crm-sidebar-brand"><Brand onClick={onBack} light compact /><button className="crm-sidebar-close" onClick={() => setMobileNav(false)}><ArrowLeft size={18} /></button></div>
        <div className="crm-workspace-label"><span className="workspace-dot" /><div><strong>Snacker HQ</strong><small>{t('crmLiveDemo')}</small></div><ChevronDown size={14} /></div>
        <nav className="crm-nav">{navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={active === item.id ? 'active' : ''} onClick={() => changeSection(item.id)}><Icon size={18} /><span>{item.label}</span>{item.badge !== undefined && item.badge > 0 && <b>{item.badge}</b>}</button>; })}</nav>
        <div className="crm-sidebar-bottom"><div className="crm-sidebar-note"><Sparkles size={16} /><p>{t('crmDemoNotice')}</p></div><div className="crm-user-card"><span className="crm-user-avatar">AD</span><div><strong>{t('crmProfile')}</strong><small>{t('crmLiveDemo')}</small></div><button onClick={logout} title={t('crmLogout')}><LogOut size={17} /></button></div><button className="crm-back-site" onClick={onBack}><ArrowLeft size={15} />{t('backToSite')}</button></div>
      </aside>
      <div className="crm-main">
        <header className="crm-topbar"><div className="crm-topbar-title"><button className="crm-mobile-nav-button" onClick={() => setMobileNav(true)}><Menu size={20} /></button><div><span>Snacker HQ <b>/</b> {t(sectionKeys[active])}</span><h2>{t(sectionKeys[active])}</h2></div></div><div className="crm-topbar-actions"><div className="crm-global-search"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('crmSearch')} /></div><button className="crm-icon-button crm-notification-button" onClick={() => notify(t('crmDemoNotice'))}><Bell size={18} /><i /></button><div className="crm-topbar-language">{LANGUAGES.map((item) => <button key={item} className={lang === item ? 'active' : ''} onClick={() => setLang(item)}>{languageShort[item]}</button>)}</div><button className="crm-view-site-button" onClick={onBack}><Eye size={16} /><span>{t('crmViewSite')}</span></button></div></header>
        <main className="crm-content">{active === 'overview' && renderOverview()}{active === 'reservations' && renderReservations()}{active === 'customers' && renderCustomers()}{active === 'sales' && renderSales()}{active === 'inventory' && renderInventory()}{active === 'menu' && renderMenu()}{active === 'settings' && renderSettings()}</main>
      </div>
      <Modal open={modal === 'reservation'} onClose={() => setModal(null)} label={t('crmNewReservation')} className="crm-form-modal crm-reservation-modal"><div className="crm-modal-heading"><span className="crm-modal-icon"><CalendarCheck size={22} /></span><div><span className="eyebrow">{t('crmReservations')}</span><h3>{t('crmNewReservation')}</h3></div></div><ReservationForm successView={false} submitLabel={t('crmSaveReservation')} onSuccess={() => setModal(null)} /></Modal>
      <CustomerFormModal open={modal === 'customer'} onClose={() => setModal(null)} />
      <SaleFormModal open={modal === 'sale'} onClose={() => setModal(null)} />
      <RestockModal item={restocking} onClose={() => setRestocking(null)} />
    </div>
  );
}
