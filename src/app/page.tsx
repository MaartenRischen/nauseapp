'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import Navigation from '@/components/Navigation';
import HomeTab from '@/components/HomeTab';
import SOSTab from '@/components/SOSTab';
import RemediesTab from '@/components/RemediesTab';
import BreathingTab from '@/components/BreathingTab';
import FoodTab from '@/components/FoodTab';
import ChatTab from '@/components/ChatTab';
import InfoTab from '@/components/InfoTab';
import TrackTab from '@/components/TrackTab';
import FunTab from '@/components/FunTab';

const tabComponents = {
  home: HomeTab,
  sos: SOSTab,
  remedies: RemediesTab,
  breathe: BreathingTab,
  food: FoodTab,
  chat: ChatTab,
  info: InfoTab,
  track: TrackTab,
  fun: FunTab,
};

export default function App() {
  const { activeTab } = useStore();
  const TabComponent = tabComponents[activeTab];

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Background decoration */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-peach-100 opacity-30 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-64 h-64 rounded-full bg-lavender-100 opacity-20 blur-3xl" />
        <div className="absolute bottom-1/4 -right-16 w-48 h-48 rounded-full bg-sage-100 opacity-20 blur-3xl" />
      </div>

      {/* Main content */}
      <main className="relative z-10 max-w-lg mx-auto px-4 pt-6 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
          >
            <TabComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <Navigation />
    </div>
  );
}
