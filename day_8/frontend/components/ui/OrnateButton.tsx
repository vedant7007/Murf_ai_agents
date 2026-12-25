'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface OrnateButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

export function OrnateButton({
  children,
  className,
  variant = 'primary',
  size = 'md',
  glow = false,
  ...props
}: OrnateButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-b from-gold-light to-gold-dark text-bg-primary border-gold-light',
    secondary: 'bg-bg-panel border-gold-dark text-gold-primary hover:bg-bg-secondary',
    danger: 'bg-gradient-to-b from-red-500 to-red-900 text-white border-red-500',
  };

  const sizes = {
    sm: 'px-4 py-1 text-sm',
    md: 'px-8 py-2 text-base',
    lg: 'px-12 py-4 text-xl',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'relative font-cinzel font-bold uppercase tracking-wider border-2 transition-all duration-300',
        'before:absolute before:inset-0 before:bg-white/20 before:opacity-0 hover:before:opacity-100',
        variants[variant],
        sizes[size],
        glow && 'animate-pulse-glow',
        className
      )}
      {...props}
    >
      {/* Corner Decorations */}
      <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-current opacity-50" />
      <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-current opacity-50" />
      <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-current opacity-50" />
      <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-current opacity-50" />
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children as React.ReactNode}
      </span>
    </motion.button>
  );
}