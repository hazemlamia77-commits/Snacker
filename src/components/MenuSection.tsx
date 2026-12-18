import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Heart, Info, Leaf, Search, SearchX, SlidersHorizontal, Sparkles, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categories, categoryLabels, formatPrice, itemDescription, itemName, menuItemImage, menuItems } from '../data/menu';
import type { CategoryId, MenuItem } from '../types';
import MenuItemModal from './MenuItemModal';
import { SectionHeading } from './ui';

export default function MenuSection({ onNavigate }: { onNavigate: (section: string) => void }) {
  const { lang, t, hiddenMenuIds, favorites, toggleFavorite } = useApp();
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all');
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(12);
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  useEffect(() => setVisibleCount(12), [activeCategory, query, favoritesOnly]);

  const filtered = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase();
    return menuItems.filter((item) => {
      if (hiddenMenuIds.includes(item.id)) return false;
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (favoritesOnly && !favorites.includes(item.id)) return false;
      if (!needle) return true;
      const haystack = [...Object.values(item.name), ...Object.values(categoryLabels[item.category]), itemDescription(item, lang)].join(' ').toLocaleLowerCase();
      return haystack.includes(needle);
    });
  }, [activeCategory, favorites, favoritesOnly, hiddenMenuIds, lang, query]);

  const reset = () => {
    setQuery('');
    setActiveCategory('all');
    setFavoritesOnly(false);
  };

  return (
    <section className="menu-section section-pad" id="menu">
      <div className="menu-ornament" />
      <div className="shell">
        <div className="section-title-row menu-title-row">
          <SectionHeading eyebrow={t('menuEyebrow')} title={t('menuTitle')} description={t('menuDescription')} light />
          <div className="menu-count-badge"><strong>{filtered.length}</strong><span>{t('crmItemCount', { count: '' }).trim()}</span></div>
        </div>
        <div className="menu-toolbar">
          <div className="menu-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t('searchPlaceholder')} aria-label={t('searchPlaceholder')} />{query && <button onClick={() => setQuery('')} aria-label={t('close')}><X size={16} /></button>}</div>
          <button className={`favorites-filter ${favoritesOnly ? 'active' : ''}`} onClick={() => setFavoritesOnly((current) => !current)}><Heart size={17} fill={favoritesOnly ? 'currentColor' : 'none'} /><span>{lang === 'ar' ? 'المفضلة' : lang === 'fr' ? 'Favoris' : lang === 'tr' ? 'Favoriler' : 'Favourites'}</span><b>{favorites.length}</b></button>
        </div>
        <div className="category-scroller" role="tablist" aria-label={t('navMenu')}>
          {categories.map((category) => (
            <button key={category.id} role="tab" aria-selected={activeCategory === category.id} className={`category-chip ${activeCategory === category.id ? 'active' : ''}`} onClick={() => setActiveCategory(category.id)}>
              {category.id === 'all' ? <SlidersHorizontal size={14} /> : <span className="category-dot" />}{category.label[lang]}
            </button>
          ))}
        </div>
        <div className="menu-results-meta"><span>{lang === 'ar' ? `عرض ${Math.min(visibleCount, filtered.length)} من ${filtered.length} صنفًا` : lang === 'fr' ? `${Math.min(visibleCount, filtered.length)} sur ${filtered.length} articles` : lang === 'tr' ? `${filtered.length} üründen ${Math.min(visibleCount, filtered.length)} gösteriliyor` : `Showing ${Math.min(visibleCount, filtered.length)} of ${filtered.length} items`}</span><span className="menu-results-line" /></div>
        {filtered.length > 0 ? (
          <>
            <motion.div className="menu-grid" layout>
              <AnimatePresence mode="popLayout">
                {filtered.slice(0, visibleCount).map((item, index) => (
                  <motion.article
                    layout
                    key={item.id}
                    className="menu-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: Math.min(index * 0.035, 0.25) }}
                    onClick={() => setSelected(item)}
                  >
                    <div className="menu-card-image"><img src={menuItemImage(item)} alt={itemName(item, lang)} loading="lazy" /><div className="menu-card-image-shade" />{item.isNew && <span className="new-badge">{t('new')}</span>}<button className={`favorite-button ${favorites.includes(item.id) ? 'active' : ''}`} onClick={(event) => { event.stopPropagation(); toggleFavorite(item.id); }} aria-label={favorites.includes(item.id) ? t('removeFavorite') : t('addFavorite')}><Heart size={16} fill={favorites.includes(item.id) ? 'currentColor' : 'none'} /></button><span className="menu-card-arrow"><ArrowUpRight size={17} /></span></div>
                    <div className="menu-card-body"><div className="menu-card-category">{categoryLabels[item.category][lang]}{item.popular && <span><Sparkles size={11} />{t('popular')}</span>}</div><h3>{itemName(item, lang)}</h3><p>{itemDescription(item, lang)}</p><div className="menu-card-bottom"><strong>{formatPrice(item.price, lang)}</strong><span className="menu-card-tags">{item.vegetarian && <Leaf size={14} />}{item.spicy && <span className="spicy-dot">●</span>}</span></div></div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
            {filtered.length > 12 && <div className="menu-more-wrap"><button className="button button-outline-light" onClick={() => setVisibleCount((count) => count >= filtered.length ? 12 : count + 12)}>{visibleCount >= filtered.length ? (lang === 'ar' ? 'عرض أقل' : lang === 'fr' ? 'Voir moins' : lang === 'tr' ? 'Daha az göster' : 'Show less') : (lang === 'ar' ? `عرض المزيد (${filtered.length - visibleCount})` : lang === 'fr' ? `Voir plus (${filtered.length - visibleCount})` : lang === 'tr' ? `Daha fazla göster (${filtered.length - visibleCount})` : `Show more (${filtered.length - visibleCount})`)}<ArrowUpRight size={16} /></button></div>}
          </>
        ) : (
          <div className="empty-search"><span><SearchX size={30} /></span><h3>{t('noResults')}</h3><p>{t('noResultsText')}</p><button className="button button-gold" onClick={reset}>{t('resetFilters')}</button></div>
        )}
        <div className="menu-footnote"><Info size={15} /><span>{t('menuNote')}</span></div>
        <div className="menu-footnote image-concept-note"><Info size={15} /><span>{t('imageConceptNote')}</span></div>
      </div>
      <MenuItemModal item={selected} onClose={() => setSelected(null)} onReserve={() => onNavigate('reservation')} isFavorite={selected ? favorites.includes(selected.id) : false} onToggleFavorite={toggleFavorite} />
    </section>
  );
}
