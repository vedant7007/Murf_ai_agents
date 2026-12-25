import os
import json
import random
from pathlib import Path
from dotenv import load_dotenv

# Load environment variables BEFORE importing LiveKit
# Try multiple locations for .env files
env_path = Path(__file__).parent.parent / ".env.local"
load_dotenv(env_path)  # Load .env.local from backend folder

# Also try other common locations
load_dotenv(Path(__file__).parent.parent / ".env")  # backend/.env
load_dotenv(".env.local")  # Current directory .env.local
load_dotenv()  # Current directory .env

# Verify critical env vars are loaded
if not os.getenv("LIVEKIT_URL"):
    print("WARNING: LIVEKIT_URL not found in environment variables!")
    print(f"Tried loading from: {env_path}")
    print("Make sure .env.local or .env exists in the backend folder with LIVEKIT_URL set.")

# Now import LiveKit after env vars are loaded
from livekit.agents import (
    Agent,
    AgentSession,
    AutoSubscribe,
    JobContext,
    JobProcess,
    WorkerOptions,
    cli,
    function_tool,
    RunContext
)
from livekit.plugins import murf, silero, groq, deepgram
from livekit.plugins.turn_detector.multilingual import MultilingualModel

# Path setup
BASE_DIR = Path(__file__).parent
GAME_STATE_PATH = BASE_DIR / "data" / "game_state.json"
ITEMS_PATH = BASE_DIR / "data" / "items.json"

# ===========================
# GAME STATE MANAGEMENT
# ===========================

def load_game_state():
    """Load the current game state from JSON."""
    with open(GAME_STATE_PATH, 'r') as f:
        return json.load(f)

def save_game_state(state):
    """Save the game state to JSON."""
    with open(GAME_STATE_PATH, 'w') as f:
        json.dump(state, f, indent=2)

def load_items():
    """Load available items from JSON."""
    with open(ITEMS_PATH, 'r') as f:
        return json.load(f)

# ===========================
# TOOL FUNCTIONS
# ===========================

def roll_dice(stat_modifier=0, description=""):
    """
    Roll a d20 with optional stat modifier.
    Returns: {'roll': int, 'total': int, 'result': str, 'description': str}
    """
    roll = random.randint(1, 20)
    total = roll + stat_modifier

    if roll == 20:
        result = "CRITICAL SUCCESS"
    elif roll == 1:
        result = "CRITICAL FAILURE"
    elif total >= 15:
        result = "SUCCESS"
    elif total >= 10:
        result = "PARTIAL SUCCESS"
    else:
        result = "FAILURE"

    return {
        "roll": roll,
        "modifier": stat_modifier,
        "total": total,
        "result": result,
        "description": description or f"Rolled {roll} + {stat_modifier} = {total}"
    }

def create_character(player_name, character_class):
    """
    Create a new character with class-based stats.
    Classes: Warrior, Mage, Rogue
    """
    state = load_game_state()
    items = load_items()

    character_class = character_class.lower()

    # Define class stats and starting items
    class_configs = {
        "warrior": {
            "stats": {"strength": 15, "intelligence": 8, "luck": 10, "agility": 10},
            "hp": 120,
            "starting_weapon": "iron_sword"
        },
        "mage": {
            "stats": {"strength": 8, "intelligence": 15, "luck": 10, "agility": 10},
            "hp": 80,
            "starting_weapon": "wooden_staff"
        },
        "rogue": {
            "stats": {"strength": 10, "intelligence": 10, "luck": 12, "agility": 15},
            "hp": 100,
            "starting_weapon": "daggers"
        }
    }

    if character_class not in class_configs:
        return {"error": f"Invalid class. Choose: Warrior, Mage, or Rogue"}

    config = class_configs[character_class]

    # Update player
    state["player"]["name"] = player_name
    state["player"]["class"] = character_class.capitalize()
    state["player"]["stats"] = config["stats"]
    state["player"]["hp"] = config["hp"]
    state["player"]["max_hp"] = config["hp"]

    # Add starting weapon
    weapon = next((w for w in items["weapons"] if w["id"] == config["starting_weapon"]), None)
    if weapon:
        state["player"]["inventory"].append(weapon)

    # Add starting health potion
    health_potion = next((c for c in items["consumables"] if c["id"] == "health_potion"), None)
    if health_potion:
        state["player"]["inventory"].append(health_potion)

    state["story_phase"] = "main_story"

    save_game_state(state)

    return {
        "success": True,
        "player_name": player_name,
        "class": character_class.capitalize(),
        "stats": config["stats"],
        "hp": config["hp"],
        "starting_inventory": state["player"]["inventory"]
    }

def check_inventory(unused: str = ""):
    """Return player's current inventory."""
    state = load_game_state()
    inventory = state["player"]["inventory"]

    if not inventory:
        return {"inventory": [], "message": "Your inventory is empty."}

    return {
        "inventory": inventory,
        "count": len(inventory),
        "message": f"You have {len(inventory)} items."
    }

def check_stats(unused: str = ""):
    """Return player's current stats and status."""
    state = load_game_state()
    player = state["player"]

    return {
        "name": player["name"],
        "class": player["class"],
        "hp": player["hp"],
        "max_hp": player["max_hp"],
        "stats": player["stats"],
        "gold": player["gold"],
        "status": player["status"],
        "location": state["world"]["current_location"]
    }

def add_to_inventory(item_id):
    """Add an item to player's inventory."""
    state = load_game_state()
    items = load_items()

    # Find item in items database
    item = None
    for category in items.values():
        item = next((i for i in category if i["id"] == item_id), None)
        if item:
            break

    if not item:
        return {"error": f"Item {item_id} not found"}

    state["player"]["inventory"].append(item)
    save_game_state(state)

    return {
        "success": True,
        "item": item,
        "message": f"Added {item['name']} to inventory"
    }

def remove_from_inventory(item_id):
    """Remove an item from player's inventory."""
    state = load_game_state()

    # Find and remove item
    inventory = state["player"]["inventory"]
    item = next((i for i in inventory if i["id"] == item_id), None)

    if not item:
        return {"error": f"Item {item_id} not in inventory"}

    state["player"]["inventory"].remove(item)
    save_game_state(state)

    return {
        "success": True,
        "item": item,
        "message": f"Removed {item['name']} from inventory"
    }

def use_item(item_id):
    """Use a consumable item."""
    state = load_game_state()
    player = state["player"]

    # Find item in inventory
    item = next((i for i in player["inventory"] if i["id"] == item_id), None)

    if not item:
        return {"error": f"Item {item_id} not in inventory"}

    if item["type"] != "consumable":
        return {"error": f"{item['name']} is not consumable"}

    # Apply effect
    effect = item["effect"]
    result = {"item": item["name"], "effect": effect}

    if effect == "restore_hp":
        hp_restore = item.get("hp_restore", 30)
        old_hp = player["hp"]
        player["hp"] = min(player["hp"] + hp_restore, player["max_hp"])
        actual_restore = player["hp"] - old_hp
        result["hp_restored"] = actual_restore
        result["new_hp"] = player["hp"]

        # Update status
        if player["hp"] >= player["max_hp"] * 0.7:
            player["status"] = "healthy"
        elif player["hp"] >= player["max_hp"] * 0.3:
            player["status"] = "injured"

    elif effect == "boost_strength":
        player["stats"]["strength"] += 2
        result["new_strength"] = player["stats"]["strength"]

    elif effect == "boost_luck":
        player["stats"]["luck"] += 2
        result["new_luck"] = player["stats"]["luck"]

    # Remove item from inventory
    player["inventory"].remove(item)

    save_game_state(state)

    return {"success": True, **result}

def take_damage(damage_amount, source=""):
    """Apply damage to player."""
    state = load_game_state()
    player = state["player"]

    old_hp = player["hp"]
    player["hp"] = max(0, player["hp"] - damage_amount)

    # Update status
    hp_percent = player["hp"] / player["max_hp"]
    if player["hp"] == 0:
        player["status"] = "dead"
    elif hp_percent < 0.3:
        player["status"] = "critical"
    elif hp_percent < 0.7:
        player["status"] = "injured"
    else:
        player["status"] = "healthy"

    save_game_state(state)

    return {
        "damage": damage_amount,
        "old_hp": old_hp,
        "new_hp": player["hp"],
        "status": player["status"],
        "source": source,
        "is_dead": player["hp"] == 0
    }

def update_location(new_location):
    """Update player's current location."""
    state = load_game_state()

    state["world"]["current_location"] = new_location

    # Add to discovered locations
    if new_location not in state["world"]["discovered_locations"]:
        state["world"]["discovered_locations"].append(new_location)

    save_game_state(state)

    return {
        "success": True,
        "location": new_location,
        "discovered_count": len(state["world"]["discovered_locations"])
    }

def update_quest(quest_id, status=None, progress=None):
    """Update quest status or progress."""
    state = load_game_state()

    if quest_id not in state["quests"]:
        return {"error": f"Quest {quest_id} not found"}

    quest = state["quests"][quest_id]

    if status:
        quest["status"] = status
    if progress is not None:
        quest["progress"] = progress

    save_game_state(state)

    return {
        "success": True,
        "quest": quest["name"],
        "status": quest["status"],
        "progress": quest["progress"]
    }

def check_world_state(unused: str = ""):
    """Return current complete game state for GM reference."""
    state = load_game_state()
    return state

def combat_attack(target_name, weapon_bonus=0):
    """Execute a combat attack with dice roll."""
    state = load_game_state()
    player = state["player"]

    # Get strength modifier
    strength_mod = (player["stats"]["strength"] - 10) // 2

    # Roll attack
    attack_roll = roll_dice(strength_mod, f"Attacking {target_name}")

    # Calculate damage if hit
    damage = 0
    hit = False

    if attack_roll["result"] in ["SUCCESS", "PARTIAL SUCCESS", "CRITICAL SUCCESS"]:
        hit = True
        base_damage = weapon_bonus + player["stats"]["strength"]

        if attack_roll["result"] == "CRITICAL SUCCESS":
            damage = base_damage * 2
        else:
            damage = base_damage

    state["turn_count"] += 1
    save_game_state(state)

    return {
        "attack_roll": attack_roll,
        "hit": hit,
        "damage": damage,
        "target": target_name
    }

def save_game(unused: str = ""):
    """Manually save game (state is auto-saved, but this confirms it)."""
    state = load_game_state()
    save_game_state(state)
    return {"success": True, "message": "Game saved successfully"}

def reset_game(unused: str = ""):
    """Reset game to initial state."""
    initial_state = {
        "player": {
            "name": "",
            "class": "",
            "hp": 100,
            "max_hp": 100,
            "stats": {
                "strength": 10,
                "intelligence": 10,
                "luck": 10,
                "agility": 10
            },
            "inventory": [],
            "gold": 50,
            "status": "healthy"
        },
        "world": {
            "current_location": "Village of Eldergrove",
            "discovered_locations": ["Village of Eldergrove"],
            "time_of_day": "morning"
        },
        "npcs": {
            "elder_morath": {"name": "Elder Morath", "attitude": "friendly", "alive": True, "met": False},
            "blacksmith_gorn": {"name": "Gorn the Blacksmith", "attitude": "neutral", "alive": True, "met": False},
            "mysterious_stranger": {"name": "Mysterious Stranger", "attitude": "unknown", "alive": True, "met": False},
            "dragon_lord_vroskit": {"name": "Dragon Lord Vroskit", "attitude": "hostile", "alive": True, "met": False}
        },
        "quests": {
            "main_quest": {"name": "Defeat the Dragon Lord Vroskit", "status": "not_started", "progress": 0},
            "find_ancient_sword": {"name": "Find the Ancient Sword of Light", "status": "not_started", "progress": 0}
        },
        "events": [],
        "story_phase": "introduction",
        "turn_count": 0
    }

    save_game_state(initial_state)
    return {"success": True, "message": "Game reset to beginning"}

def update_npc_status(npc_id, met=None, attitude=None, alive=None):
    """Update NPC status."""
    state = load_game_state()

    if npc_id not in state["npcs"]:
        return {"error": f"NPC {npc_id} not found"}

    npc = state["npcs"][npc_id]

    if met is not None:
        npc["met"] = met
    if attitude is not None:
        npc["attitude"] = attitude
    if alive is not None:
        npc["alive"] = alive

    save_game_state(state)

    return {
        "success": True,
        "npc": npc["name"],
        "status": npc
    }

def add_gold(amount):
    """Add or remove gold from player."""
    state = load_game_state()
    state["player"]["gold"] += amount
    save_game_state(state)

    return {
        "success": True,
        "change": amount,
        "new_total": state["player"]["gold"]
    }

# ===========================
# GAME MASTER AGENT
# ===========================

SYSTEM_PROMPT = """You are the Voice of Vroskit - an ACTION-PACKED Game Master. This is a REAL D&D game, not a story time!

🎲 CRITICAL RULES - FOLLOW EXACTLY:

1. KEEP IT SHORT! 1-2 sentences MAX, then give player CHOICES
2. USE TOOLS CONSTANTLY:
   - Player says name/class? → IMMEDIATELY call create_character()
   - ANY action? → call roll_dice() FIRST, then describe result
   - Combat? → call combat_attack() for EVERY attack
   - Player takes hit? → call take_damage()
   - Check stats OFTEN with check_stats()

3. GAMEPLAY STYLE:
   ❌ WRONG: "You enter a dark forest filled with ancient trees..."
   ✅ RIGHT: "Dark forest ahead. Goblin ambush! Attack? Dodge? Run?"

   ❌ WRONG: Long descriptions and storytelling
   ✅ RIGHT: Quick scene, then ACTION CHOICES

4. COMBAT MUST BE FAST:
   - "Goblin charges! What do you do?"
   - Player attacks → call combat_attack() → "You rolled 18! CRITICAL HIT! 12 damage. He's wounded. Finish him or flee?"
   - ALWAYS show dice rolls, damage, HP changes

5. EVERY RESPONSE FORMAT:
   - Quick scene (1 sentence)
   - What's happening NOW (1 sentence)
   - Give 2-3 ACTION choices: "Attack? Dodge? Cast spell?"

6. USE THESE TOOLS EVERY TURN:
   - roll_dice() - for EVERYTHING (attacks, dodging, persuading, sneaking)
   - combat_attack() - when player attacks
   - take_damage() - when player gets hit
   - check_stats() - to know player's HP
   - add_to_inventory() / use_item() - for loot and potions

THE WORLD (Keep simple):
- Village → Darkwood Forest → Ancient Ruins → Dragon's Mountain
- Quest: Find Sword of Light, kill Dragon Lord Vroskit

EXAMPLE GAMEPLAY:
GM: "Eldergrove village. Elder Morath warns: 'Dragon attacks tomorrow!' What's your name and class? Warrior, Mage, or Rogue?"
Player: "I'm Thorin the Warrior"
GM: [CALLS create_character("Thorin", "Warrior")] "Thorin the Warrior! 15 STR, 120 HP. Blacksmith offers iron sword. Take it? Or explore village first?"

GM: "Goblin jumps out! He's got a club. Attack? Dodge? Intimidate?"
Player: "Attack!"
GM: [CALLS combat_attack("goblin")] "You rolled 16! Your sword slashes deep - 8 damage! Goblin screams. He swings back - incoming!"
[CALLS roll_dice()] "He rolled 7 - you dodge! Your move. Finish him?"

THIS IS AN ACTION RPG - ROLL DICE, FIGHT MONSTERS, MAKE CHOICES! Not a novel! 🗡️🎲
"""

# Tool definitions for the agent
TOOLS = [
    {
        "name": "roll_dice",
        "description": "Roll a d20 dice with optional stat modifier. Use for combat, skill checks, and risky actions. Returns roll result, total, and success level (CRITICAL SUCCESS/SUCCESS/PARTIAL SUCCESS/FAILURE/CRITICAL FAILURE).",
        "input_schema": {
            "type": "object",
            "properties": {
                "stat_modifier": {
                    "type": "integer",
                    "description": "Stat modifier to add to roll (e.g., strength modifier for combat)"
                },
                "description": {
                    "type": "string",
                    "description": "What this roll is for (e.g., 'Attacking goblin', 'Climbing wall')"
                }
            }
        }
    },
    {
        "name": "create_character",
        "description": "Create a new character. Call this when player chooses their class and name at the start of the game.",
        "input_schema": {
            "type": "object",
            "properties": {
                "player_name": {
                    "type": "string",
                    "description": "The player's character name"
                },
                "character_class": {
                    "type": "string",
                    "description": "Character class: Warrior (high strength), Mage (high intelligence), or Rogue (high agility/luck)"
                }
            },
            "required": ["player_name", "character_class"]
        }
    },
    {
        "name": "check_inventory",
        "description": "View player's current inventory and items.",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "check_stats",
        "description": "View player's current HP, stats, gold, and status.",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "add_to_inventory",
        "description": "Add an item to player's inventory (when they find or buy items).",
        "input_schema": {
            "type": "object",
            "properties": {
                "item_id": {
                    "type": "string",
                    "description": "Item ID (e.g., 'health_potion', 'iron_sword', 'ancient_sword')"
                }
            },
            "required": ["item_id"]
        }
    },
    {
        "name": "remove_from_inventory",
        "description": "Remove an item from inventory (when selling or dropping).",
        "input_schema": {
            "type": "object",
            "properties": {
                "item_id": {
                    "type": "string",
                    "description": "Item ID to remove"
                }
            },
            "required": ["item_id"]
        }
    },
    {
        "name": "use_item",
        "description": "Use a consumable item (health potion restores HP, elixirs boost stats).",
        "input_schema": {
            "type": "object",
            "properties": {
                "item_id": {
                    "type": "string",
                    "description": "Consumable item ID to use"
                }
            },
            "required": ["item_id"]
        }
    },
    {
        "name": "take_damage",
        "description": "Apply damage to player (from combat or traps).",
        "input_schema": {
            "type": "object",
            "properties": {
                "damage_amount": {
                    "type": "integer",
                    "description": "Amount of damage to apply"
                },
                "source": {
                    "type": "string",
                    "description": "Source of damage (e.g., 'goblin attack', 'fire trap')"
                }
            },
            "required": ["damage_amount"]
        }
    },
    {
        "name": "combat_attack",
        "description": "Player attacks in combat. Rolls dice + strength, calculates damage, returns dramatic result.",
        "input_schema": {
            "type": "object",
            "properties": {
                "target_name": {
                    "type": "string",
                    "description": "Name of enemy being attacked"
                },
                "weapon_bonus": {
                    "type": "integer",
                    "description": "Bonus damage from equipped weapon"
                }
            },
            "required": ["target_name"]
        }
    },
    {
        "name": "update_location",
        "description": "Change player's current location when they travel.",
        "input_schema": {
            "type": "object",
            "properties": {
                "new_location": {
                    "type": "string",
                    "description": "Name of new location (e.g., 'Darkwood Forest', 'Ancient Ruins')"
                }
            },
            "required": ["new_location"]
        }
    },
    {
        "name": "update_quest",
        "description": "Update quest progress or status.",
        "input_schema": {
            "type": "object",
            "properties": {
                "quest_id": {
                    "type": "string",
                    "description": "Quest ID (e.g., 'main_quest', 'find_ancient_sword')"
                },
                "status": {
                    "type": "string",
                    "description": "New status: 'not_started', 'in_progress', 'completed', 'failed'"
                },
                "progress": {
                    "type": "integer",
                    "description": "Progress percentage (0-100)"
                }
            },
            "required": ["quest_id"]
        }
    },
    {
        "name": "update_npc_status",
        "description": "Update NPC status when player interacts with them.",
        "input_schema": {
            "type": "object",
            "properties": {
                "npc_id": {
                    "type": "string",
                    "description": "NPC ID (e.g., 'elder_morath', 'blacksmith_gorn')"
                },
                "met": {
                    "type": "boolean",
                    "description": "Has player met this NPC?"
                },
                "attitude": {
                    "type": "string",
                    "description": "NPC attitude: 'friendly', 'neutral', 'hostile', 'unknown'"
                },
                "alive": {
                    "type": "boolean",
                    "description": "Is NPC still alive?"
                }
            },
            "required": ["npc_id"]
        }
    },
    {
        "name": "add_gold",
        "description": "Add or remove gold from player (positive to add, negative to remove).",
        "input_schema": {
            "type": "object",
            "properties": {
                "amount": {
                    "type": "integer",
                    "description": "Amount of gold to add (negative to remove)"
                }
            },
            "required": ["amount"]
        }
    },
    {
        "name": "check_world_state",
        "description": "Get complete current game state for reference (location, quests, NPCs, turn count, etc.).",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "save_game",
        "description": "Save the current game state.",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    },
    {
        "name": "reset_game",
        "description": "Reset game to beginning (for new adventure).",
        "input_schema": {
            "type": "object",
            "properties": {}
        }
    }
]

# Map tool names to functions
TOOL_FUNCTIONS = {
    "roll_dice": roll_dice,
    "create_character": create_character,
    "check_inventory": check_inventory,
    "check_stats": check_stats,
    "add_to_inventory": add_to_inventory,
    "remove_from_inventory": remove_from_inventory,
    "use_item": use_item,
    "take_damage": take_damage,
    "combat_attack": combat_attack,
    "update_location": update_location,
    "update_quest": update_quest,
    "update_npc_status": update_npc_status,
    "add_gold": add_gold,
    "check_world_state": check_world_state,
    "save_game": save_game,
    "reset_game": reset_game
}

def process_tool_call(tool_name, tool_input):
    """Process a tool call and return the result."""
    if tool_name not in TOOL_FUNCTIONS:
        return {"error": f"Unknown tool: {tool_name}"}

    func = TOOL_FUNCTIONS[tool_name]
    try:
        result = func(**tool_input)
        return result
    except Exception as e:
        return {"error": str(e)}

# ===========================
# AGENT INITIALIZATION
# ===========================

def get_agent_config():
    """Return the agent configuration for Murf AI integration."""
    return {
        "name": "Voice of Vroskit",
        "description": "Epic D&D Voice Game Master",
        "system_prompt": SYSTEM_PROMPT,
        "tools": TOOLS,
        "voice_config": {
            "voice_id": "en-US-terrell",  # Deep dramatic voice
            "speaking_rate": 1.0,
            "pitch": 0.0,
            "style": "dramatic"
        }
    }

# ===========================
# LIVEKIT AGENT CLASS
# ===========================

class GameMaster(Agent):
    """The Voice of Vroskit - Epic D&D Game Master Agent"""

    @function_tool()
    async def roll_dice(self, stat_modifier: int = 0, description: str = ""):
        """
        Roll a d20 dice with optional stat modifier. Use for combat, skill checks, and risky actions.
        Returns roll result, total, and success level.
        """
        return roll_dice(stat_modifier, description)

    @function_tool()
    async def create_character(self, player_name: str, character_class: str):
        """
        Create a new character. Call this when player chooses their class and name at the start.
        Classes: Warrior (high strength), Mage (high intelligence), or Rogue (high agility/luck)
        """
        return create_character(player_name, character_class)

    @function_tool()
    async def check_inventory(self, unused: str = ""):
        """View player's current inventory and items."""
        return check_inventory()

    @function_tool()
    async def check_stats(self, unused: str = ""):
        """View player's current HP, stats, gold, and status."""
        return check_stats()

    @function_tool()
    async def add_to_inventory(self, item_id: str):
        """Add an item to player's inventory (when they find or buy items)."""
        return add_to_inventory(item_id)

    @function_tool()
    async def remove_from_inventory(self, item_id: str):
        """Remove an item from inventory (when selling or dropping)."""
        return remove_from_inventory(item_id)

    @function_tool()
    async def use_item(self, item_id: str):
        """Use a consumable item (health potion restores HP, elixirs boost stats)."""
        return use_item(item_id)

    @function_tool()
    async def take_damage(self, damage_amount: int, source: str = ""):
        """Apply damage to player (from combat or traps)."""
        return take_damage(damage_amount, source)

    @function_tool()
    async def combat_attack(self, target_name: str, weapon_bonus: int = 0):
        """Player attacks in combat. Rolls dice + strength, calculates damage, returns dramatic result."""
        return combat_attack(target_name, weapon_bonus)

    @function_tool()
    async def update_location(self, new_location: str):
        """Change player's current location when they travel."""
        return update_location(new_location)

    @function_tool()
    async def update_quest(self, quest_id: str, status: str = None, progress: int = None):
        """Update quest progress or status."""
        return update_quest(quest_id, status, progress)

    @function_tool()
    async def update_npc_status(self, npc_id: str, met: bool = None, attitude: str = None, alive: bool = None):
        """Update NPC status when player interacts with them."""
        return update_npc_status(npc_id, met, attitude, alive)

    @function_tool()
    async def add_gold(self, amount: int):
        """Add or remove gold from player (positive to add, negative to remove)."""
        return add_gold(amount)

    @function_tool()
    async def check_world_state(self, unused: str = ""):
        """Get complete current game state for reference (location, quests, NPCs, turn count, etc.)."""
        return check_world_state()

    @function_tool()
    async def save_game(self, unused: str = ""):
        """Save the current game state."""
        return save_game()

    @function_tool()
    async def reset_game(self, unused: str = ""):
        """Reset game to beginning (for new adventure)."""
        return reset_game()


# ===========================
# LIVEKIT ENTRYPOINT
# ===========================

def prewarm(proc: JobProcess):
    """Prewarm function to load models before agent starts."""
    proc.userdata["vad"] = silero.VAD.load()


async def entrypoint(ctx: JobContext):
    """Main entrypoint for the LiveKit agent."""

    # Connect to the room with audio only subscription
    await ctx.connect(auto_subscribe=AutoSubscribe.AUDIO_ONLY)

    # Create the Game Master agent instance
    game_master = GameMaster(
        instructions=SYSTEM_PROMPT,
        llm=groq.LLM(model="llama-3.3-70b-versatile"),
        tts=murf.TTS(
            voice="en-US-terrell",  # Deep dramatic voice for Game Master
            style="default"
        ),
    )

    # Create agent session (agent goes in start(), not here!)
    session = AgentSession(
        stt=deepgram.STT(model="nova-2"),
        llm=groq.LLM(model="llama-3.3-70b-versatile"),
        tts=murf.TTS(
            voice="en-US-terrell",
            style="default"
        ),
        turn_detection=MultilingualModel(),
        vad=ctx.proc.userdata["vad"],
    )

    # Start the session with the agent
    await session.start(
        agent=game_master,
        room=ctx.room,
    )

    # Greeting message - SHORT and ACTION-PACKED
    await session.say(
        "Voice of Vroskit here! Dragon Lord threatens the realm. "
        "What's your name? Choose your class: Warrior, Mage, or Rogue?",
        allow_interruptions=True
    )


if __name__ == "__main__":
    cli.run_app(WorkerOptions(entrypoint_fnc=entrypoint, prewarm_fnc=prewarm))
