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

const gameColors = ['🍑', '🍋', '🫐', '🍇', '🥝', '🍓', '🌸', '💜'];

interface Card { id: number; emoji: string; isFlipped: boolean; isMatched: boolean; }

export default function FunTab() {
  const [section, setSection] = useState<FunSection>('affirmations');
  const [currentAffirmation, setCurrentAffirmation] = useState(0);
  const [currentJoke, setCurrentJoke] = useState(0);
  const [journalText, setJournalText] = useState('');
  const [currentPrompt, setCurrentPrompt] = useState(0);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);

  const initGame = useCallback(() => {
    const pairs = [...gameColors.slice(0, 6), ...gameColors.slice(0, 6)];
    setCards(pairs.sort(() => Math.random() - 0.5).map((emoji, i) => ({ id: i, emoji, isFlipped: false, isMatched: false })));
    setFlippedCards([]); setMoves(0); setGameComplete(false);
  }, []);

  useEffect(() => { initGame(); }, [initGame]);

  const flipCard = (id: number) => {
    if (flippedCards.length >= 2 || cards[id].isFlipped || cards[id].isMatched) return;
    const nc = [...cards]; nc[id].isFlipped = true; setCards(nc);
    const nf = [...flippedCards, id]; setFlippedCards(nf);
    if (nf.length === 2) {
      setMoves(m => m + 1);
      if (cards[nf[0]].emoji === cards[nf[1]].emoji) {
        setTimeout(() => { const m = [...cards]; m[nf[0]].isMatched = true; m[nf[1]].isMatched = true; setCards(m); setFlippedCards([]); if (m.every(c => c.isMatched)) setGameComplete(true); }, 500);
      } else { setTimeout(() => { const r = [...cards]; r[nf[0]].isFlipped = false; r[nf[1]].isFlipped = false; setCards(r); setFlippedCards([]); }, 800); }
    }
  };

  return (
    <div className="space-y-5 pb-4">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Joy & Self-Care</h2>
        <p className="text-sm text-stone mt-1">Distraction, comfort, reflection</p>
        <div className="deco-line w-16 mt-3 opacity-30" />
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {[
          { id: 'affirmations' as const, label: 'Affirm', icon: <Heart size={13} strokeWidth={1.5} /> },
          { id: 'jokes' as const, label: 'Laugh', icon: <Smile size={13} strokeWidth={1.5} /> },
          { id: 'game' as const, label: 'Play', icon: <Gamepad2 size={13} strokeWidth={1.5} /> },
          { id: 'journal' as const, label: 'Journal', icon: <BookOpen size={13} strokeWidth={1.5} /> },
        ].map(s => (
          <button key={s.id} onClick={() => setSection(s.id)} className={`pill ${section === s.id ? 'pill-active' : 'pill-inactive'}`}>
            {s.icon} {s.label}
          </button>
        ))}
      </div>

      {section === 'affirmations' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-[28px] bg-gradient-to-br from-mauve-wash via-cream to-sage-wash p-8 text-center min-h-[240px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 blob bg-mauve-soft/30 animate-drift" />
            <AnimatePresence mode="wait">
              <motion.div key={currentAffirmation} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }}>
                <div className="deco-line w-10 mx-auto mb-5 opacity-30" />
                <p className="font-display text-xl text-ink leading-relaxed italic px-2">
                  &ldquo;{affirmations[currentAffirmation]}&rdquo;
                </p>
                <div className="deco-line w-10 mx-auto mt-5 opacity-30" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setCurrentAffirmation((p) => (p + 1) % affirmations.length)}
              className="pill pill-active gap-2"><RefreshCw size={13} /> Next</motion.button>
          </div>
        </motion.div>
      )}

      {section === 'jokes' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-[28px] bg-gradient-to-br from-gold-wash via-cream to-terra-wash p-8 text-center min-h-[200px] flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute -bottom-8 -left-8 w-28 h-28 blob-alt bg-gold-soft/30 animate-drift" style={{ animationDelay: '-5s' }} />
            <AnimatePresence mode="wait">
              <motion.div key={currentJoke} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}>
                <p className="text-3xl mb-4">😄</p>
                <p className="text-sm text-stone leading-relaxed px-2">{pregnancyJokes[currentJoke]}</p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex justify-center">
            <motion.button whileTap={{ scale: 0.95 }} onClick={() => setCurrentJoke((p) => (p + 1) % pregnancyJokes.length)}
              className="pill pill-active gap-2"><Smile size={13} /> Another</motion.button>
          </div>
          <div className="card-elevated p-5">
            <p className="section-label mb-3">Fun Pregnancy Facts</p>
            <div className="space-y-2">
              {["Blood volume increases ~50% during pregnancy", "Babies taste what you eat through amniotic fluid", "Fingerprints form at 13 weeks — right now!", "Your baby already recognizes your voice", "Babies cry silently in the womb from 28 weeks", "Your heart literally grows bigger during pregnancy", "Babies develop a favorite hand in the womb"].map((fact, i) => (
                <div key={i} className="flex items-start gap-2.5"><span className="text-gold text-[10px] mt-1">✦</span><p className="text-[12px] text-stone">{fact}</p></div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {section === 'game' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="text-center">
            <p className="text-[11px] text-dust mb-1">A gentle distraction</p>
            <p className="text-sm font-medium text-ink">Moves: {moves}</p>
          </div>
          {gameComplete ? (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
              className="rounded-[28px] bg-gradient-to-br from-sage-wash to-gold-wash p-8 text-center">
              <p className="text-3xl mb-3">🌸</p>
              <p className="font-display text-xl font-semibold text-ink">Lovely!</p>
              <p className="text-sm text-stone mt-1">Completed in {moves} moves</p>
              <motion.button whileTap={{ scale: 0.95 }} onClick={initGame} className="mt-4 pill pill-active">Play Again</motion.button>
            </motion.div>
          ) : (
            <div className="grid grid-cols-4 gap-2.5 max-w-[280px] mx-auto">
              {cards.map((card) => (
                <motion.button key={card.id} whileTap={{ scale: 0.93 }} onClick={() => flipCard(card.id)}
                  className={`aspect-square rounded-2xl text-xl flex items-center justify-center transition-all duration-300 border ${
                    card.isFlipped || card.isMatched ? 'card-elevated' : 'bg-gradient-to-br from-terra-soft to-mauve-soft border-terra-soft/30'
                  } ${card.isMatched ? 'opacity-40' : ''}`}>
                  {(card.isFlipped || card.isMatched) ? card.emoji : '?'}
                </motion.button>
              ))}
            </div>
          )}
          <div className="flex justify-center"><button onClick={initGame} className="text-[11px] text-dust underline underline-offset-4 decoration-mist">Reset</button></div>
        </motion.div>
      )}

      {section === 'journal' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="rounded-[24px] bg-gradient-to-br from-mauve-wash to-gold-wash p-5 border border-mauve-soft/20">
            <p className="section-label mb-2">Journal Prompt</p>
            <p className="font-display text-base text-ink italic leading-relaxed">{journalPrompts[currentPrompt]}</p>
            <button onClick={() => setCurrentPrompt((p) => (p + 1) % journalPrompts.length)} className="text-[11px] text-terra underline underline-offset-2 mt-2">Different prompt →</button>
          </div>
          <div className="card-elevated p-4">
            <textarea value={journalText} onChange={(e) => setJournalText(e.target.value)} placeholder="Start writing... this is just for you"
              rows={8} className="w-full bg-transparent text-[13px] resize-none focus:outline-none placeholder-mist leading-relaxed text-ink" />
            <div className="deco-line mt-3 opacity-20" />
            <div className="flex justify-between items-center mt-2">
              <p className="text-[10px] text-mist">{journalText.length} characters</p>
              <p className="text-[10px] text-mist italic">Stays on your device</p>
            </div>
          </div>
          <div className="space-y-1.5">
            <p className="text-[11px] text-dust font-medium">More prompts:</p>
            {journalPrompts.slice(0, 6).map((prompt, i) => (
              <button key={i} onClick={() => setCurrentPrompt(i)}
                className={`block w-full text-left text-[11px] p-2.5 rounded-xl transition-colors border ${currentPrompt === i ? 'bg-mauve-wash/50 text-mauve border-mauve-soft/30' : 'bg-parchment/30 text-stone border-mist/20'}`}>
                {prompt}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
