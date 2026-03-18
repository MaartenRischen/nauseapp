'use client';

import { motion } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Send, Trash2, Sparkles } from 'lucide-react';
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
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage = text.trim();
    setInput('');
    addChatMessage('user', userMessage);
    setIsLoading(true);

    try {
      const recentMessages = chatMessages.slice(-10).map(m => ({
        role: m.role,
        content: m.content,
      }));
      recentMessages.push({ role: 'user', content: userMessage });

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: recentMessages }),
      });

      const data = await response.json();
      if (data.error) {
        addChatMessage('assistant', "I'm having trouble connecting right now. Please try again in a moment. 💛");
      } else {
        addChatMessage('assistant', data.content);
      }
    } catch {
      addChatMessage('assistant', "I'm having trouble connecting right now. Please try again in a moment. 💛");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2" style={{ fontFamily: 'var(--font-geist-mono)' }}>
            <span className="text-2xl">🌸</span> Bloom
          </h2>
          <p className="text-xs text-gray-500">Your AI pregnancy companion • Powered by Claude</p>
        </div>
        {chatMessages.length > 0 && (
          <button onClick={clearChat} className="p-2 text-gray-400 hover:text-gray-600">
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 mb-3 pr-1">
        {chatMessages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center px-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <div className="text-5xl mb-4">🌸</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">Hi there, mama!</h3>
              <p className="text-sm text-gray-500 mb-6 max-w-xs">
                I&apos;m Bloom, your pregnancy companion. Ask me anything about nausea, fatigue, food, your baby, or just chat when you need support.
              </p>

              {/* Quick prompts */}
              <div className="flex flex-wrap gap-2 justify-center max-w-sm">
                {quickPrompts.map((prompt) => (
                  <motion.button
                    key={prompt}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => sendMessage(prompt)}
                    className="bg-white rounded-full px-3 py-1.5 text-xs text-gray-600 soft-shadow hover:bg-peach-50 transition-colors text-left"
                  >
                    {prompt}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {chatMessages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] px-4 py-3 ${
              msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'
            }`}>
              {msg.role === 'assistant' && (
                <p className="text-[10px] text-lavender-400 font-medium mb-1 flex items-center gap-1">
                  <Sparkles size={10} /> Bloom
                </p>
              )}
              <div className="chat-content text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                {msg.content}
              </div>
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-start"
          >
            <div className="chat-bubble-ai px-4 py-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-lavender-300 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-lavender-300 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-lavender-300 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="glass-strong rounded-2xl p-2 soft-shadow flex items-end gap-2">
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Bloom anything..."
          rows={1}
          className="flex-1 bg-transparent resize-none text-sm px-2 py-1.5 focus:outline-none placeholder-gray-400 max-h-24"
          style={{ minHeight: '36px' }}
        />
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => sendMessage(input)}
          disabled={!input.trim() || isLoading}
          className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
            input.trim() && !isLoading
              ? 'bg-gradient-to-br from-peach-400 to-rose-400 text-white'
              : 'bg-gray-100 text-gray-300'
          }`}
        >
          <Send size={16} />
        </motion.button>
      </div>
    </div>
  );
}
