'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, AlertTriangle } from 'lucide-react';
import { nauseaFighters, energyBoosters, hydrationOptions, foodsToAvoid, recipes, mealTimingTips } from '@/data/foods';

type FoodSection = 'fighters' | 'energy' | 'hydration' | 'avoid' | 'recipes' | 'timing';

export default function FoodTab() {
  const [activeSection, setActiveSection] = useState<FoodSection>('fighters');
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);

  const sections: { id: FoodSection; label: string; icon: string }[] = [
    { id: 'fighters', label: 'Anti-Nausea', icon: '🛡️' },
    { id: 'energy', label: 'Energy', icon: '⚡' },
    { id: 'hydration', label: 'Drinks', icon: '💧' },
    { id: 'recipes', label: 'Recipes', icon: '👩‍🍳' },
    { id: 'timing', label: 'When', icon: '🕐' },
    { id: 'avoid', label: 'Avoid', icon: '🚫' },
  ];

  const FoodCard = ({ food, i }: { food: { name: string; why: string; icon: string }; i: number }) => (
    <motion.div key={food.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}
      className="card p-3.5 flex items-start gap-3">
      <span className="text-xl">{food.icon}</span>
      <div>
        <p className="font-medium text-[13px] text-ink">{food.name}</p>
        <p className="text-[11px] text-stone mt-0.5 leading-relaxed">{food.why}</p>
      </div>
    </motion.div>
  );

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Food Guide</h2>
        <p className="text-sm text-stone mt-1">What to eat, drink, and avoid</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      <div className="flex overflow-x-auto no-scrollbar gap-1.5 -mx-1 px-1">
        {sections.map((s) => (
          <button key={s.id} onClick={() => setActiveSection(s.id)}
            className={`pill ${activeSection === s.id ? 'pill-active' : 'pill-inactive'}`}>
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      {activeSection === 'fighters' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <p className="text-[11px] text-dust mb-2">Foods that actively help reduce nausea</p>
          {nauseaFighters.map((food, i) => <FoodCard key={food.name} food={food} i={i} />)}
        </motion.div>
      )}
      {activeSection === 'energy' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <p className="text-[11px] text-dust mb-2">Fight fatigue with these nutrient-rich foods</p>
          {energyBoosters.map((food, i) => <FoodCard key={food.name} food={food} i={i} />)}
        </motion.div>
      )}
      {activeSection === 'hydration' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-sage-wash rounded-2xl p-3.5 border border-sage-soft/30 mb-3">
            <p className="text-[11px] text-sage font-medium">Tip: Sip, don&apos;t gulp! Small, frequent sips are much better than drinking a lot at once.</p>
          </div>
          {hydrationOptions.map((drink, i) => <FoodCard key={drink.name} food={drink} i={i} />)}
        </motion.div>
      )}
      {activeSection === 'recipes' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2.5">
          <p className="text-[11px] text-dust mb-2">Simple, nausea-friendly recipes</p>
          {recipes.map((recipe, i) => (
            <motion.div key={recipe.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="card-elevated overflow-hidden">
              <div onClick={() => setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)} className="p-4 flex items-center gap-3 cursor-pointer">
                <span className="text-2xl">{recipe.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium text-[13px] text-ink">{recipe.name}</h3>
                  <p className="text-[11px] text-stone mt-0.5">{recipe.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center gap-0.5 text-[10px] text-dust"><Clock size={9} /> {recipe.prepTime}</span>
                    {recipe.tags.map(tag => (<span key={tag} className="text-[9px] bg-sage-wash text-sage px-1.5 py-0.5 rounded-full">{tag}</span>))}
                  </div>
                </div>
                {expandedRecipe === recipe.id ? <ChevronUp size={14} className="text-dust" /> : <ChevronDown size={14} className="text-dust" />}
              </div>
              <AnimatePresence>
                {expandedRecipe === recipe.id && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                    <div className="px-4 pb-4 space-y-2.5">
                      <div className="bg-sage-wash/50 rounded-2xl p-3 border border-sage-soft/20">
                        <p className="section-label text-sage mb-1.5">Ingredients</p>
                        <ul className="space-y-0.5">{recipe.ingredients.map((ing, j) => (<li key={j} className="text-[11px] text-stone flex items-start gap-1.5"><span className="text-sage-light mt-0.5">•</span> {ing}</li>))}</ul>
                      </div>
                      <div className="bg-terra-wash/50 rounded-2xl p-3 border border-terra-soft/20">
                        <p className="section-label text-terra mb-1.5">Steps</p>
                        <ol className="space-y-1">{recipe.steps.map((step, j) => (<li key={j} className="text-[11px] text-stone flex items-start gap-1.5"><span className="text-terra-light font-medium flex-shrink-0">{j + 1}.</span> {step}</li>))}</ol>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      )}
      {activeSection === 'timing' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-gold-wash rounded-2xl p-3.5 border border-gold-soft/30 mb-3">
            <p className="text-[11px] text-gold font-medium">Golden rule: Never let your stomach get completely empty. Eat small amounts every 1.5-2 hours.</p>
          </div>
          {mealTimingTips.map((meal, i) => (
            <motion.div key={meal.time} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="card p-4 flex items-start gap-3">
              <span className="text-xl">{meal.icon}</span>
              <div><p className="font-medium text-[13px] text-ink">{meal.time}</p><p className="text-[11px] text-stone mt-0.5">{meal.tip}</p></div>
            </motion.div>
          ))}
        </motion.div>
      )}
      {activeSection === 'avoid' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-rose-50 rounded-2xl p-3.5 border border-rose-200/40 mb-3 flex items-start gap-2">
            <AlertTriangle size={13} className="text-rose-400 mt-0.5 flex-shrink-0" />
            <p className="text-[11px] text-rose-500 font-medium">These foods should be avoided or limited during pregnancy for safety.</p>
          </div>
          {foodsToAvoid.map((food, i) => (
            <motion.div key={food.name} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.02 }}
              className="card p-3.5 flex items-start gap-3 border-l-2 border-rose-200">
              <span className="text-xl">{food.icon}</span>
              <div><p className="font-medium text-[13px] text-ink">{food.name}</p><p className="text-[11px] text-rose-400 mt-0.5">{food.why}</p></div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
