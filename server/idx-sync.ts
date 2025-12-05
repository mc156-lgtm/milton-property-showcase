/**
 * IDX Broker Sync Service
 * Syncs ALL properties data from IDX Broker to local database
 */

import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema";
import { getIDXClient, type IDXBrokerClient } from "./idx-broker";
import { eq } from "drizzle-orm";

const db = drizzle(process.env.DATABASE_URL!);

function slugify(text: string): string {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

interface SyncResult {
  success: boolean;
  imported: number;
  updated: number;
  skipped: number;
  errors: string[];
}

/**
 * Helper to safely get value from IDX property
 */
function getIdxValue(idxProp: any, ...keys: string[]): any {
  for (const key of keys) {
    if (idxProp[key] !== undefined && idxProp[key] !== null && idxProp[key] !== '') {
      return idxProp[key];
    }
  }
  return null;
}

/**
 * Helper to convert value to number
 */
function toNumber(value: any): number | null {
  if (value === null || value === undefined || value === '') return null;
  const num = Number(value);
  return isNaN(num) ? null : num;
}

/**
 * Helper to convert value to boolean (tinyint)
 */
function toBoolean(value: any): number {
  if (value === null || value === undefined) return 0;
  if (typeof value === 'boolean') return value ? 1 : 0;
  if (typeof value === 'string') {
    const lower = value.toLowerCase();
    return (lower === 'yes' || lower === 'true' || lower === '1') ? 1 : 0;
  }
  return value ? 1 : 0;
}

/**
 * Extract ALL images from IDX property
 */
function extractAllImages(idxProp: any): string[] {
  const images: string[] = [];
  
  // Try different image field formats
  if (idxProp.image && typeof idxProp.image === 'object') {
    Object.values(idxProp.image).forEach((img: any) => {
      if (typeof img === 'string') {
        images.push(img);
      } else if (img?.url) {
        images.push(img.url);
      } else if (img?.large) {
        images.push(img.large);
      } else if (img?.medium) {
        images.push(img.medium);
      }
    });
  }
  
  // Try images array
  if (Array.isArray(idxProp.images)) {
    idxProp.images.forEach((img: any) => {
      if (typeof img === 'string') {
        images.push(img);
      } else if (img?.url) {
        images.push(img.url);
      }
    });
  }
  
  // Try media array
  if (Array.isArray(idxProp.media)) {
    idxProp.media.forEach((media: any) => {
      if (media?.type === 'image' && media?.url) {
        images.push(media.url);
      }
    });
  }
  
  // Try single image field
  if (idxProp.imageURL) {
    images.push(idxProp.imageURL);
  }
  
  // Remove duplicates
  return Array.from(new Set(images));
}

/**
 * Sync featured properties from IDX Broker
 */
export async function syncFeaturedProperties(): Promise<SyncResult> {
  const client = getIDXClient();
  
  if (!client) {
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: ['IDX Broker API key not configured']
    };
  }

  const result: SyncResult = {
    success: true,
    imported: 0,
    updated: 0,
    skipped: 0,
    errors: []
  };

  try {
    console.log('[IDX Sync] Fetching featured properties...');
    const response = await client.getFeaturedProperties();
    
    console.log('[IDX Sync] Raw response type:', typeof response);
    console.log('[IDX Sync] Response keys:', response ? Object.keys(response) : 'null');
    
    // Handle object response - IDX Broker often wraps data in an object
    let idxProperties: any[] = [];
    
    if (Array.isArray(response)) {
      idxProperties = response;
    } else if (response && typeof response === 'object') {
      // Try common property array keys
      const possibleKeys = ['data', 'properties', 'results', 'listings'];
      for (const key of possibleKeys) {
        if (Array.isArray(response[key])) {
          idxProperties = response[key];
          console.log(`[IDX Sync] Found properties array in response.${key}`);
          break;
        }
      }
      
      // If still no array found, try to convert object values to array
      if (idxProperties.length === 0) {
        const values = Object.values(response);
        if (values.length > 0 && typeof values[0] === 'object') {
          idxProperties = values;
          console.log('[IDX Sync] Converted object values to array');
        }
      }
    }
    
    if (idxProperties.length === 0) {
      console.error('[IDX Sync] Could not extract properties from response');
      return {
        success: false,
        imported: 0,
        updated: 0,
        skipped: 0,
        errors: [`Invalid API response: expected array, got ${typeof response}. Response keys: ${response ? Object.keys(response).join(', ') : 'none'}`]
      };
    }
    
    console.log(`[IDX Sync] Found ${idxProperties.length} featured properties`);

    for (const idxProp of idxProperties) {
      try {
        await syncProperty(idxProp, result);
      } catch (error: any) {
        result.errors.push(`Failed to sync ${idxProp.address}: ${error.message}`);
        result.skipped++;
      }
    }

    console.log('[IDX Sync] Sync complete:', result);
    return result;
  } catch (error: any) {
    console.error('[IDX Sync] Sync failed:', error);
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: [error.message]
    };
  }
}

/**
 * Sync a single property - NOW IMPORTS ALL FIELDS
 */
async function syncProperty(idxProp: any, result: SyncResult): Promise<void> {
  // Log all available fields for first property
  if (result.imported === 0 && result.updated === 0) {
    console.log('[IDX Sync] Available fields in IDX property:', Object.keys(idxProp));
    console.log('[IDX Sync] Sample property data:', JSON.stringify(idxProp, null, 2));
  }
  
  const slug = slugify(`${idxProp.address} ${idxProp.city}`);
  
  // Check if property already exists
  const existing = await db
    .select()
    .from(properties)
    .where(eq(properties.slug, slug))
    .limit(1);

  // Extract ALL images
  const images = extractAllImages(idxProp);
  console.log(`[IDX Sync] Extracted ${images.length} images for ${idxProp.address}`);

  // Determine property status
  const status = getIdxValue(idxProp, 'propStatus', 'status', 'listingStatus') || 'active';
  const statusLower = String(status).toLowerCase();
  const rented = statusLower.includes('sold') || statusLower.includes('rented') || statusLower.includes('closed') ? 1 : 0;

  // Parse available date
  let availableDate = null;
  const availableDateStr = getIdxValue(idxProp, 'availableDate', 'dateAvailable', 'occupancyDate');
  if (availableDateStr) {
    const parsed = new Date(availableDateStr);
    if (!isNaN(parsed.getTime())) {
      availableDate = parsed;
    }
  }

  // Prepare comprehensive property data - MAP ALL FIELDS
  const propertyData: any = {
    slug,
    
    // Basic Info
    address: `${idxProp.address}, ${idxProp.city}`,
    buildingAddress: getIdxValue(idxProp, 'address', 'streetAddress') || "",
    unit: getIdxValue(idxProp, 'unit', 'unitNumber', 'aptNumber') || "",
    neighborhood: getIdxValue(idxProp, 'city', 'neighborhood', 'area') || "",
    borough: getIdxValue(idxProp, 'county', 'borough', 'countyOrParish') || "",
    zipcode: getIdxValue(idxProp, 'zipcode', 'zip', 'postalCode') || "",
    
    // Location
    latitude: getIdxValue(idxProp, 'latitude', 'lat') || "",
    longitude: getIdxValue(idxProp, 'longitude', 'lng', 'lon') || "",
    
    // Pricing
    price: toNumber(getIdxValue(idxProp, 'listPrice', 'price', 'askingPrice')) || 0,
    monthlyFees: toNumber(getIdxValue(idxProp, 'hoaFees', 'maintenance', 'monthlyFees', 'condoFee')),
    annualTaxes: toNumber(getIdxValue(idxProp, 'taxes', 'taxAnnualAmount', 'annualTaxes')),
    securityDeposit: toNumber(getIdxValue(idxProp, 'securityDeposit', 'deposit')),
    brokerFee: getIdxValue(idxProp, 'brokerFee', 'agentFee', 'commission'),
    
    // Property Details
    bedrooms: String(getIdxValue(idxProp, 'bedrooms', 'beds', 'bedroomCount') || 0),
    bathrooms: String(getIdxValue(idxProp, 'totalBaths', 'bathrooms', 'baths', 'bathroomCount') || 0),
    halfBathrooms: String(getIdxValue(idxProp, 'halfBaths', 'partialBaths') || ""),
    squareFeet: toNumber(getIdxValue(idxProp, 'sqFt', 'squareFeet', 'livingArea', 'sqft')),
    lotSize: getIdxValue(idxProp, 'lotSizeArea', 'lotSize', 'landArea'),
    floor: getIdxValue(idxProp, 'floorNumber', 'floor', 'level'),
    buildingFloors: toNumber(getIdxValue(idxProp, 'totalFloors', 'buildingFloors', 'stories')),
    roomCount: getIdxValue(idxProp, 'roomCount', 'totalRooms'),
    
    // Property Type & Status
    rented,
    status: String(status),
    listingType: getIdxValue(idxProp, 'listingType', 'transactionType') || "rental",
    propertyType: (getIdxValue(idxProp, 'propType', 'propertyType', 'type') || "apartment").toLowerCase(),
    active: rented ? 0 : 1,
    featured: toBoolean(getIdxValue(idxProp, 'featured', 'isFeatured')),
    
    // Media
    images: JSON.stringify(images),
    localImages: JSON.stringify([]),
    localImage: images[0] || "",
    videoUrl: getIdxValue(idxProp, 'virtualTourURL', 'videoUrl', 'tourURL') || "",
    matterportUrl: getIdxValue(idxProp, 'matterportURL', 'threeDTourURL') || "",
    hasVirtualTour: (getIdxValue(idxProp, 'virtualTourURL', 'videoUrl', 'matterportURL', 'tourURL') ? 1 : 0),
    
    // Description
    description: getIdxValue(idxProp, 'remarksConcat', 'description', 'publicRemarks', 'remarks') || `Beautiful property at ${idxProp.address}`,
    
    // Amenities & Features (stored as JSON)
    amenities: JSON.stringify([]),
    features: JSON.stringify([]),
    transitStations: JSON.stringify([]),
    rentalHistory: JSON.stringify([]),
    nearbyPlaces: JSON.stringify([]),
    
    // Dates
    daysOnMarket: toNumber(getIdxValue(idxProp, 'daysOnMarket', 'dom', 'cdom')),
    yearBuilt: toNumber(getIdxValue(idxProp, 'yearBuilt', 'constructionYear')),
    availableDate,
    closedDate: null,
    
    // IDX Identifiers
    mlsNumber: getIdxValue(idxProp, 'mlsNumber', 'mlsNum', 'listingNumber'),
    idxID: getIdxValue(idxProp, 'idxID', 'id'),
    listingID: getIdxValue(idxProp, 'listingID', 'listingId'),
    
    // Agent Info
    agentName: getIdxValue(idxProp, 'listingAgent', 'agentName', 'agent'),
    officeName: getIdxValue(idxProp, 'listingOffice', 'officeName', 'brokerage'),
    
    // Building Features
    hasElevator: toBoolean(getIdxValue(idxProp, 'elevator', 'hasElevator')),
    hasDoorman: toBoolean(getIdxValue(idxProp, 'doorman', 'hasDoorman')),
    hasConcierge: toBoolean(getIdxValue(idxProp, 'concierge', 'hasConcierge')),
    hasGym: toBoolean(getIdxValue(idxProp, 'gym', 'fitness', 'hasGym', 'fitnessCenter')),
    hasPool: toBoolean(getIdxValue(idxProp, 'pool', 'hasPool', 'swimmingPool')),
    hasStorage: toBoolean(getIdxValue(idxProp, 'storage', 'hasStorage')),
    hasOutdoorSpace: toBoolean(getIdxValue(idxProp, 'terrace', 'balcony', 'patio', 'deck', 'outdoorSpace')),
    hasBasement: toBoolean(getIdxValue(idxProp, 'basement', 'hasBasement')),
    hasAttic: toBoolean(getIdxValue(idxProp, 'attic', 'hasAttic')),
    
    // Parking
    parking: getIdxValue(idxProp, 'parking', 'parkingFeatures'),
    parkingSpaces: toNumber(getIdxValue(idxProp, 'parkingSpaces', 'garageSpaces')),
    
    // Systems
    heatingType: getIdxValue(idxProp, 'heating', 'heatingType'),
    coolingType: getIdxValue(idxProp, 'cooling', 'coolingType', 'airConditioning'),
    laundryType: getIdxValue(idxProp, 'laundry', 'laundryFeatures'),
    
    // Policies
    petsAllowed: toBoolean(getIdxValue(idxProp, 'pets', 'petsAllowed', 'petPolicy')),
    furnished: toBoolean(getIdxValue(idxProp, 'furnished', 'isFurnished')),
    utilitiesIncluded: getIdxValue(idxProp, 'utilities', 'utilitiesIncluded'),
    leaseTerms: getIdxValue(idxProp, 'leaseLength', 'leaseTerms', 'leaseTerm'),
    
    // View & Exposure
    viewType: getIdxValue(idxProp, 'view', 'viewType', 'viewDescription'),
    exposure: getIdxValue(idxProp, 'exposure', 'direction'),
    
    // Scores
    walkScore: toNumber(getIdxValue(idxProp, 'walkScore')),
    transitScore: toNumber(getIdxValue(idxProp, 'transitScore')),
    bikeScore: toNumber(getIdxValue(idxProp, 'bikeScore')),
    
    // Location Details
    schoolDistrict: getIdxValue(idxProp, 'school', 'schoolDistrict', 'elementarySchool'),
    subdivision: getIdxValue(idxProp, 'subdivision', 'development'),
    zoning: getIdxValue(idxProp, 'zoning'),
    
    // Construction
    constructionType: getIdxValue(idxProp, 'construction', 'constructionType'),
    roofType: getIdxValue(idxProp, 'roof', 'roofType'),
    foundationType: getIdxValue(idxProp, 'foundation', 'foundationType'),
    fireplaceCount: toNumber(getIdxValue(idxProp, 'fireplace', 'fireplaces', 'fireplaceCount')),
    
    // Special Features
    isWaterfront: toBoolean(getIdxValue(idxProp, 'waterfront', 'isWaterfront')),
    isGated: toBoolean(getIdxValue(idxProp, 'gatedCommunity', 'isGated', 'gated')),
    
    // Store complete raw data for reference
    idxRawData: JSON.stringify(idxProp),
  };

  if (existing.length > 0) {
    // Update existing property
    await db
      .update(properties)
      .set(propertyData)
      .where(eq(properties.id, existing[0].id));
    
    result.updated++;
    console.log(`[IDX Sync] Updated: ${idxProp.address} (${images.length} images)`);
  } else {
    // Insert new property
    await db.insert(properties).values(propertyData);
    
    result.imported++;
    console.log(`[IDX Sync] Imported: ${idxProp.address} (${images.length} images)`);
  }
}

/**
 * Sync properties by search criteria
 */
export async function syncPropertiesBySearch(filters: {
  city?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
}): Promise<SyncResult> {
  const client = getIDXClient();
  
  if (!client) {
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: ['IDX Broker API key not configured']
    };
  }

  const result: SyncResult = {
    success: true,
    imported: 0,
    updated: 0,
    skipped: 0,
    errors: []
  };

  try {
    console.log('[IDX Sync] Searching properties with filters:', filters);
    const response = await client.searchProperties(filters);
    
    // Validate response is an array
    if (!response || !Array.isArray(response)) {
      console.error('[IDX Sync] Invalid response format:', response);
      return {
        success: false,
        imported: 0,
        updated: 0,
        skipped: 0,
        errors: [`Invalid API response: expected array, got ${typeof response}`]
      };
    }
    
    const idxProperties = response;
    console.log(`[IDX Sync] Found ${idxProperties.length} properties`);

    for (const idxProp of idxProperties) {
      try {
        await syncProperty(idxProp, result);
      } catch (error: any) {
        result.errors.push(`Failed to sync ${idxProp.address}: ${error.message}`);
        result.skipped++;
      }
    }

    console.log('[IDX Sync] Sync complete:', result);
    return result;
  } catch (error: any) {
    console.error('[IDX Sync] Sync failed:', error);
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: [error.message]
    };
  }
}


/**
 * Check for duplicate properties in database
 */
export async function checkDuplicates(idxProperties: any[]): Promise<any[]> {
  const propertiesWithStatus = [];
  
  for (const prop of idxProperties) {
    // Skip if property doesn't have an address
    if (!prop || !prop.address) {
      propertiesWithStatus.push({
        ...prop,
        isDuplicate: false,
        existingId: null
      });
      continue;
    }
    
    // Check if property already exists by address or MLS number
    const existing = await db.select().from(properties)
      .where(eq(properties.address, prop.address))
      .limit(1);
    
    propertiesWithStatus.push({
      ...prop,
      isDuplicate: existing.length > 0,
      existingId: existing.length > 0 ? existing[0].id : null
    });
  }
  
  return propertiesWithStatus;
}

/**
 * Import only selected properties by their IDs
 */
export async function importSelectedProperties(
  propertyIds: string[],
  type: 'all' | 'featured' | 'sold_pending'
): Promise<SyncResult> {
  const client = getIDXClient();
  
  if (!client) {
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: ['IDX Broker API key not configured']
    };
  }

  const result: SyncResult = {
    success: true,
    imported: 0,
    updated: 0,
    skipped: 0,
    errors: []
  };

  try {
    // Fetch all properties first
    let response;
    if (type === 'all') {
      // Use search with no filters to get all active listings
      response = await client.searchProperties({});
    } else if (type === 'featured') {
      response = await client.getFeaturedProperties();
    } else {
      response = await client.getSoldPendingProperties();
    }

    // Handle object response format
    let allProperties: any[] = [];
    if (Array.isArray(response)) {
      allProperties = response;
    } else if (response && typeof response === 'object') {
      const possibleKeys = ['data', 'properties', 'results', 'listings'];
      for (const key of possibleKeys) {
        if (Array.isArray(response[key])) {
          allProperties = response[key];
          break;
        }
      }
      if (allProperties.length === 0) {
        allProperties = Object.values(response).filter(v => typeof v === 'object');
      }
    }

    // Filter to only selected properties
    const selectedProperties = allProperties.filter(prop => 
      propertyIds.includes(prop.idxID || prop.listingID || prop.mlsNum || prop.mlsNumber)
    );

    console.log(`[IDX Sync] Importing ${selectedProperties.length} selected properties`);

    // Import each selected property
    for (const idxProp of selectedProperties) {
      try {
        await syncProperty(idxProp, result);
      } catch (error: any) {
        result.errors.push(`Failed to sync ${idxProp.address}: ${error.message}`);
        result.skipped++;
      }
    }

    console.log('[IDX Sync] Selected import complete:', result);
    return result;
  } catch (error: any) {
    console.error('[IDX Sync] Import failed:', error);
    return {
      success: false,
      imported: 0,
      updated: 0,
      skipped: 0,
      errors: [error.message]
    };
  }
}
