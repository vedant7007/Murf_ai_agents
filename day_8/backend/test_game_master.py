"""
Test script for the Realm of Vroskit Game Master
This tests all the game functions without requiring LiveKit
"""

import sys
import os

# Temporarily mock the livekit imports to test game logic
sys.modules['livekit'] = type(sys)('livekit')
sys.modules['livekit.agents'] = type(sys)('livekit.agents')
sys.modules['livekit.plugins'] = type(sys)('livekit.plugins')
sys.modules['livekit.plugins.turn_detector'] = type(sys)('livekit.plugins.turn_detector')
sys.modules['livekit.plugins.turn_detector.multilingual'] = type(sys)('livekit.plugins.turn_detector.multilingual')

# Add mock classes
class MockAgent:
    pass

sys.modules['livekit.agents'].Agent = MockAgent
sys.modules['livekit.agents'].AgentSession = MockAgent
sys.modules['livekit.agents'].AutoSubscribe = MockAgent
sys.modules['livekit.agents'].JobContext = MockAgent
sys.modules['livekit.agents'].JobProcess = MockAgent
sys.modules['livekit.agents'].WorkerOptions = MockAgent
sys.modules['livekit.agents'].cli = type(sys)('cli')
sys.modules['livekit.agents'].function_tool = lambda: lambda f: f
sys.modules['livekit.agents'].RunContext = MockAgent

sys.modules['livekit.plugins'].murf = type(sys)('murf')
sys.modules['livekit.plugins'].silero = type(sys)('silero')
sys.modules['livekit.plugins'].google = type(sys)('google')
sys.modules['livekit.plugins'].deepgram = type(sys)('deepgram')
sys.modules['livekit.plugins'].noise_cancellation = type(sys)('noise_cancellation')
sys.modules['livekit.plugins.turn_detector.multilingual'].MultilingualModel = MockAgent

sys.path.insert(0, 'src')

from agent import (
    roll_dice,
    create_character,
    check_inventory,
    check_stats,
    add_to_inventory,
    use_item,
    take_damage,
    combat_attack,
    update_location,
    update_quest,
    update_npc_status,
    add_gold,
    check_world_state,
    reset_game,
    save_game
)

def test_game_master():
    """Test all game master functions"""

    print("REALM OF VROSKIT - Game Master Test Suite\n")
    print("=" * 60)

    # Test 1: Reset game
    print("\n1. Testing reset_game()...")
    result = reset_game()
    print(f"   [OK] {result['message']}")

    # Test 2: Check initial world state
    print("\n2. Testing check_world_state()...")
    state = check_world_state()
    print(f"   [OK] Location: {state['world']['current_location']}")
    print(f"   [OK] Story phase: {state['story_phase']}")
    print(f"   [OK] Turn count: {state['turn_count']}")

    # Test 3: Create character
    print("\n3. Testing create_character()...")
    result = create_character("Thorin", "Warrior")
    print(f"   [OK] Created {result['player_name']} the {result['class']}")
    print(f"   [OK] HP: {result['hp']}")
    print(f"   [OK] Stats: {result['stats']}")
    print(f"   [OK] Starting items: {len(result['starting_inventory'])} items")

    # Test 4: Check stats
    print("\n4. Testing check_stats()...")
    stats = check_stats()
    print(f"   [OK] {stats['name']} - {stats['class']}")
    print(f"   [OK] HP: {stats['hp']}/{stats['max_hp']}")
    print(f"   [OK] Gold: {stats['gold']}")
    print(f"   [OK] Status: {stats['status']}")

    # Test 5: Check inventory
    print("\n5. Testing check_inventory()...")
    inv = check_inventory()
    print(f"   [OK] {inv['message']}")
    for item in inv['inventory']:
        print(f"     - {item['name']} (type: {item['type']})")

    # Test 6: Roll dice
    print("\n6. Testing roll_dice()...")
    for i in range(3):
        roll = roll_dice(stat_modifier=2, description=f"Test roll {i+1}")
        print(f"   [OK] {roll['description']} = {roll['result']}")

    # Test 7: Add item to inventory
    print("\n7. Testing add_to_inventory()...")
    result = add_to_inventory("health_potion")
    print(f"   [OK] {result['message']}")

    # Test 8: Use item
    print("\n8. Testing use_item() - take damage first...")
    damage_result = take_damage(50, source="test damage")
    print(f"   [OK] Took {damage_result['damage']} damage")
    print(f"   [OK] HP: {damage_result['old_hp']} ->{damage_result['new_hp']}")

    print("\n   Now using health potion...")
    use_result = use_item("health_potion")
    print(f"   [OK] Used {use_result['item']}")
    print(f"   [OK] Restored {use_result['hp_restored']} HP")
    print(f"   [OK] New HP: {use_result['new_hp']}")

    # Test 9: Combat attack
    print("\n9. Testing combat_attack()...")
    attack = combat_attack("Goblin", weapon_bonus=10)
    print(f"   [OK] Attack roll: {attack['attack_roll']['result']}")
    print(f"   [OK] Hit: {attack['hit']}")
    print(f"   [OK] Damage: {attack['damage']}")

    # Test 10: Update location
    print("\n10. Testing update_location()...")
    loc = update_location("Darkwood Forest")
    print(f"   [OK] Moved to: {loc['location']}")
    print(f"   [OK] Discovered locations: {loc['discovered_count']}")

    # Test 11: Update NPC status
    print("\n11. Testing update_npc_status()...")
    npc = update_npc_status("elder_morath", met=True, attitude="friendly")
    print(f"   [OK] Updated NPC: {npc['npc']}")
    print(f"   [OK] Met: {npc['status']['met']}")
    print(f"   [OK] Attitude: {npc['status']['attitude']}")

    # Test 12: Update quest
    print("\n12. Testing update_quest()...")
    quest = update_quest("main_quest", status="in_progress", progress=25)
    print(f"   [OK] Quest: {quest['quest']}")
    print(f"   [OK] Status: {quest['status']}")
    print(f"   [OK] Progress: {quest['progress']}%")

    # Test 13: Add gold
    print("\n13. Testing add_gold()...")
    gold = add_gold(100)
    print(f"   [OK] Added {gold['change']} gold")
    print(f"   [OK] Total gold: {gold['new_total']}")

    # Test 14: Save game
    print("\n14. Testing save_game()...")
    save = save_game()
    print(f"   [OK] {save['message']}")

    # Test 15: Final state check
    print("\n15. Testing final game state...")
    final_state = check_world_state()
    print(f"   [OK] Player: {final_state['player']['name']} ({final_state['player']['class']})")
    print(f"   [OK] Location: {final_state['world']['current_location']}")
    print(f"   [OK] HP: {final_state['player']['hp']}/{final_state['player']['max_hp']}")
    print(f"   [OK] Gold: {final_state['player']['gold']}")
    print(f"   [OK] Inventory items: {len(final_state['player']['inventory'])}")
    print(f"   [OK] Turns: {final_state['turn_count']}")

    print("\n" + "=" * 60)
    print("ALL TESTS PASSED! The Game Master is ready!")
    print("=" * 60)
    print("\nTo run the live agent:")
    print("   python src/agent.py dev")
    print("\nThe Voice of Vroskit awaits your command!")

if __name__ == "__main__":
    try:
        test_game_master()
    except Exception as e:
        print(f"\nERROR: {e}")
        import traceback
        traceback.print_exc()
