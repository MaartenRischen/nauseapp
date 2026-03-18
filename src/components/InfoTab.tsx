'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { weeklyMilestones } from '@/data/affirmations';
import { acupressurePoints } from '@/data/acupressure';

export default function InfoTab() {
  const { weekNumber } = useStore();
  const [expandedPoint, setExpandedPoint] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'week' | 'acupressure' | 'emergency'>('week');

  const milestone = weeklyMilestones.find(m => m.week === weekNumber) || weeklyMilestones[0];

  return (
    <div className="space-y-4 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Baby & You
        </h2>
        <p className="text-sm text-gray-500 mt-1">What&apos;s happening this week</p>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2">
        {[
          { id: 'week' as const, label: 'This Week', icon: '📅' },
          { id: 'acupressure' as const, label: 'Acupressure', icon: '👆' },
          { id: 'emergency' as const, label: 'When to Call', icon: '🏥' },
        ].map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeSection === s.id ? 'bg-lavender-100 text-lavender-600' : 'bg-white text-gray-500'
            }`}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {/* Weekly Info */}
      {activeSection === 'week' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {/* Hero card */}
          <div className="rounded-3xl bg-gradient-to-br from-peach-100 via-rose-50 to-lavender-100 p-6 relative overflow-hidden">
            <div className="text-5xl mb-3 animate-float">🍑</div>
            <h3 className="text-lg font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
              {milestone.title}
            </h3>
            <p className="text-xs text-peach-500 font-medium mt-1">Week {weekNumber} of 40</p>
          </div>

          {/* Baby section */}
          <div className="glass rounded-2xl p-5 soft-shadow">
            <p className="text-xs font-medium text-peach-400 uppercase tracking-wide mb-2">👶 Your Baby</p>
            <p className="text-sm text-gray-700 leading-relaxed">{milestone.baby}</p>

            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-peach-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-peach-500">2.9"</p>
                <p className="text-[10px] text-gray-500">Length</p>
              </div>
              <div className="bg-rose-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-rose-500">0.8 oz</p>
                <p className="text-[10px] text-gray-500">Weight</p>
              </div>
            </div>
          </div>

          {/* Mom section */}
          <div className="glass rounded-2xl p-5 soft-shadow">
            <p className="text-xs font-medium text-lavender-400 uppercase tracking-wide mb-2">🤰 Your Body</p>
            <p className="text-sm text-gray-700 leading-relaxed">{milestone.mom}</p>
          </div>

          {/* Fun facts */}
          <div className="glass rounded-2xl p-5 soft-shadow">
            <p className="text-xs font-medium text-sage-400 uppercase tracking-wide mb-3">✨ Amazing Facts</p>
            <div className="space-y-3">
              {[
                "Your baby's vocal cords are forming right now — they'll use them a lot after birth! 😄",
                "Baby can already make a fist and put their thumb in their mouth",
                "Your baby has unique fingerprints — no one else in history will have the same ones",
                "The placenta is now taking over hormone production, which is why nausea starts to ease",
                "Baby's intestines are moving from the umbilical cord into the abdomen",
                "Your baby's head is now about 1/3 of their body size (it'll be 1/4 at birth)",
              ].map((fact, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-sage-400 text-xs mt-0.5">✦</span>
                  <p className="text-xs text-gray-600">{fact}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Coming up */}
          <div className="glass rounded-2xl p-5 soft-shadow">
            <p className="text-xs font-medium text-sky-400 uppercase tracking-wide mb-3">🔮 Coming Up</p>
            <div className="space-y-3">
              {weeklyMilestones.slice(1).map((m) => (
                <div key={m.week} className="flex items-center gap-3 opacity-75">
                  <div className="w-8 h-8 rounded-full bg-sky-50 flex items-center justify-center text-sm">
                    {m.title.split(' ').pop()}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-gray-700">Week {m.week}: {m.title}</p>
                    <p className="text-[10px] text-gray-400 line-clamp-1">{m.baby.split('.')[0]}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Acupressure Guide */}
      {activeSection === 'acupressure' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
          <p className="text-xs text-gray-500">Press these points for natural relief — no equipment needed</p>

          {acupressurePoints.map((point, index) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`glass rounded-2xl overflow-hidden soft-shadow ${!point.safeInPregnancy ? 'border border-amber-200' : ''}`}
            >
              <div
                onClick={() => setExpandedPoint(expandedPoint === point.id ? null : point.id)}
                className="p-4 flex items-start gap-3 cursor-pointer"
              >
                <span className="text-2xl">{point.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-gray-800">{point.name}</h3>
                  <p className="text-[10px] text-gray-400">{point.chineseName} • {point.bodyArea}</p>
                  <p className="text-xs text-gray-500 mt-1">{point.location}</p>
                  <div className="flex gap-1.5 mt-1.5">
                    {point.forNausea && <span className="text-[10px] bg-sage-50 text-sage-500 px-2 py-0.5 rounded-full">Nausea</span>}
                    {point.forFatigue && <span className="text-[10px] bg-sky-50 text-sky-500 px-2 py-0.5 rounded-full">Fatigue</span>}
                    {!point.safeInPregnancy && <span className="text-[10px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full">⚠️ Caution</span>}
                  </div>
                </div>
                <ChevronRight size={16} className={`text-gray-400 transition-transform ${expandedPoint === point.id ? 'rotate-90' : ''}`} />
              </div>

              {expandedPoint === point.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-4 pb-4 space-y-3"
                >
                  <div className="bg-lavender-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-lavender-600 mb-1">How to find it:</p>
                    <p className="text-xs text-gray-600">{point.howToFind}</p>
                  </div>
                  <div className="bg-sage-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-sage-600 mb-1">Technique:</p>
                    <p className="text-xs text-gray-600">{point.technique}</p>
                    <p className="text-[10px] text-gray-400 mt-1">Duration: {point.duration}</p>
                  </div>
                  <div className="bg-peach-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-peach-600 mb-2">Step by step:</p>
                    <ol className="space-y-1.5">
                      {point.steps.map((step, i) => (
                        <li key={i} className="text-xs text-gray-600 flex items-start gap-2">
                          <span className="text-peach-400 font-medium flex-shrink-0">{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Emergency Info */}
      {activeSection === 'emergency' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5">
            <h3 className="font-bold text-sm text-rose-700 mb-2">🏥 Call your doctor or midwife if:</h3>
            <ul className="space-y-2">
              {[
                "You can't keep any food or fluids down for 24 hours",
                "Your urine is very dark or you're urinating very little",
                "You feel dizzy or faint when standing",
                "Your heart is racing",
                "You vomit blood or material that looks like coffee grounds",
                "You lose more than 2 pounds in a week",
                "You have severe abdominal pain",
                "You have a fever above 100.4°F (38°C)",
                "You have signs of dehydration (dry mouth, headache, dark urine)",
              ].map((item, i) => (
                <li key={i} className="text-xs text-rose-700 flex items-start gap-2">
                  <span className="text-rose-400 mt-0.5 flex-shrink-0">⚠️</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass rounded-2xl p-5 soft-shadow">
            <h3 className="font-bold text-sm text-gray-700 mb-2">ℹ️ What is hyperemesis gravidarum?</h3>
            <p className="text-xs text-gray-600 leading-relaxed">
              Hyperemesis gravidarum (HG) is a severe form of morning sickness affecting about 1-3% of pregnancies.
              It involves persistent nausea and vomiting that leads to weight loss and dehydration.
              It&apos;s NOT your fault, and it&apos;s very treatable. If you suspect you have HG, please contact your healthcare provider —
              there are safe and effective treatments available.
            </p>
          </div>

          <div className="glass rounded-2xl p-5 soft-shadow">
            <h3 className="font-bold text-sm text-gray-700 mb-2">💊 Medications your doctor might suggest</h3>
            <p className="text-xs text-gray-500 mb-3">Always consult your doctor before taking any medication. These are commonly prescribed options:</p>
            <div className="space-y-2">
              {[
                { name: 'Vitamin B6 (pyridoxine)', desc: 'Often the first-line treatment, 10-25mg 3x daily' },
                { name: 'Doxylamine + B6 (Diclegis/Bonjesta)', desc: 'FDA-approved combination for morning sickness' },
                { name: 'Ondansetron (Zofran)', desc: 'For more severe cases, blocks nausea signals' },
                { name: 'Metoclopramide (Reglan)', desc: 'Helps stomach empty faster, reduces nausea' },
              ].map((med, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs font-medium text-gray-700">{med.name}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{med.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
