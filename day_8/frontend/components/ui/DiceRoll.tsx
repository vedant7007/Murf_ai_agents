'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface DiceRollProps {
  result: number | null;
  isRolling: boolean;
  onComplete?: () => void;
}

export function DiceRoll({ result, isRolling, onComplete }: DiceRollProps) {
  const [displayNumber, setDisplayNumber] = useState(1);

  useEffect(() => {
    if (isRolling) {
      const interval = setInterval(() => {
        setDisplayNumber(Math.floor(Math.random() * 20) + 1);
      }, 50);
      return () => clearInterval(interval);
    } else if (result) {
      setDisplayNumber(result);
      if (onComplete) onComplete();
    }
  }, [isRolling, result, onComplete]);

  if (!isRolling && !result) return null;

  const isCriticalSuccess = result === 20;
  const isCriticalFail = result === 1;

  return (
    <AnimatePresence>
      {(isRolling || result) && (
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: -180 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          exit={{ scale: 0, opacity: 0, rotate: 180 }}
          className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
        >
          <div className="relative">
            {/* Glow Effect */}
            <div className={cn(
              "absolute inset-0 blur-xl rounded-full opacity-50",
              isCriticalSuccess ? "bg-gold-primary" : 
              isCriticalFail ? "bg-red-600" : "bg-purple-primary"
            )} />

            {/* Dice Shape (Hexagon approximation) */}
            <motion.div
              animate={isRolling ? { rotate: 360 } : { rotate: 0 }}
              transition={isRolling ? { duration: 0.5, repeat: Infinity, ease: "linear" } : { type: "spring" }}
              className={cn(
                "w-32 h-32 flex items-center justify-center relative",
                "bg-gradient-to-br from-bg-panel to-black border-2",
                "clip-path-hexagon shadow-2xl",
                isCriticalSuccess ? "border-gold-primary text-gold-primary" :
                isCriticalFail ? "border-red-600 text-red-600" :
                "border-purple-primary text-purple-primary"
              )}
              style={{
                clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)"
              }}
            >
              <span className="font-pirata text-5xl font-bold z-10">
                {displayNumber}
              </span>
            </motion.div>

            {/* Result Text */}
            {!isRolling && result && (
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 50, opacity: 1 }}
                className={cn(
                  "absolute top-full left-1/2 -translate-x-1/2 whitespace-nowrap font-cinzel font-bold text-2xl text-glow",
                  isCriticalSuccess ? "text-gold-primary" :
                  isCriticalFail ? "text-red-600" :
                  "text-white"
                )}
              >
                {isCriticalSuccess ? "CRITICAL SUCCESS!" :
                 isCriticalFail ? "CRITICAL FAILURE!" :
                 "ROLL RESULT"}
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}