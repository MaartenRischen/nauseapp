'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { useStore, NauseaLevel, MoodType } from '@/store/useStore';
import { format, startOfDay, isToday, isYesterday, subDays } from 'date-fns';

const nauseaEmojis: { level: NauseaLevel; emoji: string; label: string; color: string }[] = [
  { level: 1, emoji: '😊', label: 'None', color: 'bg-sage-100 text-sage-600' },
  { level: 2, emoji: '🙂', label: 'Mild', color: 'bg-sky-100 text-sky-600' },
  { level: 3, emoji: '😐', label: 'Moderate', color: 'bg-warm-100 text-warm-600' },
  { level: 4, emoji: '🤢', label: 'Strong', color: 'bg-peach-100 text-peach-600' },
  { level: 5, emoji: '🤮', label: 'Severe', color: 'bg-rose-100 text-rose-600' },
];

const moods: { type: MoodType; emoji: string; label: string }[] = [
  { type: 'great', emoji: '🌟', label: 'Great' },
  { type: 'good', emoji: '😊', label: 'Good' },
  { type: 'okay', emoji: '😐', label: 'Okay' },
  { type: 'tired', emoji: '😴', label: 'Tired' },
  { type: 'rough', emoji: '😢', label: 'Rough' },
];

const energyLevels = [
  { level: 1, label: 'Exhausted', emoji: '🔋' },
  { level: 2, label: 'Low', emoji: '🪫' },
  { level: 3, label: 'Moderate', emoji: '⚡' },
  { level: 4, label: 'Good', emoji: '💪' },
  { level: 5, label: 'Energized', emoji: '🚀' },
];

export default function TrackTab() {
  const { nauseaLogs, moodLogs, addNauseaLog, addMoodLog } = useStore();
  const [nauseaNotes, setNauseaNotes] = useState('');
  const [selectedEnergy, setSelectedEnergy] = useState(3);
  const [justLoggedNausea, setJustLoggedNausea] = useState(false);
  const [justLoggedMood, setJustLoggedMood] = useState(false);

  const logNausea = (level: NauseaLevel) => {
    addNauseaLog(level, nauseaNotes || undefined);
    setNauseaNotes('');
    setJustLoggedNausea(true);
    setTimeout(() => setJustLoggedNausea(false), 2000);
  };

  const logMood = (mood: MoodType) => {
    addMoodLog(mood, selectedEnergy);
    setJustLoggedMood(true);
    setTimeout(() => setJustLoggedMood(false), 2000);
  };

  // Get last 7 days of data for mini chart
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(new Date(), 6 - i);
    const dayStart = startOfDay(date).getTime();
    const dayEnd = dayStart + 86400000;
    const dayLogs = nauseaLogs.filter(l => l.timestamp >= dayStart && l.timestamp < dayEnd);
    const avg = dayLogs.length > 0 ? dayLogs.reduce((s, l) => s + l.level, 0) / dayLogs.length : 0;
    return {
      date,
      avg,
      count: dayLogs.length,
      label: isToday(date) ? 'Today' : isYesterday(date) ? 'Yday' : format(date, 'EEE'),
    };
  });

  const todayLogs = nauseaLogs.filter(l => {
    const today = startOfDay(new Date()).getTime();
    return l.timestamp >= today;
  });

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Track & Log
        </h2>
        <p className="text-sm text-gray-500 mt-1">Monitor your symptoms to find patterns</p>
      </div>

      {/* Nausea Logger */}
      <div className="glass rounded-2xl p-5 soft-shadow">
        <p className="text-xs font-medium text-peach-400 uppercase tracking-wide mb-3">🤢 How&apos;s the nausea?</p>

        {justLoggedNausea ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-4"
          >
            <p className="text-3xl mb-2">✅</p>
            <p className="text-sm text-gray-600">Logged! You&apos;re doing great tracking this 💛</p>
          </motion.div>
        ) : (
          <>
            <div className="flex gap-2 justify-between mb-3">
              {nauseaEmojis.map((n) => (
                <motion.button
                  key={n.level}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => logNausea(n.level)}
                  className={`flex-1 flex flex-col items-center gap-1 p-2.5 rounded-xl ${n.color} active:opacity-80 transition-opacity`}
                >
                  <span className="text-2xl">{n.emoji}</span>
                  <span className="text-[10px] font-medium">{n.label}</span>
                </motion.button>
              ))}
            </div>
            <input
              type="text"
              value={nauseaNotes}
              onChange={(e) => setNauseaNotes(e.target.value)}
              placeholder="Any notes? (triggers, time, what helped...)"
              className="w-full text-xs bg-gray-50 rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-peach-200"
            />
          </>
        )}
      </div>

      {/* Mood & Energy Logger */}
      <div className="glass rounded-2xl p-5 soft-shadow">
        <p className="text-xs font-medium text-lavender-400 uppercase tracking-wide mb-3">💜 Mood & Energy</p>

        {justLoggedMood ? (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center py-4"
          >
            <p className="text-3xl mb-2">💜</p>
            <p className="text-sm text-gray-600">Mood logged! Remember: all feelings are valid 💛</p>
          </motion.div>
        ) : (
          <>
            <p className="text-xs text-gray-500 mb-2">Mood:</p>
            <div className="flex gap-2 justify-between mb-4">
              {moods.map((m) => (
                <motion.button
                  key={m.type}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => logMood(m.type)}
                  className="flex-1 flex flex-col items-center gap-1 p-2 rounded-xl bg-lavender-50 active:bg-lavender-100 transition-colors"
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className="text-[10px] text-gray-500">{m.label}</span>
                </motion.button>
              ))}
            </div>

            <p className="text-xs text-gray-500 mb-2">Energy level:</p>
            <div className="flex gap-2 justify-between">
              {energyLevels.map((e) => (
                <button
                  key={e.level}
                  onClick={() => setSelectedEnergy(e.level)}
                  className={`flex-1 flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                    selectedEnergy === e.level ? 'bg-warm-100 ring-2 ring-warm-300' : 'bg-gray-50'
                  }`}
                >
                  <span className="text-lg">{e.emoji}</span>
                  <span className="text-[10px] text-gray-500">{e.label}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* 7-Day Nausea Chart */}
      <div className="glass rounded-2xl p-5 soft-shadow">
        <p className="text-xs font-medium text-sage-400 uppercase tracking-wide mb-4">📊 Nausea — Last 7 Days</p>

        <div className="flex items-end justify-between gap-2 h-32 mb-2">
          {last7Days.map((day, i) => (
            <div key={i} className="flex flex-col items-center flex-1 h-full justify-end">
              <div
                className={`w-full rounded-t-lg transition-all ${
                  day.avg === 0 ? 'bg-gray-100' :
                  day.avg <= 1.5 ? 'bg-sage-200' :
                  day.avg <= 2.5 ? 'bg-sky-200' :
                  day.avg <= 3.5 ? 'bg-warm-200' :
                  day.avg <= 4.5 ? 'bg-peach-200' :
                  'bg-rose-200'
                }`}
                style={{ height: day.avg > 0 ? `${(day.avg / 5) * 100}%` : '4px', minHeight: '4px' }}
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          {last7Days.map((day, i) => (
            <div key={i} className="flex-1 text-center">
              <p className="text-[10px] text-gray-400">{day.label}</p>
              <p className="text-[9px] text-gray-300">{day.count > 0 ? `${day.count}x` : '-'}</p>
            </div>
          ))}
        </div>

        {nauseaLogs.length === 0 && (
          <p className="text-center text-xs text-gray-400 mt-4">
            Start logging to see your patterns here
          </p>
        )}
      </div>

      {/* Today's logs */}
      {todayLogs.length > 0 && (
        <div className="glass rounded-2xl p-5 soft-shadow">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">📝 Today&apos;s Nausea Logs</p>
          <div className="space-y-2">
            {todayLogs.map((log, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="text-lg">{nauseaEmojis[log.level - 1]?.emoji}</span>
                <div>
                  <span className="text-xs text-gray-600">Level {log.level}</span>
                  <span className="text-xs text-gray-400 ml-2">
                    {format(new Date(log.timestamp), 'h:mm a')}
                  </span>
                  {log.notes && <p className="text-[10px] text-gray-400">{log.notes}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Insights */}
      <div className="glass rounded-2xl p-5 soft-shadow">
        <p className="text-xs font-medium text-sky-400 uppercase tracking-wide mb-3">💡 Pattern Insights</p>
        <div className="space-y-2">
          <p className="text-xs text-gray-600">
            {nauseaLogs.length < 5
              ? "Log at least 5 nausea entries to start seeing patterns. The more you log, the better insights you'll get!"
              : nauseaLogs.length < 10
              ? "You're building your data! A few more entries and we'll be able to identify your nausea patterns — like time of day, triggers, and trends."
              : `You've logged ${nauseaLogs.length} entries — great tracking! Look at the chart above for trends. Nausea at week 13 often starts improving over the next 1-3 weeks.`
            }
          </p>
          <p className="text-[10px] text-gray-400 italic">
            Tip: Try to log right when nausea hits — you might notice time-of-day patterns!
          </p>
        </div>
      </div>
    </div>
  );
}
