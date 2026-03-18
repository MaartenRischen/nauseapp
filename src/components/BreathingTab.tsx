'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronRight } from 'lucide-react';
import { breathingExercises, guidedRelaxations, BreathingStep } from '@/data/breathing';

export default function BreathingTab() {
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const [selectedRelaxation, setSelectedRelaxation] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepTimer, setStepTimer] = useState(0);
  const [totalCycles, setTotalCycles] = useState(0);
  const [relaxationStep, setRelaxationStep] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const exercise = breathingExercises.find(e => e.id === selectedExercise);
  const relaxation = guidedRelaxations.find(r => r.id === selectedRelaxation);
  const currentStep: BreathingStep | undefined = exercise?.steps[currentStepIndex];

  const advanceStep = useCallback(() => {
    if (!exercise) return;
    const nextIndex = (currentStepIndex + 1) % exercise.steps.length;
    if (nextIndex === 0) setTotalCycles(c => c + 1);
    setCurrentStepIndex(nextIndex);
    setStepTimer(exercise.steps[nextIndex].duration);
  }, [exercise, currentStepIndex]);

  useEffect(() => {
    if (!isPlaying || !exercise) return;
    intervalRef.current = setInterval(() => {
      setStepTimer(prev => { if (prev <= 1) { advanceStep(); return 0; } return prev - 1; });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, exercise, advanceStep]);

  const startExercise = (id: string) => {
    const ex = breathingExercises.find(e => e.id === id);
    if (!ex) return;
    setSelectedExercise(id); setSelectedRelaxation(null); setCurrentStepIndex(0);
    setStepTimer(ex.steps[0].duration); setTotalCycles(0); setIsPlaying(true);
  };

  const getCircleScale = () => {
    if (!currentStep) return 1;
    if (currentStep.action === 'inhale') return 1.35;
    if (currentStep.action === 'exhale') return 0.75;
    return 1.05;
  };

  const getColor = () => {
    if (!currentStep) return { bg: 'bg-sage-soft', ring: 'text-sage' };
    switch (currentStep.action) {
      case 'inhale': return { bg: 'bg-sage-soft', ring: 'text-sage' };
      case 'hold': return { bg: 'bg-mauve-soft', ring: 'text-mauve' };
      case 'exhale': return { bg: 'bg-terra-soft', ring: 'text-terra' };
      case 'rest': return { bg: 'bg-gold-soft', ring: 'text-gold' };
      default: return { bg: 'bg-sage-soft', ring: 'text-sage' };
    }
  };

  // Guided relaxation view
  if (selectedRelaxation && relaxation) {
    return (
      <div className="space-y-4 pb-4">
        <button onClick={() => setSelectedRelaxation(null)} className="text-xs text-dust flex items-center gap-1 font-medium">← Back</button>
        <div className="text-center py-4">
          <span className="text-4xl">{relaxation.icon}</span>
          <h3 className="font-display text-2xl font-semibold text-ink mt-2">{relaxation.name}</h3>
          <p className="text-xs text-dust mt-1">{relaxation.duration}</p>
        </div>
        <div className="space-y-2.5">
          {relaxation.script.map((line, i) => (
            <motion.div
              key={i}
              animate={{ opacity: relaxationStep >= i ? 1 : 0.25 }}
              className={`card p-4 cursor-pointer transition-all ${relaxationStep === i ? 'ring-1 ring-mauve/30 shadow-warm' : ''}`}
              onClick={() => setRelaxationStep(i)}
            >
              <p className="text-sm text-stone leading-relaxed font-display italic text-base">{line}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex justify-center gap-3 pt-4">
          <button onClick={() => setRelaxationStep(Math.max(0, relaxationStep - 1))} className="pill pill-inactive" disabled={relaxationStep === 0}>← Previous</button>
          <button onClick={() => setRelaxationStep(Math.min(relaxation.script.length - 1, relaxationStep + 1))} className="pill pill-active" disabled={relaxationStep === relaxation.script.length - 1}>Next →</button>
        </div>
      </div>
    );
  }

  // Active breathing view
  if (selectedExercise && exercise) {
    const colors = getColor();
    return (
      <div className="flex flex-col items-center justify-center min-h-[68vh]">
        <button onClick={() => { setSelectedExercise(null); setIsPlaying(false); }} className="self-start text-xs text-dust flex items-center gap-1 mb-6 font-medium">← Back</button>

        <p className="section-label mb-1">{exercise.name}</p>
        <p className="text-xs text-dust mb-10">Cycle {totalCycles + 1}</p>

        {/* Breathing orb */}
        <div className="relative flex items-center justify-center w-52 h-52 mb-10">
          <motion.div
            animate={{ scale: getCircleScale(), opacity: currentStep?.action === 'hold' || currentStep?.action === 'rest' ? 0.2 : 0.4 }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-52 h-52 rounded-full ${colors.bg} blur-2xl`}
          />
          <motion.div
            animate={{ scale: getCircleScale() }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-40 h-40 rounded-full ${colors.bg} opacity-50`}
          />
          <motion.div
            animate={{ scale: getCircleScale() }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-28 h-28 rounded-full ${colors.bg} opacity-70 flex items-center justify-center`}
          >
            <span className="font-display text-3xl font-semibold text-ink">{stepTimer}</span>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={currentStepIndex} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="text-center mb-10">
            <p className="font-display text-xl font-semibold text-ink capitalize">{currentStep?.action}</p>
            <p className="text-sm text-stone mt-1">{currentStep?.instruction}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-5">
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => { setIsPlaying(false); setCurrentStepIndex(0); setTotalCycles(0); if (exercise) setStepTimer(exercise.steps[0].duration); }}
            className="w-11 h-11 rounded-full bg-parchment flex items-center justify-center">
            <RotateCcw size={16} className="text-stone" />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} onClick={() => setIsPlaying(!isPlaying)}
            className="w-14 h-14 rounded-full bg-terra flex items-center justify-center soft-shadow-lg">
            {isPlaying ? <Pause size={20} className="text-white" /> : <Play size={20} className="text-white ml-0.5" />}
          </motion.button>
          <div className="w-11" />
        </div>

        <div className="flex gap-2 mt-8">
          {exercise.steps.map((s, i) => (
            <div key={i} className={`px-2.5 py-1 rounded-full text-[10px] font-medium capitalize ${i === currentStepIndex ? 'bg-terra text-white' : 'bg-parchment text-dust'}`}>
              {s.action}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Selection view
  return (
    <div className="space-y-6 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Breathe & Relax</h2>
        <p className="text-sm text-stone mt-1">Calm your body, ease the nausea</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      <div>
        <p className="section-label mb-3">Breathing Exercises</p>
        <div className="space-y-2.5">
          {breathingExercises.map((ex, index) => (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => startExercise(ex.id)}
              className="card-elevated p-4 cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${ex.color} flex items-center justify-center text-lg`}>
                  {ex.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-[13px] text-ink">{ex.name}</h3>
                  <p className="text-[11px] text-dust">{ex.forWhat}</p>
                  <p className="text-[10px] text-mist mt-0.5">{ex.duration}</p>
                </div>
                <ChevronRight size={14} className="text-mist" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <p className="section-label mb-3">Guided Relaxations</p>
        <div className="space-y-2.5">
          {guidedRelaxations.map((rel, index) => (
            <motion.div
              key={rel.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              onClick={() => { setSelectedRelaxation(rel.id); setRelaxationStep(0); }}
              className="card-elevated p-4 cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{rel.icon}</span>
                <div className="flex-1">
                  <h3 className="font-medium text-[13px] text-ink">{rel.name}</h3>
                  <p className="text-[11px] text-dust">{rel.description}</p>
                  <p className="text-[10px] text-mist mt-0.5">{rel.duration}</p>
                </div>
                <ChevronRight size={14} className="text-mist" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
