import { drizzle } from "drizzle-orm/mysql2";
import { eq } from "drizzle-orm";
import { properties } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

function cleanDescription(desc: string | null): string {
  if (!desc) return '';
  
  let cleaned = desc;
  
  // Remove <br> tags (all variations)
  cleaned = cleaned.replace(/<br\s*\/?>/gi, ' ');
  cleaned = cleaned.replace(/<br>/gi, ' ');
  
  // Remove KW reference codes (e.g., KW151272, KW152293)
  cleaned = cleaned.replace(/KW\d+/gi, '');
  
  // Remove common placeholder text
  cleaned = cleaned.replace(/Call\s*\/\s*Email\s*or\s*Text\s*ASAP\s*for\s*Showing/gi, '');
  cleaned = cleaned.replace(/Call\s*\/\s*Email\s*\/\s*Text\s*Milton\s*Coste\s*to\s*view\s*this\s*property\s*today\s*!/gi, '');
  
  // Clean up multiple spaces
  cleaned = cleaned.replace(/\s+/g, ' ');
  
  // Trim whitespace
  cleaned = cleaned.trim();
  
  return cleaned;
}

async function cleanAllDescriptions() {
  console.log("Fetching all properties...");
  const allProperties = await db.select().from(properties);
  
  console.log(`Found ${allProperties.length} properties`);
  
  let cleanedCount = 0;
  
  for (const property of allProperties) {
    const originalDesc = property.description;
    const cleanedDesc = cleanDescription(originalDesc);
    
    if (originalDesc !== cleanedDesc) {
      await db.update(properties)
        .set({ description: cleanedDesc })
        .where(eq(properties.id, property.id));
      
      cleanedCount++;
      
      if (cleanedCount % 50 === 0) {
        console.log(`Cleaned ${cleanedCount} descriptions...`);
      }
    }
  }
  
  console.log(`\nCleaning complete!`);
  console.log(`Total properties: ${allProperties.length}`);
  console.log(`Descriptions cleaned: ${cleanedCount}`);
  console.log(`Unchanged: ${allProperties.length - cleanedCount}`);
}

cleanAllDescriptions().catch(console.error);
