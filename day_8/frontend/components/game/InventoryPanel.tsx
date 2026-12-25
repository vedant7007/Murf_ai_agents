'use client';

import { Backpack, Shield, Sword } from '@phosphor-icons/react';
import { OrnatePanel } from '@/components/ui/OrnatePanel';
import { cn } from '@/lib/utils';

interface Item {
  id: string;
  name: string;
  type: 'weapon' | 'armor' | 'consumable' | 'quest';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  icon?: string;
}

interface InventoryPanelProps {
  items: Item[];
  equipped: {
    weapon?: Item;
    armor?: Item;
  };
}

export function InventoryPanel({ items, equipped }: InventoryPanelProps) {
  const slots = Array(16)
    .fill(null)
    .map((_, i) => items[i] || null);

  return (
    <OrnatePanel title="Adventurer's Pack" className="flex h-full flex-col gap-4">
      {/* Equipment Slots */}
      <div className="mb-4 flex justify-center gap-8">
        <EquipmentSlot item={equipped.weapon} type="weapon" />
        <EquipmentSlot item={equipped.armor} type="armor" />
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-4 gap-2">
        {slots.map((item, i) => (
          <InventorySlot key={i} item={item} />
        ))}
      </div>
    </OrnatePanel>
  );
}

function EquipmentSlot({ item, type }: { item?: Item; type: 'weapon' | 'armor' }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={cn(
          'relative flex h-16 w-16 cursor-pointer items-center justify-center rounded-lg border-2 bg-black/40 transition-all hover:scale-105',
          item ? getRarityColor(item.rarity) : 'border-white/10'
        )}
      >
        {item ? (
          <span className="text-2xl">⚔️</span> // Placeholder for item icon
        ) : type === 'weapon' ? (
          <Sword className="h-8 w-8 text-white/10" />
        ) : (
          <Shield className="h-8 w-8 text-white/10" />
        )}
      </div>
      <span className="text-gold-light text-xs tracking-wider uppercase">{type}</span>
    </div>
  );
}

function InventorySlot({ item }: { item: Item | null }) {
  return (
    <div
      className={cn(
        'group relative flex aspect-square cursor-pointer items-center justify-center rounded border bg-black/20 transition-all hover:bg-white/5',
        item ? getRarityColor(item.rarity) : 'border-white/5'
      )}
    >
      {item && (
        <>
          <span className="text-xl">📦</span>

          {/* Tooltip */}
          <div className="bg-bg-panel border-gold-dark pointer-events-none absolute bottom-full left-1/2 z-50 mb-2 w-48 -translate-x-1/2 rounded border p-2 opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
            <p className={cn('mb-1 text-sm font-bold', getTextRarityColor(item.rarity))}>
              {item.name}
            </p>
            <p className="text-xs text-gray-400 capitalize">
              {item.type} • {item.rarity}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

function getRarityColor(rarity: Item['rarity']) {
  switch (rarity) {
    case 'common':
      return 'border-gray-500';
    case 'uncommon':
      return 'border-green-500 shadow-[0_0_10px_rgba(34,197,94,0.2)]';
    case 'rare':
      return 'border-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.3)]';
    case 'epic':
      return 'border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.4)]';
    case 'legendary':
      return 'border-gold-primary shadow-[0_0_15px_rgba(212,175,55,0.5)] animate-pulse-glow';
    default:
      return 'border-gray-500';
  }
}

function getTextRarityColor(rarity: Item['rarity']) {
  switch (rarity) {
    case 'common':
      return 'text-gray-300';
    case 'uncommon':
      return 'text-green-400';
    case 'rare':
      return 'text-blue-400';
    case 'epic':
      return 'text-purple-400';
    case 'legendary':
      return 'text-gold-primary';
    default:
      return 'text-gray-300';
  }
}
