'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, Circle, Scroll, XCircle } from '@phosphor-icons/react';
import { OrnatePanel } from '@/components/ui/OrnatePanel';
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
    <OrnatePanel title="Sacred Quests" className="flex h-full flex-col gap-4">
      <div className="scrollbar-hide flex-1 space-y-3 overflow-y-auto pr-2">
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

function QuestCard({
  quest,
  isExpanded,
  onToggle,
}: {
  quest: Quest;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      layout
      onClick={onToggle}
      className={cn(
        'relative cursor-pointer overflow-hidden rounded-lg border p-3 transition-colors',
        quest.isMain ? 'border-gold-dark bg-gold-dark/10' : 'border-white/10 bg-white/5',
        quest.status === 'completed' && 'opacity-60 grayscale',
        quest.status === 'failed' && 'border-red-900 bg-red-900/10'
      )}
    >
      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          {quest.status === 'completed' ? (
            <CheckCircle className="h-5 w-5 text-green-500" weight="fill" />
          ) : quest.status === 'failed' ? (
            <XCircle className="h-5 w-5 text-red-500" weight="fill" />
          ) : (
            <Scroll
              className={cn('h-5 w-5', quest.isMain ? 'text-gold-primary' : 'text-gray-400')}
              weight="fill"
            />
          )}

          <div className="flex flex-col">
            <span
              className={cn(
                'font-cinzel text-sm font-bold',
                quest.isMain ? 'text-gold-light' : 'text-gray-200',
                quest.status === 'completed' && 'line-through'
              )}
            >
              {quest.title}
            </span>
            {quest.isMain && (
              <span className="text-gold-dark text-[10px] tracking-widest uppercase">
                Main Quest
              </span>
            )}
          </div>
        </div>

        <span className="font-mono text-xs">{quest.progress}%</span>
      </div>

      {/* Progress Bar */}
      {quest.status === 'active' && (
        <div className="mt-2 h-1 overflow-hidden rounded-full bg-black/50">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${quest.progress}%` }}
            className={cn('h-full', quest.isMain ? 'bg-gold-primary' : 'bg-blue-500')}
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
            <p className="font-crimson text-sm leading-relaxed text-gray-300 italic">
              {quest.description}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
