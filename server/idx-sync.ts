/**
 * IDX Broker Sync Service
 * Syncs properties from IDX Broker to local database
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
    console.log('[IDX Sync] Full response:', JSON.stringify(response, null, 2));
    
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
 * Sync a single property
 */
async function syncProperty(idxProp: any, result: SyncResult): Promise<void> {
  const slug = slugify(`${idxProp.address} ${idxProp.city}`);
  
  // Check if property already exists by MLS number
  const existing = await db
    .select()
    .from(properties)
    .where(eq(properties.slug, slug))
    .limit(1);

  // Extract images
  const images: string[] = [];
  if (idxProp.image) {
    Object.values(idxProp.image).forEach((img: any) => {
      if (img?.url) {
        images.push(img.url);
      }
    });
  }

  // Determine property status
  const status = idxProp.propStatus?.toLowerCase() || 'active';
  const rented = status.includes('sold') || status.includes('rented') ? 1 : 0;

  // Prepare property data
  const propertyData = {
    slug,
    address: `${idxProp.address}, ${idxProp.city}`,
    buildingAddress: idxProp.address || "",
    unit: "",
    neighborhood: idxProp.city || "",
    borough: idxProp.county || "",
    zipcode: idxProp.zipcode || "",
    latitude: idxProp.latitude || "",
    longitude: idxProp.longitude || "",
    price: idxProp.listPrice || 0,
    bedrooms: String(idxProp.bedrooms || 0),
    bathrooms: String(idxProp.totalBaths || 0),
    squareFeet: idxProp.sqFt || null,
    rented,
    status,
    listingType: "rental",
    propertyType: idxProp.propType?.toLowerCase() || "apartment",
    active: rented ? 0 : 1,
    featured: idxProp.featured ? 1 : 0,
    images: JSON.stringify(images),
    localImages: JSON.stringify([]),
    localImage: images[0] || "",
    videoUrl: idxProp.virtualTourURL || "",
    matterportUrl: idxProp.matterportURL || "",
    hasVirtualTour: idxProp.virtualTourURL || idxProp.matterportURL ? 1 : 0,
    description: idxProp.remarksConcat || `Beautiful property at ${idxProp.address}`,
    amenities: JSON.stringify([]),
    features: JSON.stringify([]),
    transitStations: JSON.stringify([]),
    rentalHistory: JSON.stringify([]),
    nearbyPlaces: JSON.stringify([]),
    roomCount: null,
    daysOnMarket: idxProp.daysOnMarket || null,
    yearBuilt: idxProp.yearBuilt || null,
  };

  if (existing.length > 0) {
    // Update existing property
    await db
      .update(properties)
      .set(propertyData)
      .where(eq(properties.id, existing[0].id));
    
    result.updated++;
    console.log(`[IDX Sync] Updated: ${idxProp.address}`);
  } else {
    // Insert new property
    await db.insert(properties).values(propertyData);
    
    result.imported++;
    console.log(`[IDX Sync] Imported: ${idxProp.address}`);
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
    const selectedProperties = allProperties.filter(prop => {
      if (!prop) return false;
      const propId = prop.idxID || prop.listingID || prop.mlsNum || prop.id;
      return propId && propertyIds.includes(String(propId));
    });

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
