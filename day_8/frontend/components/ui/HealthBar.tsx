'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface HealthBarProps {
  current: number;
  max: number;
  className?: string;
}

export function HealthBar({ current, max, className }: HealthBarProps) {
  const percentage = Math.min(100, Math.max(0, (current / max) * 100));
  const isLow = percentage < 30;

  return (
    <div className={cn('relative w-full', className)}>
      {/* Ornate Frame */}
      <div className="border-gold-dark pointer-events-none absolute inset-0 z-20 rounded-full border-2" />

      {/* Background */}
      <div className="h-6 overflow-hidden rounded-full bg-black/50 backdrop-blur-sm">
        {/* Fill */}
        <motion.div
          className={cn(
            'h-full transition-colors duration-300',
            isLow
              ? 'bg-gradient-to-r from-red-900 to-red-600'
              : 'bg-gradient-to-r from-red-800 to-red-500'
          )}
          initial={{ width: '100%' }}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 100, damping: 20 }}
        >
          {/* Shine effect */}
          <div className="absolute top-0 left-0 h-1/2 w-full bg-white/20" />
        </motion.div>
      </div>

      {/* Text Overlay */}
      <div className="absolute inset-0 z-30 flex items-center justify-center">
        <span className="font-pirata text-lg tracking-wider text-white drop-shadow-md">
          {current} / {max} HP
        </span>
      </div>

      {/* Low Health Warning Glow */}
      {isLow && (
        <motion.div
          className="absolute -inset-2 z-0 rounded-full bg-red-500/20 blur-md"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      )}
    </div>
  );
}
