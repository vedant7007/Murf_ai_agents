'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { LocalAudioTrack } from 'livekit-client';
import { useRoomContext } from '@livekit/components-react';
import { Keyboard, Microphone, MicrophoneSlash } from '@phosphor-icons/react';
import { cn } from '@/lib/utils';

interface VoiceControlProps {
  isListening: boolean;
  isProcessing: boolean;
  onToggleListen: () => void;
}

export function VoiceControl({ isListening, isProcessing, onToggleListen }: VoiceControlProps) {
  const [showInput, setShowInput] = useState(false);
  const [volume, setVolume] = useState(0);
  const room = useRoomContext();

  useEffect(() => {
    if (!isListening || !room) return;

    const audioTrack = Array.from(room.localParticipant.audioTrackPublications.values())[0]
      ?.track as LocalAudioTrack;
    if (!audioTrack) return;

    // Simple volume visualizer logic (mock for now as getting raw audio data is complex)
    const interval = setInterval(() => {
      setVolume(Math.random() * 100);
    }, 100);

    return () => clearInterval(interval);
  }, [isListening, room]);

  return (
    <div className="relative flex flex-col items-center justify-center py-8">
      {/* Main Button Container */}
      <div className="relative">
        {/* Rotating Runes Ring (Processing State) */}
        {isProcessing && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-4 rounded-full border-2 border-dashed border-purple-500 opacity-50"
          />
        )}

        {/* Audio Visualizer Ring (Listening State) */}
        {isListening && !isProcessing && (
          <motion.div
            className="bg-gold-primary/20 absolute -inset-2 rounded-full blur-md"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}

        {/* The Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onToggleListen}
          className={cn(
            'relative z-10 flex h-24 w-24 items-center justify-center rounded-full border-4 shadow-2xl transition-all duration-300',
            isListening
              ? 'border-red-500 bg-red-900/80 text-red-100 shadow-[0_0_30px_rgba(220,38,38,0.4)]'
              : 'border-gold-dark text-gold-primary hover:border-gold-light bg-black/80 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
          )}
        >
          {isListening ? (
            <MicrophoneSlash weight="fill" className="h-10 w-10" />
          ) : (
            <Microphone weight="fill" className="h-10 w-10" />
          )}
        </motion.button>
      </div>

      {/* Status Text */}
      <div className="mt-6 space-y-2 text-center">
        <p className="font-cinzel text-glow text-lg font-bold tracking-widest">
          {isProcessing
            ? 'CONSULTING THE ORACLE...'
            : isListening
              ? 'LISTENING...'
              : 'SPEAK YOUR ACTION'}
        </p>

        {!isProcessing && (
          <p className="font-crimson text-sm text-gray-400 italic">
            &quot;I cast fireball at the goblin!&quot;
          </p>
        )}
      </div>

      {/* Keyboard Toggle */}
      <button
        onClick={() => setShowInput(!showInput)}
        className="hover:text-gold-primary absolute right-4 bottom-4 p-2 text-gray-500 transition-colors"
      >
        <Keyboard className="h-6 w-6" />
      </button>

      {/* Text Input Fallback */}
      {showInput && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-full mb-4 w-full max-w-md px-4"
        >
          <input
            type="text"
            placeholder="Type your action..."
            className="border-gold-dark text-gold-light font-crimson focus:ring-gold-primary w-full rounded border bg-black/90 px-4 py-2 focus:ring-2 focus:outline-none"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                // Handle text input
                setShowInput(false);
              }
            }}
          />
        </motion.div>
      )}
    </div>
  );
}
