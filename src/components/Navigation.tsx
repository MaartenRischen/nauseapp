'use client';

import { motion } from 'framer-motion';
import {
  Home, AlertCircle, Leaf, Wind, UtensilsCrossed,
  MessageCircle, Baby, BarChart3, Sparkles
} from 'lucide-react';
import { useStore, Tab } from '@/store/useStore';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home size={18} strokeWidth={1.5} /> },
  { id: 'sos', label: 'SOS', icon: <AlertCircle size={18} strokeWidth={1.5} /> },
  { id: 'remedies', label: 'Remedies', icon: <Leaf size={18} strokeWidth={1.5} /> },
  { id: 'breathe', label: 'Breathe', icon: <Wind size={18} strokeWidth={1.5} /> },
  { id: 'food', label: 'Food', icon: <UtensilsCrossed size={18} strokeWidth={1.5} /> },
  { id: 'chat', label: 'Bloom', icon: <MessageCircle size={18} strokeWidth={1.5} /> },
  { id: 'info', label: 'Baby', icon: <Baby size={18} strokeWidth={1.5} /> },
  { id: 'track', label: 'Track', icon: <BarChart3 size={18} strokeWidth={1.5} /> },
  { id: 'fun', label: 'Joy', icon: <Sparkles size={18} strokeWidth={1.5} /> },
];

export default function Navigation() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 safe-bottom">
      <div className="max-w-lg mx-auto px-3 pb-2">
        <div className="card-elevated flex overflow-x-auto no-scrollbar px-1.5 py-1.5" style={{ borderRadius: '20px' }}>
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center justify-center min-w-[52px] flex-1 py-1.5 px-0.5 rounded-2xl transition-all duration-300 no-select"
              >
                {isActive && (
                  <motion.div
                    layoutId="navPill"
                    className="absolute inset-0 bg-terra rounded-2xl"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={`relative z-10 transition-colors duration-200 ${isActive ? 'text-white' : 'text-dust'}`}>
                  {tab.icon}
                </span>
                <span className={`relative z-10 text-[9px] mt-0.5 font-medium transition-colors duration-200 ${
                  isActive ? 'text-white/90' : 'text-dust'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
