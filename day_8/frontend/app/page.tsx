'use client';

import { motion } from 'framer-motion';
import { OrnateButton } from '@/components/ui/OrnateButton';
import { MagicParticles } from '@/components/effects/MagicParticles';
import Link from 'next/link';
import { Sword } from '@phosphor-icons/react';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-bg-primary">
      <MagicParticles />
      
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#0a0a0f_100%)] z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-black to-transparent z-20" />
      
      {/* Content */}
      <div className="relative z-30 flex flex-col items-center text-center space-y-12 p-4">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="space-y-4"
        >
          <h1 className="font-cinzel font-black text-6xl md:text-8xl lg:text-9xl text-transparent bg-clip-text bg-gradient-to-b from-gold-light via-gold-primary to-gold-dark drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]">
            REALM OF
            <br />
            <span className="text-7xl md:text-9xl lg:text-[10rem]">VROSKIT</span>
          </h1>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-crimson text-xl md:text-2xl text-gold-light/80 tracking-widest uppercase"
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
                <Sword className="w-6 h-6 rotate-[-45deg] group-hover:rotate-0 transition-transform" weight="fill" />
                Begin Your Quest
                <Sword className="w-6 h-6 rotate-[45deg] group-hover:rotate-0 transition-transform" weight="fill" />
              </span>
            </OrnateButton>
          </Link>
        </motion.div>
      </div>

      {/* Animated Fog/Mist at bottom */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-purple-900/20 to-transparent blur-xl animate-pulse" />
    </main>
  );
}