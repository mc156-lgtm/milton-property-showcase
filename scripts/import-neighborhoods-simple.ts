import { drizzle } from "drizzle-orm/mysql2";
import { neighborhoods } from "../drizzle/schema";
import { readFileSync } from "fs";

const db = drizzle(process.env.DATABASE_URL!);

function slugify(text: string): string {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

async function importNeighborhoods() {
  const data = JSON.parse(
    readFileSync('/home/ubuntu/property-showcase/neighborhood-data/neighborhoods.json', 'utf-8')
  );
  
  console.log(`Found ${data.length} neighborhoods to import`);
  
  let imported = 0;
  let skipped = 0;
  
  for (const hood of data) {
    try {
      const slug = slugify(hood.name);
      
      await db.insert(neighborhoods).values({
        slug,
        name: hood.name,
        borough: hood.borough || "",
        description: hood.overview || "",
        features: JSON.stringify({
          housing: hood.housing_stock || "",
          vibe: hood.vibe || "",
          commuteTime: hood.commute_time || ""
        }),
        demographics: hood.demographics ? JSON.stringify(hood.demographics) : null,
        transit: JSON.stringify({
          description: hood.transit || "",
          commuteTime: hood.commute_time || ""
        }),
        schools: hood.schools ? JSON.stringify(hood.schools) : null,
        medianRent: hood.median_rent || null,
        medianSalePrice: null,
        yoyGrowth: null,
        walkScore: null,
        transitScore: null,
        bikeScore: null,
        parks: null,
        restaurants: null,
        groceryStores: null,
        amenities: hood.amenities ? JSON.stringify(hood.amenities) : null,
        pricePerSqFt: null,
        seoTitle: null,
        seoDescription: null,
      });
      
      imported++;
      console.log(`Imported: ${hood.name}`);
    } catch (error: any) {
      console.error(`Error importing ${hood.name}:`, error.message);
      skipped++;
    }
  }
  
  console.log(`\nImport complete:`);
  console.log(`- Imported: ${imported}`);
  console.log(`- Skipped: ${skipped}`);
  process.exit(0);
}

importNeighborhoods().catch(console.error);
