'use client';

import { motion } from 'framer-motion';
import { Droplets, ChevronRight, Zap } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { affirmations, dailyTips } from '@/data/affirmations';
import { useState, useEffect } from 'react';
import { differenceInDays, differenceInWeeks, format } from 'date-fns';

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};
const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const } },
};

export default function HomeTab() {
  const { weekNumber, dueDate, waterToday, addWater, setActiveTab, streak, doCheckIn, nauseaLogs } = useStore();
  const [affirmation, setAffirmation] = useState('');
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    doCheckIn();
    const dayOfYear = Math.floor(Date.now() / 86400000);
    setAffirmation(affirmations[dayOfYear % affirmations.length]);
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 17) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, [doCheckIn]);

  const daysLeft = differenceInDays(new Date(dueDate), new Date());
  const weeksLeft = differenceInWeeks(new Date(dueDate), new Date());
  const progress = ((40 - weeksLeft) / 40) * 100;
  const tip = dailyTips[new Date().getDay() % dailyTips.length];
  const lastNausea = nauseaLogs[nauseaLogs.length - 1];
  const waterGoal = 8;

  return (
    <motion.div variants={stagger} initial="initial" animate="animate" className="space-y-6 pb-4">
      {/* ─── Hero ─── */}
      <motion.div variants={fadeUp} className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-terra-soft via-gold-wash to-mauve-wash p-7">
        {/* Decorative organic shape */}
        <div className="absolute -top-8 -right-8 w-40 h-40 blob bg-terra/10 animate-float" />
        <div className="absolute bottom-0 -left-6 w-28 h-28 blob-alt bg-sage/8 animate-float" style={{ animationDelay: '-3s' }} />

        <div className="relative z-10">
          <p className="text-xs font-medium tracking-widest uppercase text-terra/70">{greeting}</p>
          <h1 className="font-display text-4xl font-semibold text-ink mt-1 tracking-tight">
            Week {weekNumber}
          </h1>
          <p className="text-stone mt-1.5 text-sm">
            Your baby is the size of a peach
          </p>

          {/* Progress */}
          <div className="mt-5">
            <div className="flex justify-between text-[11px] text-stone/70 mb-1.5">
              <span className="font-medium">Week {weekNumber} of 40</span>
              <span>{daysLeft} days to go</span>
            </div>
            <div className="w-full bg-white/50 rounded-full h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.2, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                className="bg-gradient-to-r from-terra to-mauve h-1.5 rounded-full"
              />
            </div>
          </div>

          {streak > 1 && (
            <div className="mt-3 inline-flex items-center gap-1 bg-white/50 rounded-full px-3 py-1 text-[11px] font-medium text-gold">
              <Zap size={11} /> {streak} day streak
            </div>
          )}
        </div>

        {/* Peach */}
        <div className="absolute right-6 top-5 text-5xl opacity-20 animate-float" style={{ animationDelay: '-2s' }}>
          🍑
        </div>
      </motion.div>

      {/* ─── Quick Actions ─── */}
      <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3">
        {[
          { tab: 'sos' as const, label: 'Feeling nauseous?', sub: 'Quick relief', color: 'terra', icon: '🫧' },
          { tab: 'breathe' as const, label: 'Need calm?', sub: 'Breathe with me', color: 'sage', icon: '🌿' },
          { tab: 'chat' as const, label: 'Talk to Bloom', sub: 'AI companion', color: 'mauve', icon: '🌸' },
          { tab: 'food' as const, label: 'What can I eat?', sub: 'Safe food guide', color: 'gold', icon: '🍋' },
        ].map((item, i) => (
          <motion.button
            key={item.tab}
            variants={fadeUp}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveTab(item.tab)}
            className="card-elevated p-4 text-left active:scale-[0.97] transition-transform group"
          >
            <div className={`w-10 h-10 rounded-2xl bg-${item.color}-wash flex items-center justify-center mb-2.5 text-lg group-active:scale-95 transition-transform`}>
              {item.icon}
            </div>
            <p className="font-medium text-[13px] text-ink">{item.label}</p>
            <p className="text-[11px] text-dust mt-0.5 flex items-center gap-0.5">
              {item.sub} <ChevronRight size={10} className="text-mist" />
            </p>
          </motion.button>
        ))}
      </motion.div>

      {/* ─── Affirmation ─── */}
      <motion.div variants={fadeUp} className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-mauve-wash via-cream to-sage-wash p-6">
        <div className="absolute top-3 right-4 text-[10px] tracking-widest uppercase text-dust/60 font-medium">
          Daily Affirmation
        </div>
        <div className="deco-line w-12 mb-4 mt-3 opacity-40" />
        <p className="font-display text-xl text-ink leading-relaxed italic">
          &ldquo;{affirmation}&rdquo;
        </p>
        <div className="deco-line w-12 mt-4 opacity-40" />
      </motion.div>

      {/* ─── Water Tracker ─── */}
      <motion.div variants={fadeUp} className="card-elevated p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-sky-50 flex items-center justify-center">
              <Droplets size={15} className="text-sky-400" strokeWidth={1.5} />
            </div>
            <div>
              <p className="font-medium text-[13px] text-ink">Hydration</p>
              <p className="text-[11px] text-dust">{waterToday} of {waterGoal} glasses</p>
            </div>
          </div>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={addWater}
            className="bg-terra text-white rounded-xl px-4 py-2 text-xs font-medium active:bg-terra/90 transition-colors"
          >
            + Sip
          </motion.button>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: waterGoal }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className={`flex-1 h-2 rounded-full transition-colors duration-500 ${
                i < waterToday ? 'bg-gradient-to-r from-sky-300 to-sky-400' : 'bg-parchment'
              }`}
            />
          ))}
        </div>
      </motion.div>

      {/* ─── Tip ─── */}
      <motion.div variants={fadeUp} className="card p-5">
        <p className="section-label mb-2">Tip of the Day</p>
        <p className="text-sm text-stone leading-relaxed">{tip.tip}</p>
      </motion.div>

      {/* ─── Last Nausea ─── */}
      {lastNausea && (
        <motion.div variants={fadeUp} className="card p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">{['😊', '🙂', '😐', '🤢', '🤮'][lastNausea.level - 1]}</span>
              <div>
                <p className="text-[11px] text-dust">Last logged</p>
                <p className="text-sm font-medium text-ink">Level {lastNausea.level}/5</p>
              </div>
            </div>
            <button onClick={() => setActiveTab('track')} className="text-terra flex items-center text-xs font-medium">
              Track <ChevronRight size={14} />
            </button>
          </div>
        </motion.div>
      )}

      {/* ─── Footer ─── */}
      <motion.div variants={fadeUp} className="text-center pt-2 pb-4">
        <div className="deco-line w-16 mx-auto mb-4 opacity-30" />
        <p className="font-display text-lg text-stone/40 italic">
          You&apos;re doing beautifully.
        </p>
        <p className="text-[11px] text-mist mt-1">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </motion.div>
    </motion.div>
  );
}
