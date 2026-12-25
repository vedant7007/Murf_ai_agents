# 🐉 REALM OF VROSKIT - Voice Game Master

An epic D&D-style Voice Game Master powered by Murf AI for the Day 8 Voice Agent Challenge!

## 🎮 What is This?

**REALM OF VROSKIT** is a fully interactive voice-based RPG where you play as a hero trying to defeat the evil Dragon Lord Vroskit. The Game Master (powered by AI) narrates your adventure, tracks your stats, rolls dice for combat, and responds dynamically to your choices!

## 🎭 Features

### Epic Voice Game Master
- **Dramatic storytelling** optimized for voice
- **16 powerful tools** for game mechanics
- **D20 dice system** with critical hits/fails
- **Dynamic combat** with cinematic descriptions
- **Persistent game state** that saves automatically

### Character Classes
- **Warrior**: High strength (STR 15), 120 HP, starts with Iron Sword
- **Mage**: High intelligence (INT 15), 80 HP, starts with Wooden Staff
- **Rogue**: High agility/luck (AGI 15, LUK 12), 100 HP, starts with Twin Daggers

### The World
- **Village of Eldergrove**: Starting peaceful village
- **Darkwood Forest**: Dangerous forest with creatures
- **Ancient Ruins**: Where the Sword of Light is hidden
- **Mountains of Doom**: Dragon Lord Vroskit's fortress

### NPCs
- Elder Morath (friendly village elder)
- Gorn the Blacksmith (neutral merchant)
- Mysterious Stranger (unknown attitude)
- Dragon Lord Vroskit (hostile final boss)

## 🛠️ Game Tools

The Game Master has these tools at its disposal:

1. **roll_dice** - D20 rolls for any risky action
2. **create_character** - Choose class and name
3. **check_inventory** - View your items
4. **check_stats** - View HP, stats, gold
5. **add_to_inventory** - Find/buy items
6. **remove_from_inventory** - Sell/drop items
7. **use_item** - Use health potions, elixirs
8. **take_damage** - Combat damage tracking
9. **combat_attack** - Attack enemies with dice rolls
10. **update_location** - Travel between locations
11. **update_quest** - Quest progression
12. **update_npc_status** - NPC interactions
13. **add_gold** - Gold transactions
14. **check_world_state** - Complete game state
15. **save_game** - Manual save
16. **reset_game** - Start new adventure

## 🚀 How to Run

### Prerequisites
```bash
# Make sure you're in the backend directory
cd day_8/backend

# Activate virtual environment
.venv\Scripts\activate  # Windows
# or
source .venv/bin/activate  # Mac/Linux
```

### Environment Variables
Create a `.env` file in the backend directory:
```bash
LIVEKIT_URL=your_livekit_url
LIVEKIT_API_KEY=your_api_key
LIVEKIT_API_SECRET=your_api_secret
DEEPGRAM_API_KEY=your_deepgram_key
GOOGLE_API_KEY=your_google_key
MURF_API_KEY=your_murf_key
```

### Run the Agent
```bash
python src/agent.py dev
```

Or start a production worker:
```bash
python src/agent.py start
```

## 🎲 How to Play

1. **Start the agent** - The Game Master will greet you
2. **Create character** - Say your name and choose: Warrior, Mage, or Rogue
3. **Listen to story** - The GM narrates your adventure
4. **Make choices** - Talk naturally to make decisions
5. **Combat** - The GM rolls dice for your attacks
6. **Track stats** - Ask "check my stats" or "check inventory" anytime
7. **Save progress** - Game auto-saves, or say "save game"

## 🎯 Example Gameplay

**GM**: "Greetings, brave adventurer! Welcome to the Realm of Vroskit! Tell me your name and choose your class: Warrior, Mage, or Rogue."

**You**: "My name is Thorin and I want to be a Warrior!"

**GM**: "Welcome, Thorin the Warrior! You awaken in the peaceful Village of Eldergrove. Elder Morath rushes toward you with urgent news. What do you do?"

**You**: "I want to talk to Elder Morath."

**GM**: "Elder Morath speaks with worry: 'The Dragon Lord Vroskit threatens our lands! Only the Ancient Sword of Light can defeat him. Will you help us?' What do you do?"

**You**: "I accept the quest! Where do I find the sword?"

**GM**: "Elder Morath points to the dark forest: 'It lies in the Ancient Ruins beyond Darkwood Forest. Beware of dangers!' What do you do?"

**You**: "I head into Darkwood Forest!"

**GM**: "You enter the shadowy forest. Suddenly, a goblin leaps out! Roll for initiative!" *[GM rolls dice]* "You rolled 18! Critical success! You strike first! What do you do?"

**You**: "I attack with my sword!"

**GM**: *[Rolls attack]* "Your blade flashes! You rolled 19 plus your strength... 24 total! A devastating blow! The goblin falls! You gain 10 gold. What do you do?"

## 📊 Game State

All game data is stored in:
- `src/data/game_state.json` - Current game progress
- `src/data/items.json` - All available items

The game automatically saves after every important event!

## 🎤 Voice Settings

The agent uses:
- **TTS**: Murf AI with "en-US-terrell" (deep dramatic voice)
- **STT**: Deepgram for speech recognition
- **LLM**: Google Gemini 2.0 Flash for Game Master intelligence
- **VAD**: Silero for voice activity detection

## 🎨 Customization

### Change the Voice
Edit in `agent.py` line 901:
```python
murf_tts = murf.TTS(
    voice="en-US-marcus",  # Try different Murf voices
)
```

### Modify the Story
Edit `SYSTEM_PROMPT` in `agent.py` to change the game world, rules, or tone!

### Add New Items
Edit `src/data/items.json` to add weapons, armor, or consumables!

### Add New NPCs/Locations
Edit the initial state in `reset_game()` function!

## 🐛 Troubleshooting

**Game state gets corrupted?**
- Say "reset game" to start fresh
- Or manually edit `src/data/game_state.json`

**Agent not responding?**
- Check your API keys in `.env`
- Make sure virtual environment is activated
- Check LiveKit connection

**Voice sounds off?**
- Try different Murf voices in the code
- Adjust speaking rate/pitch in murf_tts config

## 🏆 Quest Objectives

**Main Quest**: Defeat Dragon Lord Vroskit
- Find the Ancient Sword of Light in the ruins
- Journey through Darkwood Forest
- Confront the Dragon Lord at Mountains of Doom

**Side Quests**:
- Help villagers for rewards
- Collect rare items
- Befriend or defeat NPCs

## 💡 Tips for Players

- **Check your stats often** - HP management is crucial!
- **Use health potions wisely** - They're limited
- **Explore thoroughly** - Hidden items and quests await
- **Be creative** - The GM rewards bold actions
- **Save before risky actions** - Death is permanent!

## 🎭 Game Master Personality

The Voice of Vroskit is:
- Dramatic and theatrical
- Concise (voice-optimized, 2-4 sentences)
- Responsive to player choices
- Fair with dice rolls
- Creates tension and excitement
- Always asks "What do you do?"

---

**Ready for adventure? The Realm of Vroskit awaits! ⚔️🐉**
