'use client';

import { motion } from 'framer-motion';
import { Heart, Droplets, Sun, Moon, ChevronRight, Zap, AlertCircle } from 'lucide-react';
import { useStore } from '@/store/useStore';
import { affirmations, dailyTips } from '@/data/affirmations';
import { useState, useEffect } from 'react';
import { differenceInDays, differenceInWeeks, format } from 'date-fns';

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
  const waterProgress = Math.min((waterToday / waterGoal) * 100, 100);

  return (
    <div className="space-y-5 pb-4">
      {/* Hero greeting */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-peach-100 via-rose-50 to-lavender-100 p-6"
      >
        <div className="relative z-10">
          <p className="text-sm text-peach-500 font-medium">{greeting} 💛</p>
          <h1 className="text-2xl font-bold mt-1 text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            Week {weekNumber}
          </h1>
          <p className="text-gray-600 mt-1">
            Your baby is the size of a peach 🍑
          </p>
          <div className="mt-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Week {weekNumber} of 40</span>
              <span>{daysLeft} days to go</span>
            </div>
            <div className="w-full bg-white/50 rounded-full h-2.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, delay: 0.3 }}
                className="bg-gradient-to-r from-peach-400 to-rose-400 h-2.5 rounded-full"
              />
            </div>
          </div>
        </div>
        <div className="absolute right-4 top-4 text-6xl opacity-30 animate-float">
          🍑
        </div>
        {streak > 1 && (
          <div className="mt-3 inline-flex items-center gap-1 bg-white/60 rounded-full px-3 py-1 text-xs font-medium text-warm-500">
            <Zap size={12} /> {streak} day streak!
          </div>
        )}
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          onClick={() => setActiveTab('sos')}
          className="glass rounded-2xl p-4 soft-shadow text-left active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-rose-100 flex items-center justify-center mb-2">
            <AlertCircle size={20} className="text-rose-500" />
          </div>
          <p className="font-semibold text-sm text-gray-800">Feeling Nauseous?</p>
          <p className="text-xs text-gray-500 mt-0.5">Quick relief now →</p>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
          onClick={() => setActiveTab('breathe')}
          className="glass rounded-2xl p-4 soft-shadow text-left active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center mb-2">
            <Sun size={20} className="text-sky-500" />
          </div>
          <p className="font-semibold text-sm text-gray-800">Need to Relax?</p>
          <p className="text-xs text-gray-500 mt-0.5">Breathing exercises →</p>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          onClick={() => setActiveTab('chat')}
          className="glass rounded-2xl p-4 soft-shadow text-left active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-lavender-100 flex items-center justify-center mb-2">
            <Heart size={20} className="text-lavender-500" />
          </div>
          <p className="font-semibold text-sm text-gray-800">Talk to Bloom</p>
          <p className="text-xs text-gray-500 mt-0.5">AI companion →</p>
        </motion.button>

        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.25 }}
          onClick={() => setActiveTab('food')}
          className="glass rounded-2xl p-4 soft-shadow text-left active:scale-95 transition-transform"
        >
          <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center mb-2">
            <Moon size={20} className="text-sage-500" />
          </div>
          <p className="font-semibold text-sm text-gray-800">What Can I Eat?</p>
          <p className="text-xs text-gray-500 mt-0.5">Safe food guide →</p>
        </motion.button>
      </div>

      {/* Daily Affirmation */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-2xl bg-gradient-to-br from-lavender-50 to-rose-50 p-5 soft-shadow"
      >
        <p className="text-xs font-medium text-lavender-400 uppercase tracking-wide">Daily Affirmation 💜</p>
        <p className="text-base text-gray-700 mt-2 leading-relaxed italic" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          &ldquo;{affirmation}&rdquo;
        </p>
      </motion.div>

      {/* Water Tracker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="glass rounded-2xl p-5 soft-shadow"
      >
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-semibold text-sm text-gray-800 flex items-center gap-1.5">
              <Droplets size={16} className="text-sky-400" /> Hydration Tracker
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{waterToday} of {waterGoal} glasses today</p>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={addWater}
            className="bg-sky-100 text-sky-600 rounded-xl px-4 py-2 text-sm font-medium active:bg-sky-200 transition-colors"
          >
            + Sip 💧
          </motion.button>
        </div>
        <div className="w-full bg-sky-50 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${waterProgress}%` }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-sky-300 to-sky-400 h-3 rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2">
          {Array.from({ length: waterGoal }).map((_, i) => (
            <div key={i} className={`text-sm ${i < waterToday ? 'opacity-100' : 'opacity-20'}`}>💧</div>
          ))}
        </div>
      </motion.div>

      {/* Daily Tip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass rounded-2xl p-5 soft-shadow"
      >
        <p className="text-xs font-medium text-peach-400 uppercase tracking-wide">Tip of the Day ✨</p>
        <p className="text-sm text-gray-700 mt-2 leading-relaxed">{tip.tip}</p>
      </motion.div>

      {/* Last Nausea Check */}
      {lastNausea && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass rounded-2xl p-4 soft-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500">Last nausea level logged</p>
              <p className="text-lg font-semibold">
                {['😊', '🙂', '😐', '🤢', '🤮'][lastNausea.level - 1]} Level {lastNausea.level}/5
              </p>
            </div>
            <button
              onClick={() => setActiveTab('track')}
              className="text-peach-400 flex items-center text-sm"
            >
              Track <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      )}

      {/* Encouragement */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-center py-4"
      >
        <p className="text-2xl mb-2">🌸</p>
        <p className="text-sm text-gray-400 italic">
          You&apos;re doing an amazing job, mama.
        </p>
        <p className="text-xs text-gray-300 mt-1">
          {format(new Date(), 'EEEE, MMMM d, yyyy')}
        </p>
      </motion.div>
    </div>
  );
}
