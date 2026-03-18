'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useCallback } from 'react';
import { RefreshCw, Heart, Gamepad2, Smile, BookOpen } from 'lucide-react';
import { affirmations, pregnancyJokes } from '@/data/affirmations';

type FunSection = 'affirmations' | 'jokes' | 'game' | 'journal';

const journalPrompts = [
  "Write a letter to your baby about how you're feeling today...",
  "What are you most excited about becoming a parent?",
  "Describe a moment today that made you smile.",
  "What's one thing you want your baby to know about you?",
  "Write about your favorite memory from before pregnancy.",
  "What are 3 things you're grateful for right now?",
  "How has your perspective on life changed since becoming pregnant?",
  "What's the funniest pregnancy moment you've had so far?",
  "Write about what your partner means to you during this time.",
  "What do you imagine your first day with your baby will be like?",
  "What's a tradition you want to start with your little one?",
  "How do you want to feel when you look back on this time?",
];

// Simple memory game colors
const gameColors = ['🍑', '🍋', '🫐', '🍇', '🥝', '🍓', '🌸', '💜'];

interface Card {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export default function FunTab() {
  const [section, setSection] = useState<FunSection>('affirmations');
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [currentJoke, setCurrentJoke] = useState(0);
  const [journalText, setJournalText] = useState('');
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [showPunchline, setShowPunchline] = useState(false);

  // Memory game state
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const initGame = useCallback(() => {
    const selected = gameColors.slice(0, 6);
    const pairs = [...selected, ...selected];
    const shuffled = pairs.sort(() => Math.random() - 0.5).map((emoji, i) => ({
      id: i,
      emoji,
      isFlipped: false,
      isMatched: false,
    }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setGameComplete(false);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const flipCard = (id: number) => {
    if (flippedCards.length >= 2) return;
    if (cards[id].isFlipped || cards[id].isMatched) return;

    const newCards = [...cards];
    newCards[id].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [first, second] = newFlipped;
      if (cards[first].emoji === cards[second].emoji) {
        setTimeout(() => {
          const matched = [...cards];
          matched[first].isMatched = true;
          matched[second].isMatched = true;
          setCards(matched);
          setFlippedCards([]);
          if (matched.every(c => c.isMatched)) setGameComplete(true);
        }, 500);
      } else {
        setTimeout(() => {
          const reset = [...cards];
          reset[first].isFlipped = false;
          reset[second].isFlipped = false;
          setCards(reset);
          setFlippedCards([]);
        }, 800);
      }
    }
  };

  const nextAffirmation = () => {
    setCurrentAffirmation((prev) => (prev + 1) % affirmations.length);
  };

  const nextJoke = () => {
    setShowPunchline(false);
    setCurrentJoke((prev) => (prev + 1) % pregnancyJokes.length);
  };

  return (
    <div className="space-y-4 pb-4">
      <div>
        <h2 className="text-xl font-bold text-gray-800" style={{ fontFamily: 'var(--font-geist-mono)' }}>
          Smile Zone
        </h2>
        <p className="text-sm text-gray-500 mt-1">Distraction, joy, and self-care</p>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar">
        {[
          { id: 'affirmations' as const, label: 'Affirmations', icon: <Heart size={14} /> },
          { id: 'jokes' as const, label: 'Laughs', icon: <Smile size={14} /> },
          { id: 'game' as const, label: 'Memory Game', icon: <Gamepad2 size={14} /> },
          { id: 'journal' as const, label: 'Journal', icon: <BookOpen size={14} /> },
        ].map(s => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              section === s.id ? 'bg-rose-100 text-rose-600' : 'bg-white text-gray-500'
            }`}
          >
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {/* Affirmations */}
      {section === 'affirmations' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-lavender-100 via-rose-50 to-peach-100 p-8 text-center min-h-[250px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAffirmation}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <p className="text-4xl mb-4">💛</p>
                <p className="text-lg text-gray-700 leading-relaxed italic px-4" style={{ fontFamily: 'var(--font-geist-mono)' }}>
                  &ldquo;{affirmations[currentAffirmation]}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={nextAffirmation}
              className="flex items-center gap-2 bg-lavender-100 text-lavender-600 rounded-full px-6 py-2.5 font-medium text-sm"
            >
              <RefreshCw size={16} /> Next Affirmation
            </motion.button>
          </div>

          {/* Mini affirmation cards */}
          <div className="grid grid-cols-2 gap-2">
            {affirmations.slice(0, 4).map((a, i) => (
              <div key={i} className="glass rounded-xl p-3 soft-shadow">
                <p className="text-[11px] text-gray-600 italic line-clamp-3">&ldquo;{a}&rdquo;</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Jokes */}
      {section === 'jokes' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-3xl bg-gradient-to-br from-warm-100 via-peach-50 to-rose-100 p-8 text-center min-h-[200px] flex flex-col items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentJoke}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <p className="text-4xl mb-4">😄</p>
                <p className="text-sm text-gray-700 leading-relaxed px-2">
                  {pregnancyJokes[currentJoke]}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={nextJoke}
              className="flex items-center gap-2 bg-warm-100 text-warm-600 rounded-full px-6 py-2.5 font-medium text-sm"
            >
              <Smile size={16} /> Another One
            </motion.button>
          </div>

          {/* Pregnancy fun facts */}
          <div className="glass rounded-2xl p-5 soft-shadow">
            <p className="text-xs font-medium text-warm-400 uppercase tracking-wide mb-3">🤓 Fun Pregnancy Facts</p>
            <div className="space-y-2.5">
              {[
                "Your blood volume increases by about 50% during pregnancy!",
                "Babies can taste what you eat through the amniotic fluid.",
                "A baby's fingerprints form at just 13 weeks — that's right now!",
                "Your baby will recognize your voice at birth because they've been listening for months.",
                "The longest pregnancy ever recorded was 375 days (over 12 months)!",
                "Babies cry in the womb (silently) — they practice before birth.",
                "Your heart literally grows bigger during pregnancy to pump extra blood.",
                "Babies develop a favorite hand in the womb!",
              ].map((fact, i) => (
                <div key={i} className="flex items-start gap-2">
                  <span className="text-warm-400 text-xs mt-0.5">✦</span>
                  <p className="text-xs text-gray-600">{fact}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Memory Game */}
      {section === 'game' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="text-center">
            <p className="text-xs text-gray-500 mb-1">A gentle distraction when you need it 🧠</p>
            <p className="text-sm font-medium text-gray-700">Moves: {moves}</p>
          </div>

          {gameComplete ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="rounded-3xl bg-gradient-to-br from-sage-100 to-sky-100 p-8 text-center"
            >
              <p className="text-4xl mb-3">🎉</p>
              <p className="text-lg font-bold text-gray-800">You did it!</p>
              <p className="text-sm text-gray-500 mt-1">Completed in {moves} moves</p>
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={initGame}
                className="mt-4 bg-white text-sage-600 rounded-full px-6 py-2 font-medium text-sm soft-shadow"
              >
                Play Again
              </motion.button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 max-w-xs mx-auto">
              {cards.map((card) => (
                <motion.button
                  key={card.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => flipCard(card.id)}
                  className={`aspect-square rounded-xl text-2xl flex items-center justify-center transition-all duration-300 ${
                    card.isFlipped || card.isMatched
                      ? 'bg-white soft-shadow'
                      : 'bg-gradient-to-br from-peach-200 to-rose-200'
                  } ${card.isMatched ? 'opacity-50' : ''}`}
                >
                  {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
                </motion.button>
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={initGame}
              className="text-xs text-gray-400 underline underline-offset-2"
            >
              Reset Game
            </button>
          </div>
        </motion.div>
      )}

      {/* Journal */}
      {section === 'journal' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-br from-lavender-50 to-peach-50 p-5">
            <p className="text-xs font-medium text-lavender-400 uppercase tracking-wide mb-2">✍️ Journal Prompt</p>
            <p className="text-sm text-gray-700 italic" style={{ fontFamily: 'var(--font-geist-mono)' }}>
              {journalPrompts[currentPrompt]}
            </p>
            <button
              onClick={() => setCurrentPrompt((p) => (p + 1) % journalPrompts.length)}
              className="text-xs text-lavender-400 underline mt-2"
            >
              Different prompt →
            </button>
          </div>

          <div className="glass rounded-2xl p-4 soft-shadow">
            <textarea
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
              placeholder="Start writing... this is just for you 💛"
              rows={8}
              className="w-full bg-transparent text-sm resize-none focus:outline-none placeholder-gray-300 leading-relaxed"
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-[10px] text-gray-300">{journalText.length} characters</p>
              <p className="text-[10px] text-gray-300 italic">Your words stay on your device</p>
            </div>
          </div>

          {/* More prompts */}
          <div className="space-y-2">
            <p className="text-xs text-gray-400 font-medium">More prompts:</p>
            {journalPrompts.slice(0, 6).map((prompt, i) => (
              <button
                key={i}
                onClick={() => setCurrentPrompt(i)}
                className={`block w-full text-left text-xs p-2.5 rounded-xl transition-colors ${
                  currentPrompt === i ? 'bg-lavender-50 text-lavender-600' : 'bg-gray-50 text-gray-500'
                }`}
              >
                {prompt}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
