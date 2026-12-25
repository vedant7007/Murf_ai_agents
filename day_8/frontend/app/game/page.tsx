'use client';

import { useRoomContext, useChat, RoomAudioRenderer, StartAudio } from '@livekit/components-react';
import { useSession, SessionProvider } from '@/components/app/session-provider';
import { useChatMessages } from '@/hooks/useChatMessages';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { CharacterSheet } from '@/components/game/CharacterSheet';
import { StoryPanel } from '@/components/game/StoryPanel';
import { InventoryPanel } from '@/components/game/InventoryPanel';
import { QuestLog } from '@/components/game/QuestLog';
import { VoiceControl } from '@/components/game/VoiceControl';
import { DiceRoll } from '@/components/ui/DiceRoll';
import { ScreenEffects } from '@/components/effects/ScreenEffects';
import { MagicParticles } from '@/components/effects/MagicParticles';
import { OrnateButton } from '@/components/ui/OrnateButton';
import { Gear, SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react';
import { APP_CONFIG_DEFAULTS } from '@/app-config';

// Mock Data (Replace with real game state later)
const MOCK_CHARACTER = {
  hp: 75,
  maxHp: 100,
  gold: 150,
  location: "The Whispering Woods",
  stats: { str: 16, int: 12, luk: 8, agi: 14 },
  status: 'healthy' as const
};

const MOCK_ITEMS = [
  { id: '1', name: 'Rusty Sword', type: 'weapon' as const, rarity: 'common' as const },
  { id: '2', name: 'Health Potion', type: 'consumable' as const, rarity: 'common' as const },
  { id: '3', name: 'Ancient Map', type: 'quest' as const, rarity: 'rare' as const },
];

const MOCK_QUESTS = [
  { id: '1', title: 'The Lost Relic', description: 'Find the ancient artifact hidden within the woods.', status: 'active' as const, progress: 25, isMain: true },
  { id: '2', title: 'Wolfsbane', description: 'Collect 5 wolfsbane herbs.', status: 'active' as const, progress: 60, isMain: false },
];

export default function GamePage() {
  return (
    <SessionProvider appConfig={APP_CONFIG_DEFAULTS}>
      <GameContent />
      <RoomAudioRenderer />
      <StartAudio label="Click to allow audio playback" />
    </SessionProvider>
  );
}

function GameContent() {
  const { isSessionActive, startSession } = useSession();
  const room = useRoomContext();
  const messages = useChatMessages();
  const { send } = useChat();
  
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [diceResult, setDiceResult] = useState<number | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [screenEffect, setScreenEffect] = useState<'damage' | 'heal' | 'critical' | 'poison' | null>(null);
  const [rightPanelTab, setRightPanelTab] = useState<'inventory' | 'quests'>('inventory');
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Auto-start session if not active
  useEffect(() => {
    if (!isSessionActive) {
      startSession();
    }
  }, [isSessionActive, startSession]);

  // Handle messages and game state updates
  const formattedMessages = messages.map(msg => ({
    id: msg.id || Math.random().toString(),
    role: msg.from?.identity === room?.localParticipant?.identity ? 'player' as const : 'gm' as const,
    text: msg.message || '',
    timestamp: msg.timestamp
  }));

  // Simulate dice roll
  const handleDiceRoll = () => {
    setIsRolling(true);
    setTimeout(() => {
      setIsRolling(false);
      const result = Math.floor(Math.random() * 20) + 1;
      setDiceResult(result);
      
      // Trigger effects based on roll
      if (result === 20) setScreenEffect('critical');
      if (result === 1) setScreenEffect('damage');
      
      setTimeout(() => setDiceResult(null), 3000);
    }, 2000);
  };

  const handleToggleListen = () => {
    if (isListening) {
      setIsListening(false);
      room?.localParticipant?.setMicrophoneEnabled(false);
    } else {
      setIsListening(true);
      room?.localParticipant?.setMicrophoneEnabled(true);
    }
  };

  return (
    <main className="relative h-screen w-full bg-bg-primary overflow-hidden flex flex-col">
      <MagicParticles />
      <ScreenEffects effect={screenEffect} />
      <DiceRoll result={diceResult} isRolling={isRolling} />

      {/* Top Bar */}
      <header className="h-16 shrink-0 border-b border-gold-dark/30 bg-bg-panel/80 backdrop-blur-md flex items-center justify-between px-6 z-20">
        <h1 className="font-cinzel font-bold text-2xl text-gold-primary text-glow">REALM OF VROSKIT</h1>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setAudioEnabled(!audioEnabled)}
            className="p-2 text-gold-light hover:text-white transition-colors"
          >
            {audioEnabled ? <SpeakerHigh size={24} /> : <SpeakerSlash size={24} />}
          </button>
          <button className="p-2 text-gold-light hover:text-white transition-colors">
            <Gear size={24} />
          </button>
        </div>
      </header>

      {/* Main Game Area */}
      <div className="flex-1 flex overflow-hidden p-4 gap-4 relative z-10">
        
        {/* Left Panel - Character */}
        <motion.aside 
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-80 shrink-0 hidden md:block"
        >
          <CharacterSheet character={MOCK_CHARACTER} />
        </motion.aside>

        {/* Center Panel - Story & Interaction */}
        <motion.section 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex-1 flex flex-col min-w-0 gap-4"
        >
          <div className="flex-1 min-h-0">
            <StoryPanel 
              messages={formattedMessages} 
              currentScene="The Whispering Woods"
              timeOfDay="day"
            />
          </div>

          <div className="shrink-0 h-48 bg-bg-panel/50 rounded-lg border border-gold-dark/30 backdrop-blur-sm">
            <VoiceControl 
              isListening={isListening}
              isProcessing={isProcessing}
              onToggleListen={handleToggleListen}
            />
          </div>
        </motion.section>

        {/* Right Panel - Inventory & Quests */}
        <motion.aside 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-80 shrink-0 hidden lg:flex flex-col gap-2"
        >
          {/* Tabs */}
          <div className="flex gap-2">
            <OrnateButton 
              className="flex-1 text-xs py-1" 
              variant={rightPanelTab === 'inventory' ? 'primary' : 'secondary'}
              onClick={() => setRightPanelTab('inventory')}
            >
              Inventory
            </OrnateButton>
            <OrnateButton 
              className="flex-1 text-xs py-1" 
              variant={rightPanelTab === 'quests' ? 'primary' : 'secondary'}
              onClick={() => setRightPanelTab('quests')}
            >
              Quests
            </OrnateButton>
          </div>

          <div className="flex-1 min-h-0">
            {rightPanelTab === 'inventory' ? (
              <InventoryPanel 
                items={MOCK_ITEMS} 
                equipped={{ weapon: MOCK_ITEMS[0] }} 
              />
            ) : (
              <QuestLog quests={MOCK_QUESTS} />
            )}
          </div>
        </motion.aside>
      </div>
    </main>
  );
}