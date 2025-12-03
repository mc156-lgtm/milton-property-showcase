import re

# Read the mlsScripts.ts file
with open('shared/mlsScripts.ts', 'r') as f:
    content = f.read()

# Extract neighborhood mappings
pattern = r"'([a-z-]+)':\s*\{[^}]*rebnyScript:\s*\"[^\"]*a_subdivision:([^;\"]+);[^}]*(?:onekeyScript:\s*\"[^\"]*a_manNyNeighborhood:([^;\"]+);)?"

matches = re.findall(pattern, content, re.DOTALL)

print("=" * 100)
print("REBNY MLS AND ONEKEY MLS NEIGHBORHOOD SUBDIVISION MAPPINGS")
print("=" * 100)
print(f"\n{'Site Slug':<30} {'REBNY Subdivision':<35} {'OneKey manNyNeighborhood':<35}")
print("-" * 100)

for slug, rebny, onekey in matches:
    onekey_clean = onekey if onekey else "N/A"
    print(f"{slug:<30} {rebny:<35} {onekey_clean:<35}")

print("\n" + "=" * 100)
print(f"Total neighborhoods with IDX widgets: {len(matches)}")
print("=" * 100)
