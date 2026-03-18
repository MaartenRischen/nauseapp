'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { useStore } from '@/store/useStore';

const sosSteps = [
  { title: "Stop & Breathe", instruction: "Let's take a slow breath together. Breathe in through your nose...", action: "inhale", duration: 4, accent: 'sage', emoji: "🌬️" },
  { title: "Hold Gently", instruction: "Hold the breath gently. You're doing great.", action: "hold", duration: 3, accent: 'mauve', emoji: "✨" },
  { title: "Slowly Release", instruction: "Now breathe out slowly through your mouth. Let the nausea flow out with the air.", action: "exhale", duration: 6, accent: 'sage', emoji: "🍃" },
  { title: "Press P6 Point", instruction: "Find the inside of your wrist, 3 finger-widths below the crease. Press firmly between the two tendons.", action: "press", duration: 10, accent: 'terra', emoji: "👆" },
  { title: "Cool Stimulus", instruction: "If you can, place something cool on the back of your neck or your wrists. Even just splashing cold water helps.", action: "cool", duration: 8, accent: 'sage', emoji: "🧊" },
  { title: "Sour Trick", instruction: "If you have a lemon, smell it. Or suck on a sour candy. The tart taste can cut through nausea quickly.", action: "sour", duration: 8, accent: 'gold', emoji: "🍋" },
  { title: "Focus Outward", instruction: "Look at something far away. Count 5 things you can see, 4 you can hear, 3 you can touch.", action: "ground", duration: 15, accent: 'sage', emoji: "🌿" },
  { title: "Small Sip", instruction: "If you can, take a tiny sip of cold water or ginger tea. Just a small sip, no rush.", action: "sip", duration: 8, accent: 'sage', emoji: "💧" },
];

export default function SOSTab() {
  const [started, setStarted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [timer, setTimer] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const { addNauseaLog } = useStore();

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
    if (timer <= 0) { nextStep(); return; }
    const interval = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer, started, isComplete, nextStep]);

  const startSOS = (level: number) => {
    addNauseaLog(level as 1 | 2 | 3 | 4 | 5, 'SOS triggered');
    setStarted(true);
    setTimer(sosSteps[0].duration);
  };

  const restart = () => {
    setStarted(false); setCurrentStep(0); setTimer(0); setIsComplete(false);
  };

  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[75vh] px-2">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }} className="text-center w-full">
          {/* Pulsing blob behind */}
          <div className="relative w-32 h-32 mx-auto mb-8">
            <div className="absolute inset-0 blob bg-terra-soft animate-pulse-soft" />
            <div className="absolute inset-2 blob-alt bg-terra-wash animate-pulse-soft" style={{ animationDelay: '-1s' }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl">🫧</span>
            </div>
          </div>

          <h2 className="font-display text-3xl font-semibold text-ink mb-2">
            Nausea Relief
          </h2>
          <p className="text-stone text-sm mb-10 max-w-xs mx-auto leading-relaxed">
            I&apos;ll guide you through quick relief techniques, step by step. How are you feeling?
          </p>

          <div className="flex gap-2.5 justify-center mb-6">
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
                className="flex flex-col items-center gap-1.5 p-3.5 rounded-2xl card-elevated active:scale-95 transition-transform"
              >
                <span className="text-2xl">{n.emoji}</span>
                <span className="text-[10px] text-stone font-medium">{n.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[75vh] px-2">
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
          <div className="relative w-28 h-28 mx-auto mb-6">
            <div className="absolute inset-0 blob bg-sage-soft animate-pulse-soft" />
            <div className="absolute inset-0 flex items-center justify-center text-4xl">🌸</div>
          </div>
          <h2 className="font-display text-3xl font-semibold text-ink mb-2">You did it</h2>
          <p className="text-stone text-sm mb-3 max-w-xs mx-auto leading-relaxed">
            Nausea comes in waves — and waves always pass.
          </p>
          <p className="text-xs text-dust mb-8">Feeling better? If not, try again or try a different remedy.</p>
          <motion.button whileTap={{ scale: 0.95 }} onClick={restart} className="bg-terra text-white rounded-2xl px-8 py-3 font-medium text-sm">
            Try Again
          </motion.button>
          <div className="mt-8 card p-4 max-w-xs mx-auto text-left">
            <p className="text-[11px] text-dust font-medium mb-2">Also try:</p>
            <ul className="text-xs text-stone space-y-1">
              <li>• Lie on your left side</li>
              <li>• Sniff lemon or peppermint</li>
              <li>• Eat a few plain crackers</li>
              <li>• Step outside for fresh air</li>
            </ul>
          </div>
        </motion.div>
      </div>
    );
  }

  const circumference = 2 * Math.PI * 44;

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-2">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="w-full max-w-sm text-center"
        >
          <p className="section-label mb-6">
            Step {currentStep + 1} of {sosSteps.length}
          </p>

          {/* Central timer orb */}
          <div className="relative w-40 h-40 mx-auto mb-8">
            <div className={`absolute inset-0 blob bg-${step.accent}-soft/60 animate-pulse-soft`} />
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(213,207,201,0.3)" strokeWidth="2" />
              <circle
                cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="2.5"
                className={`text-${step.accent}`}
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - timer / step.duration)}
                strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl mb-1">{step.emoji}</span>
              <span className="text-lg font-display font-semibold text-ink">{timer}s</span>
            </div>
          </div>

          <h3 className="font-display text-2xl font-semibold text-ink mb-2">{step.title}</h3>
          <p className="text-stone text-sm leading-relaxed max-w-xs mx-auto mb-6">{step.instruction}</p>

          <button onClick={nextStep} className="text-xs text-dust underline underline-offset-4 decoration-mist">
            Skip to next
          </button>
        </motion.div>
      </AnimatePresence>

      <div className="flex gap-1.5 mt-8">
        {sosSteps.map((_, i) => (
          <motion.div
            key={i}
            animate={{ width: i === currentStep ? 24 : 6 }}
            className={`h-1.5 rounded-full transition-colors duration-300 ${
              i === currentStep ? 'bg-terra' : i < currentStep ? 'bg-terra-light' : 'bg-mist'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
