import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema";
import * as fs from "fs";

const db = drizzle(process.env.DATABASE_URL!);
const propertiesData = JSON.parse(fs.readFileSync("/home/ubuntu/upload/properties.json", "utf-8"));

function slugify(text: string): string {
  return text.toString().toLowerCase().trim()
    .replace(/\s+/g, "-")
    .replace(/[^\w\-]+/g, "")
    .replace(/\-\-+/g, "-");
}

async function importProperties() {
  console.log("Importing " + propertiesData.length + " properties...");
  let imported = 0;
  
  for (const prop of propertiesData) {
    try {
      const slug = slugify(prop.address);
      
      await db.insert(properties).values({
        slug,
        address: prop.address,
        buildingAddress: prop.buildingAddress || prop.address,
        unit: prop.unit || "",
        neighborhood: prop.neighborhood || "",
        borough: prop.borough || "",
        zipcode: prop.zipcode || "",
        latitude: prop.latitude || "",
        longitude: prop.longitude || "",
        price: prop.price || 0,
        bedrooms: String(prop.bedrooms || ""),
        bathrooms: String(prop.bathrooms || ""),
        squareFeet: prop.squareFeet || null,
        rented: prop.rented ? 1 : 0,
        status: "rented",
        listingType: "rental",
        propertyType: "apartment",
        active: 1,
        featured: 0,
        images: JSON.stringify(prop.images || []),
        localImages: JSON.stringify(prop.localImages || []),
        localImage: prop.localImage || "",
        videoUrl: prop.videoUrl || "",
        matterportUrl: prop.matterportUrl || "",
        hasVirtualTour: prop.hasVirtualTour ? 1 : 0,
        description: "",
        amenities: JSON.stringify([]),
        features: JSON.stringify([]),
        transitStations: JSON.stringify([]),
        rentalHistory: JSON.stringify([]),
        nearbyPlaces: JSON.stringify([]),
      });
      
      imported++;
      if (imported % 50 === 0) {
        console.log("Imported " + imported + " properties...");
      }
    } catch (error: any) {
      console.error("Error importing " + prop.address + ":", error.message);
    }
  }
  
  console.log("Successfully imported " + imported + " properties");
  process.exit(0);
}

importProperties().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
