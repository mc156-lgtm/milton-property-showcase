import { drizzle } from "drizzle-orm/mysql2";
import { properties } from "../drizzle/schema";

const db = drizzle(process.env.DATABASE_URL!);

const sampleProperties = [
  {
    slug: "15-fort-washington-ave-3a",
    address: "15 Fort Washington Ave #3A",
    buildingAddress: "15 Fort Washington Ave",
    unit: "3A",
    neighborhood: "Washington Heights",
    borough: "Manhattan",
    zipcode: "10032",
    latitude: "40.8584",
    longitude: "-73.9443",
    price: 3200,
    bedrooms: "2",
    bathrooms: "1",
    squareFeet: 850,
    rented: 1,
    status: "rented",
    listingType: "rental",
    propertyType: "apartment",
    active: 1,
    featured: 1,
    images: JSON.stringify(["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200"]),
    description: "Stunning 2-bedroom apartment in Washington Heights with modern finishes, hardwood floors, and great natural light.",
    amenities: JSON.stringify(["Hardwood Floors", "Updated Kitchen", "Natural Light", "Elevator Building"]),
    features: JSON.stringify(["Stainless Steel Appliances", "Spacious Living Room", "Ample Closet Space"]),
  },
  {
    slug: "34-20-83rd-st-2d",
    address: "34-20 83rd St #2D",
    buildingAddress: "34-20 83rd St",
    unit: "2D",
    neighborhood: "Jackson Heights",
    borough: "Queens",
    zipcode: "11372",
    latitude: "40.7489",
    longitude: "-73.8856",
    price: 2800,
    bedrooms: "1",
    bathrooms: "1",
    squareFeet: 700,
    rented: 1,
    status: "rented",
    listingType: "rental",
    propertyType: "apartment",
    active: 1,
    featured: 1,
    images: JSON.stringify(["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200"]),
    description: "Charming 1-bedroom in the heart of Jackson Heights with updated kitchen and granite countertops.",
    amenities: JSON.stringify(["Elevator", "Laundry Room", "Live-in Super"]),
    features: JSON.stringify(["Granite Countertops", "Hardwood Floors", "Large Bedroom"]),
  },
  {
    slug: "715-w-180th-st-24",
    address: "715 W 180th St #24",
    buildingAddress: "715 W 180th St",
    unit: "24",
    neighborhood: "Washington Heights",
    borough: "Manhattan",
    zipcode: "10033",
    latitude: "40.8496",
    longitude: "-73.9365",
    price: 2500,
    bedrooms: "1",
    bathrooms: "1",
    squareFeet: 650,
    rented: 1,
    status: "rented",
    listingType: "rental",
    propertyType: "apartment",
    active: 1,
    featured: 1,
    images: JSON.stringify(["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200"]),
    description: "Cozy 1-bedroom with city views in a classic pre-war building near Columbia University Medical Center.",
    amenities: JSON.stringify(["Pre-war Building", "City Views", "Heat Included", "Hot Water Included"]),
    features: JSON.stringify(["High Ceilings", "Decorative Moldings", "Updated Bathroom"]),
  },
];

async function addSampleProperties() {
  console.log("Adding sample properties...");
  
  for (const prop of sampleProperties) {
    try {
      await db.insert(properties).values(prop);
      console.log("Added: " + prop.address);
    } catch (error: any) {
      console.error("Error adding " + prop.address + ":", error.message);
    }
  }
  
  console.log("Done!");
  process.exit(0);
}

addSampleProperties().catch(console.error);
