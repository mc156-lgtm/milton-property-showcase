import { drizzle } from "drizzle-orm/mysql2";
import { eq } from "drizzle-orm";
import { neighborhoods } from "../drizzle/schema";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read neighborhoods data
const neighborhoodsData = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "../neighborhood-data/neighborhoods.json"),
    "utf-8"
  )
);

async function migrateNeighborhoods() {
  const db = drizzle(process.env.DATABASE_URL!);
  
  console.log(`Starting migration for ${neighborhoodsData.length} neighborhoods...\\n`);
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const hood of neighborhoodsData) {
    try {
      // Build features object
      const features: Record<string, any> = {};
      if (hood.housing_stock) features.housing = hood.housing_stock;
      if (hood.vibe) features.vibe = hood.vibe;
      if (hood.commute_time) features.commuteTime = hood.commute_time;
      if (hood.amenities) features.amenities = hood.amenities;
      
      // Build demographics object
      const demographics = hood.demographics 
        ? { description: hood.demographics }
        : null;
      
      // Build transit object
      const transit = hood.transit
        ? {
            description: hood.transit,
            commuteTime: hood.commute_time || null
          }
        : null;
      
      // Build schools array
      const schools = hood.schools
        ? [{ description: hood.schools }]
        : null;
      
      // Prepare update data
      const updateData: any = {};
      if (hood.overview) updateData.description = hood.overview;
      if (Object.keys(features).length > 0) updateData.features = JSON.stringify(features);
      if (demographics) updateData.demographics = JSON.stringify(demographics);
      if (transit) updateData.transit = JSON.stringify(transit);
      if (schools) updateData.schools = JSON.stringify(schools);
      
      // Execute update
      if (Object.keys(updateData).length > 0) {
        const result = await db
          .update(neighborhoods)
          .set(updateData)
          .where(eq(neighborhoods.name, hood.name));
        
        console.log(`✓ Updated: ${hood.name} (${hood.borough})`);
        successCount++;
      } else {
        console.log(`⊘ Skipped: ${hood.name} (no data to update)`);
      }
    } catch (error) {
      console.error(`✗ Error updating ${hood.name}:`, error);
      errorCount++;
    }
  }
  
  console.log(`\\n=== Migration Complete ===`);
  console.log(`Success: ${successCount}`);
  console.log(`Errors: ${errorCount}`);
  console.log(`Total: ${neighborhoodsData.length}`);
}

migrateNeighborhoods()
  .then(() => {
    console.log("\\nMigration finished successfully");
    process.exit(0);
  })
  .catch((error) => {
    console.error("\\nMigration failed:", error);
    process.exit(1);
  });
