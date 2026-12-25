'use client';

import { OrnatePanel } from '@/components/ui/OrnatePanel';
import { HealthBar } from '@/components/ui/HealthBar';
import { motion } from 'framer-motion';
import { Sword, Brain, Clover, Lightning, Coins, MapPin, Skull } from '@phosphor-icons/react';

interface CharacterStats {
  hp: number;
  maxHp: number;
  gold: number;
  location: string;
  stats: {
    str: number;
    int: number;
    luk: number;
    agi: number;
  };
  status: 'healthy' | 'injured' | 'critical' | 'dead';
}

interface CharacterSheetProps {
  character: CharacterStats;
}

export function CharacterSheet({ character }: CharacterSheetProps) {
  return (
    <OrnatePanel title="Hero's Chronicle" variant="scroll" className="h-full">
      <div className="flex flex-col gap-6">
        {/* Portrait & Class */}
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 rounded-full border-2 border-gold-dark overflow-hidden bg-black">
            {/* Placeholder for character portrait */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-700 to-black" />
            <Sword className="absolute inset-0 m-auto w-10 h-10 text-gray-400" />
          </div>
          <div>
            <h3 className="font-cinzel font-bold text-lg">Valerius</h3>
            <div className="flex items-center gap-2 text-sm font-crimson italic">
              <Sword className="w-4 h-4 text-red-600" />
              <span>Warrior Level 1</span>
            </div>
          </div>
        </div>

        {/* HP Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-sm font-bold">
            <span>Vitality</span>
            <span className={character.hp < character.maxHp * 0.3 ? 'text-red-600 animate-pulse' : ''}>
              {character.status.toUpperCase()}
            </span>
          </div>
          <HealthBar current={character.hp} max={character.maxHp} />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox icon={<Sword weight="fill" />} label="STR" value={character.stats.str} />
          <StatBox icon={<Brain weight="fill" />} label="INT" value={character.stats.int} />
          <StatBox icon={<Clover weight="fill" />} label="LUK" value={character.stats.luk} />
          <StatBox icon={<Lightning weight="fill" />} label="AGI" value={character.stats.agi} />
        </div>

        {/* Gold & Location */}
        <div className="space-y-3 mt-2 p-3 bg-black/5 rounded border border-[#8b6914]/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-gold-dark" weight="fill" />
              <span className="font-bold">Gold</span>
            </div>
            <span className="font-pirata text-xl">{character.gold}</span>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-5 h-5 text-red-700" weight="fill" />
            <span className="font-crimson font-bold">{character.location}</span>
          </div>
        </div>
      </div>
    </OrnatePanel>
  );
}

function StatBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center justify-between p-2 border border-[#8b6914]/50 rounded bg-[#d4af37]/10">
      <div className="flex items-center gap-2">
        <span className="text-[#8b6914]">{icon}</span>
        <span className="font-bold text-xs">{label}</span>
      </div>
      <span className="font-pirata text-lg">{value}</span>
    </div>
  );
}