'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AppConfig } from '@/app-config';
import {
  AgentControlBar,
  type ControlBarControls,
} from '@/components/livekit/agent-control-bar/agent-control-bar';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useConnectionTimeout } from '@/hooks/useConnectionTimout';
import { useDebugMode } from '@/hooks/useDebug';
import { cn } from '@/lib/utils';
import { ScrollArea } from '../livekit/scroll-area/scroll-area';

const IN_DEVELOPMENT = process.env.NODE_ENV !== 'production';

interface RPGSessionViewProps {
  appConfig: AppConfig;
}

// Mock game state (in real app, this would come from LiveKit data channel or API)
interface GameState {
  player: {
    name: string;
    class: string;
    hp: number;
    max_hp: number;
    stats: {
      strength: number;
      intelligence: number;
      luck: number;
      agility: number;
    };
    gold: number;
    status: string;
  };
  world: {
    current_location: string;
  };
  inventory: Array<{
    id: string;
    name: string;
    type: string;
  }>;
  quests: Array<{
    name: string;
    progress: number;
    status: string;
  }>;
  npcs_met: string[];
  last_dice_roll?: {
    roll: number;
    total: number;
    result: string;
  };
}

export const RPGSessionView = ({
  appConfig,
  ...props
}: React.ComponentProps<'section'> & RPGSessionViewProps) => {
  useConnectionTimeout(200_000);
  useDebugMode({ enabled: IN_DEVELOPMENT });

  const messages = useChatMessages();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [showDiceRoll, setShowDiceRoll] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);

  const controls: ControlBarControls = {
    leave: true,
    microphone: true,
    chat: false,
    camera: false,
    screenShare: false,
  };

  // Mock game state - in production, parse this from agent responses
  const [gameState, setGameState] = useState<GameState>({
    player: {
      name: 'Adventurer',
      class: 'Warrior',
      hp: 100,
      max_hp: 120,
      stats: {
        strength: 15,
        intelligence: 8,
        luck: 10,
        agility: 10,
      },
      gold: 50,
      status: 'healthy',
    },
    world: {
      current_location: 'Village of Eldergrove',
    },
    inventory: [
      { id: 'iron_sword', name: 'Iron Sword', type: 'weapon' },
      { id: 'health_potion', name: 'Health Potion', type: 'consumable' },
    ],
    quests: [
      { name: 'Defeat the Dragon Lord Vroskit', progress: 0, status: 'not_started' },
      { name: 'Find the Ancient Sword of Light', progress: 0, status: 'not_started' },
    ],
    npcs_met: [],
  });

  useEffect(() => {
    const lastMessage = messages.at(-1);
    const lastMessageIsLocal = lastMessage?.from?.isLocal === true;

    if (scrollAreaRef.current && lastMessageIsLocal) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const hpPercentage = (gameState.player.hp / gameState.player.max_hp) * 100;
  const hpColor =
    hpPercentage > 70 ? 'bg-green-500' : hpPercentage > 30 ? 'bg-yellow-500' : 'bg-red-500';

  const classIcons: Record<string, string> = {
    Warrior: '⚔️',
    Mage: '🔮',
    Rogue: '🗡️',
  };

  const statusIcons: Record<string, string> = {
    healthy: '✅',
    injured: '⚠️',
    critical: '🔴',
    dead: '💀',
  };

  const itemIcons: Record<string, string> = {
    weapon: '⚔️',
    armor: '🛡️',
    consumable: '🧪',
  };

  return (
    <section
      className="relative z-10 h-full w-full overflow-hidden bg-[#1a1a2e]"
      style={{
        backgroundImage: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      }}
      {...props}
    >
      {/* Main RPG Grid Layout */}
      <div className="grid h-full grid-cols-12 gap-4 p-4">
        {/* LEFT PANEL - Character Sheet */}
        <div className="col-span-3 space-y-4">
          <div className="rounded-lg border-2 border-yellow-500/50 bg-black/40 p-4 shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-sm">
            {/* Character Header */}
            <div className="mb-4 border-b border-yellow-500/30 pb-3">
              <h2 className="text-2xl font-bold text-yellow-500" style={{ fontFamily: 'serif' }}>
                {classIcons[gameState.player.class]} {gameState.player.name}
              </h2>
              <p className="text-sm text-purple-300">{gameState.player.class}</p>
            </div>

            {/* HP Bar */}
            <div className="mb-4">
              <div className="mb-1 flex justify-between text-sm">
                <span className="font-semibold text-red-400">HP</span>
                <span className="text-white">
                  {gameState.player.hp}/{gameState.player.max_hp}
                </span>
              </div>
              <div className="h-6 overflow-hidden rounded-full border-2 border-red-500/50 bg-black/60">
                <motion.div
                  className={cn('h-full shadow-[0_0_10px_rgba(239,68,68,0.5)]', hpColor)}
                  initial={{ width: 0 }}
                  animate={{ width: `${hpPercentage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </div>

            {/* Stats */}
            <div className="mb-4 space-y-2">
              <h3 className="mb-2 text-sm font-bold text-yellow-500 uppercase">Stats</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center justify-between rounded bg-black/40 px-2 py-1">
                  <span className="text-xs text-gray-400">STR</span>
                  <span className="font-bold text-white">{gameState.player.stats.strength}</span>
                </div>
                <div className="flex items-center justify-between rounded bg-black/40 px-2 py-1">
                  <span className="text-xs text-gray-400">INT</span>
                  <span className="font-bold text-white">
                    {gameState.player.stats.intelligence}
                  </span>
                </div>
                <div className="flex items-center justify-between rounded bg-black/40 px-2 py-1">
                  <span className="text-xs text-gray-400">LUK</span>
                  <span className="font-bold text-white">{gameState.player.stats.luck}</span>
                </div>
                <div className="flex items-center justify-between rounded bg-black/40 px-2 py-1">
                  <span className="text-xs text-gray-400">AGI</span>
                  <span className="font-bold text-white">{gameState.player.stats.agility}</span>
                </div>
              </div>
            </div>

            {/* Gold */}
            <div className="mb-4 flex items-center justify-between rounded-lg border border-yellow-500/30 bg-yellow-500/10 p-3">
              <span className="font-semibold text-yellow-500">💰 Gold</span>
              <span className="text-xl font-bold text-yellow-400">{gameState.player.gold}</span>
            </div>

            {/* Status */}
            <div className="mb-4">
              <h3 className="mb-2 text-sm font-bold text-yellow-500 uppercase">Status</h3>
              <div className="flex items-center gap-2 rounded bg-black/40 p-2">
                <span>{statusIcons[gameState.player.status]}</span>
                <span className="text-white capitalize">{gameState.player.status}</span>
              </div>
            </div>

            {/* Location */}
            <div>
              <h3 className="mb-2 text-sm font-bold text-yellow-500 uppercase">Location</h3>
              <div className="rounded bg-black/40 p-2 text-sm text-purple-300">
                📍 {gameState.world.current_location}
              </div>
            </div>
          </div>
        </div>

        {/* CENTER - Game Area */}
        <div className="col-span-6 flex flex-col">
          <div className="flex-1 rounded-lg border-2 border-yellow-500/50 bg-black/40 shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-sm">
            {/* Story Area */}
            <div className="flex h-full flex-col">
              <div className="border-b border-yellow-500/30 p-4">
                <h2 className="text-2xl font-bold text-yellow-500" style={{ fontFamily: 'serif' }}>
                  ⚔️ Realm of Vroskit
                </h2>
                <p className="text-sm text-purple-300">
                  The Voice of Vroskit guides your adventure...
                </p>
              </div>

              {/* Messages */}
              <ScrollArea ref={scrollAreaRef} className="flex-1 p-4">
                <div className="space-y-4">
                  {messages.length === 0 && (
                    <div className="text-center text-gray-400">
                      <p className="mb-2 text-lg">Welcome, brave adventurer!</p>
                      <p className="text-sm">The Game Master will begin your epic quest...</p>
                    </div>
                  )}
                  {messages.map((msg, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                      className={cn(
                        'rounded-lg p-3',
                        msg.from?.isLocal
                          ? 'ml-auto max-w-[80%] border border-blue-500/50 bg-blue-900/30 text-blue-100'
                          : 'mr-auto max-w-[90%] border border-yellow-500/50 bg-purple-900/30 text-purple-100'
                      )}
                    >
                      <div className="mb-1 flex items-center gap-2">
                        <span className="text-xs font-semibold text-yellow-500">
                          {msg.from?.isLocal ? '🗣️ You' : '🎭 Game Master'}
                        </span>
                        <span className="text-xs text-gray-400">
                          {new Date(msg.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.message}</p>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>

              {/* Voice Controls */}
              <div className="border-t border-yellow-500/30 p-4">
                <AgentControlBar controls={controls} onChatOpenChange={setChatOpen} />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL - Inventory & Quests */}
        <div className="col-span-3 space-y-4">
          {/* Inventory */}
          <div className="rounded-lg border-2 border-yellow-500/50 bg-black/40 p-4 shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-sm">
            <h3 className="mb-3 text-lg font-bold text-yellow-500" style={{ fontFamily: 'serif' }}>
              🎒 Inventory
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {gameState.inventory.map((item, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center rounded-lg border border-yellow-500/30 bg-black/40 p-2 transition-all hover:border-yellow-500/60 hover:shadow-[0_0_10px_rgba(234,179,8,0.3)]"
                >
                  <span className="text-2xl">{itemIcons[item.type]}</span>
                  <span className="mt-1 text-center text-xs text-white">{item.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quests */}
          <div className="rounded-lg border-2 border-yellow-500/50 bg-black/40 p-4 shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-sm">
            <h3 className="mb-3 text-lg font-bold text-yellow-500" style={{ fontFamily: 'serif' }}>
              📜 Quests
            </h3>
            <div className="space-y-3">
              {gameState.quests.map((quest, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-purple-500/30 bg-purple-900/20 p-2"
                >
                  <p className="mb-1 text-sm font-semibold text-purple-200">{quest.name}</p>
                  <div className="h-2 overflow-hidden rounded-full bg-black/60">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-yellow-500"
                      initial={{ width: 0 }}
                      animate={{ width: `${quest.progress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="mt-1 text-xs text-gray-400 capitalize">
                    {quest.status.replace('_', ' ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* NPCs Met */}
          <div className="rounded-lg border-2 border-yellow-500/50 bg-black/40 p-4 shadow-[0_0_20px_rgba(234,179,8,0.3)] backdrop-blur-sm">
            <h3 className="mb-3 text-lg font-bold text-yellow-500" style={{ fontFamily: 'serif' }}>
              👥 NPCs Met
            </h3>
            <div className="space-y-2">
              {gameState.npcs_met.length === 0 ? (
                <p className="text-sm text-gray-400">No NPCs encountered yet</p>
              ) : (
                gameState.npcs_met.map((npc, idx) => (
                  <div
                    key={idx}
                    className="rounded border border-gray-600/30 bg-black/40 p-2 text-sm text-white"
                  >
                    {npc}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Dice Roll Animation */}
      <AnimatePresence>
        {showDiceRoll && gameState.last_dice_roll && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 0.5 }}
              className="rounded-lg border-4 border-yellow-500 bg-gradient-to-br from-purple-900 to-black p-8 shadow-[0_0_50px_rgba(234,179,8,0.8)]"
            >
              <div className="text-center">
                <p className="mb-2 text-6xl">🎲</p>
                <p className="mb-2 text-4xl font-bold text-yellow-500">
                  {gameState.last_dice_roll.roll}
                </p>
                <p className="text-lg text-purple-300">{gameState.last_dice_roll.result}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
