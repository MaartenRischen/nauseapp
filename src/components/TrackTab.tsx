'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useStore, NauseaLevel, MoodType } from '@/store/useStore';
import { format, startOfDay, isToday, isYesterday, subDays } from 'date-fns';

const nauseaEmojis: { level: NauseaLevel; emoji: string; label: string; color: string }[] = [
  { level: 1, emoji: '😊', label: 'None', color: 'bg-sage-wash text-sage border-sage-soft/30' },
  { level: 2, emoji: '🙂', label: 'Mild', color: 'bg-gold-wash text-gold border-gold-soft/30' },
  { level: 3, emoji: '😐', label: 'Medium', color: 'bg-terra-wash text-terra border-terra-soft/30' },
  { level: 4, emoji: '🤢', label: 'Strong', color: 'bg-mauve-wash text-mauve border-mauve-soft/30' },
  { level: 5, emoji: '🤮', label: 'Severe', color: 'bg-rose-50 text-rose-500 border-rose-200/30' },
];

const moods: { type: MoodType; emoji: string; label: string }[] = [
  { type: 'great', emoji: '🌟', label: 'Great' },
  { type: 'good', emoji: '😊', label: 'Good' },
  { type: 'okay', emoji: '😐', label: 'Okay' },
  { type: 'tired', emoji: '😴', label: 'Tired' },
  { type: 'rough', emoji: '😢', label: 'Rough' },
];

const energyLevels = [
  { level: 1, label: 'Empty', emoji: '🔋' },
  { level: 2, label: 'Low', emoji: '🪫' },
  { level: 3, label: 'Okay', emoji: '⚡' },
  { level: 4, label: 'Good', emoji: '💪' },
  { level: 5, label: 'Full', emoji: '🚀' },
];

export default function TrackTab() {
  const { nauseaLogs, addNauseaLog, addMoodLog } = useStore();
  const [nauseaNotes, setNauseaNotes] = useState('');
  const [selectedEnergy, setSelectedEnergy] = useState(3);
  const [justLoggedNausea, setJustLoggedNausea] = useState(false);
  const [justLoggedMood, setJustLoggedMood] = useState(false);

  const logNausea = (level: NauseaLevel) => {
    addNauseaLog(level, nauseaNotes || undefined); setNauseaNotes('');
    setJustLoggedNausea(true); setTimeout(() => setJustLoggedNausea(false), 2000);
  };
  const logMood = (mood: MoodType) => {
    addMoodLog(mood, selectedEnergy);
    setJustLoggedMood(true); setTimeout(() => setJustLoggedMood(false), 2000);
  };

  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayStart = startOfDay(date).getTime();
    const dayLogs = nauseaLogs.filter(l => l.timestamp >= dayStart && l.timestamp < dayStart + 86400000);
    const avg = dayLogs.length > 0 ? dayLogs.reduce((s, l) => s + l.level, 0) / dayLogs.length : 0;
    return { date, avg, count: dayLogs.length, label: isToday(date) ? 'Today' : isYesterday(date) ? 'Yday' : format(date, 'EEE') };
  });

  const todayLogs = nauseaLogs.filter(l => l.timestamp >= startOfDay(new Date()).getTime());

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Track & Log</h2>
        <p className="text-sm text-stone mt-1">Monitor symptoms to find patterns</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      {/* Nausea */}
      <div className="card-elevated p-5">
        <p className="section-label mb-3">How&apos;s the nausea?</p>
        {justLoggedNausea ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-4">
            <p className="text-2xl mb-2">✓</p>
            <p className="text-sm text-stone">Logged! Great tracking.</p>
          </motion.div>
        ) : (<>
          <div className="flex gap-1.5 justify-between mb-3">
            {nauseaEmojis.map((n) => (
              <motion.button key={n.level} whileTap={{ scale: 0.9 }} onClick={() => logNausea(n.level)}
                className={`flex-1 flex flex-col items-center gap-1 p-2.5 rounded-2xl ${n.color} border active:opacity-80 transition`}>
                <span className="text-xl">{n.emoji}</span>
                <span className="text-[9px] font-medium">{n.label}</span>
              </motion.button>
            ))}
          </div>
          <input type="text" value={nauseaNotes} onChange={(e) => setNauseaNotes(e.target.value)}
            placeholder="Notes? (triggers, what helped...)" className="w-full text-[12px] bg-parchment/50 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-terra/20 border border-mist/30 text-ink placeholder-dust" />
        </>)}
      </div>

      {/* Mood */}
      <div className="card-elevated p-5">
        <p className="section-label mb-3">Mood & Energy</p>
        {justLoggedMood ? (
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-4">
            <p className="text-2xl mb-2">💜</p>
            <p className="text-sm text-stone">All feelings are valid.</p>
          </motion.div>
        ) : (<>
          <p className="text-[11px] text-dust mb-2">Mood:</p>
          <div className="flex gap-1.5 justify-between mb-4">
            {moods.map((m) => (
              <motion.button key={m.type} whileTap={{ scale: 0.9 }} onClick={() => logMood(m.type)}
                className="flex-1 flex flex-col items-center gap-1 p-2 rounded-2xl bg-mauve-wash/50 border border-mauve-soft/20 active:bg-mauve-soft transition">
                <span className="text-lg">{m.emoji}</span>
                <span className="text-[9px] text-stone">{m.label}</span>
              </motion.button>
            ))}
          </div>
          <p className="text-[11px] text-dust mb-2">Energy:</p>
          <div className="flex gap-1.5 justify-between">
            {energyLevels.map((e) => (
              <button key={e.level} onClick={() => setSelectedEnergy(e.level)}
                className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-2xl transition-all border ${selectedEnergy === e.level ? 'bg-gold-wash border-gold/30 ring-1 ring-gold/20' : 'bg-parchment/30 border-mist/20'}`}>
                <span className="text-base">{e.emoji}</span>
                <span className="text-[9px] text-dust">{e.label}</span>
              </button>
            ))}
          </div>
        </>)}
      </div>

      {/* Chart */}
      <div className="card-elevated p-5">
        <p className="section-label mb-4">Nausea &mdash; Last 7 Days</p>
        <div className="flex items-end justify-between gap-1.5 h-28 mb-2">
          {last7Days.map((day, i) => (
            <div key={i} className="flex flex-col items-center flex-1 h-full justify-end">
              <div className={`w-full rounded-lg transition-all ${
                day.avg === 0 ? 'bg-parchment' : day.avg <= 2 ? 'bg-sage-soft' : day.avg <= 3.5 ? 'bg-gold-soft' : 'bg-terra-soft'
              }`} style={{ height: day.avg > 0 ? `${(day.avg / 5) * 100}%` : '3px', minHeight: '3px' }} />
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          {last7Days.map((day, i) => (<div key={i} className="flex-1 text-center"><p className="text-[10px] text-dust">{day.label}</p><p className="text-[9px] text-mist">{day.count > 0 ? `${day.count}x` : '—'}</p></div>))}
        </div>
        {nauseaLogs.length === 0 && <p className="text-center text-[11px] text-dust mt-4">Start logging to see patterns</p>}
      </div>

      {todayLogs.length > 0 && (
        <div className="card p-5">
          <p className="section-label mb-3">Today&apos;s Logs</p>
          <div className="space-y-2">
            {todayLogs.map((log, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-lg">{nauseaEmojis[log.level - 1]?.emoji}</span>
                <div>
                  <span className="text-[11px] text-ink">Level {log.level}</span>
                  <span className="text-[11px] text-dust ml-2">{format(new Date(log.timestamp), 'h:mm a')}</span>
                  {log.notes && <p className="text-[10px] text-dust">{log.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="card p-5">
        <p className="section-label mb-2">Insights</p>
        <p className="text-[12px] text-stone leading-relaxed">
          {nauseaLogs.length < 5 ? "Log at least 5 entries to start seeing patterns." : nauseaLogs.length < 10 ? "Building your data! A few more entries for pattern insights." : `${nauseaLogs.length} entries logged. Nausea at week 13 often starts improving over the next 1-3 weeks.`}
        </p>
        <p className="text-[10px] text-dust italic mt-2">Tip: Log right when nausea hits for time-of-day patterns</p>
      </div>
    </div>
  );
}
