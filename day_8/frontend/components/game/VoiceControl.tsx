'use client';

import { motion } from 'framer-motion';
import { Microphone, MicrophoneSlash, Keyboard } from '@phosphor-icons/react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useRoomContext } from '@livekit/components-react';
import { LocalAudioTrack } from 'livekit-client';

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

    const audioTrack = Array.from(room.localParticipant.audioTrackPublications.values())[0]?.track as LocalAudioTrack;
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
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-4 border-2 border-dashed border-purple-500 rounded-full opacity-50"
          />
        )}

        {/* Audio Visualizer Ring (Listening State) */}
        {isListening && !isProcessing && (
          <motion.div
            className="absolute -inset-2 rounded-full bg-gold-primary/20 blur-md"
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
            "w-24 h-24 rounded-full flex items-center justify-center border-4 relative z-10 transition-all duration-300 shadow-2xl",
            isListening 
              ? "bg-red-900/80 border-red-500 text-red-100 shadow-[0_0_30px_rgba(220,38,38,0.4)]" 
              : "bg-black/80 border-gold-dark text-gold-primary hover:border-gold-light hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
          )}
        >
          {isListening ? (
            <MicrophoneSlash weight="fill" className="w-10 h-10" />
          ) : (
            <Microphone weight="fill" className="w-10 h-10" />
          )}
        </motion.button>
      </div>

      {/* Status Text */}
      <div className="mt-6 text-center space-y-2">
        <p className="font-cinzel font-bold text-lg tracking-widest text-glow">
          {isProcessing ? "CONSULTING THE ORACLE..." : 
           isListening ? "LISTENING..." : 
           "SPEAK YOUR ACTION"}
        </p>
        
        {!isProcessing && (
          <p className="text-sm font-crimson italic text-gray-400">
            "I cast fireball at the goblin!"
          </p>
        )}
      </div>

      {/* Keyboard Toggle */}
      <button 
        onClick={() => setShowInput(!showInput)}
        className="absolute bottom-4 right-4 p-2 text-gray-500 hover:text-gold-primary transition-colors"
      >
        <Keyboard className="w-6 h-6" />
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
            className="w-full bg-black/90 border border-gold-dark rounded px-4 py-2 text-gold-light font-crimson focus:outline-none focus:ring-2 focus:ring-gold-primary"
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