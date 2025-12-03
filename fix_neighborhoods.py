# Map of properties with incorrect neighborhoods to their correct ones
# Based on ZIP codes and street addresses

corrections = {
    # Madison properties
    182991: {"address": "7 East 32nd Street #8F", "zip": "10016", "correct": "Murray Hill"},
    192643: {"address": "7 East 32nd Street #7G", "zip": "10016", "correct": "Murray Hill"},
    192782: {"address": "7 East 32nd Street #5h", "zip": "10016", "correct": "Murray Hill"},
    197539: {"address": "7 East 32nd Street #4E", "zip": "10016", "correct": "Murray Hill"},
    197890: {"address": "7 East 32nd Street #3H", "zip": "10016", "correct": "Murray Hill"},
    197891: {"address": "7 East 32nd Street #6E", "zip": "10016", "correct": "Murray Hill"},
    200178: {"address": "7 East 32nd Street #8F", "zip": "10016", "correct": "Murray Hill"},
    200179: {"address": "7 East 32nd Street #3H", "zip": "10016", "correct": "Murray Hill"},
    200180: {"address": "7 East 32nd Street #4E", "zip": "10016", "correct": "Murray Hill"},
    
    # New York properties  
    186280: {"address": "241 West 13th Street #5", "zip": "10012", "correct": "Greenwich Village"},
    186284: {"address": "32 Joralemon STREET #D099", "zip": "11201", "correct": "Brooklyn Heights"},
    192785: {"address": "32 Joralemon STREET #126", "zip": "11201", "correct": "Brooklyn Heights"},
    192786: {"address": "32 Joralemon STREET #e143", "zip": "11201", "correct": "Brooklyn Heights"},
}

# Generate SQL UPDATE statements
print("-- Fix incorrectly assigned neighborhoods")
print()

for prop_id, data in corrections.items():
    print(f"-- {data['address']} (ZIP: {data['zip']})")
    print(f"UPDATE properties SET neighborhood = '{data['correct']}' WHERE id = {prop_id};")
    print()

print(f"-- Total: {len(corrections)} properties corrected")
