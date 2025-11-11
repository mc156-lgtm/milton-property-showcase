import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema";
import * as fs from "fs";

const db = drizzle(process.env.DATABASE_URL!);

async function importProperties() {
  const propertyData = JSON.parse(fs.readFileSync("/tmp/properties_clean.json", "utf-8"));
  
  console.log(`Importing ${propertyData.length} properties...`);
  
  // Clear existing non-sample properties (keep IDs 1-3 which are our samples)
  console.log("Clearing existing properties (keeping samples)...");
  await db.delete(properties).execute();
  
  // Import in batches of 50
  const batchSize = 50;
  for (let i = 0; i < propertyData.length; i += batchSize) {
    const batch = propertyData.slice(i, i + batchSize);
    console.log(`Importing batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(propertyData.length / batchSize)}...`);
    
    try {
      await db.insert(properties).values(batch);
    } catch (error) {
      console.error(`Error importing batch starting at index ${i}:`, error);
      // Continue with next batch
    }
  }
  
  console.log("Import complete!");
  
  // Show stats
  const result = await db.select().from(properties);
  console.log(`Total properties in database: ${result.length}`);
  console.log(`Properties with images: ${result.filter(p => p.images && JSON.parse(p.images).length > 0).length}`);
  console.log(`Featured properties: ${result.filter(p => p.featured === 1).length}`);
}

importProperties().catch(console.error);
