import re

# Read MLS scripts
with open('shared/mlsScripts.ts', 'r') as f:
    content = f.read()

mls_data = {}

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
    
    mls_data[slug] = {
        'rebny': rebny,
        'onekey_nbhd': onekey_neighborhood,
        'onekey_city': onekey_city
    }

# Database neighborhoods (from your site)
db_neighborhoods = [
    ("schuylerville", "Schuylerville", "Bronx"),
    ("spuyten-duyvil", "Spuyten Duyvil", "Bronx"),
    ("throgs-neck", "Throgs Neck", "Bronx"),
    ("bedford-stuyvesant", "Bedford-Stuyvesant (Bed-Stuy)", "Brooklyn"),
    ("brooklyn-heights", "Brooklyn Heights", "Brooklyn"),
    ("carroll-gardens", "Carroll Gardens", "Brooklyn"),
    ("cobble-hill", "Cobble Hill", "Brooklyn"),
    ("dumbo", "DUMBO", "Brooklyn"),
    ("fort-greene", "Fort Greene", "Brooklyn"),
    ("greenpoint", "Greenpoint", "Brooklyn"),
    ("park-slope", "Park Slope", "Brooklyn"),
    ("prospect-heights", "Prospect Heights", "Brooklyn"),
    ("prospect-lefferts-gardens", "Prospect Lefferts Gardens", "Brooklyn"),
    ("prospect-park-south", "Prospect Park South", "Brooklyn"),
    ("vinegar-hill", "Vinegar Hill", "Brooklyn"),
    ("williamsburg", "Williamsburg", "Brooklyn"),
    ("carnegie-hill", "Carnegie Hill", "Manhattan"),
    ("chelsea", "Chelsea", "Manhattan"),
    ("chinatown", "Chinatown", "Manhattan"),
    ("east-village", "East Village", "Manhattan"),
    ("financial-district", "Financial District (FiDi)", "Manhattan"),
    ("greenwich-village", "Greenwich Village", "Manhattan"),
    ("hamilton-heights", "Hamilton Heights", "Manhattan"),
    ("harlem", "Harlem", "Manhattan"),
    ("hudson-heights", "Hudson Heights", "Manhattan"),
    ("hudson-yards", "Hudson Yards", "Manhattan"),
    ("inwood", "Inwood", "Manhattan"),
    ("lenox-hill", "Lenox Hill", "Manhattan"),
    ("madison", "Madison", "Manhattan"),
    ("new-york", "New York", "Manhattan"),
    ("south-harlem", "South Harlem", "Manhattan"),
    ("sutton-place", "Sutton Place", "Manhattan"),
    ("tribeca", "Tribeca", "Manhattan"),
    ("upper-east-side", "Upper East Side", "Manhattan"),
    ("upper-west-side", "Upper West Side", "Manhattan"),
    ("washington-heights", "Washington Heights", "Manhattan"),
    ("yorkville", "Yorkville", "Manhattan"),
    ("astoria", "Astoria", "Queens"),
    ("elmhurst", "Elmhurst", "Queens"),
    ("flushing", "Flushing", "Queens"),
    ("forest-hills", "Forest Hills", "Queens"),
    ("jackson-heights", "Jackson Heights", "Queens"),
    ("kew-gardens", "Kew Gardens", "Queens"),
    ("long-island-city", "Long Island City (LIC)", "Queens"),
    ("rego-park", "Rego Park", "Queens"),
    ("ridgewood", "Ridgewood", "Queens"),
    ("sunnyside", "Sunnyside", "Queens"),
    ("woodside", "Woodside", "Queens"),
]

# Print comprehensive table
print("=" * 165)
print(f"{'Site Name':<35} {'Slug':<30} {'Borough':<12} {'REBNY':<25} {'OneKey Nbhd':<25} {'OneKey City':<25}")
print("=" * 165)

for slug, name, borough in sorted(db_neighborhoods, key=lambda x: (x[2], x[1])):
    mls = mls_data.get(slug, {})
    rebny = mls.get('rebny') or '❌ MISSING'
    onekey_nbhd = mls.get('onekey_nbhd') or '-'
    onekey_city = mls.get('onekey_city') or '-'
    
    # Mark if not configured
    if rebny == '❌ MISSING':
        onekey_nbhd = '❌ MISSING'
        onekey_city = '❌ MISSING'
    
    print(f"{name:<35} {slug:<30} {borough:<12} {rebny:<25} {onekey_nbhd:<25} {onekey_city:<25}")

print("=" * 165)
print(f"\nTotal neighborhoods on site: {len(db_neighborhoods)}")
print(f"Configured with IDX widgets: {sum(1 for slug, _, _ in db_neighborhoods if slug in mls_data)}")
print(f"Missing IDX widgets: {sum(1 for slug, _, _ in db_neighborhoods if slug not in mls_data)}")
