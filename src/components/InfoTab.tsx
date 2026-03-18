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
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Baby & You</h2>
        <p className="text-sm text-stone mt-1">What&apos;s happening this week</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      <div className="flex gap-1.5">
        {[
          { id: 'week' as const, label: 'This Week', icon: '📅' },
          { id: 'acupressure' as const, label: 'Acupressure', icon: '👆' },
          { id: 'emergency' as const, label: 'When to Call', icon: '🏥' },
        ].map(s => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} className={`pill ${activeSection === s.id ? 'pill-active' : 'pill-inactive'}`}>
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {activeSection === 'week' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-[28px] bg-gradient-to-br from-terra-soft via-gold-wash to-mauve-wash p-7 relative overflow-hidden">
            <div className="absolute -top-4 -right-4 w-24 h-24 blob bg-terra/10 animate-float" />
            <div className="text-5xl mb-3 animate-float">🍑</div>
            <h3 className="font-display text-2xl font-semibold text-ink">{milestone.title}</h3>
            <p className="text-[11px] text-terra font-medium mt-1">Week {weekNumber} of 40</p>
          </div>

          <div className="card-elevated p-5">
            <p className="section-label mb-2">Your Baby</p>
            <p className="text-[13px] text-stone leading-relaxed">{milestone.baby}</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-terra-wash rounded-2xl p-3 text-center border border-terra-soft/30">
                <p className="font-display text-xl font-semibold text-terra">2.9&quot;</p>
                <p className="text-[10px] text-dust">Length</p>
              </div>
              <div className="bg-mauve-wash rounded-2xl p-3 text-center border border-mauve-soft/30">
                <p className="font-display text-xl font-semibold text-mauve">0.8 oz</p>
                <p className="text-[10px] text-dust">Weight</p>
              </div>
            </div>
          </div>

          <div className="card-elevated p-5">
            <p className="section-label mb-2">Your Body</p>
            <p className="text-[13px] text-stone leading-relaxed">{milestone.mom}</p>
          </div>

          <div className="card-elevated p-5">
            <p className="section-label mb-3">Amazing Facts</p>
            <div className="space-y-2.5">
              {["Your baby's vocal cords are forming right now", "Baby can already make a fist and put their thumb in their mouth", "Unique fingerprints are forming — no one else will ever have the same", "The placenta is taking over hormone production — nausea relief ahead", "Baby's intestines are moving from the umbilical cord into the abdomen", "Baby's head is about 1/3 of body size (it'll be 1/4 at birth)"].map((fact, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="text-terra text-[10px] mt-1">✦</span>
                  <p className="text-[12px] text-stone leading-relaxed">{fact}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <p className="section-label mb-3">Coming Up</p>
            <div className="space-y-3">
              {weeklyMilestones.slice(1).map((m) => (
                <div key={m.week} className="flex items-center gap-3 opacity-70">
                  <div className="w-8 h-8 rounded-full bg-terra-wash flex items-center justify-center text-xs font-medium text-terra">{m.week}</div>
                  <div><p className="text-[11px] font-medium text-ink">{m.title}</p><p className="text-[10px] text-dust line-clamp-1">{m.baby.split('.')[0]}</p></div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {activeSection === 'acupressure' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2.5">
          <p className="text-[11px] text-dust">Press these points for natural relief</p>
          {acupressurePoints.map((point, index) => (
            <motion.div key={point.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }}
              className={`card-elevated overflow-hidden ${!point.safeInPregnancy ? 'border-amber-200/50' : ''}`}>
              <div onClick={() => setExpandedPoint(expandedPoint === point.id ? null : point.id)} className="p-4 flex items-start gap-3 cursor-pointer">
                <span className="text-xl">{point.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium text-[13px] text-ink">{point.name}</h3>
                  <p className="text-[10px] text-dust">{point.chineseName} &middot; {point.bodyArea}</p>
                  <p className="text-[11px] text-stone mt-1">{point.location}</p>
                  <div className="flex gap-1.5 mt-1.5">
                    {point.forNausea && <span className="text-[9px] bg-sage-wash text-sage px-2 py-0.5 rounded-full border border-sage-soft/30">Nausea</span>}
                    {point.forFatigue && <span className="text-[9px] bg-gold-wash text-gold px-2 py-0.5 rounded-full border border-gold-soft/30">Fatigue</span>}
                    {!point.safeInPregnancy && <span className="text-[9px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded-full">Caution</span>}
                  </div>
                </div>
                <ChevronRight size={14} className={`text-dust transition-transform ${expandedPoint === point.id ? 'rotate-90' : ''}`} />
              </div>
              {expandedPoint === point.id && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="px-4 pb-4 space-y-2.5">
                  <div className="bg-mauve-wash/50 rounded-2xl p-3 border border-mauve-soft/20">
                    <p className="section-label text-mauve mb-1">How to find it</p>
                    <p className="text-[11px] text-stone">{point.howToFind}</p>
                  </div>
                  <div className="bg-sage-wash/50 rounded-2xl p-3 border border-sage-soft/20">
                    <p className="section-label text-sage mb-1">Technique</p>
                    <p className="text-[11px] text-stone">{point.technique}</p>
                    <p className="text-[10px] text-dust mt-1">Duration: {point.duration}</p>
                  </div>
                  <div className="bg-terra-wash/50 rounded-2xl p-3 border border-terra-soft/20">
                    <p className="section-label text-terra mb-2">Step by step</p>
                    <ol className="space-y-1.5">{point.steps.map((s, i) => (<li key={i} className="text-[11px] text-stone flex items-start gap-2"><span className="text-terra font-medium flex-shrink-0">{i + 1}.</span>{s}</li>))}</ol>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      )}

      {activeSection === 'emergency' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-2xl bg-rose-50 border border-rose-200/40 p-5">
            <h3 className="font-display text-lg font-semibold text-rose-700 mb-2">Call your doctor if:</h3>
            <ul className="space-y-2">{["Can't keep food or fluids down for 24 hours", "Very dark urine or urinating very little", "Dizzy or faint when standing", "Heart racing", "Vomit blood", "Lose more than 2 pounds in a week", "Severe abdominal pain", "Fever above 100.4°F (38°C)", "Signs of dehydration"].map((item, i) => (
              <li key={i} className="text-[12px] text-rose-700 flex items-start gap-2"><span className="text-rose-300 mt-0.5 flex-shrink-0">—</span> {item}</li>
            ))}</ul>
          </div>
          <div className="card-elevated p-5">
            <h3 className="font-display text-base font-semibold text-ink mb-2">What is hyperemesis gravidarum?</h3>
            <p className="text-[12px] text-stone leading-relaxed">A severe form of morning sickness affecting 1-3% of pregnancies. It&apos;s NOT your fault, and it&apos;s treatable. Contact your healthcare provider if you suspect HG.</p>
          </div>
          <div className="card-elevated p-5">
            <h3 className="font-display text-base font-semibold text-ink mb-2">Medications your doctor might suggest</h3>
            <p className="text-[11px] text-dust mb-3">Always consult your doctor first.</p>
            <div className="space-y-2">
              {[{ name: 'Vitamin B6', desc: 'First-line, 10-25mg 3x daily' }, { name: 'Doxylamine + B6', desc: 'FDA-approved for morning sickness' }, { name: 'Ondansetron (Zofran)', desc: 'For severe cases' }, { name: 'Metoclopramide', desc: 'Helps stomach empty faster' }].map((med, i) => (
                <div key={i} className="bg-parchment/50 rounded-xl p-3 border border-mist/20">
                  <p className="text-[12px] font-medium text-ink">{med.name}</p>
                  <p className="text-[10px] text-dust mt-0.5">{med.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
