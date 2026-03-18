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
      setStepTimer(prev => {
        if (prev <= 1) {
          advanceStep();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying, exercise, advanceStep]);

  const startExercise = (id: string) => {
    const ex = breathingExercises.find(e => e.id === id);
    if (!ex) return;
    setSelectedExercise(id);
    setSelectedRelaxation(null);
    setCurrentStepIndex(0);
    setStepTimer(ex.steps[0].duration);
    setTotalCycles(0);
    setIsPlaying(true);
  };

  const togglePlayPause = () => setIsPlaying(!isPlaying);

  const resetExercise = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    setTotalCycles(0);
    if (exercise) setStepTimer(exercise.steps[0].duration);
  };

  const getCircleScale = () => {
    if (!currentStep) return 1;
    if (currentStep.action === 'inhale') return 1.4;
    if (currentStep.action === 'exhale') return 0.8;
    return 1.1;
  };

  const getCircleColor = () => {
    if (!currentStep) return 'bg-sky-200';
    switch (currentStep.action) {
      case 'inhale': return 'bg-sky-200';
      case 'hold': return 'bg-lavender-200';
      case 'exhale': return 'bg-sage-200';
      case 'rest': return 'bg-peach-200';
      default: return 'bg-sky-200';
    }
  };

  // Guided Relaxation View
  if (selectedRelaxation && relaxation) {
    return (
      <div className="space-y-4 pb-4">
        <button
          onClick={() => setSelectedRelaxation(null)}
          className="text-sm text-gray-500 flex items-center gap-1"
        >
          ← Back
        </button>

        <div className="text-center py-4">
          <span className="text-4xl">{relaxation.icon}</span>
          <h3 className="text-lg font-bold text-gray-800 mt-2" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            {relaxation.name}
          </h3>
          <p className="text-sm text-gray-500">{relaxation.duration}</p>
        </div>

        <div className="space-y-3">
          {relaxation.script.map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0.3 }}
              animate={{ opacity: relaxationStep >= i ? 1 : 0.3 }}
              className={`glass rounded-2xl p-4 soft-shadow cursor-pointer transition-all ${
                relaxationStep === i ? 'ring-2 ring-lavender-200' : ''
              }`}
              onClick={() => setRelaxationStep(i)}
            >
              <p className="text-sm text-gray-700 leading-relaxed italic">{line}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center gap-3 pt-4">
          <button
            onClick={() => setRelaxationStep(Math.max(0, relaxationStep - 1))}
            className="bg-gray-100 text-gray-600 rounded-xl px-4 py-2 text-sm"
            disabled={relaxationStep === 0}
          >
            ← Previous
          </button>
          <button
            onClick={() => setRelaxationStep(Math.min(relaxation.script.length - 1, relaxationStep + 1))}
            className="bg-lavender-100 text-lavender-600 rounded-xl px-4 py-2 text-sm"
            disabled={relaxationStep === relaxation.script.length - 1}
          >
            Next →
          </button>
        </div>
      </div>
    );
  }

  // Active Breathing Exercise View
  if (selectedExercise && exercise) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[65vh]">
        <button
          onClick={() => { setSelectedExercise(null); setIsPlaying(false); }}
          className="self-start text-sm text-gray-500 flex items-center gap-1 mb-4"
        >
          ← Back
        </button>

        <p className="text-xs font-medium text-gray-400 uppercase tracking-widest mb-1">
          {exercise.name}
        </p>
        <p className="text-sm text-gray-500 mb-8">Cycle {totalCycles + 1}</p>

        {/* Breathing circle */}
        <div className="relative flex items-center justify-center w-56 h-56 mb-8">
          {/* Outer glow */}
          <motion.div
            animate={{
              scale: getCircleScale(),
              opacity: currentStep?.action === 'hold' || currentStep?.action === 'rest' ? 0.3 : 0.5,
            }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-56 h-56 rounded-full ${getCircleColor()} blur-xl`}
          />
          {/* Main circle */}
          <motion.div
            animate={{
              scale: getCircleScale(),
            }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-44 h-44 rounded-full ${getCircleColor()} opacity-60`}
          />
          {/* Inner circle */}
          <motion.div
            animate={{
              scale: getCircleScale(),
            }}
            transition={{ duration: currentStep?.duration || 4, ease: 'easeInOut' }}
            className={`absolute w-32 h-32 rounded-full ${getCircleColor()} opacity-80 flex items-center justify-center`}
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-700">{stepTimer}</p>
            </div>
          </motion.div>
        </div>

        {/* Instruction */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-center mb-8"
          >
            <p className="text-lg font-semibold text-gray-800 capitalize">
              {currentStep?.action}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              {currentStep?.instruction}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={resetExercise}
            className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center"
          >
            <RotateCcw size={18} className="text-gray-500" />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={togglePlayPause}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-peach-300 to-rose-300 flex items-center justify-center soft-shadow-lg"
          >
            {isPlaying ? <Pause size={24} className="text-white" /> : <Play size={24} className="text-white ml-1" />}
          </motion.button>
          <div className="w-12" /> {/* spacer */}
        </div>

        {/* Step indicators */}
        <div className="flex gap-2 mt-6">
          {exercise.steps.map((s, i) => (
            <div
              key={i}
              className={`px-2 py-1 rounded-full text-[10px] font-medium capitalize ${
                i === currentStepIndex ? 'bg-peach-100 text-peach-600' : 'bg-gray-100 text-gray-400'
              }`}
            >
              {s.action}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Exercise Selection View
  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Breathe & Relax
        </h2>
        <p className="text-sm text-gray-500 mt-1">Calm your body, ease the nausea</p>
      </div>

      {/* Breathing exercises */}
      <div>
        <p className="text-xs font-medium text-sky-400 uppercase tracking-wide mb-3">🌬️ Breathing Exercises</p>
        <div className="space-y-3">
          {breathingExercises.map((ex, index) => (
            <motion.div
              key={ex.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => startExercise(ex.id)}
              className={`glass rounded-2xl p-4 soft-shadow cursor-pointer active:scale-[0.98] transition-transform`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${ex.color} flex items-center justify-center text-xl`}>
                  {ex.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-gray-800">{ex.name}</h3>
                  <p className="text-xs text-gray-500">{ex.forWhat}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{ex.duration}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Guided Relaxations */}
      <div>
        <p className="text-xs font-medium text-lavender-400 uppercase tracking-wide mb-3">🧘‍♀️ Guided Relaxations</p>
        <div className="space-y-3">
          {guidedRelaxations.map((rel, index) => (
            <motion.div
              key={rel.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              onClick={() => { setSelectedRelaxation(rel.id); setRelaxationStep(0); }}
              className="glass rounded-2xl p-4 soft-shadow cursor-pointer active:scale-[0.98] transition-transform"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{rel.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-sm text-gray-800">{rel.name}</h3>
                  <p className="text-xs text-gray-500">{rel.description}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{rel.duration}</p>
                </div>
                <ChevronRight size={16} className="text-gray-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
