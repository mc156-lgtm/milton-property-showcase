import re

with open('shared/mlsScripts.ts', 'r') as f:
    content = f.read()

neighborhoods = []

# Pattern to match each neighborhood block
pattern = r"'([a-z-]+)':\s*\{([^}]+)\}"

for match in re.finditer(pattern, content):
    slug = match.group(1)
    block = match.group(2)
    
    # Extract REBNY subdivision
    rebny_match = re.search(r'a_subdivision:([^;"]+)', block)
    rebny = rebny_match.group(1).strip() if rebny_match else None
    
    # Extract OneKey manNyNeighborhood
    onekey_neighborhood_match = re.search(r'a_manNyNeighborhood:([^;"]+)', block)
    onekey_neighborhood = onekey_neighborhood_match.group(1).strip() if onekey_neighborhood_match else None
    
    # Extract OneKey cityName
    onekey_city_match = re.search(r'a_cityName:([^;"]+)', block)
    onekey_city = onekey_city_match.group(1).strip() if onekey_city_match else None
    
    neighborhoods.append((slug, rebny, onekey_neighborhood, onekey_city))

# Print table
print("=" * 130)
print(f"{'Site Slug':<30} {'REBNY Subdivision':<30} {'OneKey Neighborhood':<30} {'OneKey City':<30}")
print("=" * 130)

for slug, rebny, onekey_nbhd, onekey_city in sorted(neighborhoods):
    rebny_str = rebny if rebny else "N/A"
    onekey_nbhd_str = onekey_nbhd if onekey_nbhd else "N/A"
    onekey_city_str = onekey_city if onekey_city else "N/A"
    print(f"{slug:<30} {rebny_str:<30} {onekey_nbhd_str:<30} {onekey_city_str:<30}")

print("=" * 130)
print(f"Total: {len(neighborhoods)} neighborhoods")
print("\nOneKey uses:")
print(f"  - manNyNeighborhood: {sum(1 for _, _, n, _ in neighborhoods if n)} neighborhoods")
print(f"  - cityName: {sum(1 for _, _, _, c in neighborhoods if c)} neighborhoods")
print(f"  - Neither (REBNY only): {sum(1 for _, _, n, c in neighborhoods if not n and not c)} neighborhoods")
