import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Info, Leaf, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { categoryLabels, featuredItems, formatPrice, itemDescription, itemName, menuItemImage } from '../data/menu';
import type { MenuItem } from '../types';
import MenuItemModal from './MenuItemModal';
import { SectionHeading } from './ui';

export default function Featured({ onNavigate }: { onNavigate: (section: string) => void }) {
  const { lang, t, favorites, toggleFavorite } = useApp();
  const [selected, setSelected] = useState<MenuItem | null>(null);
  return (
    <section className="featured-section section-pad" id="featured">
      <div className="shell">
        <div className="section-title-row">
          <SectionHeading eyebrow={t('featuredEyebrow')} title={t('featuredTitle')} description={t('featuredDescription')} />
          <button className="text-link" onClick={() => onNavigate('menu')}>{t('viewFullMenu')}<ArrowUpRight size={17} /></button>
        </div>
        <div className="featured-grid">
          {featuredItems.map((item, index) => (
            <motion.button
              className={`featured-card featured-card-${index + 1}`}
              key={item.id}
              onClick={() => setSelected(item)}
              initial={{ opacity: 1, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: index * 0.07 }}
              whileHover={{ y: -7 }}
            >
              <div className="featured-image"><img src={menuItemImage(item)} alt={itemName(item, lang)} /><span className="featured-index">0{index + 1}</span><span className="featured-arrow"><ArrowUpRight size={19} /></span></div>
              <div className="featured-card-body">
                <div className="featured-meta"><span>{categoryLabels[item.category][lang]}</span>{item.popular && <span className="meta-popular"><Sparkles size={12} />{t('popular')}</span>}</div>
                <h3>{itemName(item, lang)}</h3>
                <p>{itemDescription(item, lang)}</p>
                <div className="featured-card-bottom"><strong>{formatPrice(item.price, lang)}</strong><span className="featured-tags">{item.spicy && <Flame size={15} />}{item.vegetarian && <Leaf size={15} />}</span></div>
              </div>
            </motion.button>
          ))}
        </div>
        <div className="menu-footnote image-concept-note"><Info size={15} /><span>{t('imageConceptNote')}</span></div>
      </div>
      <MenuItemModal item={selected} onClose={() => setSelected(null)} onReserve={() => onNavigate('reservation')} isFavorite={selected ? favorites.includes(selected.id) : false} onToggleFavorite={toggleFavorite} />
    </section>
  );
}
