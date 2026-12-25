'use client';

import { OrnatePanel } from '@/components/ui/OrnatePanel';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { Sun, Moon } from '@phosphor-icons/react';

interface Message {
  id: string;
  role: 'gm' | 'player';
  text: string;
  timestamp: number;
}

interface StoryPanelProps {
  messages: Message[];
  currentScene: string;
  timeOfDay: 'day' | 'night';
}

export function StoryPanel({ messages, currentScene, timeOfDay }: StoryPanelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Scene Header */}
      <OrnatePanel className="shrink-0 py-3 px-6 flex items-center justify-between bg-black/40">
        <div className="flex flex-col">
          <span className="text-xs text-gold-dark uppercase tracking-widest">Current Location</span>
          <span className="font-cinzel text-lg text-gold-primary text-glow">{currentScene}</span>
        </div>
        <div className="flex items-center gap-2 text-gold-light">
          {timeOfDay === 'day' ? <Sun weight="fill" className="w-6 h-6" /> : <Moon weight="fill" className="w-6 h-6" />}
        </div>
      </OrnatePanel>

      {/* Story Scroll */}
      <OrnatePanel variant="scroll" className="flex-1 overflow-hidden relative">
        <div 
          ref={scrollRef}
          className="absolute inset-0 overflow-y-auto p-6 space-y-6 scrollbar-hide"
        >
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex flex-col ${msg.role === 'player' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[85%] p-4 rounded-lg relative ${
                    msg.role === 'gm' 
                      ? 'bg-transparent text-black font-crimson text-lg leading-relaxed' 
                      : 'bg-black/10 text-black/80 font-crimson italic border border-black/10'
                  }`}
                >
                  {msg.role === 'gm' && (
                    <span className="float-left text-4xl font-cinzel font-bold mr-2 mt-[-8px] text-[#8b6914]">
                      {msg.text.charAt(0)}
                    </span>
                  )}
                  {msg.role === 'gm' ? msg.text.slice(1) : msg.text}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {/* Fade gradients for scroll */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-[#e3d5b8] to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#e3d5b8] to-transparent pointer-events-none z-10" />
      </OrnatePanel>
    </div>
  );
}