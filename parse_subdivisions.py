import re

with open('shared/mlsScripts.ts', 'r') as f:
    content = f.read()

# Find all neighborhood entries
neighborhoods = []

# Pattern to match each neighborhood block
pattern = r"'([a-z-]+)':\s*\{([^}]+)\}"

for match in re.finditer(pattern, content):
    slug = match.group(1)
    block = match.group(2)
    
    # Extract REBNY subdivision
    rebny_match = re.search(r'a_subdivision:([^;"]+)', block)
    rebny = rebny_match.group(1).strip() if rebny_match else None
    
    # Extract OneKey neighborhood
    onekey_match = re.search(r'a_manNyNeighborhood:([^;"]+)', block)
    onekey = onekey_match.group(1).strip() if onekey_match else None
    
    neighborhoods.append((slug, rebny, onekey))

# Print table
print("=" * 110)
print(f"{'Site Slug':<35} {'REBNY Subdivision':<35} {'OneKey Neighborhood':<35}")
print("=" * 110)

for slug, rebny, onekey in sorted(neighborhoods):
    rebny_str = rebny if rebny else "N/A"
    onekey_str = onekey if onekey else "N/A"
    print(f"{slug:<35} {rebny_str:<35} {onekey_str:<35}")

print("=" * 110)
print(f"Total: {len(neighborhoods)} neighborhoods")
