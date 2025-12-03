import json

# Neighborhoods shown on the page
page_neighborhoods = [
    "Carnegie Hill", "Chelsea", "Chinatown", "East Village", "Financial District (FiDi)",
    "Greenwich Village", "Hamilton Heights", "Harlem", "Hudson Heights", "Hudson Yards",
    "Inwood", "Lenox Hill", "Madison", "New York", "South Harlem", "Sutton Place",
    "Tribeca", "Upper East Side", "Upper West Side", "Washington Heights", "Yorkville",
    "Bedford-Stuyvesant (Bed-Stuy)", "Brooklyn Heights", "Carroll Gardens", "Cobble Hill",
    "DUMBO", "Fort Greene", "Greenpoint", "Park Slope", "Prospect Heights",
    "Prospect Lefferts Gardens", "Prospect Park South", "Vinegar Hill", "Williamsburg",
    "Astoria", "Elmhurst", "Flushing", "Forest Hills", "Jackson Heights", "Kew Gardens",
    "Long Island City (LIC)", "Rego Park", "Ridgewood", "Sunnyside", "Woodside",
    "Schuylerville", "Spuyten Duyvil", "Throgs Neck"
]

print(f"Total neighborhoods on page: {len(page_neighborhoods)}")
print("\nNeighborhoods listed on page:")
for n in sorted(page_neighborhoods):
    print(f"  - {n}")
