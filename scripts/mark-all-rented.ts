import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

async function markAllRented() {
  console.log("Marking all properties as rented (historical data)...");
  
  const result = await db.update(properties)
    .set({ rented: 1 })
    .execute();
  
  console.log("Update complete!");
  
  // Verify
  const allProperties = await db.select().from(properties);
  const rentedCount = allProperties.filter(p => p.rented === 1).length;
  
  console.log(`Total properties: ${allProperties.length}`);
  console.log(`Rented properties: ${rentedCount}`);
  console.log(`Available properties: ${allProperties.length - rentedCount}`);
}

markAllRented().catch(console.error);
