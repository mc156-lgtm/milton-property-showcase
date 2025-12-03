# Neighborhood Audit Report

**Total unique neighborhoods:** 48  
**Total properties with neighborhoods:** 818  
**Properties without neighborhoods:** 22 (840 total - 818 with neighborhoods)

## All Neighborhoods (Sorted by Property Count)

| # | Neighborhood | Properties | Potential Issues |
|---|---|---|---|
| 1 | Inwood | 153 | ✅ Standard |
| 2 | Washington Heights | 108 | ⚠️ Check for "Wash Hts", "Washington Hts" variations |
| 3 | Sunnyside | 66 | ✅ Standard |
| 4 | Riverdale | 55 | ✅ Standard |
| 5 | Rego Park | 34 | ✅ Standard |
| 6 | Hamilton Heights | 28 | ⚠️ Part of Harlem/Washington Heights area |
| 7 | Kew Gardens | 27 | ✅ Standard |
| 8 | Jackson Heights | 25 | ✅ Standard |
| 9 | Vinegar Hill | 24 | ✅ Standard |
| 10 | Astoria | 21 | ✅ Standard |
| 11 | Hudson Yards | 21 | ✅ Standard |
| 12 | Brooklyn Heights | 20 | ✅ Standard |
| 13 | Queens | 18 | ⚠️ Borough name - should be specific neighborhood |
| 14 | Forest Hills | 17 | ✅ Standard |
| 15 | Elmhurst | 16 | ✅ Standard |
| 16 | Upper East Side | 16 | ⚠️ Check for "UES", "Upper Eastside" variations |
| 17 | Murray Hill | 15 | ✅ Standard |
| 18 | Throgs Neck | 14 | ✅ Standard |
| 19 | Ridgewood | 13 | ✅ Standard |
| 20 | New York | 13 | ⚠️ City name - should be specific neighborhood |
| 21 | Hudson Heights | 12 | ⚠️ Part of Washington Heights |
| 22 | Flushing | 11 | ✅ Standard |
| 23 | Midtown West | 10 | ⚠️ Check for "Midtown", "Hell's Kitchen" variations |
| 24 | Lenox Hill | 9 | ✅ Standard |
| 25 | Woodhaven | 7 | ✅ Standard |
| 26 | South Harlem | 7 | ⚠️ Should consolidate with "Harlem" (4 properties) |
| 27 | West Village | 6 | ⚠️ Check for "Greenwich Village", "The Village" variations |
| 28 | Brooklyn | 5 | ⚠️ Borough name - should be specific neighborhood |
| 29 | Chinatown | 5 | ✅ Standard |
| 30 | Gramercy Park | 4 | ⚠️ Check for "Gramercy" variation |
| 31 | Bronx | 4 | ⚠️ Borough name - should be specific neighborhood |
| 32 | Carnegie Hill | 4 | ✅ Standard |
| 33 | Harlem | 4 | ⚠️ Should consolidate with "South Harlem" (7 properties) |
| 34 | Upper West Side | 3 | ⚠️ Check for "UWS", "Upper Westside" variations |
| 35 | Yorkville | 3 | ✅ Standard |
| 36 | Tribeca | 3 | ⚠️ Check for "TriBeCa", "Triangle Below Canal" variations |
| 37 | Chelsea | 3 | ✅ Standard |
| 38 | Schuylerville | 2 | ✅ Standard |
| 39 | Long Island City | 2 | ⚠️ Check for "LIC" variation |
| 40 | Bayside | 2 | ✅ Standard |
| 41 | Woodside | 1 | ✅ Standard |
| 42 | Haverstraw | 1 | ⚠️ Not NYC - Rockland County |
| 43 | Prospect Park South | 1 | ✅ Standard |
| 44 | Prospect Lefferts Gardens | 1 | ✅ Standard |
| 45 | Sutton Place | 1 | ✅ Standard |
| 46 | White Plains | 1 | ⚠️ Not NYC - Westchester County |
| 47 | Woodlawn | 1 | ✅ Standard |
| 48 | East Village | 1 | ⚠️ Check for "EV", "East Vill" variations |

## Identified Issues to Fix

### 1. **Harlem Consolidation**
- "South Harlem" (7) + "Harlem" (4) = **11 properties total**
- **Recommendation:** Consolidate to "Harlem"

### 2. **Hudson Heights**
- "Hudson Heights" (12) is part of Washington Heights
- **Recommendation:** Keep separate (it's a distinct sub-neighborhood)

### 3. **Borough Names (Not Specific Neighborhoods)**
- "Queens" (18 properties)
- "New York" (13 properties)
- "Brooklyn" (5 properties)
- "Bronx" (4 properties)
- **Recommendation:** These need manual review to assign proper neighborhoods

### 4. **Non-NYC Locations**
- "Haverstraw" (1) - Rockland County, NY
- "White Plains" (1) - Westchester County, NY
- **Recommendation:** Keep as-is (valid locations)

### 5. **Potential Abbreviation Variations**
Need to check CSV for:
- Washington Heights vs Wash Hts vs Washington Hts
- Upper East Side vs UES
- Upper West Side vs UWS
- Long Island City vs LIC
- Tribeca vs TriBeCa

## Next Steps

1. Check CSV source data for abbreviation variations
2. Create consolidation mapping
3. Update properties with standardized names
4. Verify all updates
