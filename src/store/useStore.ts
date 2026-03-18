import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type NauseaLevel = 1 | 2 | 3 | 4 | 5;
export type MoodType = 'great' | 'good' | 'okay' | 'tired' | 'rough';
export type Tab = 'home' | 'sos' | 'remedies' | 'breathe' | 'food' | 'chat' | 'info' | 'track' | 'fun';

interface NauseaLog {
  timestamp: number;
  level: NauseaLevel;
  notes?: string;
}

interface MoodLog {
  timestamp: number;
  mood: MoodType;
  energy: number; // 1-5
}

interface WaterLog {
  timestamp: number;
  glasses: number;
}

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
}

interface AppState {
  // Navigation
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;

  // Pregnancy info
  weekNumber: number;
  dueDate: string;
  setWeekNumber: (week: number) => void;
  setDueDate: (date: string) => void;

  // Nausea tracking
  nauseaLogs: NauseaLog[];
  addNauseaLog: (level: NauseaLevel, notes?: string) => void;

  // Mood tracking
  moodLogs: MoodLog[];
  addMoodLog: (mood: MoodType, energy: number) => void;

  // Water tracking
  waterToday: number;
  waterLogs: WaterLog[];
  addWater: () => void;
  resetWater: () => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (role: 'user' | 'assistant', content: string) => void;
  clearChat: () => void;

  // Favorites
  favoriteRemedies: string[];
  toggleFavorite: (id: string) => void;

  // Affirmation
  lastAffirmationDate: string;
  setLastAffirmationDate: (date: string) => void;

  // Streak
  streak: number;
  lastCheckIn: string;
  doCheckIn: () => void;

  // Settings
  userName: string;
  setUserName: (name: string) => void;
  partnerName: string;
  setPartnerName: (name: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeTab: 'home',
      setActiveTab: (tab) => set({ activeTab: tab }),

      weekNumber: 13,
      dueDate: '2026-09-23',
      setWeekNumber: (week) => set({ weekNumber: week }),
      setDueDate: (date) => set({ dueDate: date }),

      nauseaLogs: [],
      addNauseaLog: (level, notes) =>
        set((state) => ({
          nauseaLogs: [...state.nauseaLogs, { timestamp: Date.now(), level, notes }],
        })),

      moodLogs: [],
      addMoodLog: (mood, energy) =>
        set((state) => ({
          moodLogs: [...state.moodLogs, { timestamp: Date.now(), mood, energy }],
        })),

      waterToday: 0,
      waterLogs: [],
      addWater: () =>
        set((state) => ({
          waterToday: state.waterToday + 1,
          waterLogs: [...state.waterLogs, { timestamp: Date.now(), glasses: state.waterToday + 1 }],
        })),
      resetWater: () => set({ waterToday: 0 }),

      chatMessages: [],
      addChatMessage: (role, content) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, { role, content, timestamp: Date.now() }],
        })),
      clearChat: () => set({ chatMessages: [] }),

      favoriteRemedies: [],
      toggleFavorite: (id) =>
        set((state) => ({
          favoriteRemedies: state.favoriteRemedies.includes(id)
            ? state.favoriteRemedies.filter((r) => r !== id)
            : [...state.favoriteRemedies, id],
        })),

      lastAffirmationDate: '',
      setLastAffirmationDate: (date) => set({ lastAffirmationDate: date }),

      streak: 0,
      lastCheckIn: '',
      doCheckIn: () => {
        const today = new Date().toISOString().split('T')[0];
        const state = get();
        if (state.lastCheckIn === today) return;
        const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
        const newStreak = state.lastCheckIn === yesterday ? state.streak + 1 : 1;
        set({ streak: newStreak, lastCheckIn: today });
      },

      userName: '',
      setUserName: (name) => set({ userName: name }),
      partnerName: '',
      setPartnerName: (name) => set({ partnerName: name }),
    }),
    {
      name: 'nauseapp-storage',
    }
  )
);
