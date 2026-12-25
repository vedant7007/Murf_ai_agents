'use client';

import { motion } from 'framer-motion';
import { Brain, Clover, Coins, Lightning, MapPin, Skull, Sword } from '@phosphor-icons/react';
import { HealthBar } from '@/components/ui/HealthBar';
import { OrnatePanel } from '@/components/ui/OrnatePanel';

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
          <div className="border-gold-dark relative h-20 w-20 overflow-hidden rounded-full border-2 bg-black">
            {/* Placeholder for character portrait */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-700 to-black" />
            <Sword className="absolute inset-0 m-auto h-10 w-10 text-gray-400" />
          </div>
          <div>
            <h3 className="font-cinzel text-lg font-bold">Valerius</h3>
            <div className="font-crimson flex items-center gap-2 text-sm italic">
              <Sword className="h-4 w-4 text-red-600" />
              <span>Warrior Level 1</span>
            </div>
          </div>
        </div>

        {/* HP Bar */}
        <div className="space-y-1">
          <div className="flex justify-between text-sm font-bold">
            <span>Vitality</span>
            <span
              className={character.hp < character.maxHp * 0.3 ? 'animate-pulse text-red-600' : ''}
            >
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
        <div className="mt-2 space-y-3 rounded border border-[#8b6914]/30 bg-black/5 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Coins className="text-gold-dark h-5 w-5" weight="fill" />
              <span className="font-bold">Gold</span>
            </div>
            <span className="font-pirata text-xl">{character.gold}</span>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-5 w-5 text-red-700" weight="fill" />
            <span className="font-crimson font-bold">{character.location}</span>
          </div>
        </div>
      </div>
    </OrnatePanel>
  );
}

function StatBox({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center justify-between rounded border border-[#8b6914]/50 bg-[#d4af37]/10 p-2">
      <div className="flex items-center gap-2">
        <span className="text-[#8b6914]">{icon}</span>
        <span className="text-xs font-bold">{label}</span>
      </div>
      <span className="font-pirata text-lg">{value}</span>
    </div>
  );
}
