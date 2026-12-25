'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ScreenEffectsProps {
  effect?: 'damage' | 'heal' | 'critical' | 'poison' | null;
}

export function ScreenEffects({ effect }: ScreenEffectsProps) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (effect) {
      setActive(true);
      const timer = setTimeout(() => setActive(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [effect]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-40"
        >
          {/* Damage Vignette */}
          {effect === 'damage' && (
            <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_center,transparent_50%,rgba(220,38,38,0.5)_100%)]" />
          )}

          {/* Heal Glow */}
          {effect === 'heal' && (
            <div className="absolute inset-0 animate-pulse bg-[radial-gradient(circle_at_center,transparent_50%,rgba(34,197,94,0.3)_100%)]" />
          )}

          {/* Critical Hit Flash */}
          {effect === 'critical' && (
            <div className="absolute inset-0 animate-ping bg-white/20 mix-blend-overlay" />
          )}

          {/* Poison Fog */}
          {effect === 'poison' && (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(34,197,94,0.2)_100%)] mix-blend-multiply" />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
