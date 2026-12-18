import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { demoCredentials, makeDemoCustomers, makeDemoInventory, makeDemoReservations, makeDemoSales } from '../data/demo';
import { translate } from '../lib/i18n';
import type { Customer, Lang, Reservation, ReservationInput, ReservationStatus, Sale } from '../types';

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  reservations: Reservation[];
  customers: Customer[];
  sales: Sale[];
  inventory: ReturnType<typeof makeDemoInventory>;
  hiddenMenuIds: string[];
  favorites: string[];
  toast: string;
  notificationsEnabled: boolean;
  setNotificationsEnabled: (enabled: boolean) => void;
  notify: (message: string) => void;
  addReservation: (input: ReservationInput) => Reservation;
  updateReservationStatus: (id: string, status: ReservationStatus) => void;
  deleteReservation: (id: string) => void;
  addCustomer: (input: Pick<Customer, 'name' | 'phone' | 'segment'>) => Customer;
  deleteCustomer: (id: string) => void;
  addSale: (input: Omit<Sale, 'id'>) => Sale;
  deleteSale: (id: string) => void;
  restockItem: (id: string, amount: number) => void;
  toggleMenuItem: (id: string) => void;
  toggleFavorite: (id: string) => void;
  resetDemo: () => void;
  login: (username: string, password: string) => boolean;
  isAuthenticated: boolean;
  logout: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function readStorage<T>(key: string, fallback: () => T): T {
  try {
    const saved = localStorage.getItem(key);
    return saved ? (JSON.parse(saved) as T) : fallback();
  } catch {
    return fallback();
  }
}

function usePersistentState<T>(key: string, fallback: () => T) {
  const [value, setValue] = useState<T>(() => readStorage(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The demo still works when storage is unavailable (private browsing).
    }
  }, [key, value]);
  return [value, setValue] as const;
}

function makeId(prefix: string): string {
  return `${prefix}-${Date.now().toString().slice(-6)}${Math.floor(Math.random() * 90 + 10)}`;
}

function hasCrmSession(): boolean {
  try { return sessionStorage.getItem('snacker_crm_session') === 'active'; } catch { return false; }
}

function setCrmSession(active: boolean): void {
  try {
    if (active) sessionStorage.setItem('snacker_crm_session', 'active');
    else sessionStorage.removeItem('snacker_crm_session');
  } catch {
    // Authentication still works for the current tab when storage is blocked.
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = usePersistentState<Lang>('snacker_language', () => 'ar');
  const [reservations, setReservations] = usePersistentState<Reservation[]>('snacker_reservations', makeDemoReservations);
  const [customers, setCustomers] = usePersistentState<Customer[]>('snacker_customers', makeDemoCustomers);
  const [sales, setSales] = usePersistentState<Sale[]>('snacker_sales', makeDemoSales);
  const [inventory, setInventory] = usePersistentState<ReturnType<typeof makeDemoInventory>>('snacker_inventory', makeDemoInventory);
  const [hiddenMenuIds, setHiddenMenuIds] = usePersistentState<string[]>('snacker_hidden_menu', () => []);
  const [favorites, setFavorites] = usePersistentState<string[]>('snacker_favorites', () => []);
  const [isAuthenticated, setIsAuthenticated] = useState(hasCrmSession);
  const [notificationsEnabled, setNotificationsEnabledState] = usePersistentState<boolean>('snacker_notifications', () => true);
  const [toast, setToast] = useState('');

  const setLang = useCallback((nextLang: Lang) => setLangState(nextLang), [setLangState]);
  const t = useCallback((key: string, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);

  const notify = useCallback((message: string) => {
    if (!notificationsEnabled) return;
    setToast(message);
    window.setTimeout(() => setToast((current) => (current === message ? '' : current)), 3600);
  }, [notificationsEnabled]);

  const setNotificationsEnabled = useCallback((enabled: boolean) => {
    setNotificationsEnabledState(enabled);
    if (!enabled) setToast('');
  }, [setNotificationsEnabledState]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const addReservation = useCallback((input: ReservationInput): Reservation => {
    const reservation: Reservation = {
      ...input,
      id: makeId('SN'),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setReservations((current) => [reservation, ...current]);
    setCustomers((current) => {
      const existing = current.find((customer) => customer.phone.replace(/\s/g, '') === input.phone.replace(/\s/g, ''));
      if (existing) return current;
      return [{ id: makeId('CU'), name: input.name, phone: input.phone, visits: 0, spent: 0, lastVisit: input.date, segment: 'new' }, ...current];
    });
    return reservation;
  }, [setCustomers, setReservations]);

  const updateReservationStatus = useCallback((id: string, status: ReservationStatus) => {
    setReservations((current) => current.map((reservation) => reservation.id === id ? { ...reservation, status } : reservation));
  }, [setReservations]);

  const deleteReservation = useCallback((id: string) => {
    setReservations((current) => current.filter((reservation) => reservation.id !== id));
  }, [setReservations]);

  const addCustomer = useCallback((input: Pick<Customer, 'name' | 'phone' | 'segment'>): Customer => {
    const customer: Customer = { ...input, id: makeId('CU'), visits: 0, spent: 0, lastVisit: new Date().toISOString().slice(0, 10) };
    setCustomers((current) => [customer, ...current]);
    return customer;
  }, [setCustomers]);

  const deleteCustomer = useCallback((id: string) => {
    setCustomers((current) => current.filter((customer) => customer.id !== id));
  }, [setCustomers]);

  const addSale = useCallback((input: Omit<Sale, 'id'>): Sale => {
    const sale: Sale = { ...input, id: makeId('SA') };
    setSales((current) => [sale, ...current]);
    setCustomers((current) => current.map((customer) => customer.name === input.customer ? {
      ...customer,
      visits: customer.visits + 1,
      spent: customer.spent + input.total,
      lastVisit: input.date,
    } : customer));
    return sale;
  }, [setCustomers, setSales]);

  const deleteSale = useCallback((id: string) => {
    setSales((current) => current.filter((sale) => sale.id !== id));
  }, [setSales]);

  const restockItem = useCallback((id: string, amount: number) => {
    setInventory((current) => current.map((item) => item.id === id ? { ...item, stock: Math.max(0, item.stock + amount) } : item));
  }, [setInventory]);

  const toggleMenuItem = useCallback((id: string) => {
    setHiddenMenuIds((current) => current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id]);
  }, [setHiddenMenuIds]);

  const toggleFavorite = useCallback((id: string) => {
    const adding = !favorites.includes(id);
    setFavorites((current) => adding ? [...current, id] : current.filter((itemId) => itemId !== id));
    if (adding) notify(t('favoriteAdded'));
  }, [favorites, notify, setFavorites, t]);

  const resetDemo = useCallback(() => {
    setReservations(makeDemoReservations());
    setCustomers(makeDemoCustomers());
    setSales(makeDemoSales());
    setInventory(makeDemoInventory());
    setHiddenMenuIds([]);
  }, [setCustomers, setHiddenMenuIds, setInventory, setReservations, setSales]);

  const login = useCallback((username: string, password: string) => {
    const valid = username.trim() === demoCredentials.username && password === demoCredentials.password;
    if (valid) {
      setCrmSession(true);
      setIsAuthenticated(true);
    }
    return valid;
  }, []);

  const logout = useCallback(() => {
    setCrmSession(false);
    setIsAuthenticated(false);
  }, []);

  const value = useMemo<AppContextValue>(() => ({
    lang, setLang, t, reservations, customers, sales, inventory, hiddenMenuIds, favorites, toast, notificationsEnabled, setNotificationsEnabled, notify,
    addReservation, updateReservationStatus, deleteReservation, addCustomer, deleteCustomer,
    addSale, deleteSale, restockItem, toggleMenuItem, toggleFavorite, resetDemo, login, isAuthenticated, logout,
  }), [lang, setLang, t, reservations, customers, sales, inventory, hiddenMenuIds, favorites, toast, notificationsEnabled, setNotificationsEnabled, notify, addReservation, updateReservationStatus, deleteReservation, addCustomer, deleteCustomer, addSale, deleteSale, restockItem, toggleMenuItem, toggleFavorite, resetDemo, login, isAuthenticated, logout]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
