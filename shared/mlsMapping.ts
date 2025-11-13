/**
 * MLS Mapping Configuration
 * 
 * Maps NYC neighborhood slugs to their corresponding REBNY and OneKey MLS subdivision names.
 * This file is used by NeighborhoodDetail.tsx to load the correct MLS widgets for each neighborhood.
 * 
 * IMPORTANT: 
 * - REBNY subdivision names must match exactly from the REBNY subdivisions list
 * - OneKey neighborhood names must match exactly from OneKey's neighborhood lists
 * - OneKey has TWO parameter types:
 *   1. 'manNyNeighborhood' - for Manhattan + some Brooklyn neighborhoods (Williamsburg)
 *   2. 'cityName' - for most Queens, Brooklyn, and Bronx neighborhoods
 */

export interface MLSMapping {
  /** REBNY subdivision name (exact match from REBNY list) */
  rebnySubdivision?: string;
  
  /** OneKey MLS neighborhood name (exact match from OneKey list) */
  onekeyNeighborhood?: string;
  
  /** Which OneKey parameter to use: a_manNyNeighborhood or a_cityName */
  onekeyParamType: 'manNyNeighborhood' | 'cityName';
}

/**
 * Mapping of neighborhood slugs to MLS data
 */
export const mlsMappings: Record<string, MLSMapping> = {
  'riverdale': {
    rebnySubdivision: 'Riverdale',
    onekeyNeighborhood: 'Riverdale',
    onekeyParamType: 'manNyNeighborhood'
  },
  'bay-ridge': {
    rebnySubdivision: 'Bay Ridge',
    onekeyNeighborhood: 'Bay Ridge',
    onekeyParamType: 'manNyNeighborhood'
  },
  'bedford-stuyvesant': {
    rebnySubdivision: 'Bedford Stuyvesant',
    onekeyNeighborhood: 'Bedford-Stuyvesant',
    onekeyParamType: 'manNyNeighborhood'
  },
  'bensonhurst': {
    rebnySubdivision: 'Bensonhurst',
    onekeyNeighborhood: 'Bensonhurst',
    onekeyParamType: 'manNyNeighborhood'
  },
  'brooklyn-heights': {
    rebnySubdivision: 'Brooklyn Heights',
    onekeyNeighborhood: 'Brooklyn Heights',
    onekeyParamType: 'manNyNeighborhood'
  },
  'bushwick': {
    rebnySubdivision: 'Bushwick',
    onekeyNeighborhood: 'Bushwick',
    onekeyParamType: 'manNyNeighborhood'
  },
  'crown-heights': {
    rebnySubdivision: 'Crown Heights',
    onekeyNeighborhood: 'Crown Heights',
    onekeyParamType: 'manNyNeighborhood'
  },
  'dumbo': {
    rebnySubdivision: 'DUMBO',
    onekeyNeighborhood: 'Dumbo',
    onekeyParamType: 'manNyNeighborhood'
  },
  'fort-greene': {
    rebnySubdivision: 'Fort Greene',
    onekeyParamType: 'cityName'
  },
  'greenpoint': {
    rebnySubdivision: 'Greenpoint',
    onekeyNeighborhood: 'Greenpoint',
    onekeyParamType: 'manNyNeighborhood'
  },
  'park-slope': {
    rebnySubdivision: 'Park Slope',
    onekeyNeighborhood: 'Park Slope',
    onekeyParamType: 'manNyNeighborhood'
  },
  'prospect-heights': {
    rebnySubdivision: 'Prospect Heights',
    onekeyNeighborhood: 'Prospect Heights',
    onekeyParamType: 'manNyNeighborhood'
  },
  'sunset-park': {
    rebnySubdivision: 'Sunset Park',
    onekeyNeighborhood: 'Sunset Park',
    onekeyParamType: 'manNyNeighborhood'
  },
  'williamsburg': {
    rebnySubdivision: 'Williamsburg',
    onekeyNeighborhood: 'Williamsburg',
    onekeyParamType: 'manNyNeighborhood'
  },
  'battery-park-city': {
    rebnySubdivision: 'Battery Park City',
    onekeyNeighborhood: 'Battery Park City',
    onekeyParamType: 'manNyNeighborhood'
  },
  'central-harlem': {
    rebnySubdivision: 'Central Harlem',
    onekeyNeighborhood: 'Central Harlem',
    onekeyParamType: 'manNyNeighborhood'
  },
  'chelsea': {
    rebnySubdivision: 'Chelsea',
    onekeyNeighborhood: 'Chelsea',
    onekeyParamType: 'manNyNeighborhood'
  },
  'east-harlem': {
    rebnySubdivision: 'East Harlem',
    onekeyNeighborhood: 'East Harlem',
    onekeyParamType: 'manNyNeighborhood'
  },
  'east-village': {
    rebnySubdivision: 'East Village',
    onekeyNeighborhood: 'East Village',
    onekeyParamType: 'manNyNeighborhood'
  },
  'financial-district': {
    rebnySubdivision: 'Financial District',
    onekeyNeighborhood: 'Financial District',
    onekeyParamType: 'manNyNeighborhood'
  },
  'gramercy-park': {
    rebnySubdivision: 'Gramercy Park',
    onekeyNeighborhood: 'Gramercy Park',
    onekeyParamType: 'manNyNeighborhood'
  },
  'greenwich-village': {
    rebnySubdivision: 'Greenwich Village',
    onekeyNeighborhood: 'Greenwich Village',
    onekeyParamType: 'manNyNeighborhood'
  },
  'harlem': {
    rebnySubdivision: 'Harlem',
    onekeyParamType: 'cityName'
  },
  'inwood': {
    rebnySubdivision: 'Inwood',
    onekeyNeighborhood: 'Inwood',
    onekeyParamType: 'manNyNeighborhood'
  },
  'midtown': {
    rebnySubdivision: 'Midtown',
    onekeyNeighborhood: 'Midtown',
    onekeyParamType: 'manNyNeighborhood'
  },
  'soho': {
    rebnySubdivision: 'SoHo',
    onekeyNeighborhood: 'Soho',
    onekeyParamType: 'manNyNeighborhood'
  },
  'tribeca': {
    rebnySubdivision: 'TriBeCa',
    onekeyNeighborhood: 'Tribeca',
    onekeyParamType: 'manNyNeighborhood'
  },
  'upper-east-side': {
    rebnySubdivision: 'Upper East Side',
    onekeyNeighborhood: 'Upper East Side',
    onekeyParamType: 'manNyNeighborhood'
  },
  'upper-west-side': {
    rebnySubdivision: 'Upper West Side',
    onekeyNeighborhood: 'Upper West Side',
    onekeyParamType: 'manNyNeighborhood'
  },
  'washington-heights': {
    rebnySubdivision: 'Washington Heights',
    onekeyNeighborhood: 'Washington Heights',
    onekeyParamType: 'manNyNeighborhood'
  },
  'west-harlem': {
    rebnySubdivision: 'West Harlem',
    onekeyNeighborhood: 'West Harlem',
    onekeyParamType: 'manNyNeighborhood'
  },
  'west-village': {
    rebnySubdivision: 'West Village',
    onekeyNeighborhood: 'West Village',
    onekeyParamType: 'manNyNeighborhood'
  },
  'astoria': {
    rebnySubdivision: 'Astoria',
    onekeyNeighborhood: 'Astoria',
    onekeyParamType: 'cityName'
  },
  'bayside': {
    rebnySubdivision: 'Bayside',
    onekeyNeighborhood: 'Bayside',
    onekeyParamType: 'cityName'
  },
  'elmhurst': {
    rebnySubdivision: 'Elmhurst',
    onekeyNeighborhood: 'Elmhurst',
    onekeyParamType: 'manNyNeighborhood'
  },
  'flushing': {
    rebnySubdivision: 'Flushing',
    onekeyNeighborhood: 'Flushing',
    onekeyParamType: 'cityName'
  },
  'forest-hills': {
    rebnySubdivision: 'Forest Hills',
    onekeyNeighborhood: 'Forest Hills',
    onekeyParamType: 'manNyNeighborhood'
  },
  'jackson-heights': {
    rebnySubdivision: 'Jackson Heights',
    onekeyNeighborhood: 'Jackson Heights',
    onekeyParamType: 'cityName'
  },
  'kew-gardens': {
    rebnySubdivision: 'Kew Gardens',
    onekeyNeighborhood: 'Kew Gardens',
    onekeyParamType: 'cityName'
  },
  'long-island-city': {
    rebnySubdivision: 'Long Island City',
    onekeyNeighborhood: 'Long Island City',
    onekeyParamType: 'cityName'
  },
  'rego-park': {
    rebnySubdivision: 'Rego Park',
    onekeyNeighborhood: 'Rego Park',
    onekeyParamType: 'manNyNeighborhood'
  },
  'sunnyside': {
    rebnySubdivision: 'Sunnyside',
    onekeyNeighborhood: 'Sunnyside',
    onekeyParamType: 'cityName'
  },
  'woodside': {
    rebnySubdivision: 'Woodside',
    onekeyNeighborhood: 'Woodside',
    onekeyParamType: 'cityName'
  },
  'kips-bay': {
    rebnySubdivision: 'Kips Bay',
    onekeyNeighborhood: 'Kips Bay',
    onekeyParamType: 'manNyNeighborhood'
  },
  'murray-hill': {
    rebnySubdivision: 'Murray Hill',
    onekeyNeighborhood: 'Murray Hill',
    onekeyParamType: 'manNyNeighborhood'
  },
  'carnegie-hill': {
    rebnySubdivision: 'Carnegie Hill',
    onekeyNeighborhood: 'Carnegie Hill',
    onekeyParamType: 'manNyNeighborhood'
  },
  'lenox-hill': {
    rebnySubdivision: 'Lenox Hill',
    onekeyNeighborhood: 'Lenox Hill',
    onekeyParamType: 'manNyNeighborhood'
  },
  'yorkville': {
    rebnySubdivision: 'Yorkville',
    onekeyNeighborhood: 'Yorkville',
    onekeyParamType: 'manNyNeighborhood'
  },
};

/**
 * Check if a neighborhood has MLS data configured
 */
export function hasMLSData(slug: string): boolean {
  return slug in mlsMappings;
}

/**
 * Get MLS mapping for a neighborhood
 * Returns null if no mapping exists
 */
export function getMLSMapping(slug: string): MLSMapping | null {
  return mlsMappings[slug] || null;
}

/**
 * Get all neighborhoods with MLS data
 */
export function getNeighborhoodsWithMLSData(): string[] {
  return Object.keys(mlsMappings);
}

/**
 * Get statistics about MLS coverage
 */
export function getMLSCoverageStats() {
  const total = Object.keys(mlsMappings).length;
  let withBoth = 0;
  let rebnyOnly = 0;
  let onekeyOnly = 0;
  let manNyNeighborhood = 0;
  let cityName = 0;
  
  for (const mapping of Object.values(mlsMappings)) {
    if (mapping.rebnySubdivision && mapping.onekeyNeighborhood) {
      withBoth++;
    } else if (mapping.rebnySubdivision) {
      rebnyOnly++;
    } else if (mapping.onekeyNeighborhood) {
      onekeyOnly++;
    }
    
    if (mapping.onekeyParamType === 'manNyNeighborhood') {
      manNyNeighborhood++;
    } else {
      cityName++;
    }
  }
  
  return {
    total,
    withBoth,
    rebnyOnly,
    onekeyOnly,
    manNyNeighborhood,
    cityName
  };
}
