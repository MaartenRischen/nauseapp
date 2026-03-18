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
    { id: 'fighters', label: 'Nausea Fighters', icon: '🛡️' },
    { id: 'energy', label: 'Energy Foods', icon: '⚡' },
    { id: 'hydration', label: 'Drinks', icon: '💧' },
    { id: 'recipes', label: 'Easy Recipes', icon: '👩‍🍳' },
    { id: 'timing', label: 'When to Eat', icon: '🕐' },
    { id: 'avoid', label: 'Avoid', icon: '🚫' },
  ];

  return (
    <div className="space-y-4 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Food Guide
        </h2>
        <p className="text-sm text-gray-500 mt-1">What to eat, drink, and avoid</p>
      </div>

      {/* Section pills */}
      <div className="flex overflow-x-auto no-scrollbar gap-2 -mx-1 px-1">
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeSection === s.id
                ? 'bg-sage-100 text-sage-600'
                : 'bg-white text-gray-500 hover:bg-gray-50'
            }`}
          >
            <span>{s.icon}</span> {s.label}
          </button>
        ))}
      </div>

      {/* Nausea Fighters */}
      {activeSection === 'fighters' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <p className="text-xs text-gray-500 mb-2">Foods that actively help reduce nausea 💪</p>
          {nauseaFighters.map((food, i) => (
            <motion.div
              key={food.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-3 soft-shadow flex items-start gap-3"
            >
              <span className="text-2xl">{food.icon}</span>
              <div>
                <p className="font-medium text-sm text-gray-800">{food.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{food.why}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Energy Boosters */}
      {activeSection === 'energy' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <p className="text-xs text-gray-500 mb-2">Fight fatigue with these nutrient-rich foods ⚡</p>
          {energyBoosters.map((food, i) => (
            <motion.div
              key={food.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-3 soft-shadow flex items-start gap-3"
            >
              <span className="text-2xl">{food.icon}</span>
              <div>
                <p className="font-medium text-sm text-gray-800">{food.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{food.why}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Hydration */}
      {activeSection === 'hydration' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-sky-50 rounded-xl p-3 mb-3">
            <p className="text-xs text-sky-600 font-medium">💡 Tip: Sip, don&apos;t gulp! Small, frequent sips are much better than drinking a lot at once.</p>
          </div>
          {hydrationOptions.map((drink, i) => (
            <motion.div
              key={drink.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-3 soft-shadow flex items-start gap-3"
            >
              <span className="text-2xl">{drink.icon}</span>
              <div>
                <p className="font-medium text-sm text-gray-800">{drink.name}</p>
                <p className="text-xs text-gray-500 mt-0.5">{drink.why}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Recipes */}
      {activeSection === 'recipes' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          <p className="text-xs text-gray-500 mb-2">Simple, nausea-friendly recipes you can actually make 👩‍🍳</p>
          {recipes.map((recipe, i) => (
            <motion.div
              key={recipe.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-2xl overflow-hidden soft-shadow"
            >
              <div
                onClick={() => setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)}
                className="p-4 flex items-center gap-3 cursor-pointer"
              >
                <span className="text-3xl">{recipe.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-gray-800">{recipe.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{recipe.description}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="flex items-center gap-0.5 text-[10px] text-gray-400">
                      <Clock size={10} /> {recipe.prepTime}
                    </span>
                    {recipe.tags.map(tag => (
                      <span key={tag} className="text-[10px] bg-sage-50 text-sage-500 px-1.5 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {expandedRecipe === recipe.id ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
              </div>

              <AnimatePresence>
                {expandedRecipe === recipe.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 space-y-3">
                      <div className="bg-sage-50 rounded-xl p-3">
                        <p className="text-xs font-medium text-sage-600 mb-1.5">Ingredients:</p>
                        <ul className="space-y-0.5">
                          {recipe.ingredients.map((ing, j) => (
                            <li key={j} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="text-sage-400 mt-0.5">•</span> {ing}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-peach-50 rounded-xl p-3">
                        <p className="text-xs font-medium text-peach-600 mb-1.5">Steps:</p>
                        <ol className="space-y-1">
                          {recipe.steps.map((step, j) => (
                            <li key={j} className="text-xs text-gray-600 flex items-start gap-1.5">
                              <span className="text-peach-400 font-medium flex-shrink-0">{j + 1}.</span> {step}
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Meal Timing */}
      {activeSection === 'timing' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-warm-50 rounded-xl p-3 mb-3">
            <p className="text-xs text-warm-600 font-medium">💡 The golden rule: Never let your stomach get completely empty. Eat small amounts every 1.5-2 hours.</p>
          </div>
          {mealTimingTips.map((meal, i) => (
            <motion.div
              key={meal.time}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass rounded-xl p-4 soft-shadow"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl">{meal.icon}</span>
                <div>
                  <p className="font-medium text-sm text-gray-800">{meal.time}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{meal.tip}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Foods to Avoid */}
      {activeSection === 'avoid' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
          <div className="bg-rose-50 rounded-xl p-3 mb-3 flex items-start gap-2">
            <AlertTriangle size={14} className="text-rose-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-rose-600 font-medium">These foods should be avoided or limited during pregnancy for safety reasons.</p>
          </div>
          {foodsToAvoid.map((food, i) => (
            <motion.div
              key={food.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="glass rounded-xl p-3 soft-shadow flex items-start gap-3 border-l-3 border-rose-200"
            >
              <span className="text-2xl">{food.icon}</span>
              <div>
                <p className="font-medium text-sm text-gray-800">{food.name}</p>
                <p className="text-xs text-rose-500 mt-0.5">{food.why}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
