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
    <div className="space-y-4 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Remedy Library
        </h2>
        <p className="text-sm text-gray-500 mt-1">Evidence-based ways to feel better</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search remedies..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-gray-100 text-sm focus:outline-none focus:ring-2 focus:ring-peach-200 soft-shadow"
        />
      </div>

      {/* Category pills */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 -mx-1 px-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-peach-100 text-peach-600'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            <span>{cat.icon}</span> {cat.label}
          </button>
        ))}
      </div>

      {/* Favorites section */}
      {favorites.length > 0 && activeCategory === 'all' && !searchQuery && (
        <div>
          <p className="text-xs font-medium text-rose-400 uppercase tracking-wide mb-2 flex items-center gap-1">
            <Heart size={12} fill="currentColor" /> Your Favorites
          </p>
          <div className="flex overflow-x-auto no-scrollbar gap-3 -mx-1 px-1">
            {favorites.map((r) => (
              <div
                key={r.id}
                onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                className="min-w-[140px] glass rounded-2xl p-3 soft-shadow cursor-pointer"
              >
                <span className="text-2xl">{r.icon}</span>
                <p className="text-xs font-semibold mt-1 text-gray-800">{r.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick tips row */}
      {activeCategory === 'all' && !searchQuery && (
        <div>
          <p className="text-xs font-medium text-peach-400 uppercase tracking-wide mb-2">⚡ Quick Tips</p>
          <div className="flex overflow-x-auto no-scrollbar gap-2 -mx-1 px-1">
            {remedies.filter(r => r.quickTip).slice(0, 6).map((r) => (
              <motion.div
                key={r.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setExpandedId(expandedId === r.id ? null : r.id)}
                className="min-w-[120px] bg-gradient-to-br from-peach-50 to-warm-50 rounded-xl p-3 cursor-pointer"
              >
                <span className="text-xl">{r.icon}</span>
                <p className="text-[11px] font-medium mt-1 text-gray-700">{r.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Remedy cards */}
      <div className="space-y-3">
        {filtered.map((remedy, index) => (
          <motion.div
            key={remedy.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.03 }}
            className="glass rounded-2xl overflow-hidden soft-shadow"
          >
            <div
              onClick={() => setExpandedId(expandedId === remedy.id ? null : remedy.id)}
              className="p-4 flex items-start gap-3 cursor-pointer"
            >
              <span className="text-2xl flex-shrink-0">{remedy.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-sm text-gray-800">{remedy.title}</h3>
                  <div className="flex">
                    {Array.from({ length: remedy.effectiveness }).map((_, i) => (
                      <Star key={i} size={10} className="text-warm-400 fill-warm-400" />
                    ))}
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-0.5 line-clamp-2">{remedy.description}</p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={(e) => { e.stopPropagation(); toggleFavorite(remedy.id); }}
                  className="p-1"
                >
                  <Heart
                    size={16}
                    className={favoriteRemedies.includes(remedy.id) ? 'text-rose-400 fill-rose-400' : 'text-gray-300'}
                  />
                </button>
                {expandedId === remedy.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </div>
            </div>

            <AnimatePresence>
              {expandedId === remedy.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-0">
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-1">How to do it:</p>
                      <p className="text-sm text-gray-700 leading-relaxed">{remedy.howTo}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {remedy.tags.map((tag) => (
                        <span key={tag} className="text-[10px] bg-peach-50 text-peach-500 px-2 py-0.5 rounded-full">
                          {tag}
                        </span>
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
        <div className="text-center py-12">
          <p className="text-3xl mb-2">🔍</p>
          <p className="text-sm text-gray-400">No remedies found for &ldquo;{searchQuery}&rdquo;</p>
        </div>
      )}
    </div>
  );
}
