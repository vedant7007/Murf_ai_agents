'use client';

import { OrnatePanel } from '@/components/ui/OrnatePanel';
import { Scroll, CheckCircle, XCircle, Circle } from '@phosphor-icons/react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Quest {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'completed' | 'failed';
  progress: number; // 0-100
  isMain: boolean;
}

interface QuestLogProps {
  quests: Quest[];
}

export function QuestLog({ quests }: QuestLogProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <OrnatePanel title="Sacred Quests" className="h-full flex flex-col gap-4">
      <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
        {quests.map((quest) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            isExpanded={expandedId === quest.id}
            onToggle={() => setExpandedId(expandedId === quest.id ? null : quest.id)}
          />
        ))}
      </div>
    </OrnatePanel>
  );
}

function QuestCard({ quest, isExpanded, onToggle }: { quest: Quest; isExpanded: boolean; onToggle: () => void }) {
  return (
    <motion.div
      layout
      onClick={onToggle}
      className={cn(
        "border rounded-lg p-3 cursor-pointer transition-colors relative overflow-hidden",
        quest.isMain ? "border-gold-dark bg-gold-dark/10" : "border-white/10 bg-white/5",
        quest.status === 'completed' && "opacity-60 grayscale",
        quest.status === 'failed' && "border-red-900 bg-red-900/10"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-3">
          {quest.status === 'completed' ? (
            <CheckCircle className="w-5 h-5 text-green-500" weight="fill" />
          ) : quest.status === 'failed' ? (
            <XCircle className="w-5 h-5 text-red-500" weight="fill" />
          ) : (
            <Scroll className={cn("w-5 h-5", quest.isMain ? "text-gold-primary" : "text-gray-400")} weight="fill" />
          )}
          
          <div className="flex flex-col">
            <span className={cn(
              "font-cinzel font-bold text-sm",
              quest.isMain ? "text-gold-light" : "text-gray-200",
              quest.status === 'completed' && "line-through"
            )}>
              {quest.title}
            </span>
            {quest.isMain && <span className="text-[10px] uppercase tracking-widest text-gold-dark">Main Quest</span>}
          </div>
        </div>
        
        <span className="text-xs font-mono">{quest.progress}%</span>
      </div>

      {/* Progress Bar */}
      {quest.status === 'active' && (
        <div className="mt-2 h-1 bg-black/50 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${quest.progress}%` }}
            className={cn(
              "h-full",
              quest.isMain ? "bg-gold-primary" : "bg-blue-500"
            )}
          />
        </div>
      )}

      {/* Expanded Details */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            className="overflow-hidden"
          >
            <p className="text-sm font-crimson text-gray-300 italic leading-relaxed">
              {quest.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}