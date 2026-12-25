'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface OrnatePanelProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  variant?: 'default' | 'scroll' | 'dark';
}

export function OrnatePanel({
  children,
  className,
  title,
  variant = 'default',
}: OrnatePanelProps) {
  const variants = {
    default: 'bg-bg-panel border-gold-dark',
    scroll: 'bg-[#e3d5b8] text-black border-[#8b6914] bg-[url("/parchment-texture.png")]',
    dark: 'bg-black/80 border-purple-dark backdrop-blur-sm',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        'relative p-6 ornate-border rounded-lg overflow-hidden',
        variants[variant],
        className
      )}
    >
      {/* Decorative Corners */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-current opacity-50" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-current opacity-50" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-current opacity-50" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-current opacity-50" />

      {title && (
        <div className="relative mb-6 text-center">
          <h2 className="font-cinzel text-xl font-bold tracking-widest uppercase text-glow">
            {title}
          </h2>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-50" />
        </div>
      )}

      <div className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  );
}