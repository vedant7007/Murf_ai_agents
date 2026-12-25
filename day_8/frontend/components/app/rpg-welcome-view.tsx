'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface RPGWelcomeViewProps {
  startButtonText?: string;
  onStartCall: () => void;
}

export function RPGWelcomeView({
  startButtonText = 'Begin Adventure',
  onStartCall,
  ...props
}: React.ComponentProps<'div'> & RPGWelcomeViewProps) {
  return (
    <div
      className={cn('flex h-full w-full items-center justify-center bg-[#1a1a2e]', props.className)}
      style={{
        backgroundImage: `
          linear-gradient(135deg, #1a1a2e 0%, #16213e 100%),
          radial-gradient(circle at 50% 50%, rgba(124, 58, 237, 0.1), transparent 50%)
        `,
      }}
      {...props}
    >
      <div className="relative max-w-4xl text-center">
        {/* Title with glow effect */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: 'easeOut' as const }}
          className="mb-8"
        >
          <h1
            className="mb-4 text-7xl font-bold text-yellow-500"
            style={{
              fontFamily: 'serif',
              textShadow: '0 0 30px rgba(234, 179, 8, 0.8), 0 0 60px rgba(234, 179, 8, 0.4)',
            }}
          >
            ⚔️ REALM OF VROSKIT 🐉
          </h1>
          <motion.div
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' as const }}
            className="mx-auto h-1 w-96 rounded-full bg-gradient-to-r from-transparent via-yellow-500 to-transparent"
          />
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mb-12 text-xl text-purple-300"
          style={{ fontFamily: 'serif' }}
        >
          An Epic Voice-Driven Fantasy Adventure
        </motion.p>

        {/* Description Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="mb-12 rounded-lg border-2 border-yellow-500/50 bg-black/40 p-8 shadow-[0_0_30px_rgba(234,179,8,0.3)] backdrop-blur-sm"
        >
          <p className="mb-6 text-lg leading-relaxed text-gray-300">
            Welcome, brave adventurer! You are about to embark on an epic quest through the mystical
            <span className="font-bold text-yellow-500"> Realm of Vroskit</span>.
          </p>
          <p className="mb-6 text-lg leading-relaxed text-gray-300">
            The evil <span className="font-bold text-red-500">Dragon Lord Vroskit</span> threatens
            the lands. Only you can defeat him by finding the legendary
            <span className="font-bold text-yellow-500"> Ancient Sword of Light</span>.
          </p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="rounded-lg border border-red-500/30 bg-red-900/20 p-4">
              <div className="mb-2 text-3xl">⚔️</div>
              <div className="text-sm font-bold text-red-400">WARRIOR</div>
              <div className="text-xs text-gray-400">High Strength</div>
            </div>
            <div className="rounded-lg border border-purple-500/30 bg-purple-900/20 p-4">
              <div className="mb-2 text-3xl">🔮</div>
              <div className="text-sm font-bold text-purple-400">MAGE</div>
              <div className="text-xs text-gray-400">High Intelligence</div>
            </div>
            <div className="rounded-lg border border-green-500/30 bg-green-900/20 p-4">
              <div className="mb-2 text-3xl">🗡️</div>
              <div className="text-sm font-bold text-green-400">ROGUE</div>
              <div className="text-xs text-gray-400">High Agility</div>
            </div>
          </div>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <motion.button
            onClick={onStartCall}
            className="rounded-lg border-2 border-yellow-500 bg-gradient-to-br from-yellow-600 to-yellow-800 px-12 py-4 text-xl font-bold text-white shadow-[0_0_30px_rgba(234,179,8,0.6)] transition-all hover:shadow-[0_0_50px_rgba(234,179,8,0.9)]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ fontFamily: 'serif' }}
          >
            {startButtonText}
          </motion.button>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="mt-4 text-sm text-gray-400"
          >
            Click to start your voice adventure
          </motion.p>
        </motion.div>

        {/* Floating elements */}
        <motion.div
          animate={{
            y: [-10, 10, -10],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' as const }}
          className="absolute top-0 -left-20 text-6xl opacity-20"
        >
          🐉
        </motion.div>
        <motion.div
          animate={{
            y: [10, -10, 10],
            rotate: [0, -5, 0, 5, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' as const, delay: 1 }}
          className="absolute -right-20 bottom-0 text-6xl opacity-20"
        >
          ⚔️
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12 flex justify-center gap-8 text-sm text-gray-400"
        >
          <div className="flex items-center gap-2">
            <span>🎲</span>
            <span>D20 Dice Rolls</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🎭</span>
            <span>AI Game Master</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🎤</span>
            <span>Voice Commands</span>
          </div>
          <div className="flex items-center gap-2">
            <span>📜</span>
            <span>Epic Quests</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
