import type { Customer, InventoryItem, Reservation, Sale } from '../types';
import { txt } from './menu';

export function dateOffset(offset: number): string {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function makeDemoReservations(): Reservation[] {
  return [
    { id: 'SN-1048', name: 'Amina Benali', phone: '0550 00 00 01', date: dateOffset(0), time: '19:30', guests: 4, occasion: 'family', notes: 'Window table, please.', status: 'confirmed', createdAt: new Date().toISOString() },
    { id: 'SN-1047', name: 'Yacine Haddad', phone: '0550 00 00 02', date: dateOffset(0), time: '20:00', guests: 2, occasion: 'date', notes: '', status: 'pending', createdAt: new Date().toISOString() },
    { id: 'SN-1046', name: 'Sara Mansouri', phone: '0550 00 00 03', date: dateOffset(1), time: '18:30', guests: 6, occasion: 'birthday', notes: 'Birthday candle on dessert.', status: 'pending', createdAt: new Date().toISOString() },
    { id: 'SN-1045', name: 'Mohamed Cherif', phone: '0550 00 00 04', date: dateOffset(1), time: '21:00', guests: 3, occasion: 'business', notes: '', status: 'confirmed', createdAt: new Date().toISOString() },
    { id: 'SN-1044', name: 'Lina Kaci', phone: '0550 00 00 05', date: dateOffset(-1), time: '19:00', guests: 2, occasion: '', notes: '', status: 'completed', createdAt: new Date().toISOString() },
    { id: 'SN-1043', name: 'Omar Boudiaf', phone: '0550 00 00 06', date: dateOffset(2), time: '20:30', guests: 8, occasion: 'family', notes: 'One high chair.', status: 'cancelled', createdAt: new Date().toISOString() },
  ];
}

export function makeDemoCustomers(): Customer[] {
  return [
    { id: 'CU-001', name: 'Amina Benali', phone: '0550 00 00 01', visits: 12, spent: 48600, lastVisit: dateOffset(0), segment: 'vip' },
    { id: 'CU-002', name: 'Yacine Haddad', phone: '0550 00 00 02', visits: 7, spent: 23400, lastVisit: dateOffset(-2), segment: 'regular' },
    { id: 'CU-003', name: 'Sara Mansouri', phone: '0550 00 00 03', visits: 4, spent: 15800, lastVisit: dateOffset(-4), segment: 'regular' },
    { id: 'CU-004', name: 'Mohamed Cherif', phone: '0550 00 00 04', visits: 9, spent: 31200, lastVisit: dateOffset(-1), segment: 'vip' },
    { id: 'CU-005', name: 'Lina Kaci', phone: '0550 00 00 05', visits: 1, spent: 1900, lastVisit: dateOffset(-1), segment: 'new' },
    { id: 'CU-006', name: 'Omar Boudiaf', phone: '0550 00 00 06', visits: 3, spent: 11200, lastVisit: dateOffset(-6), segment: 'regular' },
    { id: 'CU-007', name: 'Nour El Houda', phone: '0550 00 00 07', visits: 2, spent: 6400, lastVisit: dateOffset(-3), segment: 'new' },
  ];
}

export function makeDemoSales(): Sale[] {
  return [
    { id: 'SA-2088', date: dateOffset(0), customer: 'Amina Benali', items: 'Mixed grill platter · 2 Ayran', total: 5300, payment: 'card', status: 'paid' },
    { id: 'SA-2087', date: dateOffset(0), customer: 'Yacine Haddad', items: 'Double smash burger · Iced coffee', total: 950, payment: 'cash', status: 'paid' },
    { id: 'SA-2086', date: dateOffset(0), customer: 'Walk-in', items: '4 Tacos Poulet · 4 Jus Orange', total: 3600, payment: 'card', status: 'paid' },
    { id: 'SA-2085', date: dateOffset(-1), customer: 'Mohamed Cherif', items: '2 Şiş Tavuk · Baklava', total: 1050, payment: 'cash', status: 'paid' },
    { id: 'SA-2084', date: dateOffset(-1), customer: 'Lina Kaci', items: 'Salade César · Tiramisu', total: 1100, payment: 'card', status: 'paid' },
    { id: 'SA-2083', date: dateOffset(-2), customer: 'Sara Mansouri', items: 'Karisik Meze · 2 Gözleme', total: 1000, payment: 'cash', status: 'paid' },
    { id: 'SA-2082', date: dateOffset(-3), customer: 'Walk-in', items: '8 Tenders + frites · 4 drinks', total: 2450, payment: 'card', status: 'paid' },
    { id: 'SA-2081', date: dateOffset(-4), customer: 'Nour El Houda', items: 'Cheesecake Lotus · 2 Café', total: 850, payment: 'cash', status: 'paid' },
    { id: 'SA-2080', date: dateOffset(-5), customer: 'Omar Boudiaf', items: 'Plat Shawarma · Ayran', total: 850, payment: 'card', status: 'paid' },
    { id: 'SA-2079', date: dateOffset(-6), customer: 'Walk-in', items: 'Family meal · 4 desserts', total: 4200, payment: 'cash', status: 'paid' },
    { id: 'SA-2078', date: dateOffset(0), customer: 'Walk-in', items: '2 Milkshake Nutella', total: 1000, payment: 'cash', status: 'pending' },
  ];
}

export function makeDemoInventory(): InventoryItem[] {
  return [
    { id: 'IN-01', name: txt('لحم بقري طازج', 'Bœuf frais', 'Fresh beef', 'Taze dana eti'), category: txt('اللحوم', 'Viandes', 'Meat', 'Et'), stock: 18, min: 10, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-02', name: txt('صدور دجاج', 'Filets de poulet', 'Chicken fillets', 'Tavuk fileto'), category: txt('الدواجن', 'Volaille', 'Poultry', 'Kanatlı'), stock: 7, min: 12, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-03', name: txt('خبز البرغر', 'Pains à burger', 'Burger buns', 'Burger ekmeği'), category: txt('المخبوزات', 'Boulangerie', 'Bakery', 'Fırın'), stock: 42, min: 24, unit: txt('حبة', 'pièces', 'pieces', 'adet') },
    { id: 'IN-04', name: txt('جبن شيدر', 'Cheddar', 'Cheddar cheese', 'Cheddar peyniri'), category: txt('الألبان', 'Produits laitiers', 'Dairy', 'Süt ürünleri'), stock: 5, min: 8, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-05', name: txt('بطاطس', 'Pommes de terre', 'Potatoes', 'Patates'), category: txt('الخضار', 'Légumes', 'Vegetables', 'Sebzeler'), stock: 32, min: 15, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-06', name: txt('فستق', 'Pistaches', 'Pistachios', 'Antep fıstığı'), category: txt('الحلويات', 'Desserts', 'Desserts', 'Tatlılar'), stock: 3, min: 5, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-07', name: txt('قهوة', 'Café', 'Coffee', 'Kahve'), category: txt('المشروبات', 'Boissons', 'Drinks', 'İçecekler'), stock: 14, min: 6, unit: txt('كغ', 'kg', 'kg', 'kg') },
    { id: 'IN-08', name: txt('مياه معدنية', 'Eau minérale', 'Mineral water', 'Maden suyu'), category: txt('المشروبات', 'Boissons', 'Drinks', 'İçecekler'), stock: 48, min: 24, unit: txt('قارورة', 'bouteilles', 'bottles', 'şişe') },
  ];
}

export const demoCredentials = { username: 'admin', password: 'snacker2026' };
