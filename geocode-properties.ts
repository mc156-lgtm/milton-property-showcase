import { getDb } from "./server/db";
import { properties } from "./drizzle/schema";
import { isNull } from "drizzle-orm";

const GOOGLE_MAPS_API_KEY = process.env.VITE_FRONTEND_FORGE_API_KEY;
const FORGE_BASE_URL = process.env.VITE_FRONTEND_FORGE_API_URL || "https://forge.butterfly-effect.dev";
const GEOCODE_URL = `${FORGE_BASE_URL}/v1/maps/proxy/maps/api/geocode/json`;

async function geocodeAddress(address: string): Promise<{ lat: string; lng: string } | null> {
  try {
    const url = `${GEOCODE_URL}?address=${encodeURIComponent(address + ", New York, NY")}&key=${GOOGLE_MAPS_API_KEY}`;
    const response = await fetch(url);
    const data = await response.json();

    if (data.status === "OK" && data.results && data.results.length > 0) {
      const location = data.results[0].geometry.location;
      return {
        lat: location.lat.toString(),
        lng: location.lng.toString()
      };
    }
    return null;
  } catch (error) {
    console.error(`Failed to geocode ${address}:`, error);
    return null;
  }
}

async function main() {
  const db = await getDb();
  if (!db) {
    console.error("Database not available");
    return;
  }

  // Get all properties without coordinates
  const propertiesWithoutCoords = await db
    .select()
    .from(properties)
    .where(isNull(properties.latitude));

  console.log(`Found ${propertiesWithoutCoords.length} properties without coordinates`);

  let successCount = 0;
  let failCount = 0;

  for (const property of propertiesWithoutCoords) {
    console.log(`Geocoding: ${property.address}`);
    
    const coords = await geocodeAddress(property.address);
    
    if (coords) {
      await db
        .update(properties)
        .set({
          latitude: coords.lat,
          longitude: coords.lng
        })
        .where({ id: property.id });
      
      successCount++;
      console.log(`✓ ${property.address} -> ${coords.lat}, ${coords.lng}`);
    } else {
      failCount++;
      console.log(`✗ Failed to geocode ${property.address}`);
    }

    // Rate limiting - wait 100ms between requests
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log(`\nGeocoding complete!`);
  console.log(`Success: ${successCount}`);
  console.log(`Failed: ${failCount}`);
  
  process.exit(0);
}

main();
