# Neighborhoods on the /neighborhoods page
page_neighborhoods = [
    "carnegie-hill", "chelsea", "chinatown", "east-village", "financial-district",
    "greenwich-village", "hamilton-heights", "harlem", "hudson-heights", "hudson-yards",
    "inwood", "lenox-hill", "madison", "new-york", "south-harlem", "sutton-place",
    "tribeca", "upper-east-side", "upper-west-side", "washington-heights", "yorkville",
    "bedford-stuyvesant", "brooklyn-heights", "carroll-gardens", "cobble-hill",
    "dumbo", "fort-greene", "greenpoint", "park-slope", "prospect-heights",
    "prospect-lefferts-gardens", "prospect-park-south", "vinegar-hill", "williamsburg",
    "astoria", "elmhurst", "flushing", "forest-hills", "jackson-heights", "kew-gardens",
    "long-island-city", "rego-park", "ridgewood", "sunnyside", "woodside",
    "schuylerville", "spuyten-duyvil", "throgs-neck"
]

# Neighborhoods with IDX widgets (from mlsScripts.ts)
idx_neighborhoods = [
    "astoria", "battery-park-city", "bay-ridge", "bayside", "bedford-stuyvesant",
    "bensonhurst", "brooklyn-heights", "bushwick", "carnegie-hill", "central-harlem",
    "chelsea", "crown-heights", "dumbo", "east-harlem", "east-village", "elmhurst",
    "financial-district", "flushing", "forest-hills", "fort-greene", "gramercy-park",
    "greenpoint", "greenwich-village", "harlem", "inwood", "jackson-heights",
    "kew-gardens", "kips-bay", "lenox-hill", "long-island-city", "midtown",
    "murray-hill", "park-slope", "prospect-heights", "rego-park", "riverdale",
    "soho", "sunnyside", "sunset-park", "tribeca", "upper-east-side",
    "upper-west-side", "washington-heights", "west-harlem", "west-village",
    "williamsburg", "woodside", "yorkville"
]

# Normalize page neighborhoods for comparison
page_set = set(n.lower().replace(" ", "-").replace("(", "").replace(")", "").replace("bed-stuy", "bedford-stuyvesant").replace("fidi", "financial-district").replace("lic", "long-island-city") for n in page_neighborhoods)
idx_set = set(idx_neighborhoods)

# Find neighborhoods on page WITH IDX widgets
on_page_with_idx = sorted(page_set & idx_set)

# Find neighborhoods on page WITHOUT IDX widgets  
on_page_without_idx = sorted(page_set - idx_set)

# Find neighborhoods WITH IDX widgets but NOT on page
has_idx_not_on_page = sorted(idx_set - page_set)

print("=" * 80)
print("NEIGHBORHOODS ON PAGE WITH IDX WIDGETS")
print("=" * 80)
print(f"Total: {len(on_page_with_idx)}\n")
for n in on_page_with_idx:
    print(f"  ✅ {n}")

print("\n" + "=" * 80)
print("NEIGHBORHOODS ON PAGE WITHOUT IDX WIDGETS")
print("=" * 80)
print(f"Total: {len(on_page_without_idx)}\n")
for n in on_page_without_idx:
    print(f"  ❌ {n}")

print("\n" + "=" * 80)
print("NEIGHBORHOODS WITH IDX WIDGETS BUT NOT ON PAGE")
print("=" * 80)
print(f"Total: {len(has_idx_not_on_page)}\n")
for n in has_idx_not_on_page:
    print(f"  🔍 {n}")
