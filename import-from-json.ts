import { readFileSync } from 'fs';
import { drizzle } from 'drizzle-orm/mysql2';
import { properties } from './drizzle/schema';

console.log('🚀 Starting property import from JSON...\n');

// Read JSON file
const jsonPath = '/home/ubuntu/upload/properties.json';
console.log(`📂 Loading JSON from ${jsonPath}...`);
const jsonData = readFileSync(jsonPath, 'utf-8');
const propertyData = JSON.parse(jsonData);
console.log(`✅ Loaded ${propertyData.length} properties\n`);

// Database connection
const db = drizzle(process.env.DATABASE_URL!);

// Helper: Generate slug
function generateSlug(address: string): string {
  return address
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .substring(0, 200);
}

// Transform and prepare data
const records = propertyData.map((prop: any) => ({
  address: prop.address,
  buildingAddress: prop.buildingAddress || null,
  unit: prop.unit || null,
  neighborhood: prop.neighborhood || null,
  borough: prop.borough || null,
  zipcode: prop.zipcode || null,
  latitude: prop.latitude || null,
  longitude: prop.longitude || null,
  price: prop.price || 0,
  bedrooms: prop.bedrooms ? String(prop.bedrooms) : null,
  bathrooms: prop.bathrooms ? String(prop.bathrooms) : null,
  squareFeet: prop.squareFeet || null,
  roomCount: prop.roomCount || null,
  yearBuilt: prop.yearBuilt || null,
  daysOnMarket: prop.daysOnMarket || null,
  images: JSON.stringify(prop.images || []),
  localImage: prop.localImage || null,
  localImages: JSON.stringify(prop.localImages || []),
  videoUrl: prop.videoUrl || null,
  matterportUrl: prop.matterportUrl || null,
  hasVirtualTour: prop.hasVirtualTour ? 1 : 0,
  description: prop.description || null,
  amenities: JSON.stringify(prop.buildingAmenities || []),
  features: JSON.stringify(prop.unitAmenities || []),
  transitStations: JSON.stringify(prop.transitStations || []),
  rentalHistory: JSON.stringify(prop.rentalHistory || []),
  slug: generateSlug(prop.address),
  rented: prop.rented ? 1 : 0,
  status: prop.status || 'rented',
  active: 1,
  featured: 0,
}));

console.log('🗑️  Clearing existing properties...');
await db.delete(properties);
console.log('✅ Cleared\n');

console.log('💾 Inserting properties into database...');
let inserted = 0;
for (const record of records) {
  try {
    await db.insert(properties).values(record);
    inserted++;
    if (inserted % 50 === 0) {
      console.log(`   Inserted ${inserted}/${records.length}...`);
    }
  } catch (error: any) {
    console.error(`❌ Failed to insert ${record.address}:`, error.message);
  }
}

console.log(`\n✅ Successfully inserted ${inserted}/${records.length} properties`);
console.log(`\n🎉 Import complete!`);

process.exit(0);
