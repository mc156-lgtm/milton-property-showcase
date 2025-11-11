import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema.js";
import { readdirSync } from "fs";
import { join } from "path";

const db = drizzle(process.env.DATABASE_URL);

function slugify(text) {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

function parseAddress(filename) {
  // Format: "101_Wadsworth_Avenue__20D_0.webp"
  // Extract: "101 Wadsworth Avenue #20D"
  const parts = filename.replace('.webp', '').split('__');
  if (parts.length < 2) return null;
  
  const street = parts[0].replace(/_/g, ' ');
  const unitPart = parts[1].split('_')[0]; // Get unit before image number
  
  return {
    address: `${street} #${unitPart}`,
    buildingAddress: street,
    unit: unitPart
  };
}

async function importFromImages() {
  const imagesDir = '/home/ubuntu/property-showcase/client/public/images/properties';
  const files = readdirSync(imagesDir).filter(f => f.endsWith('.webp'));
  
  console.log(`Found ${files.length} image files`);
  
  // Group images by property
  const propertyMap = new Map();
  
  for (const file of files) {
    const parsed = parseAddress(file);
    if (!parsed) continue;
    
    const key = `${parsed.buildingAddress}__${parsed.unit}`;
    if (!propertyMap.has(key)) {
      propertyMap.set(key, {
        ...parsed,
        images: []
      });
    }
    propertyMap.get(key).images.push(`/images/properties/${file}`);
  }
  
  console.log(`Found ${propertyMap.size} unique properties`);
  
  // Import to database
  let imported = 0;
  let skipped = 0;
  
  for (const [key, prop] of propertyMap) {
    try {
      const slug = slugify(prop.address);
      
      await db.insert(properties).values({
        slug,
        address: prop.address,
        buildingAddress: prop.buildingAddress,
        unit: prop.unit,
        neighborhood: "",
        borough: "",
        zipcode: "",
        latitude: "",
        longitude: "",
        price: 3500, // Default price
        bedrooms: "2", // Default
        bathrooms: "1", // Default
        squareFeet: null,
        rented: 1,
        status: "rented",
        listingType: "rental",
        propertyType: "apartment",
        active: 1,
        featured: 0,
        images: JSON.stringify([]),
        localImages: JSON.stringify(prop.images),
        localImage: prop.images[0] || "",
        videoUrl: "",
        matterportUrl: "",
        hasVirtualTour: 0,
        description: `Beautiful ${prop.bedrooms || 2} bedroom apartment at ${prop.address}. Contact us for more details.`,
        amenities: JSON.stringify([]),
        features: JSON.stringify([]),
        transitStations: JSON.stringify([]),
        rentalHistory: JSON.stringify([]),
        nearbyPlaces: JSON.stringify([]),
      });
      
      imported++;
      if (imported % 100 === 0) {
        console.log(`Imported ${imported} properties...`);
      }
    } catch (error) {
      console.error(`Error importing ${prop.address}:`, error.message);
      skipped++;
    }
  }
  
  console.log(`\nImport complete:`);
  console.log(`- Imported: ${imported}`);
  console.log(`- Skipped: ${skipped}`);
}

importFromImages().catch(console.error);
