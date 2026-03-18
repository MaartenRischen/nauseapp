'use client';

import { motion } from 'framer-motion';
import {
  Home, AlertCircle, Leaf, Wind, UtensilsCrossed,
  MessageCircle, Baby, BarChart3, Sparkles
} from 'lucide-react';
import { useStore, Tab } from '@/store/useStore';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'home', label: 'Home', icon: <Home size={20} /> },
  { id: 'sos', label: 'SOS', icon: <AlertCircle size={20} /> },
  { id: 'remedies', label: 'Remedies', icon: <Leaf size={20} /> },
  { id: 'breathe', label: 'Breathe', icon: <Wind size={20} /> },
  { id: 'food', label: 'Food', icon: <UtensilsCrossed size={20} /> },
  { id: 'chat', label: 'Bloom', icon: <MessageCircle size={20} /> },
  { id: 'info', label: 'Baby', icon: <Baby size={20} /> },
  { id: 'track', label: 'Track', icon: <BarChart3 size={20} /> },
  { id: 'fun', label: 'Smile', icon: <Sparkles size={20} /> },
];

export default function Navigation() {
  const { activeTab, setActiveTab } = useStore();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-strong safe-bottom">
      <div className="flex overflow-x-auto no-scrollbar px-1 py-1">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center min-w-[64px] flex-1 py-2 px-1 rounded-xl transition-all duration-200 no-select ${
                isActive ? 'text-peach-500' : 'text-gray-400'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-peach-50 rounded-xl"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.icon}</span>
              <span className="relative z-10 text-[10px] mt-0.5 font-medium">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
