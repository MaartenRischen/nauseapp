'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Send, Trash2 } from 'lucide-react';
import { useStore } from '@/store/useStore';

const quickPrompts = [
  "I feel nauseous right now, help!",
  "What can I eat when nothing sounds good?",
  "Is my nausea normal at 13 weeks?",
  "When will I start feeling better?",
  "Safe ways to boost my energy?",
  "Tell me something encouraging",
  "What's my baby doing this week?",
  "I can't stop vomiting, what should I do?",
];

export default function ChatTab() {
  const { chatMessages, addChatMessage, clearChat } = useStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [chatMessages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;
    const userMessage = text.trim();
    setInput('');
    addChatMessage('user', userMessage);
    setIsLoading(true);
    try {
      const recentMessages = chatMessages.slice(-10).map(m => ({ role: m.role, content: m.content }));
      recentMessages.push({ role: 'user', content: userMessage });
      const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: recentMessages }) });
      const data = await response.json();
      addChatMessage('assistant', data.error ? "I'm having trouble connecting right now. Please try again in a moment." : data.content);
    } catch { addChatMessage('assistant', "I'm having trouble connecting right now. Please try again in a moment."); }
    finally { setIsLoading(false); }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(input); } };

  return (
    <div className="flex flex-col h-[calc(100vh-150px)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink flex items-center gap-2">
            Bloom
          </h2>
          <p className="text-[11px] text-dust mt-0.5">Your pregnancy companion &middot; Powered by Claude</p>
        </div>
        {chatMessages.length > 0 && (
          <button onClick={clearChat} className="p-2 text-mist hover:text-dust transition-colors rounded-xl">
            <Trash2 size={15} strokeWidth={1.5} />
          </button>
        )}
      </div>
      <div className="deco-line mb-4 opacity-20" />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-2">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <div className="relative w-20 h-20 mx-auto mb-6">
                <div className="absolute inset-0 blob bg-mauve-soft animate-pulse-soft" />
                <div className="absolute inset-0 flex items-center justify-center text-3xl">🌸</div>
              </div>
              <h3 className="font-display text-xl font-semibold text-ink mb-2">Hi there, mama</h3>
              <p className="text-sm text-stone mb-8 max-w-[260px] leading-relaxed">
                Ask me anything about nausea, fatigue, food, your baby, or just chat when you need support.
              </p>
              <div className="flex flex-wrap gap-2 justify-center max-w-sm">
                {quickPrompts.map((prompt) => (
                  <motion.button
                    key={prompt}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sendMessage(prompt)}
                    className="pill pill-inactive text-[11px] text-left"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {chatMessages.map((msg, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-3 ${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'}`}>
              {msg.role === 'assistant' && (
                <p className="text-[10px] text-mauve font-medium mb-1">Bloom</p>
              )}
              <div className="chat-content text-[13px] text-ink leading-relaxed whitespace-pre-wrap">
                {msg.content}
              </div>
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
            <div className="chat-bubble-ai px-4 py-3">
              <div className="flex items-center gap-1.5">
                {[0, 150, 300].map(d => (
                  <div key={d} className="w-1.5 h-1.5 bg-mauve-light rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="card-elevated p-2 flex items-end gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Bloom anything..."
          rows={1}
          className="flex-1 bg-transparent resize-none text-[13px] px-3 py-2 focus:outline-none placeholder-mist max-h-24 text-ink"
          style={{ minHeight: '38px' }}
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isLoading}
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
            input.trim() && !isLoading ? 'bg-terra text-white' : 'bg-parchment text-mist'
          }`}
        >
          <Send size={15} />
        </motion.button>
      </div>
    </div>
  );
}
