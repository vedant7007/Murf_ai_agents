# 🐉 REALM OF VROSKIT - Epic RPG Frontend

An immersive dark fantasy RPG game interface for the Voice-Driven D&D Game Master!

## 🎮 Features

### Epic Welcome Screen
- **Animated Title**: Glowing "REALM OF VROSKIT" with gold effects
- **Class Showcase**: Preview of Warrior, Mage, and Rogue classes
- **Floating Animations**: Dragon and sword elements that move
- **Pulsing Effects**: Animated borders and buttons
- **Feature Highlights**: D20 dice, AI Game Master, voice commands, epic quests

### 3-Column Game Layout

#### LEFT PANEL - Character Sheet ⚔️
- **Character Header**
  - Player name with class icon (⚔️ Warrior, 🔮 Mage, 🗡️ Rogue)
  - Class display with purple accent
- **HP Bar**
  - Animated red health bar
  - Shows current/max HP
  - Changes color based on health (green → yellow → red)
  - Glowing shadow effect
- **Stats Display**
  - STR (Strength)
  - INT (Intelligence)
  - LUK (Luck)
  - AGI (Agility)
  - Grid layout with dark backgrounds
- **Gold Counter**
  - Gold border and background
  - 💰 icon
  - Large bold number
- **Status Indicator**
  - ✅ Healthy
  - ⚠️ Injured
  - 🔴 Critical
  - 💀 Dead
- **Current Location**
  - 📍 icon
  - Purple text
  - Shows current area

#### CENTER - Game Area 📜
- **Story Header**
  - "Realm of Vroskit" title
  - Subtitle with GM description
- **Message Display**
  - Scrollable story area
  - GM messages: Yellow/purple with border
  - Player messages: Blue with border
  - Animated message appearance
  - Timestamps
  - Icons for GM (🎭) and Player (🗣️)
- **Voice Controls**
  - Large golden microphone button (🎤)
  - Pulsing glow when GM speaking
  - State indicators:
    - "Game Master is speaking..."
    - "Listening..."
    - "Processing..."
    - "Ready"
  - "What do you do?" prompt

#### RIGHT PANEL - Inventory & Quests 🎒
- **Inventory Grid**
  - 2-column layout
  - Item icons:
    - ⚔️ Weapons
    - 🛡️ Armor
    - 🧪 Consumables
  - Hover effects (scale, glow)
  - Item names below icons
- **Quests Section**
  - Quest name
  - Progress bar (purple to gold gradient)
  - Status (not started, in progress, completed)
  - Animated progress
- **NPCs Met**
  - List of encountered NPCs
  - Empty state message
  - Dark card backgrounds

### Special Effects 🎨

#### Dice Roll Animation 🎲
- Full-screen overlay
- Rotating dice icon
- Shows roll result (1-20)
- Success/failure text
- Auto-dismisses
- Gold border with glow

#### HP Bar Animation
- Smooth width transition
- Color changes based on percentage
- Glowing shadow effect

#### Microphone Pulse
- Glows when GM speaking
- Infinite pulsing animation
- Box shadow animation

#### Message Animations
- Fade in from bottom
- Smooth scroll to latest message

## 🎨 Design Theme

### Colors
```css
Background: #1a1a2e (dark purple-black)
Primary: #eab308 (gold)
Secondary: #7c3aed (purple)
Accent: #dc2626 (red for HP/damage)
Text: #f5f5f5 (light)
Success: #22c55e (green)
```

### Visual Effects
- **Borders**: Gold borders with 50% opacity (`border-yellow-500/50`)
- **Shadows**: Glowing box shadows (`shadow-[0_0_20px_rgba(234,179,8,0.3)]`)
- **Backgrounds**: Black with 40% opacity (`bg-black/40`)
- **Backdrop Blur**: Frosted glass effect (`backdrop-blur-sm`)
- **Gradients**:
  - Background: `linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)`
  - Buttons: `from-yellow-600 to-yellow-800`
  - Progress: `from-purple-500 to-yellow-500`

### Typography
- **Headers**: Serif font family
- **Body**: Default sans-serif
- **Gold Text**: `text-yellow-500`
- **Purple Text**: `text-purple-300`

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (motion/react)
- **Voice**: LiveKit Components React
- **TypeScript**: Full type safety
- **Icons**: Emoji-based (no icon library needed!)

## 📁 Files Created

1. `components/app/rpg-session-view.tsx` - Main game interface
2. `components/app/rpg-welcome-view.tsx` - Epic welcome screen
3. `components/app/view-controller.tsx` - Updated to use RPG views

## 🎮 Game State Structure

```typescript
interface GameState {
  player: {
    name: string;           // "Thorin"
    class: string;          // "Warrior", "Mage", "Rogue"
    hp: number;             // Current HP
    max_hp: number;         // Maximum HP
    stats: {
      strength: number;
      intelligence: number;
      luck: number;
      agility: number;
    };
    gold: number;
    status: string;         // "healthy", "injured", "critical", "dead"
  };
  world: {
    current_location: string; // "Village of Eldergrove"
  };
  inventory: Array<{
    id: string;
    name: string;
    type: string;          // "weapon", "armor", "consumable"
  }>;
  quests: Array<{
    name: string;
    progress: number;      // 0-100
    status: string;        // "not_started", "in_progress", "completed"
  }>;
  npcs_met: string[];
  last_dice_roll?: {
    roll: number;          // 1-20
    total: number;         // roll + modifiers
    result: string;        // "CRITICAL SUCCESS", "SUCCESS", etc.
  };
}
```

## 🚀 How to Run

### 1. Install Dependencies
```bash
cd day_8/frontend
npm install
```

### 2. Set Environment Variables
Create `.env.local`:
```bash
NEXT_PUBLIC_LIVEKIT_URL=ws://127.0.0.1:7880
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Open Browser
Navigate to `http://localhost:3000`

## 🎯 How It Works

### Connection Flow
1. User sees epic welcome screen
2. Clicks "Begin Adventure"
3. Connects to LiveKit agent
4. Shows RPG game interface
5. GM greets player
6. Voice conversation begins

### Message Flow
1. Player speaks → Deepgram STT
2. Text sent to Game Master (Gemini)
3. GM processes with game tools
4. GM response → Murf TTS
5. Audio plays, text displays in center panel
6. Game state updates (HP, inventory, quests)

### State Updates
Currently uses mock state. To integrate with real game:

```typescript
// Listen to agent data messages
useEffect(() => {
  // Parse tool responses from agent
  // Update gameState based on:
  // - create_character
  // - take_damage
  // - add_to_inventory
  // - update_quest
  // - roll_dice (show animation)
}, [messages]);
```

## 🎨 Customization

### Change Colors
Edit in `rpg-session-view.tsx`:
```typescript
// Background
style={{ backgroundImage: 'linear-gradient(...)' }}

// Borders
className="border-yellow-500/50"  // Change to border-blue-500/50

// Shadows
shadow-[0_0_20px_rgba(234,179,8,0.3)]  // Change RGB values
```

### Add New Panels
```typescript
<div className="col-span-3">
  <div className="rounded-lg border-2 border-yellow-500/50 bg-black/40 p-4">
    {/* Your content */}
  </div>
</div>
```

### Modify Animations
```typescript
<motion.div
  animate={{ ... }}
  transition={{ duration: 0.5 }}
>
```

### Add Sound Effects
```typescript
const playDiceSound = () => {
  const audio = new Audio('/sounds/dice-roll.mp3');
  audio.play();
};
```

## 📊 Layout Breakdown

```
┌─────────────────────────────────────────────────────────────┐
│                      REALM OF VROSKIT                       │
├───────────┬─────────────────────────────┬───────────────────┤
│           │                             │                   │
│ CHARACTER │       GAME STORY AREA       │   INVENTORY &     │
│   SHEET   │                             │     QUESTS        │
│           │  - Messages scroll here     │                   │
│ - Name    │  - GM narration             │ - Item grid       │
│ - Class   │  - Player responses         │ - Quest list      │
│ - HP Bar  │  - Timestamps               │ - NPCs met        │
│ - Stats   │                             │                   │
│ - Gold    │                             │                   │
│ - Status  │                             │                   │
│ - Location│                             │                   │
│           │                             │                   │
│           ├─────────────────────────────┤                   │
│           │    🎤 VOICE CONTROLS       │                   │
│           │  Microphone Button + Status │                   │
│           └─────────────────────────────┘                   │
└───────────┴─────────────────────────────┴───────────────────┘
    3 cols          6 cols                     3 cols
```

## 🐛 Debugging

### Messages not showing?
```typescript
console.log('Messages:', messages);
```

### Agent state not updating?
```typescript
console.log('Agent state:', agentState);
```

### Animations not working?
Check Framer Motion installation:
```bash
npm list motion
```

## 🎭 Future Enhancements

### Real-Time Game State
- Listen to LiveKit data channel
- Parse tool responses from agent
- Update UI based on game events

### Sound Effects
- Dice roll sound
- Critical hit sound
- Level up fanfare
- Ambient fantasy music

### Visual Effects
- Screen shake on damage
- HP bar flash on critical
- Gold sparkle animation
- Quest complete celebration
- Particle effects

### Mobile Optimization
- Responsive grid (stack on mobile)
- Touch-friendly buttons
- Simplified animations

### Accessibility
- Keyboard navigation
- Screen reader support
- High contrast mode
- Adjustable text size

## 📝 Notes

- Uses emoji icons (no icon library needed!)
- Fully responsive with Tailwind
- Dark theme optimized for immersion
- Serif fonts for medieval feel
- All animations use Framer Motion
- TypeScript for type safety
- Integrates seamlessly with LiveKit

---

**Built for the Murf AI Voice Agent Challenge** 🎮🐉⚔️

The most epic voice RPG frontend ever created!
