'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Heart, Star, ChevronDown, ChevronUp, Search } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { remedies, categories } from '@/data/remedies';

export default function RemediesTab() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { favoriteRemedies, toggleFavorite } = useStore();

  const filtered = remedies.filter((r) => {
    const matchesCategory = activeCategory === 'all' || r.category === activeCategory;
    const matchesSearch = searchQuery === '' ||
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const favorites = remedies.filter(r => favoriteRemedies.includes(r.id));

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Remedies</h2>
        <p className="text-sm text-stone mt-1">Evidence-based ways to feel better</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dust" strokeWidth={1.5} />
        <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search remedies..." className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-parchment/60 border border-mist/40 text-sm focus:outline-none focus:ring-1 focus:ring-terra/30 text-ink placeholder-dust" />
      </div>

      <div className="flex overflow-x-auto no-scrollbar gap-1.5 -mx-1 px-1">
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)}
            className={`pill ${activeCategory === cat.id ? 'pill-active' : 'pill-inactive'}`}>
            <span>{cat.icon}</span> {cat.label}
          </button>
        ))}
      </div>

      {favorites.length > 0 && activeCategory === 'all' && !searchQuery && (
        <div>
          <p className="section-label mb-2 flex items-center gap-1"><Heart size={10} fill="currentColor" className="text-terra" /> Your Favorites</p>
          <div className="flex overflow-x-auto no-scrollbar gap-2.5 -mx-1 px-1">
            {favorites.map((r) => (
              <div key={r.id} onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                className="min-w-[130px] card-elevated p-3 cursor-pointer">
                <span className="text-xl">{r.icon}</span>
                <p className="text-[11px] font-medium mt-1 text-ink">{r.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeCategory === 'all' && !searchQuery && (
        <div>
          <p className="section-label mb-2">Quick Tips</p>
          <div className="flex overflow-x-auto no-scrollbar gap-2 -mx-1 px-1">
            {remedies.filter(r => r.quickTip).slice(0, 6).map((r) => (
              <motion.div key={r.id} whileTap={{ scale: 0.95 }} onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                className="min-w-[110px] bg-gradient-to-br from-terra-wash to-gold-wash rounded-2xl p-3 cursor-pointer border border-terra-soft/30">
                <span className="text-lg">{r.icon}</span>
                <p className="text-[10px] font-medium mt-1 text-stone">{r.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        {filtered.map((remedy, index) => (
          <motion.div key={remedy.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.02 }}
            className="card-elevated overflow-hidden">
            <div onClick={() => setExpandedId(expandedId === remedy.id ? null : remedy.id)} className="p-4 flex items-start gap-3 cursor-pointer">
              <span className="text-xl flex-shrink-0">{remedy.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-[13px] text-ink">{remedy.title}</h3>
                  <div className="flex">{Array.from({ length: remedy.effectiveness }).map((_, i) => (<Star key={i} size={9} className="text-gold fill-gold" />))}</div>
                </div>
                <p className="text-[11px] text-stone mt-0.5 line-clamp-2">{remedy.description}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button onClick={(e) => { e.stopPropagation(); toggleFavorite(remedy.id); }} className="p-1">
                  <Heart size={14} strokeWidth={1.5} className={favoriteRemedies.includes(remedy.id) ? 'text-terra fill-terra' : 'text-mist'} />
                </button>
                {expandedId === remedy.id ? <ChevronUp size={14} className="text-dust" /> : <ChevronDown size={14} className="text-dust" />}
              </div>
            </div>
            <AnimatePresence>
              {expandedId === remedy.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden">
                  <div className="px-4 pb-4 pt-0">
                    <div className="bg-parchment/50 rounded-2xl p-3.5 border border-mist/20">
                      <p className="section-label mb-1.5">How to do it</p>
                      <p className="text-[13px] text-stone leading-relaxed">{remedy.howTo}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {remedy.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-terra-wash text-terra px-2 py-0.5 rounded-full border border-terra-soft/30">{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <p className="text-2xl mb-2 opacity-40">🔍</p>
          <p className="text-sm text-dust">No remedies found for &ldquo;{searchQuery}&rdquo;</p>
        </div>
      )}
    </div>
  );
}
