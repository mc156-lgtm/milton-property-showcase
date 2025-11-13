/**
 * MLS Subdivision Mapping
 * Maps website neighborhood names to REBNY and OneKey MLS subdivision names
 */

export interface MLSMapping {
  rebnySubdivision: string | null;
  onekeyNeighborhood: string | null;
  onekeyParamType: 'manNyNeighborhood' | 'cityName' | null; // Which OneKey parameter to use
}

export const MLS_MAPPING: Record<string, MLSMapping> = {
  "astoria": {
    rebnySubdivision: "Astoria",
    onekeyNeighborhood: "Astoria",
    onekeyParamType: "cityName",
  },
  "bedford-stuyvesant": {
    rebnySubdivision: "Bedford-Stuyvesant",
    onekeyNeighborhood: "Bedford-Stuyvesant",
    onekeyParamType: "manNyNeighborhood",
  },
  "brooklyn-heights": {
    rebnySubdivision: "Brooklyn Heights",
    onekeyNeighborhood: "Brooklyn Heights",
    onekeyParamType: "manNyNeighborhood",
  },
  "carnegie-hill": {
    rebnySubdivision: "Carnegie Hill",
    onekeyNeighborhood: "Upper East Side",
    onekeyParamType: "manNyNeighborhood",
  },
  "carroll-gardens": {
    rebnySubdivision: "Carroll Gardens",
    onekeyNeighborhood: "Carroll Gardens",
    onekeyParamType: "manNyNeighborhood",
  },
  "chelsea": {
    rebnySubdivision: "Chelsea",
    onekeyNeighborhood: "Chelsea",
    onekeyParamType: "manNyNeighborhood",
  },
  "chinatown": {
    rebnySubdivision: "Chinatown",
    onekeyNeighborhood: "Chinatown",
    onekeyParamType: "cityName",
  },
  "cobble-hill": {
    rebnySubdivision: "Cobble Hill",
    onekeyNeighborhood: "Cobble Hill",
    onekeyParamType: "manNyNeighborhood",
  },
  "dumbo": {
    rebnySubdivision: "DUMBO",
    onekeyNeighborhood: "Dumbo",
    onekeyParamType: "manNyNeighborhood",
  },
  "east-village": {
    rebnySubdivision: "East Village",
    onekeyNeighborhood: "East Village",
    onekeyParamType: "manNyNeighborhood",
  },
  "elmhurst": {
    rebnySubdivision: "Elmhurst",
    onekeyNeighborhood: "Elmhurst",
    onekeyParamType: "manNyNeighborhood",
  },
  "financial-district": {
    rebnySubdivision: "Financial District",
    onekeyNeighborhood: "Financial District",
    onekeyParamType: "manNyNeighborhood",
  },
  "flushing": {
    rebnySubdivision: "Flushing",
    onekeyNeighborhood: "Flushing",
    onekeyParamType: "cityName",
  },
  "forest-hills": {
    rebnySubdivision: "Forest Hills",
    onekeyNeighborhood: "Forest Hills",
    onekeyParamType: "manNyNeighborhood",
  },
  "fort-greene": {
    rebnySubdivision: "Fort Greene",
    onekeyNeighborhood: "Fort Greene",
    onekeyParamType: "cityName",
  },
  "greenpoint": {
    rebnySubdivision: "Greenpoint",
    onekeyNeighborhood: "Greenpoint",
    onekeyParamType: "manNyNeighborhood",
  },
  "greenwich-village": {
    rebnySubdivision: "Greenwich Village",
    onekeyNeighborhood: "Greenwich Village",
    onekeyParamType: "manNyNeighborhood",
  },
  "hamilton-heights": {
    rebnySubdivision: "Hamilton Heights",
    onekeyNeighborhood: "Hamilton Heights",
    onekeyParamType: "manNyNeighborhood",
  },
  "harlem": {
    rebnySubdivision: "Harlem",
    onekeyNeighborhood: "Harlem",
    onekeyParamType: "cityName",
  },
  "hudson-heights": {
    rebnySubdivision: "Hudson Heights",
    onekeyNeighborhood: "Hudson Heights",
    onekeyParamType: "manNyNeighborhood",
  },
  "hudson-yards": {
    rebnySubdivision: "Hudson Yards",
    onekeyNeighborhood: "Hudson Yards",
    onekeyParamType: "cityName",
  },
  "inwood": {
    rebnySubdivision: "Inwood",
    onekeyNeighborhood: "Inwood",
    onekeyParamType: "manNyNeighborhood",
  },
  "jackson-heights": {
    rebnySubdivision: "Jackson Heights",
    onekeyNeighborhood: "Jackson Heights",
    onekeyParamType: "cityName",
  },
  "kew-gardens": {
    rebnySubdivision: "Kew Gardens",
    onekeyNeighborhood: "Kew Gardens",
    onekeyParamType: "cityName",
  },
  "lenox-hill": {
    rebnySubdivision: "Lenox Hill",
    onekeyNeighborhood: "Lenox Hill",
    onekeyParamType: "manNyNeighborhood",
  },
  "long-island-city": {
    rebnySubdivision: "Long Island City",
    onekeyNeighborhood: "Long Island City",
    onekeyParamType: "cityName",
  },
  "park-slope": {
    rebnySubdivision: "Park Slope",
    onekeyNeighborhood: "Park Slope",
    onekeyParamType: "manNyNeighborhood",
  },
  "prospect-heights": {
    rebnySubdivision: "Prospect Heights",
    onekeyNeighborhood: "Prospect Heights",
    onekeyParamType: "manNyNeighborhood",
  },
  "prospect-lefferts-gardens": {
    rebnySubdivision: "Prospect Lefferts Gardens",
    onekeyNeighborhood: "Prospect Lefferts Gardens",
    onekeyParamType: "manNyNeighborhood",
  },
  "prospect-park-south": {
    rebnySubdivision: "Prospect Park South",
    onekeyNeighborhood: "Prospect Park South",
    onekeyParamType: "manNyNeighborhood",
  },
  "rego-park": {
    rebnySubdivision: "Rego Park",
    onekeyNeighborhood: "Rego Park",
    onekeyParamType: "manNyNeighborhood",
  },
  "ridgewood": {
    rebnySubdivision: "Ridgewood",
    onekeyNeighborhood: "Ridgewood",
    onekeyParamType: "cityName",
  },
  "schuylerville": {
    rebnySubdivision: "10461",
    onekeyNeighborhood: "Schuylerville",
    onekeyParamType: "cityName",
  },
  "south-harlem": {
    rebnySubdivision: "South Harlem",
    onekeyNeighborhood: "South Harlem",
    onekeyParamType: "manNyNeighborhood",
  },
  "spuyten-duyvil": {
    rebnySubdivision: "Riverdale",
    onekeyNeighborhood: "Spuyten Duyvil",
    onekeyParamType: "manNyNeighborhood",
  },
  "sunnyside": {
    rebnySubdivision: "Sunnyside",
    onekeyNeighborhood: "Sunnyside",
    onekeyParamType: "cityName",
  },
  "sutton-place": {
    rebnySubdivision: "Sutton Place",
    onekeyNeighborhood: "Sutton Place",
    onekeyParamType: "manNyNeighborhood",
  },
  "throgs-neck": {
    rebnySubdivision: "10465",
    onekeyNeighborhood: "Throggs Neck",
    onekeyParamType: "manNyNeighborhood",
  },
  "tribeca": {
    rebnySubdivision: "Tribeca",
    onekeyNeighborhood: "Tribeca",
    onekeyParamType: "manNyNeighborhood",
  },
  "upper-east-side": {
    rebnySubdivision: "Upper East Side",
    onekeyNeighborhood: "Upper East Side",
    onekeyParamType: "manNyNeighborhood",
  },
  "upper-west-side": {
    rebnySubdivision: "Upper West Side",
    onekeyNeighborhood: "Upper West Side",
    onekeyParamType: "manNyNeighborhood",
  },
  "vinegar-hill": {
    rebnySubdivision: "Vinegar Hill",
    onekeyNeighborhood: "Vinegar Hill",
    onekeyParamType: "manNyNeighborhood",
  },
  "washington-heights": {
    rebnySubdivision: "Washington Heights",
    onekeyNeighborhood: "Washington Heights",
    onekeyParamType: "manNyNeighborhood",
  },
  "williamsburg": {
    rebnySubdivision: "Williamsburg",
    onekeyNeighborhood: "Williamsburg",
    onekeyParamType: "manNyNeighborhood",
  },
  "woodside": {
    rebnySubdivision: "Woodside",
    onekeyNeighborhood: "Woodside",
    onekeyParamType: "cityName",
  },
  "yorkville": {
    rebnySubdivision: "Yorkville",
    onekeyNeighborhood: "Yorkville",
    onekeyParamType: "manNyNeighborhood",
  },
};

export function getMLSMapping(slug: string): MLSMapping | null {
  return MLS_MAPPING[slug] || null;
}

export function hasMLSData(slug: string): boolean {
  const mapping = MLS_MAPPING[slug];
  return !!(mapping && (mapping.rebnySubdivision || mapping.onekeyNeighborhood));
}

