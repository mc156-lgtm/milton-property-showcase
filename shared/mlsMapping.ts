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
 * 
 * Example entries:
 * - Chelsea (Manhattan): Uses 'manNyNeighborhood' parameter
 * - Astoria (Queens): Uses 'cityName' parameter
 * - Williamsburg (Brooklyn): Uses 'manNyNeighborhood' parameter (special case)
 */
export const mlsMappings: Record<string, MLSMapping> = {
  // EXAMPLE: Manhattan neighborhood (uses manNyNeighborhood)
  'chelsea': {
    rebnySubdivision: 'Chelsea',
    onekeyNeighborhood: 'Chelsea',
    onekeyParamType: 'manNyNeighborhood'
  },
  
  // EXAMPLE: Queens neighborhood (uses cityName)
  'astoria': {
    rebnySubdivision: 'Astoria',
    onekeyNeighborhood: 'Astoria',
    onekeyParamType: 'cityName'
  },
  
  // EXAMPLE: Manhattan neighborhood (uses manNyNeighborhood)
  'washington-heights': {
    rebnySubdivision: 'Washington Heights',
    onekeyNeighborhood: 'Washington Heights',
    onekeyParamType: 'manNyNeighborhood'
  },
  
  // EXAMPLE: Brooklyn neighborhood that uses manNyNeighborhood (special case)
  'williamsburg': {
    rebnySubdivision: 'Williamsburg',
    onekeyNeighborhood: 'Williamsburg',
    onekeyParamType: 'manNyNeighborhood'
  },
  
  // EXAMPLE: Harlem (Manhattan, uses manNyNeighborhood)
  'harlem': {
    rebnySubdivision: 'Harlem',
    onekeyNeighborhood: 'Harlem',
    onekeyParamType: 'manNyNeighborhood'
  },
  
  // TODO: Add remaining 40+ neighborhoods here
  // Use the specification document to find correct REBNY subdivisions and OneKey neighborhoods
  // Remember to set the correct onekeyParamType for each neighborhood
  
  // Manhattan neighborhoods (most use 'manNyNeighborhood'):
  // - Upper West Side
  // - Upper East Side
  // - Midtown
  // - Greenwich Village
  // - SoHo
  // - Tribeca
  // - Battery Park City
  // - Financial District
  // - East Village
  // - West Village
  // - Inwood
  // - Murray Hill
  // - Gramercy Park
  // - Kips Bay
  // - Stuyvesant Town
  // - Yorkville
  // - Carnegie Hill
  // - Lenox Hill
  
  // Brooklyn neighborhoods (most use 'cityName', except Williamsburg):
  // - Park Slope
  // - Brooklyn Heights
  // - DUMBO
  // - Fort Greene
  // - Prospect Heights
  // - Crown Heights
  // - Bedford-Stuyvesant
  // - Bushwick
  // - Greenpoint
  // - Bay Ridge
  // - Sunset Park
  // - Bensonhurst
  
  // Queens neighborhoods (most use 'cityName'):
  // - Long Island City
  // - Sunnyside
  // - Woodside
  // - Jackson Heights
  // - Forest Hills
  // - Rego Park
  // - Flushing
  // - Bayside
  
  // Bronx neighborhoods (use 'cityName'):
  // - Riverdale
  // - Kingsbridge
  // - Fordham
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
