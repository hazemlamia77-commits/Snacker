import { ArrowUpRight, CalendarDays, Heart, Leaf, Flame, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categoryImages, categoryLabels, formatPrice, itemDescription, itemName } from '../data/menu';
import type { MenuItem } from '../types';
import { Modal } from './ui';

export default function MenuItemModal({ item, onClose, onReserve, isFavorite, onToggleFavorite }: { item: MenuItem | null; onClose: () => void; onReserve: () => void; isFavorite: boolean; onToggleFavorite: (id: string) => void }) {
  const { lang, t } = useApp();
  if (!item) return <Modal open={false} onClose={onClose} label={t('itemDetails')}><span /></Modal>;
  const image = item.image || categoryImages[item.category];
  return (
    <Modal open={Boolean(item)} onClose={onClose} label={t('itemDetails')} className="menu-item-modal">
      <div className="menu-modal-image"><img src={image} alt={itemName(item, lang)} /><span className="menu-modal-category">{categoryLabels[item.category][lang]}</span></div>
      <div className="menu-modal-content">
        <div className="eyebrow"><span className="eyebrow-line" />{t('itemDetails')}</div>
        <h3>{itemName(item, lang)}</h3>
        <p>{itemDescription(item, lang)}</p>
        <div className="menu-modal-tags">
          {item.popular && <span><Sparkles size={13} />{t('popular')}</span>}
          {item.spicy && <span><Flame size={13} />{t('spicy')}</span>}
          {item.vegetarian && <span><Leaf size={13} />{t('vegetarian')}</span>}
        </div>
        <div className="menu-modal-price"><strong>{formatPrice(item.price, lang)}</strong><span>{t('da')} · Snacker</span></div>
        <p className="menu-modal-note">{t('itemDetailsText')}</p>
        <div className="menu-modal-actions">
          <button className="button button-dark" onClick={() => { onClose(); onReserve(); }}><CalendarDays size={17} />{t('bookTable')}<ArrowUpRight size={16} /></button>
          <button className={`button button-outline ${isFavorite ? 'is-favorite' : ''}`} onClick={() => onToggleFavorite(item.id)} aria-pressed={isFavorite}><Heart size={17} fill={isFavorite ? 'currentColor' : 'none'} />{isFavorite ? t('removeFavorite') : t('addFavorite')}</button>
        </div>
      </div>
    </Modal>
  );
}
