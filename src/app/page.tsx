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
    <div className="min-h-screen bg-cream relative overflow-hidden">
      {/* Organic background blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-80 h-80 blob bg-terra-soft/40 blur-3xl animate-drift" />
        <div className="absolute top-1/4 -left-40 w-96 h-96 blob-alt bg-sage-soft/30 blur-3xl animate-drift" style={{ animationDelay: '-7s' }} />
        <div className="absolute bottom-1/3 -right-24 w-72 h-72 blob bg-mauve-soft/25 blur-3xl animate-drift" style={{ animationDelay: '-14s' }} />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 blob-alt bg-gold-soft/20 blur-3xl animate-drift" style={{ animationDelay: '-3s' }} />
      </div>

      {/* Main content */}
      <main className="relative z-10 max-w-lg mx-auto px-5 pt-8 pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <TabComponent />
          </motion.div>
        </AnimatePresence>
      </main>

      <Navigation />
    </div>
  );
}
