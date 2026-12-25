'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sword } from '@phosphor-icons/react';
import { MagicParticles } from '@/components/effects/MagicParticles';
import { OrnateButton } from '@/components/ui/OrnateButton';

export default function LandingPage() {
  return (
    <main className="bg-bg-primary relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      <MagicParticles />

      {/* Background Elements */}
      <div className="absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0f_100%)]" />
      <div className="absolute right-0 bottom-0 left-0 z-20 h-64 bg-gradient-to-t from-black to-transparent" />

      {/* Content */}
      <div className="relative z-30 flex flex-col items-center space-y-12 p-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="space-y-4"
        >
          <h1 className="font-cinzel from-gold-light via-gold-primary to-gold-dark bg-gradient-to-b bg-clip-text text-6xl font-black text-transparent drop-shadow-[0_0_30px_rgba(212,175,55,0.3)] md:text-8xl lg:text-9xl">
            REALM OF
            <br />
            <span className="text-7xl md:text-9xl lg:text-[10rem]">VROSKIT</span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-crimson text-gold-light/80 text-xl tracking-widest uppercase md:text-2xl"
          >
            A Voice-Powered Adventure
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
        >
          <Link href="/game">
            <OrnateButton size="lg" glow className="group">
              <span className="flex items-center gap-4">
                <Sword
                  className="h-6 w-6 rotate-[-45deg] transition-transform group-hover:rotate-0"
                  weight="fill"
                />
                Begin Your Quest
                <Sword
                  className="h-6 w-6 rotate-[45deg] transition-transform group-hover:rotate-0"
                  weight="fill"
                />
              </span>
            </OrnateButton>
          </Link>
        </motion.div>
      </div>

      {/* Animated Fog/Mist at bottom */}
      <div className="absolute bottom-0 h-32 w-full animate-pulse bg-gradient-to-t from-purple-900/20 to-transparent blur-xl" />
    </main>
  );
}
