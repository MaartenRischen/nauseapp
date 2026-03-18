'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/store/useStore';

const sosSteps = [
  {
    title: "Stop & Breathe",
    instruction: "Let's take a slow breath together. Breathe in through your nose...",
    action: "inhale",
    duration: 4,
    bg: "from-sky-100 to-sky-200",
    emoji: "🌬️",
  },
  {
    title: "Hold Gently",
    instruction: "Hold the breath gently. You're doing great.",
    action: "hold",
    duration: 3,
    bg: "from-lavender-100 to-lavender-200",
    emoji: "✨",
  },
  {
    title: "Slowly Release",
    instruction: "Now breathe out slowly through your mouth. Let the nausea flow out with the air.",
    action: "exhale",
    duration: 6,
    bg: "from-sage-100 to-sage-200",
    emoji: "🍃",
  },
  {
    title: "Press P6 Point",
    instruction: "Find the inside of your wrist, 3 finger-widths below the crease. Press firmly between the two tendons.",
    action: "press",
    duration: 10,
    bg: "from-peach-100 to-peach-200",
    emoji: "👆",
  },
  {
    title: "Cool Stimulus",
    instruction: "If you can, place something cool on the back of your neck or your wrists. Even just splashing cold water helps.",
    action: "cool",
    duration: 8,
    bg: "from-sky-100 to-lavender-100",
    emoji: "🧊",
  },
  {
    title: "Sour Trick",
    instruction: "If you have a lemon, smell it. Or suck on a sour candy. The tart taste can cut through nausea quickly.",
    action: "sour",
    duration: 8,
    bg: "from-warm-100 to-peach-100",
    emoji: "🍋",
  },
  {
    title: "Focus Outward",
    instruction: "Look at something far away. Count 5 things you can see, 4 you can hear, 3 you can touch.",
    action: "ground",
    duration: 15,
    bg: "from-sage-100 to-sky-100",
    emoji: "🌿",
  },
  {
    title: "Small Sip",
    instruction: "If you can, take a tiny sip of cold water or ginger tea. Just a small sip, no rush.",
    action: "sip",
    duration: 8,
    bg: "from-sky-100 to-sky-200",
    emoji: "💧",
  },
];

export default function SOSTab() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const { addNauseaLog } = useStore();
  const [nauseaBefore, setNauseaBefore] = useState<number | null>(null);

  const step = sosSteps[currentStep];

  const nextStep = useCallback(() => {
    if (currentStep < sosSteps.length - 1) {
      setCurrentStep(prev => prev + 1);
      setTimer(sosSteps[currentStep + 1].duration);
    } else {
      setIsComplete(true);
    }
  }, [currentStep]);

  useEffect(() => {
    if (!started || isComplete) return;
    if (timer <= 0) {
      nextStep();
      return;
    }
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, started, isComplete, nextStep]);

  const startSOS = (level: number) => {
    setNauseaBefore(level);
    addNauseaLog(level as 1 | 2 | 3 | 4 | 5, 'SOS triggered');
    setStarted(true);
    setTimer(sosSteps[0].duration);
  };

  const restart = () => {
    setStarted(false);
    setCurrentStep(0);
    setTimer(0);
    setIsComplete(false);
    setNauseaBefore(null);
  };

  // Pre-SOS: Ask nausea level
  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🆘</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            Nausea SOS
          </h2>
          <p className="text-gray-500 mb-8 max-w-xs mx-auto">
            I&apos;ll guide you through quick relief techniques, step by step. How are you feeling?
          </p>

          <div className="flex gap-3 justify-center mb-6">
            {[
              { level: 1, emoji: '😐', label: 'Mild' },
              { level: 2, emoji: '🤢', label: 'Moderate' },
              { level: 3, emoji: '🤮', label: 'Strong' },
              { level: 4, emoji: '😵', label: 'Severe' },
              { level: 5, emoji: '💀', label: 'Awful' },
            ].map((n) => (
              <motion.button
                key={n.level}
                whileTap={{ scale: 0.9 }}
                onClick={() => startSOS(n.level)}
                className="flex flex-col items-center gap-1 p-3 rounded-2xl bg-white soft-shadow hover:bg-peach-50 transition-colors active:bg-peach-100"
              >
                <span className="text-2xl">{n.emoji}</span>
                <span className="text-[10px] text-gray-500">{n.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Complete
  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🌸</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            You did it!
          </h2>
          <p className="text-gray-500 mb-4 max-w-xs mx-auto">
            You made it through all the steps. Remember, nausea comes in waves — and waves always pass.
          </p>
          <p className="text-sm text-gray-400 mb-6">
            Feeling any better? If not, it&apos;s okay. Try again in a few minutes, or try a different remedy.
          </p>

          <div className="flex gap-3 justify-center">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={restart}
              className="bg-peach-100 text-peach-600 rounded-2xl px-6 py-3 font-medium"
            >
              Try Again
            </motion.button>
          </div>

          <div className="mt-8 p-4 glass rounded-2xl max-w-xs mx-auto">
            <p className="text-xs text-gray-500 font-medium mb-2">Other things that might help:</p>
            <ul className="text-xs text-gray-600 space-y-1 text-left">
              <li>• Lie down on your left side</li>
              <li>• Sniff a lemon or peppermint oil</li>
              <li>• Eat a few plain crackers</li>
              <li>• Sip ginger tea slowly</li>
              <li>• Step outside for fresh air</li>
              <li>• Put a cool cloth on your forehead</li>
            </ul>
          </div>
        </motion.div>
      </div>
    );
  }

  // Active SOS steps
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className={`w-full max-w-sm rounded-3xl bg-gradient-to-br ${step.bg} p-8 text-center`}
        >
          <div className="text-5xl mb-4">{step.emoji}</div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-2">
            Step {currentStep + 1} of {sosSteps.length}
          </p>
          <h3 className="text-xl font-bold text-gray-800 mb-3" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            {step.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            {step.instruction}
          </p>

          {/* Timer circle */}
          <div className="relative w-20 h-20 mx-auto mb-4">
            <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
              <circle
                cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="4"
                strokeDasharray={`${2 * Math.PI * 35}`}
                strokeDashoffset={`${2 * Math.PI * 35 * (1 - timer / step.duration)}`}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-lg font-bold text-gray-700">
              {timer}s
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={nextStep}
            className="text-sm text-gray-500 underline underline-offset-2"
          >
            Skip to next →
          </motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex gap-1.5 mt-6">
        {sosSteps.map((_, i) => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              i === currentStep ? 'bg-peach-400 w-6' : i < currentStep ? 'bg-peach-300' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
