'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Moon, Sun } from '@phosphor-icons/react';
import { OrnatePanel } from '@/components/ui/OrnatePanel';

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
    <div className="flex h-full flex-col gap-4">
      {/* Scene Header */}
      <OrnatePanel className="flex shrink-0 items-center justify-between bg-black/40 px-6 py-3">
        <div className="flex flex-col">
          <span className="text-gold-dark text-xs tracking-widest uppercase">Current Location</span>
          <span className="font-cinzel text-gold-primary text-glow text-lg">{currentScene}</span>
        </div>
        <div className="text-gold-light flex items-center gap-2">
          {timeOfDay === 'day' ? (
            <Sun weight="fill" className="h-6 w-6" />
          ) : (
            <Moon weight="fill" className="h-6 w-6" />
          )}
        </div>
      </OrnatePanel>

      {/* Story Scroll */}
      <OrnatePanel variant="scroll" className="relative flex-1 overflow-hidden">
        <div
          ref={scrollRef}
          className="scrollbar-hide absolute inset-0 space-y-6 overflow-y-auto p-6"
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
                  className={`relative max-w-[85%] rounded-lg p-4 ${
                    msg.role === 'gm'
                      ? 'font-crimson bg-transparent text-lg leading-relaxed text-black'
                      : 'font-crimson border border-black/10 bg-black/10 text-black/80 italic'
                  }`}
                >
                  {msg.role === 'gm' && (
                    <span className="font-cinzel float-left mt-[-8px] mr-2 text-4xl font-bold text-[#8b6914]">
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
        <div className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-8 bg-gradient-to-b from-[#e3d5b8] to-transparent" />
        <div className="pointer-events-none absolute right-0 bottom-0 left-0 z-10 h-8 bg-gradient-to-t from-[#e3d5b8] to-transparent" />
      </OrnatePanel>
    </div>
  );
}
